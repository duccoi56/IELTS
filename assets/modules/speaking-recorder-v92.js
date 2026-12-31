/**
 * IELTS Mastery Studio v92.2 — Enhanced Speaking Recorder, Adaptive Fluency Analyzer & Worker STT
 * Features:
 *   1. Voice-grade getUserMedia constraints (echoCancellation, noiseSuppression, autoGainControl, mono)
 *   2. Screen Wake Lock with automatic visibilitychange re-acquisition during recording
 *   3. Real-time Canvas Waveform + Adaptive Noise Floor VAD (handles quiet rooms & noisy cafes)
 *      + Offline Fluency Metrics (Speech Ratio %, Long Pauses > 1.2s, Longest Pause)
 *   4. Playback Review Bar (0.8x / 1.0x / 1.25x speed synced with <audio> + A-B Loop)
 *   5. Dedicated Whisper Web Worker (Whisper Tiny ~40MB / Whisper Base ~75MB) with instant Cancel
 *      + Groq Whisper BYOK settings panel (⚙) + full sync back to AI Grading & IndexedDB History
 */
(function initIeltsSpeakingRecorderV92() {
  'use strict';

  if (window.IeltsSpeakingRecorderV92) return;

  const STT_CFG_KEY = 'ielts_spk_stt_cfg_v92';
  const TRANSFORMERS_CDN = 'https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2';
  const WHISPER_WORKER_URL = './assets/modules/stt-whisper-worker.js';
  const DEFAULT_SILENCE_RMS = 0.018;
  const MIN_ADAPTIVE_RMS = 0.014;
  const MAX_ADAPTIVE_RMS = 0.08;
  const NOISE_FLOOR_MULTIPLIER = 2.4;
  const CLIP_PEAK_THRESHOLD = 0.96;
  const LONG_PAUSE_MS = 1200;

  let sttCfg = loadSttCfg();
  let wakeLockSentinel = null;
  let activeSession = null;
  let lastRecordedBlob = null;
  let lastRecordedId = null;
  let lastDurationSec = 0;
  let whisperWorker = null;
  let whisperWorkerFailed = false;
  let whisperReqSeq = 0;
  let activeTranscribeCancel = null;
  const whisperMainPipelines = new Map();
  let abLoop = { a: null, b: null, active: false };

  function normalizeEngine(eng) {
    if (eng === 'whisper-local') return 'whisper-tiny';
    if (['whisper-tiny', 'whisper-base', 'groq', 'off'].includes(eng)) return eng;
    return 'whisper-tiny';
  }

  function loadSttCfg() {
    try {
      const raw = localStorage.getItem(STT_CFG_KEY);
      if (!raw) return { engine: 'whisper-tiny', groqKey: '' };
      const p = JSON.parse(raw);
      return {
        engine: normalizeEngine(p.engine),
        groqKey: typeof p.groqKey === 'string' ? p.groqKey.trim() : '',
      };
    } catch {
      return { engine: 'whisper-tiny', groqKey: '' };
    }
  }

  function saveSttCfg(next) {
    sttCfg = {
      engine: next && next.engine !== undefined ? normalizeEngine(next.engine) : sttCfg.engine,
      groqKey: next && typeof next.groqKey === 'string' ? next.groqKey.trim() : sttCfg.groqKey,
    };
    try { localStorage.setItem(STT_CFG_KEY, JSON.stringify(sttCfg)); } catch {}
    syncSttSettingsUi();
    return sttCfg;
  }

  function getSelectedWhisperModelId() {
    return sttCfg.engine === 'whisper-base' ? 'Xenova/whisper-base.en' : 'Xenova/whisper-tiny.en';
  }

  // ==================== 1. ENHANCED MIC CONSTRAINTS & WAKE LOCK ====================
  async function acquireVoiceStream() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      throw new Error('getUserMedia unavailable');
    }
    try {
      return await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
          channelCount: 1,
        },
      });
    } catch {
      return await navigator.mediaDevices.getUserMedia({ audio: true });
    }
  }

  async function requestWakeLock() {
    try {
      if (navigator.wakeLock && typeof navigator.wakeLock.request === 'function') {
        wakeLockSentinel = await navigator.wakeLock.request('screen');
      }
    } catch {}
  }

  function releaseWakeLock() {
    if (wakeLockSentinel) {
      try { wakeLockSentinel.release(); } catch {}
      wakeLockSentinel = null;
    }
  }

  // Re-acquire Wake Lock automatically if user switches apps/tabs and returns while recording
  if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && activeSession) {
        requestWakeLock();
      }
    });
  }

  // ==================== 2. ADAPTIVE NOISE FLOOR FLUENCY ANALYZER ====================
  function computeFrameStats(timeDomainFloat) {
    let sumSq = 0;
    let peak = 0;
    for (let i = 0; i < timeDomainFloat.length; i++) {
      const v = timeDomainFloat[i];
      const abs = v < 0 ? -v : v;
      if (abs > peak) peak = abs;
      sumSq += v * v;
    }
    const rms = Math.sqrt(sumSq / Math.max(1, timeDomainFloat.length));
    return { rms, peak };
  }

  function percentile(values, p) {
    if (!values.length) return 0;
    const sorted = values.slice().sort((a, b) => a - b);
    const idx = Math.min(sorted.length - 1, Math.max(0, Math.floor(sorted.length * p)));
    return sorted[idx];
  }

  function createFluencyTracker(startTimeMs = Date.now()) {
    return {
      startTimeMs,
      lastFrameMs: startTimeMs,
      speakingMs: 0,
      silenceMs: 0,
      currentSilenceMs: 0,
      longPauses: 0,
      longestPauseMs: 0,
      inLongPause: false,
      clipFrames: 0,
      hasSpokenOnce: false,
      rmsWindow: [],
      noiseFloor: null,
      adaptiveThreshold: DEFAULT_SILENCE_RMS,
      getThreshold() {
        return this.adaptiveThreshold;
      },
      update(rms, peak, nowMs = Date.now()) {
        const dt = Math.max(0, Math.min(250, nowMs - this.lastFrameMs));
        this.lastFrameMs = nowMs;
        if (peak >= CLIP_PEAK_THRESHOLD) this.clipFrames++;

        this.rmsWindow.push(rms);
        if (this.rmsWindow.length > 120) this.rmsWindow.shift();
        if (this.rmsWindow.length >= 6) {
          const p15 = percentile(this.rmsWindow, 0.15);
          if (this.noiseFloor === null) {
            this.noiseFloor = p15;
          } else if (p15 < this.noiseFloor) {
            this.noiseFloor = this.noiseFloor * 0.5 + p15 * 0.5;
          } else {
            const capped = Math.min(p15, 0.035);
            this.noiseFloor = this.noiseFloor * 0.9 + capped * 0.1;
          }
          this.adaptiveThreshold = Math.max(
            MIN_ADAPTIVE_RMS,
            Math.min(MAX_ADAPTIVE_RMS, this.noiseFloor * NOISE_FLOOR_MULTIPLIER)
          );
        }

        if (rms >= this.adaptiveThreshold) {
          this.hasSpokenOnce = true;
          this.speakingMs += dt;
          if (this.currentSilenceMs > this.longestPauseMs) {
            this.longestPauseMs = this.currentSilenceMs;
          }
          this.currentSilenceMs = 0;
          this.inLongPause = false;
        } else {
          this.silenceMs += dt;
          if (this.hasSpokenOnce) {
            this.currentSilenceMs += dt;
            if (this.currentSilenceMs > this.longestPauseMs) {
              this.longestPauseMs = this.currentSilenceMs;
            }
            if (!this.inLongPause && this.currentSilenceMs >= LONG_PAUSE_MS) {
              this.inLongPause = true;
              this.longPauses++;
            }
          }
        }
      },
      summarize(endMs = Date.now()) {
        const totalMs = Math.max(1, endMs - this.startTimeMs);
        const speechRatioPct = Math.min(100, Math.round((this.speakingMs / totalMs) * 100));
        const longestPauseSec = Number((this.longestPauseMs / 1000).toFixed(1));
        const durationSec = Number((totalMs / 1000).toFixed(1));
        return {
          durationSec,
          speechRatioPct,
          longPauses: this.longPauses,
          longestPauseSec,
          noiseFloor: Number((this.noiseFloor || 0).toFixed(4)),
          adaptiveThreshold: Number(this.adaptiveThreshold.toFixed(4)),
          clippingDetected: this.clipFrames >= 4,
          lowSignalDetected: !this.hasSpokenOnce && totalMs > 2500,
        };
      },
    };
  }

  function setPlaybackSpeedUi(speed) {
    const spd = Number(speed) || 1.0;
    const audioEl = document.getElementById('speakingAudioPlayback');
    if (audioEl) {
      try { audioEl.playbackRate = spd; } catch {}
    }
    const wrap = document.getElementById('v92SpkUpgradeWrap');
    if (wrap && typeof wrap.querySelectorAll === 'function') {
      wrap.querySelectorAll('.v92-spd-btn').forEach((b) => {
        const active = Math.abs((Number(b.getAttribute('data-v92-spd')) || 1.0) - spd) < 0.01;
        b.className = active
          ? 'v92-spd-btn px-2 py-0.5 rounded-md border border-indigo-500 bg-indigo-600 font-bold text-white'
          : 'v92-spd-btn px-2 py-0.5 rounded-md border border-slate-300 bg-white font-bold text-slate-700';
      });
    }
  }

  function resetReviewUi() {
    cancelTranscription();
    lastRecordedBlob = null;
    lastRecordedId = null;
    lastDurationSec = 0;
    abLoop = { a: null, b: null, active: false };
    updateAbLoopButtons();
    setPlaybackSpeedUi(1.0);

    const fluBox = document.getElementById('v92SpkFluencySummary');
    if (fluBox) fluBox.classList.add('hidden');
    const sttBar = document.getElementById('v92SpkReviewBar');
    if (sttBar) sttBar.classList.add('hidden');
    const warnEl = document.getElementById('v92SpkLiveWarn');
    if (warnEl) warnEl.textContent = 'Sẵn sàng phân tích sóng âm & độ trôi chảy';
    const canvas = document.getElementById('v92SpkWaveCanvas');
    if (canvas && typeof canvas.getContext === 'function') {
      try {
        const c = canvas.getContext('2d');
        if (c) c.clearRect(0, 0, canvas.width || 220, canvas.height || 32);
      } catch {}
    }
  }

  function startSession(analyser) {
    stopSession(true);
    resetReviewUi();
    requestWakeLock();
    const tracker = createFluencyTracker(Date.now());
    const buf = analyser ? new Float32Array(analyser.fftSize) : null;
    const waveHistory = new Array(48).fill(0);
    let running = true;

    const canvas = document.getElementById('v92SpkWaveCanvas');
    const ctx2d = canvas && typeof canvas.getContext === 'function' ? canvas.getContext('2d') : null;
    const warnEl = document.getElementById('v92SpkLiveWarn');
    if (warnEl) warnEl.textContent = 'Đang đo sóng âm & nền ồn tự động…';

    const tick = () => {
      if (!running) return;
      if (analyser && buf && typeof analyser.getFloatTimeDomainData === 'function') {
        analyser.getFloatTimeDomainData(buf);
        const { rms, peak } = computeFrameStats(buf);
        tracker.update(rms, peak, Date.now());
        waveHistory.push(Math.min(1, rms * 5.5));
        if (waveHistory.length > 48) waveHistory.shift();

        if (ctx2d && canvas) {
          const w = canvas.width || 240;
          const h = canvas.height || 36;
          ctx2d.clearRect(0, 0, w, h);
          const barW = Math.max(2, Math.floor(w / waveHistory.length) - 1);
          const threshAmp = Math.min(1, tracker.adaptiveThreshold * 5.5);
          for (let i = 0; i < waveHistory.length; i++) {
            const amp = waveHistory[i];
            const bh = Math.max(3, Math.round(amp * (h - 4)));
            const y = Math.round((h - bh) / 2);
            ctx2d.fillStyle = amp > 0.85 ? '#e11d48' : (amp >= threshAmp ? '#4f46e5' : '#cbd5e1');
            ctx2d.fillRect(i * (barW + 1), y, barW, bh);
          }
        }
        if (warnEl) {
          if (peak >= CLIP_PEAK_THRESHOLD) {
            warnEl.textContent = '⚠ Mic hơi rè — đưa điện thoại ra xa 5–10 cm';
          } else if (tracker.currentSilenceMs >= 3000) {
            warnEl.textContent = `⏸ Đang ngập ngừng ${(tracker.currentSilenceMs / 1000).toFixed(1)}s`;
          } else {
            warnEl.textContent = `Nhịp nói tốt • Ngập ngừng >1.2s: ${tracker.longPauses} lần`;
          }
        }
      }
      if (typeof requestAnimationFrame === 'function') requestAnimationFrame(tick);
    };
    if (analyser) tick();

    activeSession = {
      tracker,
      stop() {
        running = false;
        releaseWakeLock();
        return tracker.summarize(Date.now());
      },
    };
  }

  function stopSession(discard = false) {
    releaseWakeLock();
    if (!activeSession) return null;
    const summary = activeSession.stop();
    activeSession = null;
    if (!discard && summary) renderFluencySummary(summary);
    return summary;
  }

  function renderFluencySummary(summary) {
    const box = document.getElementById('v92SpkFluencySummary');
    if (!box) return;
    box.classList.remove('hidden');
    const fluencyTag = summary.longPauses === 0 && summary.speechRatioPct >= 65
      ? 'Mạch nói rất trôi chảy'
      : (summary.longPauses <= 2 ? 'Độ trôi chảy khá tốt' : 'Cần giảm ngập ngừng >1.2s');
    const extraWarn = summary.clippingDetected
      ? ' • ⚠ Có đoạn mic hơi rè'
      : (summary.lowSignalDetected ? ' • ⚠ Âm lượng mic rất nhỏ' : '');
    box.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <span class="font-extrabold text-indigo-900 dark:text-indigo-200">📊 Fluency Offline: ${fluencyTag}${extraWarn}</span>
        <span class="text-slate-600 dark:text-slate-300 font-semibold">
          Nói thực tế: <strong>${summary.speechRatioPct}%</strong> (${summary.durationSec}s) •
          Ngập ngừng &gt;1.2s: <strong>${summary.longPauses}</strong> (dài nhất ${summary.longestPauseSec}s)
        </span>
      </div>
    `;
  }

  // ==================== 3. POST-RECORDING STT (WHISPER WORKER + GROQ BYOK) ====================
  async function decodeBlobTo16kMono(blob) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const OfflineCtx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if (!AudioCtx || !OfflineCtx) throw new Error('Web Audio decoding unavailable');
    const arrBuf = await blob.arrayBuffer();
    const actx = new AudioCtx();
    let decoded;
    try {
      decoded = await actx.decodeAudioData(arrBuf.slice(0));
    } finally {
      try { await actx.close(); } catch {}
    }
    const targetRate = 16000;
    const length = Math.max(1, Math.ceil(decoded.duration * targetRate));
    const offline = new OfflineCtx(1, length, targetRate);
    const src = offline.createBufferSource();
    src.buffer = decoded;
    src.connect(offline.destination);
    src.start(0);
    const rendered = await offline.startRendering();
    return rendered.getChannelData(0);
  }

  async function transcribeWithGroq(blob) {
    if (!sttCfg.groqKey) throw new Error('Chưa nhập Groq API Key (bấm ⚙ để nhập)');
    const ctrl = new AbortController();
    activeTranscribeCancel = () => ctrl.abort();
    const form = new FormData();
    const ext = (blob.type || '').includes('mp4') ? 'm4a' : 'webm';
    form.append('file', blob, `speaking.${ext}`);
    form.append('model', 'whisper-large-v3-turbo');
    form.append('language', 'en');
    form.append('response_format', 'json');
    try {
      const resp = await fetch('https://api.groq.com/openai/v1/audio/transcriptions', {
        method: 'POST',
        headers: { Authorization: `Bearer ${sttCfg.groqKey}` },
        body: form,
        signal: ctrl.signal,
      });
      if (!resp.ok) throw new Error(`Groq Whisper HTTP ${resp.status}`);
      const data = await resp.json();
      return String(data.text || '').trim();
    } catch (err) {
      if (ctrl.signal.aborted) throw new Error('Đã hủy chép lời');
      throw err;
    } finally {
      activeTranscribeCancel = null;
    }
  }

  function runWhisperInWorker(pcm16k, modelId, onProgress) {
    if (whisperWorkerFailed || typeof Worker !== 'function') {
      return Promise.reject(new Error('Whisper worker unavailable'));
    }
    return new Promise((resolve, reject) => {
      let settled = false;
      try {
        if (!whisperWorker) {
          whisperWorker = new Worker(WHISPER_WORKER_URL, { type: 'module' });
        }
      } catch (err) {
        whisperWorkerFailed = true;
        reject(err);
        return;
      }

      const id = ++whisperReqSeq;
      const w = whisperWorker;

      const cleanup = () => {
        w.removeEventListener('message', onMsg);
        w.removeEventListener('error', onErr);
        activeTranscribeCancel = null;
      };

      const onMsg = (ev) => {
        const msg = ev && ev.data ? ev.data : {};
        if (msg.id !== id) return;
        if (msg.type === 'progress') {
          if (onProgress) onProgress(msg.pct);
          return;
        }
        if (settled) return;
        settled = true;
        cleanup();
        if (msg.ok) resolve(String(msg.text || '').trim());
        else reject(new Error(msg.error || 'Whisper worker error'));
      };

      const onErr = () => {
        if (settled) return;
        settled = true;
        cleanup();
        whisperWorkerFailed = true;
        try { w.terminate(); } catch {}
        whisperWorker = null;
        reject(new Error('Whisper worker runtime error'));
      };

      activeTranscribeCancel = () => {
        if (settled) return;
        settled = true;
        cleanup();
        try { w.terminate(); } catch {}
        whisperWorker = null;
        reject(new Error('Đã hủy chép lời'));
      };

      w.addEventListener('message', onMsg);
      w.addEventListener('error', onErr);

      const copy = new Float32Array(pcm16k);
      w.postMessage({ id, type: 'transcribe', modelId, pcm16k: copy }, [copy.buffer]);
    });
  }

  async function transcribeWithWhisperLocal(blob, onProgress) {
    const modelId = getSelectedWhisperModelId();
    if (window.__IELTS_WHISPER_MOCK__) {
      const res = await window.__IELTS_WHISPER_MOCK__(blob, { modelId });
      return String((res && res.text) || res || '').trim();
    }

    const pcm16k = await decodeBlobTo16kMono(blob);

    if (!whisperWorkerFailed && typeof Worker === 'function') {
      try {
        return await runWhisperInWorker(pcm16k, modelId, onProgress);
      } catch (err) {
        if (err && err.message === 'Đã hủy chép lời') throw err;
      }
    }

    let cancelled = false;
    activeTranscribeCancel = () => { cancelled = true; };
    try {
      if (!whisperMainPipelines.has(modelId)) {
        const p = import(TRANSFORMERS_CDN).then((mod) => {
          if (mod.env) {
            mod.env.allowLocalModels = false;
            mod.env.useBrowserCache = true;
          }
          return mod.pipeline('automatic-speech-recognition', modelId, {
            progress_callback: (prog) => {
              if (onProgress && prog && prog.progress != null) onProgress(Math.round(prog.progress));
            },
          });
        }).catch((err) => {
          whisperMainPipelines.delete(modelId);
          throw err;
        });
        whisperMainPipelines.set(modelId, p);
      }
      const transcriber = await whisperMainPipelines.get(modelId);
      if (cancelled) throw new Error('Đã hủy chép lời');
      const out = await transcriber(pcm16k, { chunk_length_s: 30, stride_length_s: 5 });
      if (cancelled) throw new Error('Đã hủy chép lời');
      return String((out && out.text) || '').trim();
    } finally {
      activeTranscribeCancel = null;
    }
  }

  function cancelTranscription() {
    if (typeof activeTranscribeCancel === 'function') {
      activeTranscribeCancel();
      return true;
    }
    return false;
  }

  function applyTranscriptToUi(text, durationSec) {
    const clean = String(text || '').trim();
    if (!clean) return;
    const words = clean.split(/\s+/).filter(Boolean).length;
    const mins = Math.max(0.05, (durationSec || 10) / 60);
    const wpm = Math.round(words / mins);
    const fillers = (clean.match(/\b(um+|uh+|er+|ah+|like|you know|basically|actually)\b/gi) || []).length;

    const metricsBox = document.getElementById('speakingSpeechMetrics');
    if (metricsBox) metricsBox.classList.remove('hidden');
    const wpmEl = document.getElementById('speakingWpmBadge');
    if (wpmEl) wpmEl.textContent = `${wpm} WPM (${words} từ)`;
    const filEl = document.getElementById('speakingFillerBadge');
    if (filEl) filEl.textContent = `${fillers} từ đệm`;
    const trEl = document.getElementById('speakingLiveTranscript');
    if (trEl) trEl.textContent = clean;

    const result = { text: clean, words, wpm, fillers, recordId: lastRecordedId };
    if (typeof window.__onWhisperTranscriptV92 === 'function') {
      try { window.__onWhisperTranscriptV92(result); } catch {}
    }
    return result;
  }

  async function transcribeLastRecording(onStatus) {
    if (!lastRecordedBlob) throw new Error('Chưa có bản ghi âm nào');
    const status = (msg) => { if (onStatus) onStatus(msg); };

    if (sttCfg.engine === 'groq') {
      status('Đang chép lời siêu tốc qua Groq Whisper…');
      const txt = await transcribeWithGroq(lastRecordedBlob);
      return applyTranscriptToUi(txt, lastDurationSec);
    }

    const label = sttCfg.engine === 'whisper-base' ? 'Whisper Base' : 'Whisper Tiny';
    status(`Đang chạy ${label} Offline trên nền (Web Worker)…`);
    const txt = await transcribeWithWhisperLocal(lastRecordedBlob, (pct) => {
      status(`Đang tải model ${label} (${pct}%)…`);
    });
    return applyTranscriptToUi(txt, lastDurationSec);
  }

  function onRecordingComplete(blob, existingTranscript, durationSec, recordId = null) {
    const summary = stopSession(false);
    lastRecordedBlob = blob || null;
    lastRecordedId = recordId;
    lastDurationSec = (summary && summary.durationSec) || durationSec || 10;

    const sttBar = document.getElementById('v92SpkReviewBar');
    if (sttBar) sttBar.classList.remove('hidden');
    abLoop = { a: null, b: null, active: false };
    updateAbLoopButtons();
    setPlaybackSpeedUi(1.0);

    const sttStatus = document.getElementById('v92SpkSttStatus');
    if (sttStatus) {
      sttStatus.textContent = (existingTranscript && existingTranscript.trim())
        ? 'Đã có transcript trực tiếp.'
        : 'Chưa có transcript (iOS/Firefox/Offline) — bấm "Chép lời Whisper" để tạo transcript & tính WPM.';
    }
  }

  // ==================== 4. PLAYBACK REVIEW BAR + STT SETTINGS UI ====================
  function updateAbLoopButtons() {
    const btnA = document.getElementById('v92LoopABtn');
    const btnB = document.getElementById('v92LoopBBtn');
    const btnClr = document.getElementById('v92LoopClearBtn');
    if (btnA) btnA.textContent = abLoop.a !== null ? `A: ${abLoop.a.toFixed(1)}s` : 'Đặt A';
    if (btnB) btnB.textContent = abLoop.b !== null ? `B: ${abLoop.b.toFixed(1)}s` : 'Đặt B';
    if (btnClr) btnClr.classList.toggle('hidden', abLoop.a === null && abLoop.b === null);
  }

  function syncSttSettingsUi() {
    const sel = document.getElementById('v92SpkSttEngineSelect');
    const groqRow = document.getElementById('v92SpkGroqKeyRow');
    const groqInput = document.getElementById('v92SpkGroqKeyInput');
    if (sel && sel.value !== sttCfg.engine) sel.value = sttCfg.engine;
    if (groqRow) groqRow.classList.toggle('hidden', sttCfg.engine !== 'groq');
    if (groqInput && document.activeElement !== groqInput) groqInput.value = sttCfg.groqKey || '';
  }

  function mountRecorderUpgradeUi() {
    const audioEl = document.getElementById('speakingAudioPlayback');
    if (!audioEl || !audioEl.parentNode || document.getElementById('v92SpkUpgradeWrap')) return;

    const wrap = document.createElement('div');
    wrap.id = 'v92SpkUpgradeWrap';
    wrap.className = 'mt-2.5 space-y-2';
    wrap.innerHTML = `
      <div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/70 px-3 py-2 flex items-center justify-between gap-2">
        <canvas id="v92SpkWaveCanvas" width="220" height="32" class="rounded bg-slate-50 dark:bg-slate-800 shrink-0" aria-label="Sóng âm micro trực tiếp"></canvas>
        <span id="v92SpkLiveWarn" class="text-[11px] font-semibold text-slate-600 dark:text-slate-300 text-right truncate">Sẵn sàng phân tích sóng âm &amp; độ trôi chảy</span>
      </div>
      <div id="v92SpkFluencySummary" class="hidden rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/70 dark:bg-indigo-950/40 px-3 py-2"></div>
      <div id="v92SpkReviewBar" class="hidden rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 p-2.5 space-y-2 text-[11px]">
        <div class="flex flex-wrap items-center justify-between gap-1.5">
          <div class="flex items-center gap-1">
            <span class="font-bold text-slate-600 dark:text-slate-300">Tốc độ:</span>
            <button type="button" data-v92-spd="0.8" class="v92-spd-btn px-2 py-0.5 rounded-md border border-slate-300 bg-white font-bold text-slate-700">0.8x</button>
            <button type="button" data-v92-spd="1.0" class="v92-spd-btn px-2 py-0.5 rounded-md border border-indigo-500 bg-indigo-600 font-bold text-white">1.0x</button>
            <button type="button" data-v92-spd="1.25" class="v92-spd-btn px-2 py-0.5 rounded-md border border-slate-300 bg-white font-bold text-slate-700">1.25x</button>
          </div>
          <div class="flex items-center gap-1">
            <span class="font-bold text-slate-600 dark:text-slate-300">Lặp A–B:</span>
            <button type="button" id="v92LoopABtn" class="px-2 py-0.5 rounded-md border border-slate-300 bg-white font-bold text-slate-700">Đặt A</button>
            <button type="button" id="v92LoopBBtn" class="px-2 py-0.5 rounded-md border border-slate-300 bg-white font-bold text-slate-700">Đặt B</button>
            <button type="button" id="v92LoopClearBtn" class="hidden px-2 py-0.5 rounded-md bg-rose-100 text-rose-700 font-bold">Tắt</button>
          </div>
        </div>
        <div class="flex flex-wrap items-center justify-between gap-1.5 pt-1 border-t border-slate-200 dark:border-slate-700">
          <span id="v92SpkSttStatus" class="text-[11px] text-slate-600 dark:text-slate-300 flex-1 min-w-[150px]">Sẵn sàng chép lời Whisper (hỗ trợ iOS &amp; Offline)</span>
          <div class="flex items-center gap-1 shrink-0">
            <button type="button" id="v92SpkSttSettingsBtn" title="Cài đặt model Whisper / Groq API" aria-label="Cài đặt Whisper STT" class="px-2 py-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 font-bold text-[11px]">⚙</button>
            <button type="button" id="v92CancelWhisperSttBtn" class="hidden px-2 py-1 rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-700 font-bold text-[11px]">✕ Hủy</button>
            <button type="button" id="v92RunWhisperSttBtn" class="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px]">📝 Chép lời Whisper</button>
          </div>
        </div>
        <div id="v92SpkSttSettingsPanel" class="hidden pt-2 border-t border-slate-200 dark:border-slate-700 space-y-1.5">
          <div class="flex flex-wrap items-center gap-1.5">
            <label for="v92SpkSttEngineSelect" class="font-bold text-slate-600 dark:text-slate-300 text-[10px]">Model chép lời:</label>
            <select id="v92SpkSttEngineSelect" class="flex-1 min-w-[180px] px-2 py-1 rounded-lg border border-slate-300 bg-white text-slate-800 font-semibold text-[11px]">
              <option value="whisper-tiny">Whisper Tiny Offline (~40 MB — Nhanh)</option>
              <option value="whisper-base">Whisper Base Offline (~75 MB — Chính xác hơn)</option>
              <option value="groq">Groq Whisper API (Siêu tốc — BYOK)</option>
            </select>
          </div>
          <div id="v92SpkGroqKeyRow" class="hidden flex items-center gap-1.5">
            <input id="v92SpkGroqKeyInput" type="password" placeholder="Nhập Groq API Key (gsk_...)" class="flex-1 min-w-0 px-2 py-1 rounded-lg border border-slate-300 bg-white text-slate-800 text-[11px]" />
            <button type="button" id="v92SpkSttSaveBtn" class="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-[10px] shrink-0">Lưu Key</button>
          </div>
        </div>
      </div>
    `;
    audioEl.insertAdjacentElement('afterend', wrap);

    // Playback speed buttons
    wrap.querySelectorAll('.v92-spd-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        setPlaybackSpeedUi(Number(btn.getAttribute('data-v92-spd')) || 1.0);
      });
    });

    // A-B Loop buttons
    const btnA = document.getElementById('v92LoopABtn');
    const btnB = document.getElementById('v92LoopBBtn');
    const btnClr = document.getElementById('v92LoopClearBtn');
    if (btnA) btnA.addEventListener('click', () => {
      abLoop.a = Number(audioEl.currentTime || 0);
      if (abLoop.b !== null && abLoop.b <= abLoop.a) abLoop.b = null;
      abLoop.active = abLoop.a !== null && abLoop.b !== null;
      updateAbLoopButtons();
    });
    if (btnB) btnB.addEventListener('click', () => {
      const t = Number(audioEl.currentTime || 0);
      if (abLoop.a === null) abLoop.a = 0;
      if (t > abLoop.a + 0.2) {
        abLoop.b = t;
        abLoop.active = true;
        audioEl.currentTime = abLoop.a;
        audioEl.play().catch(() => {});
      }
      updateAbLoopButtons();
    });
    if (btnClr) btnClr.addEventListener('click', () => {
      abLoop = { a: null, b: null, active: false };
      updateAbLoopButtons();
    });
    audioEl.addEventListener('timeupdate', () => {
      if (abLoop.active && abLoop.a !== null && abLoop.b !== null && audioEl.currentTime >= abLoop.b) {
        audioEl.currentTime = abLoop.a;
      }
    });

    // Settings drawer wiring
    const settingsBtn = document.getElementById('v92SpkSttSettingsBtn');
    const settingsPanel = document.getElementById('v92SpkSttSettingsPanel');
    const engineSel = document.getElementById('v92SpkSttEngineSelect');
    const groqInput = document.getElementById('v92SpkGroqKeyInput');
    const saveKeyBtn = document.getElementById('v92SpkSttSaveBtn');

    if (settingsBtn && settingsPanel) {
      settingsBtn.addEventListener('click', () => {
        settingsPanel.classList.toggle('hidden');
        syncSttSettingsUi();
      });
    }
    if (engineSel) {
      engineSel.addEventListener('change', () => {
        saveSttCfg({ engine: engineSel.value });
      });
    }
    if (saveKeyBtn && groqInput) {
      saveKeyBtn.addEventListener('click', () => {
        saveSttCfg({ groqKey: groqInput.value.trim() });
        if (typeof window.showToast === 'function') {
          window.showToast(groqInput.value.trim() ? 'Đã lưu Groq API Key.' : 'Đã xóa Groq API Key.', 'success');
        }
      });
    }
    syncSttSettingsUi();

    // Post-recording Whisper STT + Cancel buttons
    const sttBtn = document.getElementById('v92RunWhisperSttBtn');
    const cancelBtn = document.getElementById('v92CancelWhisperSttBtn');
    const sttStatus = document.getElementById('v92SpkSttStatus');
    if (cancelBtn) {
      cancelBtn.addEventListener('click', () => {
        cancelTranscription();
      });
    }
    if (sttBtn) {
      sttBtn.addEventListener('click', async () => {
        sttBtn.disabled = true;
        sttBtn.textContent = 'Đang xử lý…';
        if (cancelBtn) cancelBtn.classList.remove('hidden');
        try {
          const res = await transcribeLastRecording((msg) => {
            if (sttStatus) sttStatus.textContent = msg;
          });
          if (sttStatus) {
            sttStatus.textContent = res && res.words
              ? `✓ Đã chép ${res.words} từ (${res.wpm} WPM, ${res.fillers} từ đệm).`
              : 'Không nhận diện được lời nói rõ trong bản thu.';
          }
        } catch (err) {
          if (sttStatus) sttStatus.textContent = `⚠ ${err && err.message ? err.message : 'Lỗi chép lời — thử lại khi có mạng để tải model 1 lần'}`;
        } finally {
          sttBtn.disabled = false;
          sttBtn.textContent = '📝 Chép lời Whisper';
          if (cancelBtn) cancelBtn.classList.add('hidden');
        }
      });
    }
  }

  window.IeltsSpeakingRecorderV92 = {
    version: 'v92.2',
    acquireVoiceStream,
    startSession,
    stopSession,
    resetReviewUi,
    setPlaybackSpeedUi,
    onRecordingComplete,
    transcribeLastRecording,
    cancelTranscription,
    createFluencyTracker,
    computeFrameStats,
    applyTranscriptToUi,
    getSttConfig: () => ({ ...sttCfg }),
    setSttConfig: saveSttCfg,
    getSelectedWhisperModelId,
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', mountRecorderUpgradeUi, { once: true });
    } else {
      mountRecorderUpgradeUi();
    }
  }
})();
