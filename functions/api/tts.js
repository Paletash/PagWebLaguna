/**
 * Cloudflare Pages Function — Voz neural humana con Google Gemini TTS (Costo $0)
 * Ruta automática en Cloudflare Pages: POST /api/tts
 *
 * Usa la misma GEMINI_API_KEY ya configurada en Cloudflare Pages.
 * Variables opcionales:
 *   GEMINI_TTS_MODEL      = gemini-3.8-flash-lite-tts (o gemini-3.8-flash-tts)
 *   GEMINI_TTS_VOICE      = Kore (o Aoede, Puck, Zephyr, Leda)
 *   INTERVIEW_ACCESS_CODE = (si está definido, también protege el endpoint de voz)
 */

const MAX_TTS_CHARS = 450;
const MAX_TTS_PER_CLIENT_DAY = 12; // Cubre 2 entrevistas completas + margen
const MAX_TTS_PER_IP_10M = 60;

const JSON_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store",
};

const memoryBuckets = new Map();

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: JSON_HEADERS });
}

async function sha256Hex(text) {
  const data = new TextEncoder().encode(text);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function checkAndIncrementBucket(key, limit, windowSeconds) {
  const nowSec = Math.floor(Date.now() / 1000);
  const windowId = Math.floor(nowSec / windowSeconds);
  const bucketKey = `${key}:${windowId}`;
  const cacheUrl = `https://ratelimit-tts.old-lnd.internal/${encodeURIComponent(bucketKey)}`;

  let count = 0;
  try {
    if (typeof caches !== "undefined" && caches.default) {
      const cached = await caches.default.match(cacheUrl);
      if (cached) {
        const parsed = Number.parseInt(await cached.text(), 10);
        if (Number.isFinite(parsed)) count = parsed;
      }
    }
  } catch {}

  const memCount = memoryBuckets.get(bucketKey) || 0;
  count = Math.max(count, memCount);

  if (count >= limit) {
    return { allowed: false, count };
  }

  const nextCount = count + 1;
  memoryBuckets.set(bucketKey, nextCount);
  if (memoryBuckets.size > 400) {
    const firstKey = memoryBuckets.keys().next().value;
    if (firstKey) memoryBuckets.delete(firstKey);
  }

  try {
    if (typeof caches !== "undefined" && caches.default) {
      const ttl = Math.max(10, (windowId + 1) * windowSeconds - nowSec + 5);
      await caches.default.put(
        cacheUrl,
        new Response(String(nextCount), {
          headers: { "Cache-Control": `public, max-age=${ttl}` },
        })
      );
    }
  } catch {}

  return { allowed: true, count: nextCount };
}

function base64ToUint8Array(base64) {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

/**
 * Envuelve PCM lineal 16-bit mono (24 kHz) en una cabecera WAV RIFF estándar de 44 bytes,
 * compatible nativamente con <audio> en iOS Safari, Android Chrome y navegadores de escritorio.
 */
function wrapPcmAsWav(pcmBytes, sampleRate = 24000, channels = 1, bitsPerSample = 16) {
  const byteRate = (sampleRate * channels * bitsPerSample) / 8;
  const blockAlign = (channels * bitsPerSample) / 8;
  const dataSize = pcmBytes.byteLength;
  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);

  const writeStr = (offset, str) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeStr(0, "RIFF");
  view.setUint32(4, 36 + dataSize, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  view.setUint32(16, 16, true); // Subchunk1Size (PCM)
  view.setUint16(20, 1, true); // AudioFormat = 1 (PCM)
  view.setUint16(22, channels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, byteRate, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, bitsPerSample, true);
  writeStr(36, "data");
  view.setUint32(40, dataSize, true);

  new Uint8Array(buffer, 44).set(pcmBytes);
  return new Uint8Array(buffer);
}

function extractSampleRate(mimeType) {
  const match = String(mimeType || "").match(/rate=(\d+)/i);
  const rate = match ? Number.parseInt(match[1], 10) : 24000;
  return Number.isFinite(rate) && rate >= 8000 && rate <= 48000 ? rate : 24000;
}

async function callGeminiTts({ apiKey, model, voiceName, text }) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const prompt = `Lee exactamente el siguiente texto en español de México con tono profesional, cálido y natural de entrevistador laboral, sin agregar saludos ni comentarios extra:\n\n${text}`;

  const payload = {
    contents: [
      {
        role: "user",
        parts: [{ text: prompt }],
      },
    ],
    generationConfig: {
      responseModalities: ["AUDIO"],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: {
            voiceName,
          },
        },
      },
    },
  };

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(15000),
  });

  const data = await response.json().catch(() => null);
  return { ok: response.ok, status: response.status, data };
}

export async function onRequestOptions() {
  return new Response(null, { status: 204 });
}

