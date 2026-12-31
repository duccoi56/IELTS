/**
 * IELTS Mastery Studio v92.1 — Dedicated Web Worker for Piper TTS (WASM)
 * Offloads ONNX/WASM neural speech synthesis off the main UI thread so scrolling,
 * waveform rendering, and tap interactions remain 60fps smooth.
 */
'use strict';

const PIPER_CDN_ESM = 'https://cdn.jsdelivr.net/npm/@mintplex-labs/piper-tts-web@1.0.4/+esm';
let piperModPromise = null;

async function loadPiper() {
  if (!piperModPromise) {
    piperModPromise = import(PIPER_CDN_ESM).catch((err) => {
      piperModPromise = null;
      throw err;
    });
  }
  return piperModPromise;
}

if (typeof self !== 'undefined' && typeof self.addEventListener === 'function') {
  self.addEventListener('message', async (ev) => {
    const msg = ev && ev.data ? ev.data : {};
    const { id, type } = msg;
    if (!id) return;

    try {
      const piper = await loadPiper();
      if (type === 'preload') {
        const voiceId = String(msg.voiceId || 'en_GB-alba-medium');
        if (typeof piper.download === 'function') {
          await piper.download(voiceId, (p) => {
            if (p && p.total) {
              const pct = Math.min(100, Math.round((p.loaded / p.total) * 100));
              self.postMessage({ id, type: 'progress', pct });
            }
          });
        } else if (typeof piper.predict === 'function') {
          await piper.predict({ text: 'Ready.', voiceId });
        }
        self.postMessage({ id, ok: true, voiceId });
        return;
      }

      if (type === 'predict') {
        const text = String(msg.text || '').trim();
        const voiceId = String(msg.voiceId || 'en_GB-alba-medium');
        if (!text) throw new Error('Empty text');
        if (typeof piper.predict !== 'function') throw new Error('Piper predict API unavailable');
        const wavBlob = await piper.predict({ text, voiceId });
        if (!wavBlob || wavBlob.size < 256) throw new Error('Empty Piper WAV output');
        const buffer = await wavBlob.arrayBuffer();
        self.postMessage({ id, ok: true, buffer, mime: wavBlob.type || 'audio/wav', voiceId }, [buffer]);
        return;
      }

      throw new Error(`Unknown worker message type: ${type}`);
    } catch (err) {
      self.postMessage({ id, ok: false, error: (err && err.message) ? err.message : 'Piper worker error' });
    }
  });
}
