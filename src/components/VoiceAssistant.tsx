import { useState, useEffect, useRef } from "react";
import {
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Sparkles,
  Send,
  X,
  Bot,
  User,
  Loader2,
  Radio,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { getVisitorInfo } from "@/utils/visitorTracker";
import { postChatToCloud } from "@/utils/portfolioApi";
import { queryKnowledgeEngine } from "@/utils/aiEngine";

interface Message {
  id: string;
  sender: "user" | "assistant";
  text: string;
  topic?: string;
  timestamp: string;
}

const QUICK_PROMPTS = [
  "Expected CTC & Salary",
  "Full Tech Stack Breakdown",
  "Rexpt AI Receptionist SaaS",
  "Zustand 35% Render Fix",
  "DesignersX Experience",
  "Immediate Joining Status",
];

export function VoiceAssistant({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "intro",
      sender: "assistant",
      text: "Hi! I am Ajay's AI Representative powered by his full engineering knowledge base. Ask me anything — like his core tech stack, expected CTC (26-28k), Rexpt AI SaaS, or how he resolved the 35% re-render bottleneck at DesignersX!",
      topic: "Knowledge Base Live",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [interimText, setInterimText] = useState("");

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);
  const silenceTimerRef = useRef<any>(null);
  const accumulatedTranscriptRef = useRef<string>("");

  // Initialize Web Speech Recognition with Continuous & Silence Detection
  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = "en-IN";

        // Interruption / Barge-in: Stop AI speaking as soon as user begins to talk
        recognition.onspeechstart = () => {
          if (window.speechSynthesis && window.speechSynthesis.speaking) {
            window.speechSynthesis.cancel();
            setIsSpeaking(false);
          }
        };

        recognition.onresult = (event: any) => {
          // Instant interruption check: cut off AI immediately
          if (window.speechSynthesis && window.speechSynthesis.speaking) {
            window.speechSynthesis.cancel();
            setIsSpeaking(false);
          }

          let finalTranscript = "";
          let currentInterim = "";

          for (let i = event.resultIndex; i < event.results.length; ++i) {
            const item = event.results[i];
            if (item.isFinal) {
              finalTranscript += item[0].transcript + " ";
            } else {
              currentInterim += item[0].transcript;
            }
          }

          if (finalTranscript.trim()) {
            accumulatedTranscriptRef.current = (
              accumulatedTranscriptRef.current + " " + finalTranscript
            ).trim();
          }

          const currentLiveText = (
            accumulatedTranscriptRef.current + " " + currentInterim
          ).trim();

          setInterimText(currentLiveText);

          // Silence Detection: Reset timer on every spoken syllable / word
          if (silenceTimerRef.current) {
            clearTimeout(silenceTimerRef.current);
          }

          // Trigger submit after 1.8 seconds of natural silence (user finished speaking their sentence)
          silenceTimerRef.current = setTimeout(() => {
            const fullSpokenQuery = (
              accumulatedTranscriptRef.current + " " + currentInterim
            ).trim();

            if (fullSpokenQuery.length >= 2) {
              handleSendMessage(fullSpokenQuery);
              accumulatedTranscriptRef.current = "";
              setInterimText("");
              try {
                recognition.stop();
              } catch (e) {}
              setIsListening(false);
            }
          }, 1800);
        };

        recognition.onerror = (e: any) => {
          console.warn("Speech recognition notice:", e);
          setIsListening(false);
        };

        recognition.onend = () => {
          // If speech recognition ended but there was pending speech that wasn't dispatched
          if (accumulatedTranscriptRef.current.trim().length >= 2) {
            const pending = accumulatedTranscriptRef.current.trim();
            accumulatedTranscriptRef.current = "";
            setInterimText("");
            handleSendMessage(pending);
          }
          setIsListening(false);
        };

        recognitionRef.current = recognition;
      }
    }

    return () => {
      if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {}
      }
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Cancel activities when modal closes
  useEffect(() => {
    if (!isOpen) {
      if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {}
      }
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      setIsListening(false);
      setIsSpeaking(false);
      setInterimText("");
      accumulatedTranscriptRef.current = "";
    }
  }, [isOpen]);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, interimText]);

  // Voice Speech Synthesis
  const speakText = (text: string) => {
    if (!voiceEnabled || typeof window === "undefined" || !("speechSynthesis" in window)) {
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.02;
    utterance.pitch = 1.0;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  const toggleListening = () => {
    if (!recognitionRef.current) {
      alert("Speech recognition is not supported in this browser. Please type your message.");
      return;
    }

    // Interruption check: immediately stop any AI speech
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }

    if (isListening) {
      // If user clicks mic to stop, submit whatever was spoken so far
      if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
      const textToFlush = (accumulatedTranscriptRef.current + " " + interimText).trim();
      try {
        recognitionRef.current.stop();
      } catch (e) {}
      setIsListening(false);

      if (textToFlush.length >= 2) {
        handleSendMessage(textToFlush);
        accumulatedTranscriptRef.current = "";
        setInterimText("");
      }
    } else {
      accumulatedTranscriptRef.current = "";
      setInterimText("");
      if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);

      try {
        recognitionRef.current.start();
        setIsListening(true);
      } catch (err) {
        console.error(err);
      }
    }
  };

  const saveToSessionStorage = async (userText: string, assistantReply: string) => {
    try {
      const visitor = await getVisitorInfo();
      const CHAT_STORAGE_KEY = "portfolio_chat_sessions_v2";
      const raw = localStorage.getItem(CHAT_STORAGE_KEY);
      const sessions = raw ? JSON.parse(raw) : [];

      const now = new Date();
      const formattedDate = now.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });

      const newMsgs = [
        { sender: "user", text: userText, timestamp: now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) },
        { sender: "assistant", text: assistantReply, timestamp: now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) },
      ];

      // Group by IP: if this same IP has a session within 45 mins, append to it
      const existingSameIpSession = sessions.find(
        (s: any) => s.ip === visitor.ip && Date.now() - Number(s.id) < 45 * 60 * 1000
      );

      if (existingSameIpSession) {
        existingSameIpSession.messages.push(...newMsgs);
        existingSameIpSession.preview = userText;
        existingSameIpSession.lastActive = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
        existingSameIpSession.location = visitor.location || existingSameIpSession.location;
        existingSameIpSession.city = visitor.city || existingSameIpSession.city;
        existingSameIpSession.region = visitor.region || existingSameIpSession.region;
        existingSameIpSession.country = visitor.country || existingSameIpSession.country;
        existingSameIpSession.isp = visitor.isp || existingSameIpSession.isp;
        existingSameIpSession.postal = visitor.postal || existingSameIpSession.postal;
        existingSameIpSession.timezone = visitor.timezone || existingSameIpSession.timezone;
        existingSameIpSession.lat = visitor.lat ?? existingSameIpSession.lat;
        existingSameIpSession.lon = visitor.lon ?? existingSameIpSession.lon;
      } else {
        const freshSession = {
          id: Date.now().toString(),
          ip: visitor.ip,
          location: visitor.location,
          city: visitor.city,
          region: visitor.region,
          country: visitor.country,
          isp: visitor.isp,
          postal: visitor.postal,
          timezone: visitor.timezone,
          lat: visitor.lat,
          lon: visitor.lon,
          date: formattedDate,
          preview: userText,
          messages: newMsgs,
        };
        sessions.unshift(freshSession);
      }
      localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(sessions));

      // Persist globally to Upstash Redis via /api/portfolio
      postChatToCloud(userText, assistantReply, visitor).catch(() => {});
    } catch (e) {
      console.error("Failed to store chat session:", e);
    }
  };

  const handleSendMessage = (textToSend?: string) => {
    const text = (textToSend || input).trim();
    if (!text || loading) return;

    // Barge-in check: Stop any AI speech immediately when user interacts
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }

    if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
    accumulatedTranscriptRef.current = "";
    setInterimText("");

    const userMessage: Message = {
      id: Date.now().toString(),
      sender: "user",
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    setTimeout(() => {
      const aiResult = queryKnowledgeEngine(text);
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        sender: "assistant",
        text: aiResult.chatText,
        topic: aiResult.matchedTopic,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, aiMessage]);
      setLoading(false);
      speakText(aiResult.spokenText);

      // Record chat transcript locally for Admin inspection & file export
      saveToSessionStorage(text, aiResult.chatText);
    }, 250);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-950/50 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg h-[92vh] sm:h-[650px] bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-slate-900 via-slate-800 to-brand-950 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-600 to-accent-violet flex items-center justify-center shadow-lg shadow-brand-500/20">
              {isSpeaking ? (
                <div className="flex items-center gap-0.5 h-4">
                  <span className="w-1 bg-white rounded-full animate-wave-1" />
                  <span className="w-1 bg-white rounded-full animate-wave-2" />
                  <span className="w-1 bg-white rounded-full animate-wave-3" />
                  <span className="w-1 bg-white rounded-full animate-wave-4" />
                </div>
              ) : isListening ? (
                <Radio size={18} className="text-rose-400 animate-pulse" />
              ) : (
                <Sparkles size={18} className="text-white" />
              )}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-sm tracking-tight">Ajay&apos;s Voice AI</h3>
                <span className="px-2 py-0.2 rounded-full text-[9px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  RAG Live
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                {isListening
                  ? "Listening to full sentence (2s silence = answer)..."
                  : isSpeaking
                  ? "Speaking (Start talking to interrupt)..."
                  : "Knowledge Base grounded • Ask anything"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                if (isSpeaking) {
                  window.speechSynthesis?.cancel();
                  setIsSpeaking(false);
                }
                setVoiceEnabled(!voiceEnabled);
              }}
              className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition"
              title={voiceEnabled ? "Mute Voice Speech" : "Unmute Voice Speech"}
              aria-label="Toggle voice output"
            >
              {voiceEnabled ? <Volume2 size={18} /> : <VolumeX size={18} className="text-slate-500" />}
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition"
              aria-label="Close Assistant"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Message Thread */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3.5 bg-slate-50/70 dark:bg-slate-950/70">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex items-start gap-2.5 ${m.sender === "user" ? "flex-row-reverse" : ""}`}
            >
              <div
                className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs shrink-0 ${
                  m.sender === "user"
                    ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                    : "bg-brand-100 dark:bg-brand-950 text-brand-700 dark:text-brand-300 border border-brand-200 dark:border-brand-800"
                }`}
              >
                {m.sender === "user" ? <User size={13} /> : <Bot size={14} />}
              </div>

              <div
                className={`max-w-[85%] rounded-2xl p-3.5 text-xs sm:text-sm leading-relaxed ${
                  m.sender === "user"
                    ? "bg-slate-900 text-white dark:bg-brand-600 rounded-tr-xs"
                    : "bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200/90 dark:border-slate-800 shadow-2xs rounded-tl-xs"
                }`}
              >
                {m.topic && (
                  <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-brand-50 dark:bg-brand-950 text-brand-700 dark:text-brand-300 border border-brand-200 dark:border-brand-800/80 mb-1.5">
                    <Sparkles size={10} />
                    <span>{m.topic}</span>
                  </div>
                )}
                <p className="whitespace-pre-line font-normal">{m.text}</p>
                <span
                  className={`block text-[10px] mt-1.5 font-mono ${
                    m.sender === "user" ? "text-slate-300 text-right" : "text-slate-400"
                  }`}
                >
                  {m.timestamp}
                </span>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-slate-400 text-xs py-1">
              <Loader2 size={14} className="animate-spin text-brand-600" />
              <span>Retrieving from Ajay&apos;s Knowledge Base...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Live Speech Recognition & Silence Bar */}
        {isListening && (
          <div className="px-4 py-2.5 bg-gradient-to-r from-rose-50 to-brand-50 dark:from-rose-950/60 dark:to-brand-950/60 border-t border-rose-200/80 dark:border-rose-900/60 flex items-center justify-between gap-3 text-xs animate-in fade-in duration-150">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping shrink-0" />
              <div className="truncate text-slate-800 dark:text-slate-200 text-xs">
                {interimText ? (
                  <>
                    <span className="text-slate-500 dark:text-slate-400 mr-1.5 font-medium">Hearing:</span>
                    <strong className="text-slate-900 dark:text-white font-semibold">&ldquo;{interimText}&rdquo;</strong>
                  </>
                ) : (
                  <span className="italic text-slate-500 dark:text-slate-400">
                    Listening... Speak full question (auto-answers after 2s silence)
                  </span>
                )}
              </div>
            </div>
            <span className="shrink-0 text-[10px] font-mono font-bold bg-white/90 dark:bg-slate-900 text-slate-500 px-2 py-0.5 rounded-full border border-slate-200 dark:border-slate-800">
              2s Pause = Answer
            </span>
          </div>
        )}

        {/* Quick Suggestion Chips */}
        <div className="p-3 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 flex gap-1.5 overflow-x-auto no-scrollbar">
          {QUICK_PROMPTS.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(prompt)}
              className="whitespace-nowrap px-3 py-1.5 rounded-xl text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-brand-50 hover:text-brand-700 dark:hover:bg-brand-950 dark:hover:text-brand-300 transition shrink-0 border border-slate-200/60 dark:border-slate-700"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Controls */}
        <div className="p-3.5 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            {/* Microphone Button */}
            <button
              type="button"
              onClick={toggleListening}
              className={`p-3 rounded-2xl transition-all ${
                isListening
                  ? "bg-rose-500 text-white animate-pulse shadow-md"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-brand-50 hover:text-brand-600 dark:hover:bg-brand-950"
              }`}
              title={isListening ? "Listening... click to answer immediately" : "Speak to Voice AI"}
            >
              {isListening ? <MicOff size={19} /> : <Mic size={19} />}
            </button>

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                isListening
                  ? "Listening... (auto-answers after 2s silence)"
                  : "Ask about tech stack, salary (26-28k), Rexpt, etc..."
              }
              className="flex-1 px-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
            />

            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="p-3 rounded-2xl bg-slate-900 hover:bg-brand-600 text-white dark:bg-white dark:text-slate-900 dark:hover:bg-brand-400 transition-colors disabled:opacity-40"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
