import { FormEvent, useEffect, useRef, useState, useCallback } from "react";
import { MessageSquareText, Mic, MicOff, Send, Sparkles, X, Volume2, VolumeX, Square } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { AvatarState } from "@portfolio/types";
import { sendChatMessage } from "../lib/api";

type WidgetMessage = { role: "assistant" | "user"; text: string };
type AssistantMode = "voice" | "text";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:4000";

const quickPrompts = [
  "Why should I hire Ajay?",
  "Tell me about Rexpt SaaS",
  "What's his tech stack?",
  "How can I contact Ajay?"
];


const stateLabel: Record<AvatarState, string> = {
  idle: "Tap mic to speak",
  listening: "Listening...",
  thinking: "Thinking...",
  speaking: "Speaking...",
  success: "Done",
  error: "Something went wrong"
};

// Strip markdown symbols so TTS audio sounds natural
function stripMarkdown(text: string): string {
  return text
    .replace(/\*\*(.+?)\*\*/g, "$1")   // **bold**
    .replace(/\*(.+?)\*/g, "$1")         // *italic*
    .replace(/`{1,3}[^`]*`{1,3}/g, "")  // `code`
    .replace(/#+\s/g, "")               // # headings
    .replace(/\[(.+?)\]\(.+?\)/g, "$1") // [links](url)
    .replace(/^[-•*]\s+/gm, "")         // bullet points
    .replace(/\n{2,}/g, " ")            // multiple newlines -> space
    .replace(/\n/g, " ")                 // single newlines -> space
    .trim();
}

/* ─────────────────────────────────────────────────────────────
   Voice Engine — Groq Whisper STT + ElevenLabs TTS
   Auto VAD: detects silence after speech to auto-stop recording
───────────────────────────────────────────────────────────── */
class VoiceEngine {
  private mediaRecorder: MediaRecorder | null = null;
  private audioChunks: Blob[] = [];
  private audioCtx: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private micStream: MediaStream | null = null;
  private vadTimer: ReturnType<typeof setTimeout> | null = null;
  private currentAudio: HTMLAudioElement | null = null;
  private isRecording = false;
  private hasSpeechStarted = false;

  // Callbacks
  onStateChange: (state: AvatarState) => void = () => {};
  onTranscript: (text: string) => void = () => {};
  onError: (msg: string) => void = () => {};

  // VAD config
  private readonly SILENCE_THRESHOLD = 8;       // RMS below this = silence
  private readonly SPEECH_START_THRESHOLD = 15;  // RMS above this = speech started
  private readonly SILENCE_AFTER_SPEECH_MS = 1400; // stop after 1.4s silence post-speech
  private readonly MAX_RECORD_MS = 25000;         // safety max

  async startListening() {
    if (this.isRecording) return;

    try {
      this.micStream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
    } catch {
      this.onError("Microphone access denied. Please allow mic permission and try again.");
      return;
    }

    this.isRecording = true;
    this.hasSpeechStarted = false;
    this.audioChunks = [];
    this.onStateChange("listening");

    // Set up audio context + analyser for VAD
    this.audioCtx = new AudioContext();
    const source = this.audioCtx.createMediaStreamSource(this.micStream);
    this.analyser = this.audioCtx.createAnalyser();
    this.analyser.fftSize = 512;
    source.connect(this.analyser);

    // Choose best supported format
    const mimeType = this.getSupportedMimeType();
    this.mediaRecorder = new MediaRecorder(this.micStream, { mimeType });
    this.mediaRecorder.ondataavailable = (e) => {
      if (e.data.size > 0) this.audioChunks.push(e.data);
    };
    this.mediaRecorder.onstop = () => this.handleRecordingStop();

    this.mediaRecorder.start(100); // collect every 100ms

    // Safety max
    const maxTimer = setTimeout(() => this.stopListening(), this.MAX_RECORD_MS);

    // VAD loop
    this.runVAD(maxTimer);
  }

  private runVAD(maxTimer: ReturnType<typeof setTimeout>) {
    if (!this.analyser || !this.isRecording) return;

    const buffer = new Uint8Array(this.analyser.fftSize);
    const check = () => {
      if (!this.analyser || !this.isRecording) return;
      this.analyser.getByteTimeDomainData(buffer);

      // Calculate RMS
      let sum = 0;
      for (let i = 0; i < buffer.length; i++) {
        const sample = buffer[i] ?? 128;
        const val = (sample - 128) / 128;
        sum += val * val;
      }
      const rms = Math.sqrt(sum / buffer.length) * 100;

      if (!this.hasSpeechStarted) {
        if (rms > this.SPEECH_START_THRESHOLD) {
          this.hasSpeechStarted = true;
          // Clear any pending silence timer
          if (this.vadTimer) clearTimeout(this.vadTimer);
        }
      } else {
        // Speech detected — watch for silence
        if (rms < this.SILENCE_THRESHOLD) {
          if (!this.vadTimer) {
            this.vadTimer = setTimeout(() => {
              clearTimeout(maxTimer);
              this.stopListening();
            }, this.SILENCE_AFTER_SPEECH_MS);
          }
        } else {
          // User still speaking — reset silence timer
          if (this.vadTimer) {
            clearTimeout(this.vadTimer);
            this.vadTimer = null;
          }
        }
      }

      if (this.isRecording) {
        requestAnimationFrame(check);
      }
    };

    requestAnimationFrame(check);
  }

  stopListening() {
    if (!this.isRecording) return;
    this.isRecording = false;
    if (this.vadTimer) { clearTimeout(this.vadTimer); this.vadTimer = null; }
    this.mediaRecorder?.stop();
    this.micStream?.getTracks().forEach(t => t.stop());
    this.audioCtx?.close();
    this.audioCtx = null;
    this.analyser = null;
  }

  private async handleRecordingStop() {
    if (this.audioChunks.length === 0) {
      this.onError("No audio captured. Please try again.");
      return;
    }

    if (!this.hasSpeechStarted) {
      // No speech detected — just reset to idle quietly
      this.onStateChange("idle");
      return;
    }

    this.onStateChange("thinking");

    const mimeType = this.getSupportedMimeType();
    const ext = mimeType.includes("ogg") ? "ogg" : mimeType.includes("mp4") ? "mp4" : "webm";
    const blob = new Blob(this.audioChunks, { type: mimeType });

    try {
      const transcript = await this.transcribe(blob, `recording.${ext}`);
      if (!transcript) {
        this.onError("Couldn't hear clearly. Please try again.");
        return;
      }
      this.onTranscript(transcript);
    } catch {
      this.onError("Transcription failed. Please check your connection.");
    }
  }

  private async transcribe(blob: Blob, filename: string): Promise<string> {
    const form = new FormData();
    form.append("audio", blob, filename);

    const response = await fetch(`${API_URL}/api/voice/transcribe`, {
      method: "POST",
      body: form
    });

    if (!response.ok) {
      throw new Error(`Transcription API error: ${response.status}`);
    }

    const data = (await response.json()) as { data?: { transcript?: string } };
    return data.data?.transcript ?? "";
  }

  async speak(text: string, onEnd?: () => void) {
    // Stop any ongoing speech first
    this.stopSpeaking();

    try {
      const response = await fetch(`${API_URL}/api/voice/speak`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text })
      });

      if (!response.ok) throw new Error("TTS API error");

      const contentType = response.headers.get("content-type") ?? "";

      if (contentType.includes("audio")) {
        // ElevenLabs returned actual audio
        const audioBlob = await response.blob();
        const audioUrl = URL.createObjectURL(audioBlob);
        this.currentAudio = new Audio(audioUrl);
        this.currentAudio.onended = () => {
          URL.revokeObjectURL(audioUrl);
          onEnd?.();
        };
        this.currentAudio.onerror = () => {
          URL.revokeObjectURL(audioUrl);
          this.speakBrowser(text, onEnd);
        };
        await this.currentAudio.play();
      } else {
        // JSON fallback response (no ElevenLabs key)
        this.speakBrowser(text, onEnd);
      }
    } catch {
      // Fallback to browser TTS on any error
      this.speakBrowser(text, onEnd);
    }
  }

  private speakBrowser(text: string, onEnd?: () => void) {
    if (!("speechSynthesis" in window)) { onEnd?.(); return; }
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.95;
    utterance.pitch = 1;
    utterance.volume = 0.9;

    // Pick best English voice available
    const voices = window.speechSynthesis.getVoices();
    const preferred = voices.find(v =>
      v.lang.startsWith("en") && (v.name.includes("Google") || v.name.includes("Daniel") || v.name.includes("Alex") || v.name.includes("David"))
    ) ?? voices.find(v => v.lang.startsWith("en"));
    if (preferred) utterance.voice = preferred;

    utterance.onend = () => onEnd?.();
    window.speechSynthesis.speak(utterance);
  }

  stopSpeaking() {
    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio = null;
    }
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }

  private getSupportedMimeType(): string {
    const types = [
      "audio/webm;codecs=opus",
      "audio/webm",
      "audio/ogg;codecs=opus",
      "audio/mp4"
    ];
    for (const type of types) {
      if (MediaRecorder.isTypeSupported(type)) return type;
    }
    return "";
  }
}

/* ─────────────────────────────────────────────────────────────
   Widget Component
───────────────────────────────────────────────────────────── */
export function AssistantWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<AssistantMode>("voice");

  // Auto-open widget 1.5s after page load
  useEffect(() => {
    const t = setTimeout(() => setIsOpen(true), 1500);
    return () => clearTimeout(t);
  }, []);
  const [avatarState, setAvatarState] = useState<AvatarState>("idle");
  const [messages, setMessages] = useState<WidgetMessage[]>([
    {
      role: "assistant",
      text: "Hi! I'm Ajay's AI. Ask me about his projects, tech stack, or how to get in touch."
    }
  ]);
  const [input, setInput] = useState("");
  const [isMuted, setIsMuted] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [statusText, setStatusText] = useState("Tap mic to speak");

  const engineRef = useRef<VoiceEngine | null>(null);
  const isMutedRef = useRef(false);
  const isActiveConvRef = useRef(false); // tracks if continuous voice session is on
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Keep muted ref in sync
  useEffect(() => { isMutedRef.current = isMuted; }, [isMuted]);

  // Auto-scroll chat
  useEffect(() => {
    if (isOpen) messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  // Init voice engine
  useEffect(() => {
    const engine = new VoiceEngine();

    engine.onStateChange = (state) => {
      setAvatarState(state);
      setStatusText(stateLabel[state]);
      if (state !== "listening") setIsRecording(false);
    };

    engine.onTranscript = (text) => {
      void handleTranscript(text, engine);
    };

    engine.onError = (msg) => {
      setAvatarState("error");
      setStatusText(msg);
      setIsRecording(false);
      isActiveConvRef.current = false;
      // Auto-recover to idle after 3s
      setTimeout(() => {
        setAvatarState("idle");
        setStatusText(stateLabel["idle"]);
      }, 3000);
    };

    engineRef.current = engine;

    return () => {
      engine.stopListening();
      engine.stopSpeaking();
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleTranscript = useCallback(async (text: string, engine: VoiceEngine) => {
    setMessages(prev => [...prev, { role: "user", text }]);
    setAvatarState("thinking");
    setStatusText("Thinking...");

    try {
      const reply = await sendChatMessage(text);
      setMessages(prev => [...prev, { role: "assistant", text: reply }]);
      setAvatarState("speaking");
      setStatusText("Speaking...");

      if (!isMutedRef.current) {
        // Strip markdown before sending to TTS for cleaner audio
        const cleanReply = stripMarkdown(reply);
        await engine.speak(cleanReply, () => {
          if (isActiveConvRef.current) {
            setAvatarState("idle");
            setStatusText("Tap mic to speak again");
          } else {
            setAvatarState("idle");
            setStatusText(stateLabel["idle"]);
          }
        });
      } else {
        setAvatarState("idle");
        setStatusText(stateLabel["idle"]);
      }
    } catch {
      setAvatarState("error");
      setStatusText("Couldn't connect — try chat mode or try again.");
      setTimeout(() => {
        setAvatarState("idle");
        setStatusText(stateLabel["idle"]);
      }, 3000);
    }
  }, []);

  function handleMicClick() {
    const engine = engineRef.current;
    if (!engine) return;

    if (isRecording || avatarState === "listening") {
      // Manual stop
      engine.stopListening();
      setIsRecording(false);
      setAvatarState("idle");
      setStatusText(stateLabel["idle"]);
      isActiveConvRef.current = false;
      return;
    }

    if (avatarState === "speaking") {
      // Barge-in: stop AI speech, start listening
      engine.stopSpeaking();
    }

    isActiveConvRef.current = true;
    setIsRecording(true);
    setAvatarState("listening");
    setStatusText("Listening...");
    void engine.startListening();
  }

  async function handleTextSubmit(e: FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text || avatarState === "thinking") return;

    // Stop any ongoing voice
    engineRef.current?.stopSpeaking();
    engineRef.current?.stopListening();
    setIsRecording(false);
    isActiveConvRef.current = false;

    setInput("");
    setMessages(prev => [...prev, { role: "user", text }]);
    setAvatarState("thinking");
    setStatusText("Thinking...");

    try {
      const reply = await sendChatMessage(text);
      setMessages(prev => [...prev, { role: "assistant", text: reply }]);
      setAvatarState("idle");
      setStatusText(stateLabel["idle"]);
    } catch {
      setAvatarState("error");
      setStatusText("Request failed. Please try again.");
      setTimeout(() => {
        setAvatarState("idle");
        setStatusText(stateLabel["idle"]);
      }, 2500);
    }
  }

  function handlePromptClick(prompt: string) {
    engineRef.current?.stopSpeaking();
    void (async () => {
      setMessages(prev => [...prev, { role: "user", text: prompt }]);
      setAvatarState("thinking");
      setStatusText("Thinking...");
      try {
        const reply = await sendChatMessage(prompt);
        setMessages(prev => [...prev, { role: "assistant", text: reply }]);
        if (!isMutedRef.current && mode === "voice") {
          setAvatarState("speaking");
          const cleanReply = stripMarkdown(reply);
          await engineRef.current?.speak(cleanReply, () => {
            setAvatarState("idle");
            setStatusText(stateLabel["idle"]);
          });
        } else {
          setAvatarState("idle");
          setStatusText(stateLabel["idle"]);
        }
      } catch {
        setAvatarState("error");
        setStatusText("Request failed — try again shortly.");
        setTimeout(() => { setAvatarState("idle"); setStatusText(stateLabel["idle"]); }, 3000);
      }
    })();
  }

  function handleClose() {
    engineRef.current?.stopListening();
    engineRef.current?.stopSpeaking();
    isActiveConvRef.current = false;
    setIsRecording(false);
    setAvatarState("idle");
    setStatusText(stateLabel["idle"]);
    setIsOpen(false);
  }

  function handleModeSwitch(next: AssistantMode) {
    if (next === "text") {
      engineRef.current?.stopListening();
      engineRef.current?.stopSpeaking();
      isActiveConvRef.current = false;
      setIsRecording(false);
      setAvatarState("idle");
    }
    setMode(next);
  }

  const micBtnDisabled = avatarState === "thinking";

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence mode="wait">
        {isOpen ? (
          <motion.section
            key="panel"
            initial={{ opacity: 0, y: 28, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="ai-panel w-[min(420px,calc(100vw-28px))] overflow-hidden"
          >
            {/* Header */}
            <header className="ai-panel-header">
              <div className="flex items-center gap-3">
                <div className="ai-header-orb" data-state={avatarState}>
                  <span className="ai-header-orb-inner" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-white text-sm">Ajay's AI Assistant</p>
                  <p className="text-xs text-white/50 mt-0.5 truncate">{statusText}</p>
                </div>
                <button className="ai-icon-btn" type="button" onClick={() => { isMutedRef.current = !isMuted; setIsMuted(m => !m); engineRef.current?.stopSpeaking(); }} title={isMuted ? "Unmute" : "Mute"}>
                  {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                </button>
                <button className="ai-icon-btn ai-icon-btn-close" type="button" onClick={handleClose}>
                  <X size={15} />
                </button>
              </div>

              {/* Mode tabs */}
              <div className="ai-mode-tabs mt-3">
                <button className={`ai-mode-tab ${mode === "voice" ? "ai-mode-tab-active" : ""}`} type="button" onClick={() => handleModeSwitch("voice")}>
                  <Mic size={13} /> Voice
                </button>
                <button className={`ai-mode-tab ${mode === "text" ? "ai-mode-tab-active" : ""}`} type="button" onClick={() => handleModeSwitch("text")}>
                  <MessageSquareText size={13} /> Chat
                </button>
              </div>
            </header>

            {/* Voice Mode */}
            {mode === "voice" ? (
              <div className="p-5">
                {/* Orb */}
                <div className="flex flex-col items-center py-3">
                  <div className="ai-orb-container" data-state={avatarState}>
                    <div className="ai-orb-ring ai-orb-ring-1" />
                    <div className="ai-orb-ring ai-orb-ring-2" />
                    <div className="ai-orb-ring ai-orb-ring-3" />
                    <div className="ai-orb-core">
                      <div className="ai-orb-glow" />
                      <div className="ai-orb-bars">
                        {[...Array(7)].map((_, i) => (
                          <div key={i} className="ai-orb-bar" style={{ animationDelay: `${i * 0.09}s` }} />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-white/55 text-center">{statusText}</p>
                </div>

                {/* Last AI message preview */}
                {messages.length > 1 && (
                  <div className="ai-transcript mb-4">
                    <p className="text-[10px] uppercase tracking-widest text-white/30 mb-1.5">Last response</p>
                    <p className="text-xs leading-5 text-white/65 line-clamp-3">
                      {messages.filter(m => m.role === "assistant").at(-1)?.text}
                    </p>
                  </div>
                )}

                {/* Mic button — big central CTA */}
                <div className="flex flex-col items-center gap-3">
                  <button
                    className={`ai-mic-btn ${isRecording ? "ai-mic-btn-active" : ""} ${micBtnDisabled ? "ai-mic-btn-disabled" : ""}`}
                    type="button"
                    disabled={micBtnDisabled}
                    onClick={handleMicClick}
                    title={isRecording ? "Stop recording" : "Start recording"}
                  >
                    {isRecording ? <Square size={22} fill="currentColor" /> : <Mic size={22} />}
                  </button>
                  <p className="text-xs text-white/38">
                    {isRecording ? "Tap to stop • auto-stops on silence" : avatarState === "speaking" ? "Tap mic to interrupt" : "Tap to speak"}
                  </p>
                </div>

                {/* Quick prompts */}
                <div className="grid grid-cols-2 gap-2 mt-4">
                  {quickPrompts.map((prompt) => (
                    <button key={prompt} className="ai-quick-prompt" type="button" onClick={() => handlePromptClick(prompt)}>
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              /* Chat Mode */
              <>
                <div className="ai-chat-messages">
                  {messages.map((message, index) => (
                    <motion.div
                      key={`${message.role}-${index}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                      className={message.role === "assistant" ? "ai-bubble-assistant" : "ai-bubble-user"}
                    >
                      {message.text}
                    </motion.div>
                  ))}
                  {avatarState === "thinking" && (
                    <div className="ai-bubble-assistant">
                      <div className="ai-typing"><span /><span /><span /></div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                <form className="ai-chat-input-row" onSubmit={handleTextSubmit}>
                  <button className="ai-icon-btn" type="button" onClick={() => handleModeSwitch("voice")} title="Switch to voice">
                    <Mic size={15} />
                  </button>
                  <input
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    className="ai-text-input"
                    placeholder="Ask about Ajay's projects..."
                    disabled={avatarState === "thinking"}
                  />
                  <button className="ai-send-btn" type="submit" disabled={avatarState === "thinking"}>
                    <Send size={14} />
                  </button>
                </form>
              </>
            )}
          </motion.section>
        ) : (
          /* Launcher */
          <motion.button
            key="launcher"
            initial={{ opacity: 0, scale: 0.7, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85 }}
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.94 }}
            className="ai-launcher"
            type="button"
            aria-label="Open AI assistant"
            onClick={() => setIsOpen(true)}
          >
            <span className="ai-launcher-ring ai-launcher-ring-1" />
            <span className="ai-launcher-ring ai-launcher-ring-2" />
            <span className="ai-launcher-core">
              <Sparkles size={22} className="relative z-10 text-midnight" />
            </span>
            <span className="ai-launcher-tooltip">Ask Ajay's AI</span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
