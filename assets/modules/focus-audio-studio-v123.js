/**
 * IELTS Mastery Studio v123.0 — Studio Soundscape Engine v2 + Header Quick Focus Audio Dock
 *   1. 7-Layer Stereo 3D Offline Web Audio Engine (Rain, Brown, Lo-fi Rhodes+Vinyl, Night Library,
 *      Pine Wind, Warm Fireplace, Binaural Beats Alpha 10Hz / Gamma 40Hz) with seamless crossfade loops
 *   2. Master DSP Bus: Master Volume, Warmth Tilt EQ, smooth 120ms gain ramping, real-time AnalyserNode
 *   3. Smart Auto-Ducking: automatically dips Focus music to 18% when Vocab TTS / Speaking / Listening plays
 *   4. Header Quick Focus Audio Pill (live 3-bar EQ + 1-tap toggle) & Quick Audio Popover (Light/Dark/iPhone)
 *   5. Seamless Focus Room Modal Upgrade (Visualizer + 7 Layers + 6 Presets + Custom Saved Mix)
 */
(function initFocusAudioStudioV123() {
  'use strict';

  const STORAGE_KEY = 'ielts_focus_studio_v123';

  const LAYERS_META = [
    { key: 'rain',      icon: '🌧️', label: 'Mưa đêm Stereo',        quick: true  },
    { key: 'lofi',      icon: '🎹', label: 'Lo-fi Rhodes & Đĩa than', quick: true  },
    { key: 'fireplace', icon: '🔥', label: 'Lò sưởi ấm tách tách',   quick: true  },
    { key: 'binaural',  icon: '🧠', label: 'Sóng não tập trung',     quick: true  },
    { key: 'brown',     icon: '🌊', label: 'Brown Noise sâu',        quick: false },
    { key: 'library',   icon: '🏛️', label: 'Thư viện đêm yên tĩnh',  quick: false },
    { key: 'wind',      icon: '🌲', label: 'Gió rừng thông 3D',      quick: false }
  ];

  const PRESETS = {
    tokyo_rain: {
      id: 'tokyo_rain', icon: '🌧️', label: 'Mưa Tokyo', fullLabel: 'Mưa Tokyo & Lo-fi',
      headerScene: 'tokyo_rain',
      mix: { rain: 0.55, lofi: 0.45, brown: 0.15 }
    },
    oxford_night: {
      id: 'oxford_night', icon: '🏛️', label: 'Thư viện Đêm', fullLabel: 'Thư viện Đêm Oxford',
      headerScene: 'night_library',
      mix: { library: 0.58, fireplace: 0.35, rain: 0.15 }
    },
    writing_hearth: {
      id: 'writing_hearth', icon: '🔥', label: 'Lò Sưởi', fullLabel: 'Lò Sưởi Writing',
      headerScene: 'oxford_sunset',
      mix: { fireplace: 0.62, lofi: 0.42, brown: 0.18 }
    },
    deep_reading: {
      id: 'deep_reading', icon: '🧠', label: 'Deep Alpha', fullLabel: 'Deep Reading Alpha',
      headerScene: null,
      mix: { brown: 0.48, binaural: 0.36, library: 0.22 }
    },
    cafe_rain: {
      id: 'cafe_rain', icon: '☕', label: 'Cà Phê Mưa', fullLabel: 'Quán Cà Phê Mưa',
      headerScene: 'tokyo_rain',
      mix: { rain: 0.50, lofi: 0.52, library: 0.20 }
    },
    forest_calm: {
      id: 'forest_calm', icon: '🌲', label: 'Rừng Thông', fullLabel: 'Rừng Thông Sáng',
      headerScene: 'morning_sun',
      mix: { wind: 0.56, rain: 0.18, binaural: 0.20 }
    }
  };

  // Warm Jazz 7th/9th Rhodes chord voicings (Hz)
  const RHODES_CHORDS = [
    [174.61, 220.00, 261.63, 329.63, 392.00], // Fmaj9
    [164.81, 196.00, 246.94, 293.66, 369.99], // Em9
    [146.83, 174.61, 220.00, 261.63, 329.63], // Dm9
    [130.81, 164.81, 196.00, 246.94, 293.66]  // Cmaj9
  ];

  function loadSaved() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  const saved = loadSaved();
  const state = {
    masterVol: Number.isFinite(Number(saved.masterVol)) ? Number(saved.masterVol) : 0.78,
    warmth: Number.isFinite(Number(saved.warmth)) ? Number(saved.warmth) : -2.5, // dB highshelf (-8 warm .. +4 bright)
    autoDuck: saved.autoDuck !== false,
    syncHeader: saved.syncHeader === true,
    binauralHz: saved.binauralHz === 40 ? 40 : 10, // 10Hz Alpha or 40Hz Gamma
    activePreset: saved.activePreset || null,
    customMix: (saved.customMix && typeof saved.customMix === 'object') ? saved.customMix : null,
    muted: false,
    ducked: false,
    lastMixBeforeMute: null,
    ctx: null,
    masterGain: null,
    warmthFilter: null,
    duckGain: null,
    analyser: null,
    reverbNode: null,
    layers: {}
  };

  LAYERS_META.forEach(m => {
    state.layers[m.key] = { vol: 0, gain: null, nodes: [], timer: null, step: 0 };
  });

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        masterVol: state.masterVol,
        warmth: state.warmth,
        autoDuck: state.autoDuck,
        syncHeader: state.syncHeader,
        binauralHz: state.binauralHz,
        activePreset: state.activePreset,
        customMix: state.customMix
      }));
    } catch {}
  }

  // ==================== 1. MASTER DSP BUS & SEAMLESS STEREO ENGINE ====================
  function ensureBus() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!state.ctx) {
      state.ctx = window.__IeltsSharedAudioCtx || (window.__IeltsSharedAudioCtx = new Ctx());
    }
    if (state.ctx.state === 'suspended') {
      state.ctx.resume().catch(() => {});
    }
    if (!state.masterGain) {
      const ctx = state.ctx;
      const master = ctx.createGain();
      master.gain.value = state.muted ? 0.0001 : state.masterVol;

      const warmth = ctx.createBiquadFilter();
      warmth.type = 'highshelf';
      warmth.frequency.value = 2600;
      warmth.gain.value = state.warmth;

      const duck = ctx.createGain();
      duck.gain.value = state.ducked ? 0.18 : 1.0;

      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      analyser.smoothingTimeConstant = 0.82;

      master.connect(warmth);
      warmth.connect(duck);
      duck.connect(analyser);
      analyser.connect(ctx.destination);

      state.masterGain = master;
      state.warmthFilter = warmth;
      state.duckGain = duck;
      state.analyser = analyser;

      // Synthetic warm room impulse response for Rhodes Piano
      try {
        const irLen = Math.floor(ctx.sampleRate * 1.4);
        const ir = ctx.createBuffer(2, irLen, ctx.sampleRate);
        for (let ch = 0; ch < 2; ch++) {
          const d = ir.getChannelData(ch);
          for (let i = 0; i < irLen; i++) {
            const decay = Math.pow(1 - i / irLen, 2.8);
            d[i] = (Math.random() * 2 - 1) * decay * 0.35;
          }
        }
        const conv = ctx.createConvolver();
        conv.buffer = ir;
        const revGain = ctx.createGain();
        revGain.gain.value = 0.28;
        conv.connect(revGain);
        revGain.connect(master);
        state.reverbNode = conv;
      } catch {}
    }
    return state.ctx;
  }

  function rampGain(param, target, sec = 0.12) {
    if (!param || !state.ctx) return;
    const now = state.ctx.currentTime;
    try {
      param.cancelScheduledValues(now);
      param.setValueAtTime(Math.max(0.0001, param.value), now);
      param.linearRampToValueAtTime(Math.max(0.0001, target), now + sec);
    } catch {
      param.value = target;
    }
  }

  // Build seamless crossfaded stereo noise buffer (zero audible loop seam!)
  function createSeamlessNoiseBuffer(ctx, durationSec, generatorFn) {
    const sr = ctx.sampleRate;
    const len = Math.floor(sr * durationSec);
    const fadeSamples = Math.floor(sr * 0.35);
    const buf = ctx.createBuffer(2, len, sr);
    for (let ch = 0; ch < 2; ch++) {
      const raw = new Float32Array(len + fadeSamples);
      generatorFn(raw, ch);
      const out = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) out[i] = raw[i];
      // Equal-power crossfade tail into head
      for (let i = 0; i < fadeSamples; i++) {
        const t = i / fadeSamples;
        out[i] = raw[i] * t + raw[len + i] * (1 - t);
      }
    }
    return buf;
  }

  function stopLayer(key) {
    const layer = state.layers[key];
    if (!layer) return;
    if (layer.timer) { clearInterval(layer.timer); layer.timer = null; }
    layer.nodes.forEach(n => {
      try { if (typeof n.stop === 'function') n.stop(); } catch {}
      try { if (typeof n.disconnect === 'function') n.disconnect(); } catch {}
    });
    layer.nodes = [];
    layer.gain = null;
  }

  function startLayer(key, volFloat) {
    const ctx = ensureBus();
    if (!ctx || !state.masterGain) return;
    const layer = state.layers[key];
    stopLayer(key);

    const g = ctx.createGain();
    g.gain.value = 0.0001;
    g.connect(state.masterGain);
    layer.gain = g;
    layer.nodes.push(g);

    const targetGain = Math.max(0.0001, volFloat * 0.52);

    if (key === 'rain') {
      const buf = createSeamlessNoiseBuffer(ctx, 5.0, (arr) => {
        let b0 = 0, b1 = 0;
        for (let i = 0; i < arr.length; i++) {
          const w = Math.random() * 2 - 1;
          b0 = b0 * 0.88 + w * 0.12;
          b1 = b1 * 0.65 + w * 0.35;
          arr[i] = (b0 * 0.72 + b1 * 0.28) * 0.85;
        }
      });
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 1150;
      bp.Q.value = 0.55;
      const lfo = ctx.createOscillator();
      const lfoG = ctx.createGain();
      lfo.frequency.value = 0.11;
      lfoG.gain.value = 160;
      lfo.connect(lfoG);
      lfoG.connect(bp.frequency);
      src.connect(bp);
      bp.connect(g);
      src.start();
      lfo.start();
      layer.nodes.push(src, bp, lfo, lfoG);
    } else if (key === 'brown') {
      const buf = createSeamlessNoiseBuffer(ctx, 5.0, (arr) => {
        let last = 0;
        for (let i = 0; i < arr.length; i++) {
          const w = Math.random() * 2 - 1;
          last = (last + 0.02 * w) / 1.02;
          arr[i] = last * 3.1;
        }
      });
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 280;
      src.connect(lp);
      lp.connect(g);
      src.start();
      layer.nodes.push(src, lp);
    } else if (key === 'library') {
      const buf = createSeamlessNoiseBuffer(ctx, 6.0, (arr) => {
        let b0 = 0, b1 = 0, b2 = 0;
        for (let i = 0; i < arr.length; i++) {
          const w = Math.random() * 2 - 1;
          b0 = 0.997 * b0 + w * 0.029;
          b1 = 0.985 * b1 + w * 0.032;
          b2 = 0.950 * b2 + w * 0.048;
          arr[i] = (b0 + b1 + b2 + w * 0.012) * 0.52;
        }
      });
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 390;
      src.connect(lp);
      lp.connect(g);
      src.start();
      layer.nodes.push(src, lp);
    } else if (key === 'wind') {
      const buf = createSeamlessNoiseBuffer(ctx, 6.0, (arr) => {
        let b0 = 0, b1 = 0;
        for (let i = 0; i < arr.length; i++) {
          const w = Math.random() * 2 - 1;
          b0 = 0.992 * b0 + w * 0.04;
          b1 = 0.960 * b1 + w * 0.05;
          arr[i] = (b0 + b1) * 0.7;
        }
      });
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 480;
      bp.Q.value = 1.8;
      const lfo = ctx.createOscillator();
      const lfoG = ctx.createGain();
      lfo.frequency.value = 0.13;
      lfoG.gain.value = 220;
      lfo.connect(lfoG);
      lfoG.connect(bp.frequency);
      src.connect(bp);
      bp.connect(g);
      src.start();
      lfo.start();
      layer.nodes.push(src, bp, lfo, lfoG);
    } else if (key === 'fireplace') {
      // Warm hearth rumble + organic crackling ember sparks
      const rumbleBuf = createSeamlessNoiseBuffer(ctx, 5.0, (arr) => {
        let last = 0;
        for (let i = 0; i < arr.length; i++) {
          const w = Math.random() * 2 - 1;
          last = (last + 0.03 * w) / 1.03;
          arr[i] = last * 2.6;
        }
      });
      const rSrc = ctx.createBufferSource();
      rSrc.buffer = rumbleBuf;
      rSrc.loop = true;
      const rLp = ctx.createBiquadFilter();
      rLp.type = 'lowpass';
      rLp.frequency.value = 190;
      const rGain = ctx.createGain();
      rGain.gain.value = 0.72;
      rSrc.connect(rLp);
      rLp.connect(rGain);
      rGain.connect(g);
      rSrc.start();

      const crackleBuf = createSeamlessNoiseBuffer(ctx, 4.0, (arr) => {
        for (let i = 0; i < arr.length; i++) {
          const r = Math.random();
          if (r < 0.00055) arr[i] = (Math.random() * 2 - 1) * 0.9;
          else if (r < 0.0022) arr[i] = (Math.random() * 2 - 1) * 0.25;
          else arr[i] = 0;
        }
      });
      const cSrc = ctx.createBufferSource();
      cSrc.buffer = crackleBuf;
      cSrc.loop = true;
      const cBp = ctx.createBiquadFilter();
      cBp.type = 'bandpass';
      cBp.frequency.value = 2100;
      cBp.Q.value = 0.9;
      const cGain = ctx.createGain();
      cGain.gain.value = 0.55;
      cSrc.connect(cBp);
      cBp.connect(cGain);
      cGain.connect(g);
      cSrc.start();
      layer.nodes.push(rSrc, rLp, rGain, cSrc, cBp, cGain);
    } else if (key === 'binaural') {
      // Pure stereo binaural carrier: 200Hz Left, (200 + 10Hz Alpha or 40Hz Gamma) Right
      const merger = ctx.createChannelMerger(2);
      const oscL = ctx.createOscillator();
      const oscR = ctx.createOscillator();
      const gL = ctx.createGain();
      const gR = ctx.createGain();
      oscL.type = 'sine';
      oscR.type = 'sine';
      oscL.frequency.value = 200;
      oscR.frequency.value = 200 + state.binauralHz;
      gL.gain.value = 0.22;
      gR.gain.value = 0.22;
      oscL.connect(gL);
      oscR.connect(gR);
      gL.connect(merger, 0, 0);
      gR.connect(merger, 0, 1);
      merger.connect(g);
      oscL.start();
      oscR.start();
      layer.nodes.push(oscL, oscR, gL, gR, merger);
    } else if (key === 'lofi') {
      // Warm Rhodes Electric Piano with ADSR envelopes, tape flutter, room reverb & vinyl crackle
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 780;
      lp.Q.value = 0.7;
      lp.connect(g);
      if (state.reverbNode) lp.connect(state.reverbNode);

      // Subtle vinyl crackle bed
      const vBuf = createSeamlessNoiseBuffer(ctx, 4.0, (arr) => {
        for (let i = 0; i < arr.length; i++) {
          arr[i] = Math.random() < 0.0007 ? (Math.random() * 2 - 1) * 0.45 : (Math.random() * 2 - 1) * 0.006;
        }
      });
      const vSrc = ctx.createBufferSource();
      vSrc.buffer = vBuf;
      vSrc.loop = true;
      const vGain = ctx.createGain();
      vGain.gain.value = 0.22;
      vSrc.connect(vGain);
      vGain.connect(g);
      vSrc.start();
      layer.nodes.push(lp, vSrc, vGain);

      const triggerChord = () => {
        if (!state.ctx || !layer.gain) return;
        const chord = RHODES_CHORDS[layer.step % RHODES_CHORDS.length];
        layer.step++;
        const now = state.ctx.currentTime;
        chord.forEach((freq, idx) => {
          const t0 = now + idx * 0.035; // gentle human strum
          const osc = state.ctx.createOscillator();
          const bell = state.ctx.createOscillator();
          const ng = state.ctx.createGain();
          osc.type = 'sine';
          bell.type = 'triangle';
          // Subtle tape detune
          const detune = (Math.random() - 0.5) * 6;
          osc.frequency.setValueAtTime(freq, t0);
          osc.detune.setValueAtTime(detune, t0);
          bell.frequency.setValueAtTime(freq * 2, t0);
          bell.detune.setValueAtTime(detune, t0);

          const bellG = state.ctx.createGain();
          bellG.gain.setValueAtTime(0.06, t0);
          bellG.gain.exponentialRampToValueAtTime(0.001, t0 + 0.65);

          ng.gain.setValueAtTime(0.0005, t0);
          ng.gain.linearRampToValueAtTime(0.13, t0 + 0.08);
          ng.gain.exponentialRampToValueAtTime(0.045, t0 + 1.8);
          ng.gain.exponentialRampToValueAtTime(0.0005, t0 + 4.3);

          osc.connect(ng);
          bell.connect(bellG);
          bellG.connect(ng);
          ng.connect(lp);
          osc.start(t0);
          bell.start(t0);
          osc.stop(t0 + 4.4);
          bell.stop(t0 + 0.7);
        });
      };
      triggerChord();
      layer.timer = setInterval(triggerChord, 4500);
    }

    rampGain(g.gain, targetGain, 0.16);
  }

  function setLayerVolume(key, volFloat) {
    const layer = state.layers[key];
    if (!layer) return;
    const v = Math.max(0, Math.min(1, Number(volFloat) || 0));
    layer.vol = v;
    if (v <= 0.01) {
      if (layer.gain && state.ctx) {
        rampGain(layer.gain.gain, 0.0001, 0.1);
        setTimeout(() => { if (layer.vol <= 0.01) stopLayer(key); }, 120);
      } else {
        stopLayer(key);
      }
    } else {
      if (state.muted) {
        state.muted = false;
        if (state.masterGain) rampGain(state.masterGain.gain, state.masterVol, 0.12);
      }
      if (layer.gain) {
        rampGain(layer.gain.gain, v * 0.52, 0.1);
      } else {
        try { startLayer(key, v); } catch {}
      }
    }
    syncAllUI();
  }

  function stopAll() {
    LAYERS_META.forEach(m => {
      state.layers[m.key].vol = 0;
      stopLayer(m.key);
    });
    state.activePreset = null;
    persist();
    syncAllUI();
  }

  function applyPreset(presetId) {
    const p = PRESETS[presetId];
    if (!p) return;
    // Stop old v96 engine layers if any were running
    if (window.IeltsGenZRoleplayV96 && typeof window.IeltsGenZRoleplayV96.stopAllAmbient === 'function') {
      try { window.IeltsGenZRoleplayV96.stopAllAmbient(); } catch {}
    }
    LAYERS_META.forEach(m => {
      const target = (p.mix && p.mix[m.key]) ? p.mix[m.key] : 0;
      setLayerVolume(m.key, target);
    });
    state.activePreset = presetId;
    state.muted = false;
    if (state.masterGain) rampGain(state.masterGain.gain, state.masterVol, 0.14);
    if (state.syncHeader && p.headerScene && window.IeltsHeaderCinemaV122 && typeof window.IeltsHeaderCinemaV122.setHeaderScene === 'function') {
      try { window.IeltsHeaderCinemaV122.setHeaderScene(p.headerScene); } catch {}
    }
    persist();
    syncAllUI();
  }

  function saveCustomMix() {
    const mix = {};
    let any = false;
    LAYERS_META.forEach(m => {
      if (state.layers[m.key].vol > 0.01) {
        mix[m.key] = Math.round(state.layers[m.key].vol * 100) / 100;
        any = true;
      }
    });
    if (!any) {
      if (typeof window.showToast === 'function') window.showToast('Hãy kéo ít nhất 1 lớp âm thanh trước khi lưu Mix.', 'warn');
      return false;
    }
    state.customMix = mix;
    state.activePreset = 'custom';
    persist();
    syncAllUI();
    if (typeof window.showToast === 'function') window.showToast('⭐ Đã lưu Mix âm thanh cá nhân của bạn!', 'success');
    return true;
  }

  function applyCustomMix() {
    if (!state.customMix) return;
    LAYERS_META.forEach(m => {
      setLayerVolume(m.key, state.customMix[m.key] || 0);
    });
    state.activePreset = 'custom';
    persist();
    syncAllUI();
  }

  function setMasterVolume(volFloat) {
    state.masterVol = Math.max(0.05, Math.min(1, Number(volFloat) || 0.78));
    if (state.masterGain && !state.muted) {
      rampGain(state.masterGain.gain, state.masterVol, 0.1);
    }
    persist();
    syncAllUI();
  }

  function setWarmth(db) {
    state.warmth = Math.max(-8, Math.min(4, Number(db) || -2.5));
    if (state.warmthFilter && state.ctx) {
      state.warmthFilter.gain.setTargetAtTime(state.warmth, state.ctx.currentTime, 0.08);
    }
    persist();
  }

  function setBinauralHz(hz) {
    state.binauralHz = hz === 40 ? 40 : 10;
    if (state.layers.binaural.vol > 0.01) {
      startLayer('binaural', state.layers.binaural.vol);
    }
    persist();
    syncAllUI();
  }

  function isPlaying() {
    if (state.muted) return false;
    return LAYERS_META.some(m => state.layers[m.key].vol > 0.01);
  }

  function toggleQuickPlayPause() {
    if (isPlaying()) {
      // Save current mix and mute smoothly
      state.lastMixBeforeMute = {};
      LAYERS_META.forEach(m => {
        if (state.layers[m.key].vol > 0.01) state.lastMixBeforeMute[m.key] = state.layers[m.key].vol;
      });
      state.muted = true;
      if (state.masterGain) rampGain(state.masterGain.gain, 0.0001, 0.14);
      syncAllUI();
    } else if (state.muted && state.lastMixBeforeMute) {
      state.muted = false;
      ensureBus();
      if (state.masterGain) rampGain(state.masterGain.gain, state.masterVol, 0.16);
      syncAllUI();
    } else {
      // Start default cozy preset (Mưa Tokyo & Lo-fi)
      applyPreset(state.activePreset && PRESETS[state.activePreset] ? state.activePreset : 'tokyo_rain');
    }
  }

  // ==================== 2. SMART AUTO-DUCKING (TTS / AUDIO ACTIVITY) ====================
  let duckRestoreTimer = null;
  function setDucking(active) {
    if (!state.autoDuck || !state.duckGain || !isPlaying()) return;
    if (duckRestoreTimer) { clearTimeout(duckRestoreTimer); duckRestoreTimer = null; }
    if (active) {
      state.ducked = true;
      rampGain(state.duckGain.gain, 0.18, 0.16);
      // Failsafe restore after 14s in case an utterance never fires 'ready'
      duckRestoreTimer = setTimeout(() => setDucking(false), 14000);
    } else {
      state.ducked = false;
      rampGain(state.duckGain.gain, 1.0, 0.42);
    }
  }

  window.addEventListener('ielts-tts-state', (ev) => {
    const st = ev && ev.detail && ev.detail.state;
    if (st === 'playing') setDucking(true);
    else if (st === 'ready') {
      if (duckRestoreTimer) clearTimeout(duckRestoreTimer);
      duckRestoreTimer = setTimeout(() => setDucking(false), 260);
    }
  });

  // ==================== 3. HEADER QUICK FOCUS AUDIO PILL + POPOVER ====================
  let popoverOpen = false;

  function getActiveLabel() {
    if (state.activePreset === 'custom') return 'Mix cá nhân';
    if (state.activePreset && PRESETS[state.activePreset]) return PRESETS[state.activePreset].label;
    const on = LAYERS_META.find(m => state.layers[m.key].vol > 0.01);
    return on ? on.label.split(' ')[0] : 'Focus';
  }

  function mountHeaderFocusDock() {
    if (document.getElementById('v123HeaderFocusWrap')) return;
    const anchor = document.getElementById('v122SceneCycleBtn')
      || document.getElementById('themeToggleBtn')
      || document.getElementById('headerMoreMenuBtn');
    if (!anchor || !anchor.parentNode) return;

    const wrap = document.createElement('div');
    wrap.id = 'v123HeaderFocusWrap';
    wrap.className = 'v123-hdr-focus-wrap';

    wrap.innerHTML = `
      <div id="v123HeaderFocusPill" class="v123-hdr-pill" role="group" aria-label="Điều khiển âm thanh Focus">
        <button type="button" id="v123HeaderFocusBtn" class="v123-hdr-main-btn" title="Âm thanh Focus Studio (1 chạm)">
          <span class="v123-hdr-ico" aria-hidden="true">🎧</span>
          <span class="v123-eq-bars" aria-hidden="true"><i></i><i></i><i></i></span>
          <span id="v123HeaderFocusText" class="v123-hdr-txt">Focus</span>
        </button>
        <button type="button" id="v123HeaderQuickPlayBtn" class="v123-hdr-play-btn" title="Bật / Tắt nhanh nhạc nền Focus" aria-label="Bật hoặc tắt nhanh nhạc nền Focus">▶</button>
      </div>
      <div id="v123FocusPopover" class="v123-focus-popover hidden" role="dialog" aria-label="Bảng điều khiển nhanh âm thanh Focus">
        <div class="v123-pop-head">
          <div class="v123-pop-title-wrap">
            <span class="v123-pop-dot" id="v123PopDot"></span>
            <div>
              <div class="v123-pop-title">Focus Audio Studio</div>
              <div class="v123-pop-sub" id="v123PopStatus">7 lớp Stereo 3D · 100% Offline</div>
            </div>
          </div>
          <button type="button" id="v123PopMuteBtn" class="v123-pop-mute-btn">▶ Phát</button>
        </div>

        <div class="v123-pop-master">
          <div class="v123-pop-row-lbl">
            <span>🔊 Âm lượng tổng</span>
            <strong id="v123PopMasterVal">${Math.round(state.masterVol * 100)}%</strong>
          </div>
          <input type="range" id="v123PopMasterSlider" class="v123-slider" min="5" max="100" step="5" value="${Math.round(state.masterVol * 100)}" />
          <label class="v123-duck-toggle">
            <input type="checkbox" id="v123PopDuckChk" ${state.autoDuck ? 'checked' : ''} />
            <span>Tự hạ nhạc khi nghe TTS / Listening</span>
          </label>
        </div>

        <div class="v123-pop-sec-lbl">Preset nhanh 1-chạm</div>
        <div class="v123-pop-presets">
          ${['tokyo_rain', 'oxford_night', 'writing_hearth', 'deep_reading'].map(id => {
            const p = PRESETS[id];
            return `<button type="button" class="v123-preset-chip" data-v123-preset="${p.id}"><span>${p.icon}</span><span>${p.label}</span></button>`;
          }).join('')}
        </div>

        <div class="v123-pop-sec-lbl">Phối nhanh 4 lớp chính</div>
        <div class="v123-pop-sliders">
          ${LAYERS_META.filter(m => m.quick).map(m => `
            <div class="v123-mini-row">
              <span class="v123-mini-lbl">${m.icon} ${m.label.split(' ')[0]} ${m.label.split(' ')[1] || ''}</span>
              <input type="range" class="v123-slider" data-v123-layer="${m.key}" min="0" max="100" step="5" value="0" />
              <span class="v123-mini-val" data-v123-val="${m.key}">0%</span>
            </div>
          `).join('')}
        </div>

        <div class="v123-pop-foot">
          <button type="button" id="v123OpenFullFocusBtn" class="v123-pop-full-btn">✨ Mở Focus Room 2K & Pomodoro ↗</button>
        </div>
      </div>
    `;

    anchor.parentNode.insertBefore(wrap, anchor);

    const mainBtn = wrap.querySelector('#v123HeaderFocusBtn');
    const quickPlayBtn = wrap.querySelector('#v123HeaderQuickPlayBtn');
    const pop = wrap.querySelector('#v123FocusPopover');
    // Portal popover directly to document.body so header overflow/stacking NEVER clips it!
    document.body.appendChild(pop);

    function positionPopover() {
      if (!pop) return;
      if (window.innerWidth <= 768 || document.body.classList.contains('v81-mode-iphone')) {
        pop.style.left = '12px';
        pop.style.right = '12px';
        pop.style.top = '64px';
        pop.style.width = 'auto';
        return;
      }
      const rect = wrap.getBoundingClientRect();
      const popW = 296;
      const left = Math.max(12, Math.min(window.innerWidth - popW - 12, rect.right - popW));
      const top = Math.max(58, Math.round(rect.bottom + 8));
      pop.style.width = popW + 'px';
      pop.style.left = Math.round(left) + 'px';
      pop.style.right = 'auto';
      pop.style.top = top + 'px';
    }
    window.__v123PosPop = positionPopover;
    window.addEventListener('resize', () => { if (popoverOpen) positionPopover(); });

    mainBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      popoverOpen = !popoverOpen;
      pop.classList.toggle('hidden', !popoverOpen);
      if (popoverOpen) positionPopover();
      const utilMenu = document.getElementById('headerUtilityMenu');
      if (utilMenu && popoverOpen) utilMenu.classList.add('hidden');
      syncAllUI();
    });

    quickPlayBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleQuickPlayPause();
    });

    pop.querySelector('#v123PopMuteBtn').addEventListener('click', (e) => {
      e.stopPropagation();
      toggleQuickPlayPause();
    });

    pop.querySelector('#v123PopMasterSlider').addEventListener('input', (e) => {
      setMasterVolume(parseInt(e.target.value, 10) / 100);
    });

    pop.querySelector('#v123PopDuckChk').addEventListener('change', (e) => {
      state.autoDuck = Boolean(e.target.checked);
      if (!state.autoDuck && state.duckGain) rampGain(state.duckGain.gain, 1.0, 0.2);
      persist();
    });

    pop.querySelectorAll('[data-v123-preset]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        applyPreset(btn.getAttribute('data-v123-preset'));
      });
    });

    pop.querySelectorAll('[data-v123-layer]').forEach(sl => {
      sl.addEventListener('input', (e) => {
        const k = sl.getAttribute('data-v123-layer');
        state.activePreset = null;
        setLayerVolume(k, parseInt(e.target.value, 10) / 100);
      });
    });

    pop.querySelector('#v123OpenFullFocusBtn').addEventListener('click', () => {
      popoverOpen = false;
      pop.classList.add('hidden');
      if (window.IeltsGenZRoleplayV96 && typeof window.IeltsGenZRoleplayV96.openFocusRoomModal === 'function') {
        window.IeltsGenZRoleplayV96.openFocusRoomModal();
      }
    });

    document.addEventListener('click', (e) => {
      if (popoverOpen && !wrap.contains(e.target) && !pop.contains(e.target)) {
        popoverOpen = false;
        pop.classList.add('hidden');
      }
    });

    syncAllUI();
  }

  // ==================== 4. UPGRADE FOCUS ROOM MODAL (VISUALIZER + 7 LAYERS + 6 PRESETS) ====================
  let vizRaf = null;

  function startModalVisualizer(canvas) {
    if (vizRaf) { cancelAnimationFrame(vizRaf); vizRaf = null; }
    if (!canvas) return;
    const ctx2d = canvas.getContext('2d');
    if (!ctx2d) return;

    const draw = () => {
      if (!document.body.contains(canvas)) { vizRaf = null; return; }
      const w = canvas.width;
      const h = canvas.height;
      ctx2d.clearRect(0, 0, w, h);

      const bars = 24;
      const gap = 4;
      const barW = Math.max(3, Math.floor((w - gap * (bars - 1)) / bars));
      let freq = null;
      if (state.analyser && isPlaying()) {
        freq = new Uint8Array(state.analyser.frequencyBinCount);
        state.analyser.getByteFrequencyData(freq);
      }
      const t = performance.now() * 0.003;
      for (let i = 0; i < bars; i++) {
        let ratio = 0.12;
        if (freq && isPlaying()) {
          const val = freq[i % freq.length] / 255;
          ratio = Math.max(0.14, Math.min(0.96, val * 1.15 + Math.sin(t + i * 0.5) * 0.08));
        } else {
          ratio = 0.12 + Math.sin(t * 0.7 + i * 0.45) * 0.04;
        }
        const bh = Math.max(4, Math.round(h * ratio));
        const x = i * (barW + gap);
        const y = h - bh;
        const grad = ctx2d.createLinearGradient(0, y, 0, h);
        if (isPlaying()) {
          grad.addColorStop(0, '#fbbf24');
          grad.addColorStop(1, '#ea580c');
        } else {
          grad.addColorStop(0, 'rgba(148,163,184,0.45)');
          grad.addColorStop(1, 'rgba(100,116,139,0.25)');
        }
        ctx2d.fillStyle = grad;
        ctx2d.beginPath();
        ctx2d.roundRect ? ctx2d.roundRect(x, y, barW, bh, 3) : ctx2d.rect(x, y, barW, bh);
        ctx2d.fill();
      }
      vizRaf = requestAnimationFrame(draw);
    };
    draw();
  }

  function upgradeFocusModalDom() {
    const stage = document.getElementById('v96FocusStage');
    if (!stage || stage.querySelector('#v123StudioPanel')) return;

    const oldMixer = stage.querySelector('.v97-mixer-list');
    const oldLabel = stage.querySelector('.v96-section-label');
    const oldPresets = stage.querySelector('.v96-roleplay-actions');
    if (!oldMixer) return;

    const panel = document.createElement('div');
    panel.id = 'v123StudioPanel';
    panel.className = 'v123-studio-panel';
    panel.innerHTML = `
      <div class="v123-studio-top">
        <div>
          <div class="v123-studio-title">🎛️ Focus Audio Studio v2 · 7 Lớp Stereo 3D</div>
          <div class="v123-studio-sub">Âm thanh nối vòng không vết cắt · Tự hạ nhạc khi nghe TTS / Listening</div>
        </div>
        <canvas id="v123FocusVisualizer" class="v123-viz-canvas" width="210" height="34" aria-label="Sóng âm thực"></canvas>
      </div>

      <div class="v123-dsp-bar">
        <div class="v123-dsp-item">
          <span>🔊 Tổng <strong id="v123ModalMasterVal">${Math.round(state.masterVol * 100)}%</strong></span>
          <input type="range" id="v123ModalMasterSlider" class="v123-slider" min="5" max="100" step="5" value="${Math.round(state.masterVol * 100)}" />
        </div>
        <div class="v123-dsp-item">
          <span>🎚️ Tông Ấm ↔ Sáng</span>
          <input type="range" id="v123ModalWarmthSlider" class="v123-slider" min="-8" max="4" step="1" value="${state.warmth}" />
        </div>
        <div class="v123-dsp-toggles">
          <button type="button" id="v123ModalBinauralBtn" class="v123-tag-btn">${state.binauralHz === 40 ? '🧠 Gamma 40Hz' : '🧠 Alpha 10Hz'}</button>
          <button type="button" id="v123ModalDuckBtn" class="v123-tag-btn ${state.autoDuck ? 'is-on' : ''}">🔇 Auto-Ducking: ${state.autoDuck ? 'BẬT' : 'TẮT'}</button>
          <button type="button" id="v123ModalSyncHdrBtn" class="v123-tag-btn ${state.syncHeader ? 'is-on' : ''}">🎬 Đồng bộ Header: ${state.syncHeader ? 'BẬT' : 'TẮT'}</button>
        </div>
      </div>

      <div class="v123-modal-presets">
        ${Object.values(PRESETS).map(p =>
          `<button type="button" class="v123-preset-chip ${state.activePreset === p.id ? 'is-active' : ''}" data-v123-mpreset="${p.id}"><span>${p.icon}</span><span>${p.fullLabel}</span></button>`
        ).join('')}
        ${state.customMix ? `<button type="button" class="v123-preset-chip ${state.activePreset === 'custom' ? 'is-active' : ''}" id="v123LoadCustomBtn"><span>⭐</span><span>Mix của tôi</span></button>` : ''}
        <button type="button" class="v123-preset-chip v123-save-chip" id="v123SaveCustomBtn"><span>💾</span><span>Lưu Mix</span></button>
        <button type="button" class="v123-preset-chip v123-mute-chip" id="v123ModalStopAllBtn"><span>🔇</span><span>Tắt hết</span></button>
      </div>

      <div class="v123-modal-layers">
        ${LAYERS_META.map(m => {
          const pct = Math.round((state.layers[m.key].vol || 0) * 100);
          return `
            <div class="v123-layer-row ${pct > 0 ? 'is-on' : ''}" data-v123-lrow="${m.key}">
              <button type="button" class="v123-layer-toggle" data-v123-ltoggle="${m.key}" title="Bật/Tắt nhanh ${m.label}">${m.icon}</button>
              <span class="v123-layer-name">${m.label}</span>
              <input type="range" class="v123-slider" data-v123-mlayer="${m.key}" min="0" max="100" step="5" value="${pct}" />
              <span class="v123-layer-val" data-v123-mval="${m.key}">${pct}%</span>
            </div>
          `;
        }).join('')}
      </div>
    `;

    if (oldLabel) oldLabel.style.display = 'none';
    if (oldPresets) oldPresets.style.display = 'none';
    oldMixer.replaceWith(panel);

    panel.querySelector('#v123ModalMasterSlider').addEventListener('input', (e) => setMasterVolume(parseInt(e.target.value, 10) / 100));
    panel.querySelector('#v123ModalWarmthSlider').addEventListener('input', (e) => setWarmth(parseInt(e.target.value, 10)));
    panel.querySelector('#v123ModalBinauralBtn').addEventListener('click', () => setBinauralHz(state.binauralHz === 40 ? 10 : 40));
    panel.querySelector('#v123ModalDuckBtn').addEventListener('click', () => {
      state.autoDuck = !state.autoDuck;
      if (!state.autoDuck && state.duckGain) rampGain(state.duckGain.gain, 1.0, 0.2);
      persist();
      syncAllUI();
    });
    panel.querySelector('#v123ModalSyncHdrBtn').addEventListener('click', () => {
      state.syncHeader = !state.syncHeader;
      persist();
      syncAllUI();
    });
    panel.querySelectorAll('[data-v123-mpreset]').forEach(btn => {
      btn.addEventListener('click', () => applyPreset(btn.getAttribute('data-v123-mpreset')));
    });
    const loadCust = panel.querySelector('#v123LoadCustomBtn');
    if (loadCust) loadCust.addEventListener('click', applyCustomMix);
    panel.querySelector('#v123SaveCustomBtn').addEventListener('click', () => {
      if (saveCustomMix()) {
        // Re-render modal section to show "Mix của tôi" button if newly created
        if (!panel.querySelector('#v123LoadCustomBtn')) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.id = 'v123LoadCustomBtn';
          btn.className = 'v123-preset-chip is-active';
          btn.innerHTML = '<span>⭐</span><span>Mix của tôi</span>';
          btn.addEventListener('click', applyCustomMix);
          panel.querySelector('#v123SaveCustomBtn').before(btn);
        }
      }
    });
    panel.querySelector('#v123ModalStopAllBtn').addEventListener('click', stopAll);

    panel.querySelectorAll('[data-v123-mlayer]').forEach(sl => {
      sl.addEventListener('input', (e) => {
        const k = sl.getAttribute('data-v123-mlayer');
        state.activePreset = null;
        setLayerVolume(k, parseInt(e.target.value, 10) / 100);
      });
    });
    panel.querySelectorAll('[data-v123-ltoggle]').forEach(btn => {
      btn.addEventListener('click', () => {
        const k = btn.getAttribute('data-v123-ltoggle');
        state.activePreset = null;
        setLayerVolume(k, state.layers[k].vol > 0.01 ? 0 : 0.45);
      });
    });

    startModalVisualizer(panel.querySelector('#v123FocusVisualizer'));
    syncAllUI();
  }

  // ==================== 5. LIVE UI SYNC ====================
  function syncAllUI() {
    const playing = isPlaying();
    const pill = document.getElementById('v123HeaderFocusPill');
    const txt = document.getElementById('v123HeaderFocusText');
    const qPlay = document.getElementById('v123HeaderQuickPlayBtn');
    const popDot = document.getElementById('v123PopDot');
    const popStatus = document.getElementById('v123PopStatus');
    const popMute = document.getElementById('v123PopMuteBtn');
    const popMasterVal = document.getElementById('v123PopMasterVal');
    const popMasterSl = document.getElementById('v123PopMasterSlider');
    const popDuckChk = document.getElementById('v123PopDuckChk');

    if (pill) pill.classList.toggle('is-playing', playing);
    if (txt) txt.textContent = playing ? getActiveLabel() : 'Focus';
    if (qPlay) {
      qPlay.textContent = playing ? '⏸' : '▶';
      qPlay.title = playing ? 'Tạm dừng nhạc nền Focus' : 'Phát nhanh nhạc nền Focus';
    }
    if (popDot) popDot.classList.toggle('is-live', playing);
    if (popStatus) popStatus.textContent = playing ? `Đang phát · ${getActiveLabel()}` : '7 lớp Stereo 3D · 100% Offline';
    if (popMute) popMute.textContent = playing ? '⏸ Tạm dừng' : '▶ Phát ngay';
    if (popMasterVal) popMasterVal.textContent = `${Math.round(state.masterVol * 100)}%`;
    if (popMasterSl) popMasterSl.value = String(Math.round(state.masterVol * 100));
    if (popDuckChk) popDuckChk.checked = state.autoDuck;

    document.querySelectorAll('[data-v123-preset], [data-v123-mpreset]').forEach(btn => {
      const id = btn.getAttribute('data-v123-preset') || btn.getAttribute('data-v123-mpreset');
      btn.classList.toggle('is-active', playing && state.activePreset === id);
    });

    LAYERS_META.forEach(m => {
      const pct = Math.round((state.layers[m.key].vol || 0) * 100);
      document.querySelectorAll(`[data-v123-layer="${m.key}"], [data-v123-mlayer="${m.key}"]`).forEach(el => {
        el.value = String(pct);
      });
      document.querySelectorAll(`[data-v123-val="${m.key}"], [data-v123-mval="${m.key}"]`).forEach(el => {
        el.textContent = `${pct}%`;
      });
      const row = document.querySelector(`[data-v123-lrow="${m.key}"]`);
      if (row) row.classList.toggle('is-on', pct > 0);
    });

    const mMasterVal = document.getElementById('v123ModalMasterVal');
    const mMasterSl = document.getElementById('v123ModalMasterSlider');
    const mBinBtn = document.getElementById('v123ModalBinauralBtn');
    const mDuckBtn = document.getElementById('v123ModalDuckBtn');
    const mSyncBtn = document.getElementById('v123ModalSyncHdrBtn');
    if (mMasterVal) mMasterVal.textContent = `${Math.round(state.masterVol * 100)}%`;
    if (mMasterSl) mMasterSl.value = String(Math.round(state.masterVol * 100));
    if (mBinBtn) mBinBtn.textContent = state.binauralHz === 40 ? '🧠 Gamma 40Hz' : '🧠 Alpha 10Hz';
    if (mDuckBtn) {
      mDuckBtn.classList.toggle('is-on', state.autoDuck);
      mDuckBtn.textContent = `🔇 Auto-Ducking: ${state.autoDuck ? 'BẬT' : 'TẮT'}`;
    }
    if (mSyncBtn) {
      mSyncBtn.classList.toggle('is-on', state.syncHeader);
      mSyncBtn.textContent = `🎬 Đồng bộ Header: ${state.syncHeader ? 'BẬT' : 'TẮT'}`;
    }
  }

  function observeFocusModal() {
    const obs = new MutationObserver(() => {
      if (document.getElementById('v96FocusStage')) {
        upgradeFocusModalDom();
      }
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }

  function boot() {
    mountHeaderFocusDock();
    observeFocusModal();
    // Retry once after v122 mounts #v122SceneCycleBtn so ordering is crisp
    setTimeout(mountHeaderFocusDock, 450);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }

  window.IeltsFocusStudioV123 = {
    version: 'v123.0',
    LAYERS_META,
    PRESETS,
    setLayerVolume,
    applyPreset,
    saveCustomMix,
    applyCustomMix,
    setMasterVolume,
    setWarmth,
    setBinauralHz,
    toggleQuickPlayPause,
    stopAll,
    isPlaying,
    openQuickPopover: () => {
      mountHeaderFocusDock();
      const pop = document.getElementById('v123FocusPopover');
      if (pop) {
        popoverOpen = true;
        pop.classList.remove('hidden');
        if (typeof window.__v123PosPop === 'function') window.__v123PosPop();
        syncAllUI();
      }
    },
    getState: () => ({
      masterVol: state.masterVol,
      warmth: state.warmth,
      autoDuck: state.autoDuck,
      binauralHz: state.binauralHz,
      activePreset: state.activePreset,
      playing: isPlaying()
    })
  };
})();
