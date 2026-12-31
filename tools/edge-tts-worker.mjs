/**
 * IELTS Mastery Studio v92.2 — Cloudflare Worker Edge-TTS Proxy (Free Tier: 100k req/day)
 * Deploy on Cloudflare Workers (Dashboard -> Create Worker -> Paste -> Deploy).
 *
 * Endpoints:
 *   POST /tts  { "text": "Hello", "voice": "en-GB-SoniaNeural", "rate": "+0%" }
 *   GET  /tts?text=Hello&voice=en-GB-SoniaNeural&rate=%2B0%25
 *
 * Optimizations (v92.2):
 *   - Cloudflare Edge Cache (caches.default) using canonical SHA-256 cache key for BOTH GET & POST.
 *   - Optional Origin whitelist via Worker environment variable `ALLOWED_ORIGINS` (defaults to "*").
 *   - Fast-fail on premature WebSocket close (never hangs 10s or caches truncated MP3s).
 *   - XML 1.0 control-character stripping so malformed characters never break SSML.
 */

const TRUSTED_CLIENT_TOKEN = '6A5AA1D4EAFF4E9FB37E23D68491D6F4';
const EDGE_WS_BASE = 'https://speech.platform.bing.com/consumer/speech/synthesize/readaloud/edge/v1';
const CHROMIUM_FULL_VERSION = '130.0.2849.68';
const SEC_MS_GEC_VERSION = `1-${CHROMIUM_FULL_VERSION}`;
const WIN_EPOCH_OFFSET = 11644473600; // Seconds between 1601-01-01 and 1970-01-01

const ALLOWED_VOICES = new Set([
  'en-GB-SoniaNeural', 'en-GB-RyanNeural', 'en-GB-LibbyNeural', 'en-GB-ThomasNeural', 'en-GB-MaisieNeural',
  'en-US-JennyNeural', 'en-US-GuyNeural', 'en-US-AriaNeural', 'en-US-ChristopherNeural', 'en-US-MichelleNeural',
  'en-AU-NatashaNeural', 'en-AU-WilliamNeural', 'en-AU-AnnetteNeural', 'en-AU-DarrenNeural',
]);

function resolveCors(request, env) {
  const raw = env && typeof env.ALLOWED_ORIGINS === 'string' ? env.ALLOWED_ORIGINS.trim() : '';
  const origin = request.headers.get('Origin') || '';
  if (!raw || raw === '*') {
    return {
      allowed: true,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      },
    };
  }
  const list = raw.split(',').map((s) => s.trim().replace(/\/+$/, '')).filter(Boolean);
  const normOrigin = origin.replace(/\/+$/, '');
  const allowed = !origin || list.includes(normOrigin);
  return {
    allowed,
    headers: {
      'Access-Control-Allow-Origin': allowed && normOrigin ? normOrigin : list[0],
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      Vary: 'Origin',
    },
  };
}

function escapeXml(str) {
  return String(str || '')
    // Strip illegal XML 1.0 control characters before escaping
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, ' ')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function sanitizeRate(rate) {
  const m = String(rate || '+0%').trim().match(/^([+-]?\d{1,2})%$/);
  if (!m) return '+0%';
  const n = Math.max(-50, Math.min(50, parseInt(m[1], 10)));
  return (n >= 0 ? '+' : '') + n + '%';
}

function randomHex32() {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

async function sha256Hex(str) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
}

async function generateSecMsGec() {
  // Windows file-time ticks rounded down to nearest 5 minutes (300s)
  let ticks = Math.floor(Date.now() / 1000) + WIN_EPOCH_OFFSET;
  ticks -= ticks % 300;
  ticks *= 1e7;
  const payload = `${Math.floor(ticks)}${TRUSTED_CLIENT_TOKEN}`;
  return (await sha256Hex(payload)).toUpperCase();
}

function concatUint8Arrays(chunks) {
  const total = chunks.reduce((s, c) => s + c.byteLength, 0);
  const out = new Uint8Array(total);
  let offset = 0;
  for (const c of chunks) {
    out.set(c, offset);
    offset += c.byteLength;
  }
  return out;
}

