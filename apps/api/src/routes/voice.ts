import { Router } from "express";
import multer from "multer";
import { env } from "../env.js";
import { ok, fail } from "../lib/responses.js";

export const voiceRouter = Router();

// multer: store audio in memory (max 25MB — Groq Whisper limit)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 25 * 1024 * 1024 }
});

/* ─────────────────────────────────────────────────────────────
   POST /api/voice/transcribe
   Receives: multipart/form-data { audio: File (webm/mp4/ogg) }
   Returns:  { transcript: string }
   Uses:     Groq Whisper API
───────────────────────────────────────────────────────────── */
voiceRouter.post("/transcribe", upload.single("audio"), async (req, res) => {
  const file = req.file;

  if (!file || file.size === 0) {
    return fail(res, 400, "No audio file received.", "MISSING_AUDIO");
  }

  if (!env.GROQ_API_KEY) {
    return fail(res, 503, "Groq API key not configured.", "NO_API_KEY");
  }

  try {
    const transcript = await transcribeWithGroq(file.buffer, file.originalname ?? "audio.webm");
    return ok(res, { transcript });
  } catch (error) {
    console.error("[voice/transcribe] Groq Whisper error:", error);
    return fail(res, 500, "Transcription failed.", "TRANSCRIPTION_ERROR");
  }
});

/* ─────────────────────────────────────────────────────────────
   POST /api/voice/speak
   Receives: { text: string }
   Returns:  audio/mpeg stream (proxied from ElevenLabs)
   Falls back to: { fallback: true } if no ElevenLabs key
───────────────────────────────────────────────────────────── */
voiceRouter.post("/speak", async (req, res) => {
  const text = String(req.body?.text ?? "").trim();

  if (!text) {
    return fail(res, 400, "No text provided.", "MISSING_TEXT");
  }

  // If no ElevenLabs key, tell frontend to use browser TTS
  if (!env.ELEVENLABS_API_KEY) {
    return ok(res, { fallback: true, text });
  }

  try {
    const audioBuffer = await synthesizeWithElevenLabs(text, env.ELEVENLABS_VOICE_ID);

    res.set({
      "Content-Type": "audio/mpeg",
      "Content-Length": String(audioBuffer.byteLength),
      "Cache-Control": "no-store"
    });

    res.send(Buffer.from(audioBuffer));
  } catch (error) {
    console.error("[voice/speak] ElevenLabs error:", error);
    // Gracefully fall back to browser TTS
    return ok(res, { fallback: true, text });
  }
});

/* ─────────────────────────────────────────────────────────────
   Groq Whisper transcription
───────────────────────────────────────────────────────────── */
async function transcribeWithGroq(audioBuffer: Buffer, filename: string): Promise<string> {
  // Groq Whisper uses multipart/form-data
  const form = new FormData();

  // Determine MIME type from filename
  const ext = filename.split(".").pop()?.toLowerCase() ?? "webm";
  const mimeMap: Record<string, string> = {
    webm: "audio/webm",
    mp4: "audio/mp4",
    mp3: "audio/mpeg",
    ogg: "audio/ogg",
    wav: "audio/wav",
    m4a: "audio/mp4",
    flac: "audio/flac"
  };
  const mimeType = mimeMap[ext] ?? "audio/webm";

  // Create a Blob from the buffer (use .buffer to get ArrayBuffer)
  const blob = new Blob([audioBuffer.buffer as ArrayBuffer], { type: mimeType });
  form.append("file", blob, filename);
  form.append("model", "whisper-large-v3-turbo");
  form.append("response_format", "json");
  form.append("language", "en");
  form.append("temperature", "0");

  const response = await fetch("https://api.groq.com/openai/v1/audio/transcriptions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.GROQ_API_KEY}`
      // Do NOT set Content-Type — let fetch set multipart boundary automatically
    },
    body: form
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(`Groq Whisper failed (${response.status}): ${errorBody}`);
  }

  const payload = (await response.json()) as { text?: string };
  return payload.text?.trim() ?? "";
}

/* ─────────────────────────────────────────────────────────────
   ElevenLabs TTS synthesis
───────────────────────────────────────────────────────────── */
async function synthesizeWithElevenLabs(text: string, voiceId: string): Promise<ArrayBuffer> {
  const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "xi-api-key": env.ELEVENLABS_API_KEY!
    },
    body: JSON.stringify({
      text,
      model_id: "eleven_turbo_v2_5", // Fastest + high quality
      voice_settings: {
        stability: 0.45,
        similarity_boost: 0.80,
        style: 0.25,
        use_speaker_boost: true
      }
    })
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(`ElevenLabs failed (${response.status}): ${errorBody}`);
  }

  return response.arrayBuffer();
}