export async function onRequestPost(context) {
  const { request, env } = context;

  const apiKey = (env?.GEMINI_API_KEY || "").trim();
  if (!apiKey) {
    return jsonResponse({ error: "API Key no configurada.", code: "MISSING_API_KEY" }, 503);
  }

  // Validar origen (mismo sitio)
  const reqHost = new URL(request.url).host;
  const origin = request.headers.get("origin");
  const secFetchSite = request.headers.get("sec-fetch-site");

  if (!origin) {
    return jsonResponse({ error: "Origen faltante.", code: "MISSING_ORIGIN" }, 403);
  }
  try {
    if (new URL(origin).host !== reqHost) {
      return jsonResponse({ error: "Origen no autorizado.", code: "FORBIDDEN_ORIGIN" }, 403);
    }
  } catch {
    return jsonResponse({ error: "Origen inválido.", code: "INVALID_ORIGIN" }, 400);
  }
  if (secFetchSite && secFetchSite !== "same-origin" && secFetchSite !== "none") {
    return jsonResponse({ error: "Cross-site bloqueado.", code: "CROSS_SITE_BLOCKED" }, 403);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: "JSON inválido.", code: "BAD_JSON" }, 400);
  }

  // Candado opcional de conferencia si está configurado
  const requiredAccessCode = (env?.INTERVIEW_ACCESS_CODE || "").trim();
  if (requiredAccessCode) {
    const providedCode = String(body?.accessCode || "").trim();
    if (!providedCode || providedCode.toLowerCase() !== requiredAccessCode.toLowerCase()) {
      return jsonResponse({ error: "Código de acceso requerido.", code: "ACCESS_CODE_REQUIRED" }, 401);
    }
  }

  const text = String(body?.text || "").replace(/\s+/g, " ").trim();
  if (text.length < 4 || text.length > MAX_TTS_CHARS) {
    return jsonResponse({ error: "Texto fuera de rango para síntesis.", code: "INVALID_TEXT" }, 400);
  }

  const voiceName = (env?.GEMINI_TTS_VOICE || "Kore").trim();

  // 1. Revisar caché gratuita de Cloudflare Edge por hash de texto + voz (0 llamadas a Gemini si ya existe)
  const textHash = await sha256Hex(`${voiceName}::${text}`);
  const audioCacheUrl = `https://tts-audio.old-lnd.internal/v1/${textHash}.wav`;
  try {
    if (typeof caches !== "undefined" && caches.default) {
      const cachedAudio = await caches.default.match(audioCacheUrl);
      if (cachedAudio) {
        const cloned = new Response(cachedAudio.body, cachedAudio);
        cloned.headers.set("X-TTS-Cache", "HIT");
        return cloned;
      }
    }
  } catch {}

  // 2. Rate limiting gratuito (solo aplica cuando hay que llamar a Gemini)
  const clientIp = (request.headers.get("cf-connecting-ip") || "unknown-ip").slice(0, 64);
  const rawClientId = String(body?.clientId || "").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 40);
  const effectiveClientId = rawClientId || `ip_${clientIp}`;

  const clientCheck = await checkAndIncrementBucket(
    `ttsday:${effectiveClientId}`,
    MAX_TTS_PER_CLIENT_DAY,
    86400
  );
  const ipCheck = await checkAndIncrementBucket(`tts10m:${clientIp}`, MAX_TTS_PER_IP_10M, 600);
  if (!clientCheck.allowed || !ipCheck.allowed) {
    return jsonResponse({ error: "Límite temporal de voz neural.", code: "TTS_RATE_LIMITED" }, 429);
  }

  // 3. Llamar a Gemini TTS (capa gratuita con fallback entre modelos)
  const candidateModels = Array.from(
    new Set(
      [
        (env?.GEMINI_TTS_MODEL || "").trim(),
        "gemini-3.8-flash-lite-tts",
        "gemini-3.8-flash-tts",
        "gemini-2.5-flash-preview-tts",
      ].filter(Boolean)
    )
  );

  let audioBytes = null;
  let contentType = "audio/wav";
  let lastStatus = 502;

  for (const model of candidateModels) {
    try {
      const result = await callGeminiTts({ apiKey, model, voiceName, text });
      lastStatus = result.status;

      if (result.ok) {
        const parts = result.data?.candidates?.[0]?.content?.parts || [];
        const audioPart = parts.find((p) => p?.inlineData?.data);
        if (audioPart?.inlineData?.data) {
          const rawMime = String(audioPart.inlineData.mimeType || "audio/L16;codec=pcm;rate=24000");
          const rawBytes = base64ToUint8Array(audioPart.inlineData.data);

          if (/audio\/(wav|mpeg|mp3|ogg|mp4)/i.test(rawMime)) {
            audioBytes = rawBytes;
            contentType = rawMime.split(";")[0];
          } else {
            const sampleRate = extractSampleRate(rawMime);
            audioBytes = wrapPcmAsWav(rawBytes, sampleRate, 1, 16);
            contentType = "audio/wav";
          }
          break;
        }
      }

      if (result.status !== 429 && result.status !== 404 && result.status !== 503) {
        break;
      }
    } catch {
      lastStatus = 504;
    }
  }

  if (!audioBytes) {
    return jsonResponse(
      { error: "Voz neural temporalmente no disponible.", code: "TTS_UNAVAILABLE" },
      lastStatus === 429 ? 429 : 502
    );
  }

  const audioResponse = new Response(audioBytes, {
    status: 200,
    headers: {
      "Content-Type": contentType,
      "Cache-Control": "public, max-age=86400",
      "X-TTS-Cache": "MISS",
    },
  });

  // Guardar en caché edge de Cloudflare por 24 horas (ideal para preguntas iniciales repetidas)
  try {
    if (typeof caches !== "undefined" && caches.default) {
      await caches.default.put(audioCacheUrl, audioResponse.clone());
    }
  } catch {}

  return audioResponse;
}
