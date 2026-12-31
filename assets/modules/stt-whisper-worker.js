/**
 * IELTS Mastery Studio v92.1 — Dedicated Web Worker for Offline Whisper STT (Transformers.js)
 * Supports Xenova/whisper-tiny.en (~40 MB) and Xenova/whisper-base.en (~75 MB).
 * Running inference in a dedicated worker keeps the main UI thread responsive and
 * allows instant cancellation via worker.terminate().
 */
'use strict';

const TRANSFORMERS_CDN = 'https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2';
const ALLOWED_MODELS = new Set(['Xenova/whisper-tiny.en', 'Xenova/whisper-base.en']);
const pipelineCache = new Map();

async function getTranscriber(modelId, reqId) {
  const safeModel = ALLOWED_MODELS.has(modelId) ? modelId : 'Xenova/whisper-tiny.en';
  if (!pipelineCache.has(safeModel)) {
    const p = import(TRANSFORMERS_CDN).then((mod) => {
      if (mod.env) {
        mod.env.allowLocalModels = false;
        mod.env.useBrowserCache = true;
      }
      return mod.pipeline('automatic-speech-recognition', safeModel, {
        progress_callback: (prog) => {
          if (prog && prog.progress != null && typeof self !== 'undefined') {
            self.postMessage({ id: reqId, type: 'progress', pct: Math.min(100, Math.round(prog.progress)), modelId: safeModel });
          }
        },
      });
    }).catch((err) => {
      pipelineCache.delete(safeModel);
      throw err;
    });
    pipelineCache.set(safeModel, p);
  }
  return pipelineCache.get(safeModel);
}

if (typeof self !== 'undefined' && typeof self.addEventListener === 'function') {
  self.addEventListener('message', async (ev) => {
    const msg = ev && ev.data ? ev.data : {};
    const { id, type } = msg;
    if (!id) return;

    try {
      if (type === 'transcribe') {
        const modelId = String(msg.modelId || 'Xenova/whisper-tiny.en');
        const pcm16k = msg.pcm16k instanceof Float32Array
          ? msg.pcm16k
          : (msg.pcm16k ? new Float32Array(msg.pcm16k) : null);
        if (!pcm16k || !pcm16k.length) throw new Error('Empty audio PCM buffer');
        const transcriber = await getTranscriber(modelId, id);
        const out = await transcriber(pcm16k, { chunk_length_s: 30, stride_length_s: 5 });
        const text = String((out && out.text) || '').trim();
        self.postMessage({ id, ok: true, text, modelId });
        return;
      }

      throw new Error(`Unknown worker message type: ${type}`);
    } catch (err) {
      self.postMessage({ id, ok: false, error: (err && err.message) ? err.message : 'Whisper worker error' });
    }
  });
}