async function synthesizeEdgeMp3(text, voice, rate) {
  const reqId = randomHex32();
  const secMsGec = await generateSecMsGec();
  const wsUrl = `${EDGE_WS_BASE}?TrustedClientToken=${TRUSTED_CLIENT_TOKEN}&Sec-MS-GEC=${secMsGec}&Sec-MS-GEC-Version=${SEC_MS_GEC_VERSION}&ConnectionId=${reqId}`;

  const resp = await fetch(wsUrl, {
    headers: {
      Upgrade: 'websocket',
      Origin: 'chrome-extension://jdiccldimpdaibmpdkjnbmckianbfold',
      'User-Agent': `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${CHROMIUM_FULL_VERSION} Safari/537.36 Edg/${CHROMIUM_FULL_VERSION}`,
    },
  });

  const ws = resp.webSocket;
  if (!ws) throw new Error(`Edge WebSocket upgrade failed (HTTP ${resp.status})`);
  ws.accept();

  const audioChunks = [];
  const ssml = `<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='en-US'><voice name='${voice}'><prosody pitch='+0Hz' rate='${rate}' volume='+0%'>${escapeXml(text)}</prosody></voice></speak>`;

  return new Promise((resolve, reject) => {
    let settled = false;
    const finishOk = (data) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      try { ws.close(); } catch {}
      resolve(data);
    };
    const finishErr = (msg) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      try { ws.close(); } catch {}
      reject(new Error(msg));
    };

    const timer = setTimeout(() => finishErr('Edge-TTS synthesis timeout'), 10000);

    ws.addEventListener('message', (ev) => {
      if (settled) return;
      if (typeof ev.data === 'string') {
        if (ev.data.includes('Path:turn.end')) {
          finishOk(concatUint8Arrays(audioChunks));
        }
      } else {
        const buf = new Uint8Array(ev.data);
        if (buf.byteLength < 2) return;
        const headerLen = (buf[0] << 8) | buf[1];
        const audioStart = 2 + headerLen;
        if (audioStart < buf.byteLength) {
          audioChunks.push(buf.subarray(audioStart));
        }
      }
    });

    ws.addEventListener('error', () => finishErr('Edge-TTS WebSocket error'));
    ws.addEventListener('close', () => finishErr('Edge-TTS WebSocket closed before turn.end'));

    const configMsg =
      `Content-Type:application/json; charset=utf-8\r\nPath:speech.config\r\n\r\n` +
      JSON.stringify({
        context: {
          synthesis: {
            audio: {
              metadataoptions: { sentenceBoundaryEnabled: 'false', wordBoundaryEnabled: 'false' },
              outputFormat: 'audio-24khz-48kbitrate-mono-mp3',
            },
          },
        },
      });
    const ssmlMsg =
      `X-RequestId:${reqId}\r\nContent-Type:application/ssml+xml\r\nPath:ssml\r\n\r\n${ssml}`;

    ws.send(configMsg);
    ws.send(ssmlMsg);
  });
}

export default {
  async fetch(request, env, ctx) {
    const cors = resolveCors(request, env);
    if (!cors.allowed) {
      return new Response('Forbidden Origin', { status: 403, headers: cors.headers });
    }
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: cors.headers });
    }

    let text = '';
    let voice = 'en-GB-SoniaNeural';
    let rate = '+0%';

    try {
      if (request.method === 'POST') {
        const body = await request.json();
        text = String(body.text || '').trim();
        voice = String(body.voice || voice).trim();
        rate = sanitizeRate(body.rate);
      } else if (request.method === 'GET') {
        const u = new URL(request.url);
        text = String(u.searchParams.get('text') || '').trim();
        voice = String(u.searchParams.get('voice') || voice).trim();
        rate = sanitizeRate(u.searchParams.get('rate'));
      } else {
        return new Response('Method Not Allowed', { status: 405, headers: cors.headers });
      }
    } catch {
      return new Response('Invalid JSON body', { status: 400, headers: cors.headers });
    }

    if (!text) return new Response('Missing text', { status: 400, headers: cors.headers });
    if (text.length > 1500) text = text.slice(0, 1500);
    if (!ALLOWED_VOICES.has(voice)) voice = 'en-GB-SoniaNeural';

    // Canonical Edge Cache key (works identically for both GET and POST requests)
    const edgeCache = (typeof caches !== 'undefined' && caches.default) ? caches.default : null;
    let cacheKeyReq = null;
    if (edgeCache) {
      const hash = await sha256Hex(`${voice}|${rate}|${text}`);
      cacheKeyReq = new Request(`https://edge-tts-cache.internal/v1/${hash}.mp3`, { method: 'GET' });
      try {
        const cachedResp = await edgeCache.match(cacheKeyReq);
        if (cachedResp) {
          const hitHeaders = new Headers(cachedResp.headers);
          Object.entries(cors.headers).forEach(([k, v]) => hitHeaders.set(k, v));
          hitHeaders.set('X-TTS-Cache', 'HIT');
          return new Response(cachedResp.body, { status: 200, headers: hitHeaders });
        }
      } catch {}
    }

    try {
      const mp3 = await synthesizeEdgeMp3(text, voice, rate);
      if (!mp3.byteLength) throw new Error('Empty MP3 stream');

      const baseHeaders = {
        'Content-Type': 'audio/mpeg',
        'Cache-Control': 'public, max-age=604800, immutable',
        'X-TTS-Cache': 'MISS',
      };

      if (edgeCache && cacheKeyReq) {
        const toCache = new Response(mp3, { status: 200, headers: baseHeaders });
        const putPromise = edgeCache.put(cacheKeyReq, toCache).catch(() => {});
        if (ctx && typeof ctx.waitUntil === 'function') {
          ctx.waitUntil(putPromise);
        } else {
          await putPromise;
        }
      }

      return new Response(mp3, {
        status: 200,
        headers: { ...baseHeaders, ...cors.headers },
      });
    } catch (err) {
      return new Response(JSON.stringify({ error: err.message || 'TTS error' }), {
        status: 502,
        headers: { ...cors.headers, 'Content-Type': 'application/json' },
      });
    }
  },
};
