/**
 * IELTS Mastery Studio v124.0 — Focus Audio Studio v3 (Music Engine v3 + Mastering DSP
 * + 8 Multi-Genre Offline Tracks + Local MP3/M4A IndexedDB + Header Quick Focus Dock)
 */
(function initFocusAudioStudioV123() {
  'use strict';

  if (window.IeltsFocusStudioV123) return;

  const STORAGE_KEY = 'ielts_focus_studio_v123';
  const IDB_NAME = 'IeltsFocusMusicV124DB';
  const IDB_STORE = 'tracks';

  const LAYERS_META = [
    { key: 'rain',      icon: '🌧️', label: 'Mưa đêm Stereo',        tag: 'Thư giãn',  quick: true },
    { key: 'lofi',      icon: '🎹', label: 'Nhạc Studio (8 bài)',   tag: 'Giai điệu', quick: true },
    { key: 'fireplace', icon: '🔥', label: 'Lò sưởi gỗ tách tách',  tag: 'Ấm áp',     quick: true },
    { key: 'binaural',  icon: '🧠', label: 'Sóng não Alpha/Gamma',  tag: 'Tập trung', quick: true },
    { key: 'brown',     icon: '🌊', label: 'Brown Noise sâu',       tag: 'Chặn ồn',   quick: false },
    { key: 'library',   icon: '🏛️', label: 'Thư viện đêm',          tag: 'Không gian',quick: false },
    { key: 'wind',      icon: '🌲', label: 'Gió rừng thông',        tag: 'Tự nhiên',  quick: false }
  ];

  // ==================== 8 ORIGINAL MULTI-GENRE OFFLINE TRACKS ====================
  const TRACKS = [
    {
      id: 'tokyo_lofi',
      icon: '🌃',
      title: 'Tokyo Midnight Lo-fi',
      genre: 'Lo-fi Rhodes · 74 BPM',
      bpm: 74,
      style: 'lofi_rhodes',
      chords: [
        [174.61, 220.00, 261.63, 329.63, 392.00], // Fmaj9
        [164.81, 196.00, 246.94, 293.66, 369.99], // Em9
        [146.83, 174.61, 220.00, 261.63, 329.63], // Dm9
        [130.81, 164.81, 196.00, 246.94, 293.66]  // Cmaj9
      ],
      melody: [523.25, 0, 493.88, 440.00, 392.00, 0, 440.00, 329.63, 349.23, 0, 392.00, 440.00, 392.00, 0, 329.63, 293.66]
    },
    {
      id: 'kyoto_piano',
      icon: '🌸',
      title: 'Kyoto Rain Piano',
      genre: 'Felt Piano · 66 BPM',
      bpm: 66,
      style: 'felt_piano',
      chords: [
        [196.00, 246.94, 293.66, 369.99], // Gmaj7
        [164.81, 196.00, 246.94, 293.66], // Em7
        [130.81, 164.81, 196.00, 246.94], // Cmaj7
        [146.83, 185.00, 220.00, 293.66]  // D6
      ],
      melody: [587.33, 493.88, 440.00, 0, 392.00, 440.00, 493.88, 0, 523.25, 493.88, 392.00, 329.63, 369.99, 0, 440.00, 0]
    },
    {
      id: 'oxford_jazz',
      icon: '🎷',
      title: 'Oxford Study Jazz',
      genre: 'Warm Jazz · 82 BPM',
      bpm: 82,
      style: 'study_jazz',
      chords: [
        [146.83, 174.61, 220.00, 261.63, 329.63], // Dm9
        [196.00, 246.94, 293.66, 349.23, 440.00], // G13
        [130.81, 164.81, 196.00, 246.94, 293.66], // Cmaj9
        [220.00, 261.63, 329.63, 392.00, 493.88]  // Am9
      ],
      melody: [440.00, 523.25, 0, 493.88, 440.00, 392.00, 349.23, 0, 329.63, 392.00, 440.00, 0, 493.88, 440.00, 392.00, 0]
    },
    {
      id: 'nordic_ambient',
      icon: '❄️',
      title: 'Nordic Ambient Drift',
      genre: 'Ambient Pad · Beatless',
      bpm: 56,
      style: 'ambient_pad',
      chords: [
        [130.81, 196.00, 246.94, 293.66], // Cmaj9 open
        [110.00, 164.81, 196.00, 246.94], // Am9 open
        [174.61, 220.00, 261.63, 329.63], // Fmaj7
        [196.00, 246.94, 293.66, 392.00]  // Gsus
      ],
      melody: [659.25, 0, 0, 587.33, 0, 0, 523.25, 0, 0, 493.88, 0, 0, 440.00, 0, 0, 0]
    },
    {
      id: 'acoustic_porch',
      icon: '🎸',
      title: 'Morning Acoustic Porch',
      genre: 'Nylon Guitar · 78 BPM',
      bpm: 78,
      style: 'acoustic_guitar',
      chords: [
        [130.81, 164.81, 196.00, 261.63, 329.63],
        [110.00, 164.81, 220.00, 261.63, 329.63],
        [174.61, 220.00, 261.63, 349.23, 440.00],
        [196.00, 246.94, 293.66, 392.00, 493.88]
      ],
      melody: [392.00, 440.00, 523.25, 440.00, 392.00, 329.63, 392.00, 0, 349.23, 440.00, 523.25, 440.00, 392.00, 493.88, 392.00, 0]
    },
    {
      id: 'celesta_box',
      icon: '✨',
      title: 'Celesta Music Box',
      genre: 'Ghibli Calm · 70 BPM',
      bpm: 70,
      style: 'celesta_box',
      chords: [
        [174.61, 220.00, 261.63, 329.63],
        [196.00, 246.94, 293.66, 392.00],
        [164.81, 196.00, 246.94, 329.63],
        [220.00, 261.63, 329.63, 392.00]
      ],
      melody: [659.25, 783.99, 659.25, 587.33, 523.25, 587.33, 659.25, 0, 783.99, 880.00, 783.99, 659.25, 587.33, 523.25, 440.00, 0]
    },
    {
      id: 'synth_pulse',
      icon: '⚡',
      title: 'Warm Synth Pulse',
      genre: 'Focus Arp · 92 BPM',
      bpm: 92,
      style: 'synth_pulse',
      chords: [
        [110.00, 164.81, 220.00, 261.63],
        [174.61, 220.00, 261.63, 329.63],
        [130.81, 196.00, 261.63, 329.63],
        [196.00, 246.94, 293.66, 392.00]
      ],
      melody: [440.00, 523.25, 659.25, 523.25, 440.00, 523.25, 659.25, 783.99, 523.25, 659.25, 783.99, 659.25, 587.33, 493.88, 392.00, 493.88]
    },
    {
      id: 'harmonic_drone',
      icon: '🧘',
      title: 'Deep Harmonic Drone',
      genre: '432Hz Theta · Beatless',
      bpm: 52,
      style: 'harmonic_drone',
      chords: [
        [108.00, 162.00, 216.00, 324.00],
        [108.00, 144.00, 216.00, 288.00],
        [121.50, 162.00, 243.00, 324.00],
        [108.00, 162.00, 216.00, 432.00]
      ],
      melody: [432.00, 0, 0, 0, 324.00, 0, 0, 0, 486.00, 0, 0, 0, 432.00, 0, 0, 0]
    }
  ];

  const RHODES_CHORDS = TRACKS[0].chords;

  const PRESETS = {
    tokyo_rain: {
      id: 'tokyo_rain', icon: '🌧️', label: 'Mưa Tokyo', fullLabel: 'Mưa Tokyo & Lo-fi',
      headerScene: 'tokyo_rain', trackId: 'tokyo_lofi',
      mix: { rain: 0.55, lofi: 0.48, brown: 0.14 }
    },
    oxford_night: {
      id: 'oxford_night', icon: '🏛️', label: 'Thư viện Đêm', fullLabel: 'Thư viện Đêm Oxford',
      headerScene: 'night_library', trackId: 'oxford_jazz',
      mix: { library: 0.56, fireplace: 0.34, lofi: 0.38, rain: 0.15 }
    },
    writing_hearth: {
      id: 'writing_hearth', icon: '🔥', label: 'Lò Sưởi', fullLabel: 'Lò Sưởi Writing',
      headerScene: 'oxford_sunset', trackId: 'kyoto_piano',
      mix: { fireplace: 0.60, lofi: 0.46, brown: 0.16 }
    },
    deep_reading: {
      id: 'deep_reading', icon: '🧠', label: 'Deep Alpha', fullLabel: 'Deep Reading Alpha',
      headerScene: null, trackId: 'nordic_ambient',
      mix: { brown: 0.44, binaural: 0.34, lofi: 0.30, library: 0.18 }
    },
    cafe_rain: {
      id: 'cafe_rain', icon: '☕', label: 'Cà Phê Mưa', fullLabel: 'Quán Cà Phê Mưa',
      headerScene: 'tokyo_rain', trackId: 'acoustic_porch',
      mix: { rain: 0.48, lofi: 0.52, library: 0.20 }
    },
    forest_calm: {
      id: 'forest_calm', icon: '🌲', label: 'Rừng Thông', fullLabel: 'Rừng Thông Sáng',
      headerScene: 'morning_sun', trackId: 'celesta_box',
      mix: { wind: 0.54, lofi: 0.42, rain: 0.16, binaural: 0.18 }
    }
  };

  function loadSaved() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return {};
  }

  const saved = loadSaved();

  const state = {
    ctx: null,
    masterGain: null,
    warmthFilter: null,
    tapeShaper: null,
    compressor: null,
    reverbSend: null,
    reverbConvolver: null,
    reverbGain: null,
    duckGain: null,
    analyser: null,
    masterVol: typeof saved.masterVol === 'number' ? saved.masterVol : 0.78,
    warmth: typeof saved.warmth === 'number' ? saved.warmth : -2.5,
    reverbMix: typeof saved.reverbMix === 'number' ? saved.reverbMix : 0.34,
    autoDuck: saved.autoDuck !== false,
    syncHeader: saved.syncHeader !== false,
    binauralHz: saved.binauralHz === 40 ? 40 : 10,
    activePreset: saved.activePreset || null,
    currentTrackId: saved.currentTrackId || 'tokyo_lofi',
    shuffle: Boolean(saved.shuffle),
    customMix: saved.customMix || null,
    lastNonZeroMix: saved.lastNonZeroMix || { rain: 0.55, lofi: 0.48, brown: 0.14 },
    isDucking: false,
    layers: {},
    // Local MP3/M4A state
    localTracks: [], // [{ id, name, addedAt }]
    activeLocalTrackId: null,
    localAudioEl: null,
    localAudioNode: null,
    localObjectUrl: null
  };

  LAYERS_META.forEach(m => {
    state.layers[m.key] = { vol: 0, gain: null, stopFn: null };
  });

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        masterVol: state.masterVol,
        warmth: state.warmth,
        reverbMix: state.reverbMix,
        autoDuck: state.autoDuck,
        syncHeader: state.syncHeader,
        binauralHz: state.binauralHz,
        activePreset: state.activePreset,
        currentTrackId: state.currentTrackId,
        shuffle: state.shuffle,
        customMix: state.customMix,
        lastNonZeroMix: state.lastNonZeroMix
      }));
    } catch (_) {}
  }

  // ==================== INDEXEDDB FOR LOCAL MP3/M4A TRACKS ====================
  function openMusicDb() {
    return new Promise((resolve, reject) => {
      if (typeof indexedDB === 'undefined') { reject(new Error('No IndexedDB')); return; }
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE, { keyPath: 'id' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function loadLocalTracksList() {
    try {
      const db = await openMusicDb();
      const tx = db.transaction(IDB_STORE, 'readonly');
      const store = tx.objectStore(IDB_STORE);
      const all = await new Promise((res, rej) => {
        const r = store.getAll();
        r.onsuccess = () => res(r.result || []);
        r.onerror = () => rej(r.error);
      });
      state.localTracks = all.map(x => ({ id: x.id, name: x.name, addedAt: x.addedAt }));
      renderLocalTrackLists();
    } catch (_) {}
  }

  async function importLocalAudioFile(file) {
    if (!file) return null;
    const id = 'local_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
    const cleanName = String(file.name || 'Nhạc cá nhân').replace(/\.[^/.]+$/, '').slice(0, 42);
    const rec = { id, name: cleanName, blob: file, addedAt: Date.now() };
    try {
      const db = await openMusicDb();
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put(rec);
      await new Promise((res, rej) => { tx.oncomplete = res; tx.onerror = () => rej(tx.error); });
      state.localTracks.unshift({ id, name: cleanName, addedAt: rec.addedAt });
      renderLocalTrackLists();
      await playLocalTrack(id);
      if (typeof window.showToast === 'function') window.showToast(`🎵 Đã nhập & phát "${cleanName}" (lưu offline)`);
      return id;
    } catch (err) {
      if (typeof window.showToast === 'function') window.showToast('⚠️ Không thể lưu file nhạc này vào trình duyệt.');
      return null;
    }
  }

  async function deleteLocalTrack(id) {
    if (state.activeLocalTrackId === id) stopLocalAudioEl();
    try {
      const db = await openMusicDb();
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).delete(id);
      await new Promise((res) => { tx.oncomplete = res; tx.onerror = res; });
    } catch (_) {}
    state.localTracks = state.localTracks.filter(t => t.id !== id);
    renderLocalTrackLists();
    syncAllUI();
  }

  function stopLocalAudioEl() {
    state.activeLocalTrackId = null;
    if (state.localAudioEl) {
      try { state.localAudioEl.pause(); state.localAudioEl.currentTime = 0; } catch (_) {}
    }
    if (state.localObjectUrl) {
      try { URL.revokeObjectURL(state.localObjectUrl); } catch (_) {}
      state.localObjectUrl = null;
    }
  }

  async function playLocalTrack(id) {
    try {
      const db = await openMusicDb();
      const tx = db.transaction(IDB_STORE, 'readonly');
      const rec = await new Promise((res, rej) => {
        const r = tx.objectStore(IDB_STORE).get(id);
        r.onsuccess = () => res(r.result);
        r.onerror = () => rej(r.error);
      });
      if (!rec || !rec.blob) return;

      const ctx = ensureBus();
      if (!ctx) return;

      // Stop procedural lofi layer if playing so they don't clash
      if (state.layers.lofi && state.layers.lofi.stopFn) {
        try { state.layers.lofi.stopFn(); } catch (_) {}
        state.layers.lofi.stopFn = null;
      }

      stopLocalAudioEl();
      state.activeLocalTrackId = id;
      state.localObjectUrl = URL.createObjectURL(rec.blob);

      if (!state.localAudioEl) {
        const el = document.createElement('audio');
        el.loop = true;
        el.crossOrigin = 'anonymous';
        el.preload = 'auto';
        state.localAudioEl = el;
      }
      state.localAudioEl.src = state.localObjectUrl;

      if (!state.localAudioNode) {
        try {
          state.localAudioNode = ctx.createMediaElementSource(state.localAudioEl);
          const localGain = ctx.createGain();
          localGain.gain.value = 0.85;
          state.localAudioNode.connect(localGain);
          localGain.connect(state.masterGain);
          state.localGain = localGain;
        } catch (_) {}
      }
      if (state.layers.lofi.vol < 0.15) state.layers.lofi.vol = 0.65;
      if (state.localGain) rampGain(state.localGain.gain, state.layers.lofi.vol, 0.2);

      await state.localAudioEl.play().catch(() => {});
      syncAllUI();
    } catch (_) {}
  }

  // ==================== 1. MASTERING DSP BUS + STEREO REVERB ====================
  function makeTapeCurve(amount) {
    const n = 2048;
    const curve = new Float32Array(n);
    const k = amount || 2.2;
    for (let i = 0; i < n; i++) {
      const x = (i * 2) / n - 1;
      curve[i] = Math.tanh(x * k) / Math.tanh(k);
    }
    return curve;
  }

  function createStudioReverbIR(ctx, durationSec) {
    const rate = ctx.sampleRate || 44100;
    const len = Math.floor(rate * (durationSec || 2.3));
    const buf = ctx.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < len; i++) {
        const decay = Math.pow(1 - i / len, 2.8);
        const white = Math.random() * 2 - 1;
        lp = lp * 0.72 + white * 0.28;
        d[i] = lp * decay * 0.75;
      }
    }
    return buf;
  }

  function ensureBus() {
    if (state.ctx && state.ctx.state !== 'closed') {
      if (state.ctx.state === 'suspended') state.ctx.resume().catch(() => {});
      return state.ctx;
    }
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    try {
      const ctx = (window.IeltsPhase1V113 && typeof window.IeltsPhase1V113.getAudioCtx === 'function')
        ? window.IeltsPhase1V113.getAudioCtx()
        : new Ctx();
      if (!ctx) return null;
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});

      const masterGain = ctx.createGain();
      masterGain.gain.value = state.masterVol;

      const warmthFilter = ctx.createBiquadFilter();
      warmthFilter.type = 'highshelf';
      warmthFilter.frequency.value = 3200;
      warmthFilter.gain.value = state.warmth;

      const tapeShaper = ctx.createWaveShaper();
      tapeShaper.curve = makeTapeCurve(1.65);
      tapeShaper.oversample = '2x';

      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.value = -12;
      compressor.knee.value = 18;
      compressor.ratio.value = 3.0;
      compressor.attack.value = 0.008;
      compressor.release.value = 0.18;

      const duckGain = ctx.createGain();
      duckGain.gain.value = 1.0;

      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      analyser.smoothingTimeConstant = 0.82;

      // Stereo Convolver Reverb Send
      const reverbSend = ctx.createGain();
      reverbSend.gain.value = 1.0;
      const reverbConvolver = ctx.createConvolver();
      reverbConvolver.buffer = createStudioReverbIR(ctx, 2.3);
      const reverbGain = ctx.createGain();
      reverbGain.gain.value = state.reverbMix;

      reverbSend.connect(reverbConvolver);
      reverbConvolver.connect(reverbGain);
      reverbGain.connect(masterGain);

      masterGain.connect(warmthFilter);
      warmthFilter.connect(tapeShaper);
      tapeShaper.connect(compressor);
      compressor.connect(duckGain);
      duckGain.connect(analyser);
      analyser.connect(ctx.destination);

      state.ctx = ctx;
      state.masterGain = masterGain;
      state.warmthFilter = warmthFilter;
      state.tapeShaper = tapeShaper;
      state.compressor = compressor;
      state.reverbSend = reverbSend;
      state.reverbConvolver = reverbConvolver;
      state.reverbGain = reverbGain;
      state.duckGain = duckGain;
      state.analyser = analyser;
      return ctx;
    } catch (_) {
      return null;
    }
  }

  function rampGain(param, target, sec) {
    if (!param || !state.ctx) return;
    const now = state.ctx.currentTime;
    try {
      param.cancelScheduledValues(now);
      param.setValueAtTime(param.value, now);
      param.linearRampToValueAtTime(Math.max(0, target), now + (sec || 0.12));
    } catch (_) {
      param.value = target;
    }
  }

  function createSeamlessNoiseBuffer(ctx, durationSec, mode) {
    const rate = ctx.sampleRate || 44100;
    const len = Math.floor(rate * durationSec);
    const fade = Math.floor(rate * 0.25);
    const buf = ctx.createBuffer(2, len, rate);

    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      let lastOut = 0;
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        if (mode === 'brown') {
          lastOut = (lastOut + 0.02 * white) / 1.02;
          data[i] = lastOut * 3.4;
        } else if (mode === 'pink') {
          b0 = 0.99886 * b0 + white * 0.0555179;
          b1 = 0.99332 * b1 + white * 0.0750759;
          b2 = 0.96900 * b2 + white * 0.1538520;
          b3 = 0.86650 * b3 + white * 0.3104856;
          b4 = 0.55000 * b4 + white * 0.5329522;
          b5 = -0.7616 * b5 - white * 0.0168980;
          data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.06;
          b6 = white * 0.115926;
        } else {
          data[i] = white * 0.35;
        }
      }
      for (let i = 0; i < fade; i++) {
        const t = i / fade;
        const a = Math.sin(t * Math.PI * 0.5);
        const b = Math.cos(t * Math.PI * 0.5);
        data[i] = data[i] * a + data[len - fade + i] * b;
      }
    }
    return buf;
  }

  function getActiveTrack() {
    return TRACKS.find(t => t.id === state.currentTrackId) || TRACKS[0];
  }

  // ==================== 2. MULTI-GENRE PROCEDURAL MUSIC ENGINE v3 ====================
  function buildMusicEngine(ctx, gainNode, track) {
    const cleanups = [];
    const beatSec = 60 / (track.bpm || 74);
    const stepMs = Math.round((beatSec / 2) * 1000); // 8th-note grid

    // Subtle vinyl crackle for lo-fi / jazz / piano
    if (['lofi_rhodes', 'study_jazz', 'felt_piano'].includes(track.style)) {
      const crackleBuf = ctx.createBuffer(2, Math.floor(ctx.sampleRate * 4), ctx.sampleRate);
      for (let ch = 0; ch < 2; ch++) {
        const d = crackleBuf.getChannelData(ch);
        for (let i = 0; i < d.length; i++) {
          d[i] = Math.random() > 0.9986 ? (Math.random() * 0.34 - 0.17) : (Math.random() * 0.0022 - 0.0011);
        }
      }
      const crackle = ctx.createBufferSource();
      crackle.buffer = crackleBuf;
      crackle.loop = true;
      const crackleGain = ctx.createGain();
      crackleGain.gain.value = track.style === 'lofi_rhodes' ? 0.14 : 0.08;
      crackle.connect(crackleGain);
      crackleGain.connect(gainNode);
      crackle.start();
      cleanups.push(() => { try { crackle.stop(); } catch (_) {} });
    }

    // Helper: route voice to dry + stereo reverb send
    function routeToStudio(node, wetLevel) {
      node.connect(gainNode);
      if (state.reverbSend && wetLevel > 0) {
        const send = ctx.createGain();
        send.gain.value = wetLevel;
        node.connect(send);
        send.connect(state.reverbSend);
      }
    }

    function playKick(t, vel) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(118, t);
      osc.frequency.exponentialRampToValueAtTime(42, t + 0.11);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.24 * vel, t + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0008, t + 0.24);
      osc.connect(g);
      g.connect(gainNode);
      osc.start(t);
      osc.stop(t + 0.26);
    }

    function playSnareBrush(t, vel, isBrush) {
      const len = Math.floor(ctx.sampleRate * (isBrush ? 0.14 : 0.11));
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, isBrush ? 1.8 : 2.6);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = isBrush ? 3400 : 1850;
      bp.Q.value = isBrush ? 1.1 : 1.5;
      const g = ctx.createGain();
      g.gain.value = (isBrush ? 0.075 : 0.11) * vel;
      src.connect(bp);
      bp.connect(g);
      routeToStudio(g, 0.22);
      src.start(t);
    }

    function playHat(t, vel) {
      const len = Math.floor(ctx.sampleRate * 0.045);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 6500;
      const g = ctx.createGain();
      g.gain.value = 0.045 * vel;
      src.connect(hp);
      hp.connect(g);
      g.connect(gainNode);
      src.start(t);
    }

    function playBass(freq, t, dur, vel) {
      const osc = ctx.createOscillator();
      const lp = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq * 0.5, t);
      lp.type = 'lowpass';
      lp.frequency.value = 280;
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.16 * vel, t + 0.03);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      osc.connect(lp);
      lp.connect(g);
      g.connect(gainNode);
      osc.start(t);
      osc.stop(t + dur + 0.04);
    }

    function playChord(freqs, t, dur, style) {
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = style === 'ambient_pad' || style === 'harmonic_drone' ? 950 : (style === 'felt_piano' ? 1450 : 1280);
      const chordBus = ctx.createGain();
      chordBus.gain.value = 1.0;
      chordBus.connect(lp);
      routeToStudio(lp, style === 'ambient_pad' || style === 'harmonic_drone' ? 0.58 : 0.34);

      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        const humanize = (Math.random() - 0.5) * 0.018;
        const startT = Math.max(ctx.currentTime, t + idx * (style === 'acoustic_guitar' ? 0.065 : 0.022) + humanize);
        const vel = 0.85 + Math.random() * 0.25;

        if (style === 'ambient_pad' || style === 'harmonic_drone') {
          osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
          osc.detune.value = (idx - 1.5) * 6;
          g.gain.setValueAtTime(0.0005, startT);
          g.gain.linearRampToValueAtTime(0.075 * vel, startT + dur * 0.35);
          g.gain.exponentialRampToValueAtTime(0.0008, startT + dur);
        } else if (style === 'acoustic_guitar') {
          osc.type = 'triangle';
          g.gain.setValueAtTime(0.0008, startT);
          g.gain.linearRampToValueAtTime(0.095 * vel, startT + 0.012);
          g.gain.exponentialRampToValueAtTime(0.0008, startT + Math.min(dur, 1.8));
        } else {
          osc.type = idx === 0 ? 'sine' : 'triangle';
          osc.detune.value = (Math.random() - 0.5) * 5;
          g.gain.setValueAtTime(0.0008, startT);
          g.gain.linearRampToValueAtTime(0.072 * vel, startT + 0.055);
          g.gain.exponentialRampToValueAtTime(0.0008, startT + dur);
        }

        osc.frequency.setValueAtTime(f, startT);
        osc.connect(g);
        g.connect(chordBus);
        osc.start(startT);
        osc.stop(startT + dur + 0.12);
      });
    }

    function playMelodyNote(freq, t, dur, style) {
      if (!freq || freq <= 0) return;
      const osc = ctx.createOscillator();
      const overtone = ctx.createOscillator();
      const lp = ctx.createBiquadFilter();
      const g = ctx.createGain();
      const humanize = (Math.random() - 0.5) * 0.014;
      const startT = Math.max(ctx.currentTime, t + humanize);
      const vel = 0.8 + Math.random() * 0.3;

      if (style === 'celesta_box') {
        osc.type = 'sine';
        overtone.type = 'sine';
        osc.frequency.setValueAtTime(freq, startT);
        overtone.frequency.setValueAtTime(freq * 2, startT);
        lp.frequency.value = 3800;
      } else if (style === 'synth_pulse') {
        osc.type = 'triangle';
        overtone.type = 'sine';
        osc.frequency.setValueAtTime(freq, startT);
        overtone.frequency.setValueAtTime(freq * 0.5, startT);
        lp.frequency.value = 1800;
      } else {
        osc.type = 'sine';
        overtone.type = 'triangle';
        osc.frequency.setValueAtTime(freq, startT);
        overtone.frequency.setValueAtTime(freq * 2, startT);
        lp.frequency.value = 2100;
      }

      const ovGain = ctx.createGain();
      ovGain.gain.value = style === 'celesta_box' ? 0.28 : 0.14;

      g.gain.setValueAtTime(0.0008, startT);
      g.gain.linearRampToValueAtTime((style === 'celesta_box' ? 0.075 : 0.088) * vel, startT + 0.018);
      g.gain.exponentialRampToValueAtTime(0.0008, startT + dur);

      osc.connect(lp);
      overtone.connect(ovGain);
      ovGain.connect(lp);
      lp.connect(g);
      routeToStudio(g, style === 'celesta_box' || style === 'ambient_pad' ? 0.55 : 0.38);

      osc.start(startT);
      overtone.start(startT);
      osc.stop(startT + dur + 0.08);
      overtone.stop(startT + dur + 0.08);
    }

    let step = 0;
    let barCount = 0;

    const runStep = () => {
      if (!state.ctx || state.ctx.state === 'closed') return;
      const now = ctx.currentTime + 0.03;
      const barStep = step % 8; // 8 eighth-notes per bar
      const chordIdx = Math.floor(step / 8) % track.chords.length;
      const chord = track.chords[chordIdx];
      const barDur = beatSec * 4;

      // Chord on beat 1 of each bar
      if (barStep === 0) {
        playChord(chord, now, barDur * 1.08, track.style);
        if (['lofi_rhodes', 'study_jazz', 'acoustic_guitar', 'synth_pulse'].includes(track.style)) {
          playBass(chord[0], now, barDur * 0.9, 0.92);
        }
        barCount++;
        // Auto-shuffle to next track every 24 bars (~75-95s) when shuffle is enabled
        if (state.shuffle && barCount >= 24 && !state.activeLocalTrackId) {
          barCount = 0;
          setTimeout(() => nextTrack(true), 20);
          return;
        }
      }

      // Walking bass mid-bar for jazz
      if (track.style === 'study_jazz' && (barStep === 4 || barStep === 6)) {
        playBass(chord[barStep === 4 ? 1 : 2] || chord[0], now, beatSec * 0.9, 0.78);
      }

      // Soft Percussion Grooves
      if (track.style === 'lofi_rhodes') {
        if (barStep === 0 || barStep === 5) playKick(now, 0.92);
        if (barStep === 2 || barStep === 6) playSnareBrush(now, 0.82, false);
        if (barStep % 2 === 1) playHat(now, 0.75);
      } else if (track.style === 'study_jazz') {
        if (barStep === 0) playKick(now, 0.65);
        if (barStep === 2 || barStep === 6) playSnareBrush(now, 0.9, true);
        if (barStep === 3 || barStep === 7) playHat(now, 0.6);
      } else if (track.style === 'synth_pulse') {
        if (barStep === 0 || barStep === 4) playKick(now, 0.82);
        if (barStep % 2 === 1) playHat(now, 0.65);
      }

      // Melody / Arpeggio
      const melIdx = step % track.melody.length;
      const melFreq = track.melody[melIdx];
      if (melFreq > 0) {
        const noteDur = track.style === 'ambient_pad' || track.style === 'harmonic_drone'
          ? beatSec * 3.5
          : (track.style === 'synth_pulse' ? beatSec * 0.55 : beatSec * 1.35);
        playMelodyNote(melFreq, now, noteDur, track.style);
      }

      step++;
    };

    runStep();
    const timer = setInterval(runStep, stepMs);
    cleanups.push(() => clearInterval(timer));
    return () => cleanups.forEach(fn => { try { fn(); } catch (_) {} });
  }

  // ==================== 3. 7-LAYER STEREO SOUND SYNTHESIZERS ====================
  function startLayerEngine(key) {
    const ctx = ensureBus();
    if (!ctx) return;
    const layer = state.layers[key];
    if (!layer) return;

    // If lofi layer and user selected a local MP3/M4A track, route local audio instead
    if (key === 'lofi' && state.activeLocalTrackId) {
      if (state.localGain) rampGain(state.localGain.gain, layer.vol, 0.14);
      if (state.localAudioEl && state.localAudioEl.paused) {
        state.localAudioEl.play().catch(() => {});
      }
      return;
    }

    if (layer.stopFn) return;

    const gain = ctx.createGain();
    gain.gain.value = 0.0001;
    gain.connect(state.masterGain);
    layer.gain = gain;
    const cleanups = [];

    if (key === 'rain') {
      const src = ctx.createBufferSource();
      src.buffer = createSeamlessNoiseBuffer(ctx, 5, 'pink');
      src.loop = true;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 1150;
      bp.Q.value = 0.65;
      const hs = ctx.createBiquadFilter();
      hs.type = 'highshelf';
      hs.frequency.value = 4200;
      hs.gain.value = -5;
      src.connect(bp); bp.connect(hs); hs.connect(gain);
      src.start();
      cleanups.push(() => { try { src.stop(); } catch (_) {} });
    } else if (key === 'brown') {
      const src = ctx.createBufferSource();
      src.buffer = createSeamlessNoiseBuffer(ctx, 6, 'brown');
      src.loop = true;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 340;
      src.connect(lp); lp.connect(gain);
      src.start();
      cleanups.push(() => { try { src.stop(); } catch (_) {} });
    } else if (key === 'library') {
      const src = ctx.createBufferSource();
      src.buffer = createSeamlessNoiseBuffer(ctx, 6, 'pink');
      src.loop = true;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 480;
      bp.Q.value = 0.9;
      src.connect(bp); bp.connect(gain);
      src.start();
      cleanups.push(() => { try { src.stop(); } catch (_) {} });
    } else if (key === 'wind') {
      const src = ctx.createBufferSource();
      src.buffer = createSeamlessNoiseBuffer(ctx, 6, 'pink');
      src.loop = true;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 540;
      bp.Q.value = 1.6;
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 0.14;
      lfoGain.gain.value = 260;
      lfo.connect(lfoGain); lfoGain.connect(bp.frequency);
      src.connect(bp); bp.connect(gain);
      src.start(); lfo.start();
      cleanups.push(() => { try { src.stop(); lfo.stop(); } catch (_) {} });
    } else if (key === 'fireplace') {
      const rumble = ctx.createBufferSource();
      rumble.buffer = createSeamlessNoiseBuffer(ctx, 5, 'brown');
      rumble.loop = true;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 190;
      const rGain = ctx.createGain();
      rGain.gain.value = 0.85;
      rumble.connect(lp); lp.connect(rGain); rGain.connect(gain);
      rumble.start();
      cleanups.push(() => { try { rumble.stop(); } catch (_) {} });

      const crackleBuf = ctx.createBuffer(2, Math.floor(ctx.sampleRate * 4), ctx.sampleRate);
      for (let ch = 0; ch < 2; ch++) {
        const d = crackleBuf.getChannelData(ch);
        for (let i = 0; i < d.length; i++) {
          const r = Math.random();
          d[i] = r > 0.9992 ? (Math.random() * 0.8 - 0.4) : (r > 0.9975 ? (Math.random() * 0.25 - 0.125) : 0);
        }
      }
      const crackle = ctx.createBufferSource();
      crackle.buffer = crackleBuf;
      crackle.loop = true;
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 1600;
      const cGain = ctx.createGain();
      cGain.gain.value = 0.72;
      crackle.connect(hp); hp.connect(cGain); cGain.connect(gain);
      crackle.start();
      cleanups.push(() => { try { crackle.stop(); } catch (_) {} });
    } else if (key === 'lofi') {
      const stopMusic = buildMusicEngine(ctx, gain, getActiveTrack());
      cleanups.push(stopMusic);
    } else if (key === 'binaural') {
      const base = 200;
      const diff = state.binauralHz === 40 ? 40 : 10;
      const oscL = ctx.createOscillator();
      const oscR = ctx.createOscillator();
      oscL.type = 'sine';
      oscR.type = 'sine';
      oscL.frequency.value = base;
      oscR.frequency.value = base + diff;

      const merger = ctx.createChannelMerger(2);
      const gL = ctx.createGain();
      const gR = ctx.createGain();
      gL.gain.value = 0.22;
      gR.gain.value = 0.22;
      oscL.connect(gL); gL.connect(merger, 0, 0);
      oscR.connect(gR); gR.connect(merger, 0, 1);
      merger.connect(gain);
      oscL.start(); oscR.start();
      cleanups.push(() => { try { oscL.stop(); oscR.stop(); } catch (_) {} });
    }

    layer.stopFn = () => {
      cleanups.forEach(fn => { try { fn(); } catch (_) {} });
      try { gain.disconnect(); } catch (_) {}
      layer.gain = null;
      layer.stopFn = null;
    };
  }

  function stopLayerEngine(key) {
    const layer = state.layers[key];
    if (!layer) return;
    if (key === 'lofi' && state.activeLocalTrackId && state.localAudioEl) {
      try { state.localAudioEl.pause(); } catch (_) {}
    }
    if (!layer.stopFn) return;
    if (layer.gain && state.ctx) {
      const fn = layer.stopFn;
      rampGain(layer.gain.gain, 0.0001, 0.14);
      setTimeout(() => { try { fn(); } catch (_) {} }, 160);
    } else {
      layer.stopFn();
    }
  }

  function setLayerVolume(key, vol01, silentSync) {
    const layer = state.layers[key];
    if (!layer) return;
    const v = Math.max(0, Math.min(1, Number(vol01) || 0));
    layer.vol = v;
    if (v > 0.005) {
      startLayerEngine(key);
      if (key === 'lofi' && state.activeLocalTrackId && state.localGain) {
        rampGain(state.localGain.gain, v, 0.12);
      } else if (layer.gain) {
        rampGain(layer.gain.gain, v * 0.65, 0.12);
      }
      snapshotNonZeroMix();
    } else {
      stopLayerEngine(key);
    }
    if (!silentSync) syncAllUI();
  }

  function snapshotNonZeroMix() {
    const snap = {};
    let any = false;
    LAYERS_META.forEach(m => {
      if (state.layers[m.key].vol > 0.005) {
        snap[m.key] = Math.round(state.layers[m.key].vol * 100) / 100;
        any = true;
      }
    });
    if (any) {
      state.lastNonZeroMix = snap;
      persist();
    }
  }

  function isPlaying() {
    if (state.activeLocalTrackId && state.localAudioEl && !state.localAudioEl.paused) return true;
    return LAYERS_META.some(m => state.layers[m.key].vol > 0.005);
  }

  // ==================== TRACK SELECTION & TRANSPORT ====================
  function selectTrack(trackId, autoPlayIfSilent) {
    const found = TRACKS.find(t => t.id === trackId);
    if (!found) return;
    stopLocalAudioEl();
    state.currentTrackId = found.id;
    persist();

    const lofiLayer = state.layers.lofi;
    const wasPlaying = lofiLayer.vol > 0.005;
    if (wasPlaying) {
      // Smooth crossfade switch
      if (lofiLayer.stopFn) {
        const oldStop = lofiLayer.stopFn;
        if (lofiLayer.gain && state.ctx) rampGain(lofiLayer.gain.gain, 0.0001, 0.25);
        lofiLayer.stopFn = null;
        setTimeout(() => { try { oldStop(); } catch (_) {} }, 280);
      }
      startLayerEngine('lofi');
      if (lofiLayer.gain) rampGain(lofiLayer.gain.gain, lofiLayer.vol * 0.65, 0.35);
    } else if (autoPlayIfSilent !== false) {
      setLayerVolume('lofi', 0.48, true);
    }
    syncAllUI();
  }

  function nextTrack(fromAutoShuffle) {
    const idx = TRACKS.findIndex(t => t.id === state.currentTrackId);
    let nextIdx = (idx + 1) % TRACKS.length;
    if (state.shuffle && TRACKS.length > 1) {
      let tries = 0;
      do { nextIdx = Math.floor(Math.random() * TRACKS.length); tries++; } while (nextIdx === idx && tries < 6);
    }
    selectTrack(TRACKS[nextIdx].id, !fromAutoShuffle);
  }

  function prevTrack() {
    const idx = TRACKS.findIndex(t => t.id === state.currentTrackId);
    const prevIdx = (idx - 1 + TRACKS.length) % TRACKS.length;
    selectTrack(TRACKS[prevIdx].id, true);
  }

  function toggleShuffle() {
    state.shuffle = !state.shuffle;
    persist();
    syncAllUI();
  }

  function applyPreset(presetId) {
    const preset = PRESETS[presetId];
    if (!preset) return;
    stopLocalAudioEl();
    state.activePreset = presetId;
    if (preset.trackId && preset.trackId !== state.currentTrackId) {
      state.currentTrackId = preset.trackId;
      if (state.layers.lofi && state.layers.lofi.stopFn) {
        try { state.layers.lofi.stopFn(); } catch (_) {}
      }
    }
    LAYERS_META.forEach(m => {
      const target = preset.mix[m.key] || 0;
      setLayerVolume(m.key, target, true);
    });
    if (state.syncHeader && preset.headerScene && window.IeltsHeaderCinemaV122 && typeof window.IeltsHeaderCinemaV122.setHeaderScene === 'function') {
      try { window.IeltsHeaderCinemaV122.setHeaderScene(preset.headerScene); } catch (_) {}
    }
    persist();
    syncAllUI();
  }

  function saveCustomMix() {
    const snap = {};
    let any = false;
    LAYERS_META.forEach(m => {
      if (state.layers[m.key].vol > 0.005) {
        snap[m.key] = Math.round(state.layers[m.key].vol * 100) / 100;
        any = true;
      }
    });
    if (!any) {
      if (typeof window.showToast === 'function') window.showToast('🎧 Kéo ít nhất 1 thanh âm lượng trước khi lưu Mix riêng.');
      return;
    }
    state.customMix = snap;
    state.activePreset = 'custom';
    persist();
    syncAllUI();
    if (typeof window.showToast === 'function') window.showToast('💾 Đã lưu Mix âm thanh cá nhân của bạn!');
  }

  function applyCustomMix() {
    if (!state.customMix) return;
    state.activePreset = 'custom';
    LAYERS_META.forEach(m => setLayerVolume(m.key, state.customMix[m.key] || 0, true));
    persist();
    syncAllUI();
  }

  function setMasterVolume(v01) {
    state.masterVol = Math.max(0, Math.min(1, Number(v01) || 0));
    if (state.masterGain) rampGain(state.masterGain.gain, state.masterVol, 0.08);
    persist();
    syncAllUI();
  }

  function setWarmth(db) {
    state.warmth = Math.max(-12, Math.min(6, Number(db) || 0));
    if (state.warmthFilter) state.warmthFilter.gain.value = state.warmth;
    persist();
    syncAllUI();
  }

  function setReverbMix(v01) {
    state.reverbMix = Math.max(0, Math.min(0.75, Number(v01) || 0));
    if (state.reverbGain) rampGain(state.reverbGain.gain, state.reverbMix, 0.12);
    persist();
    syncAllUI();
  }

  function setBinauralHz(hz) {
    state.binauralHz = hz === 40 ? 40 : 10;
    if (state.layers.binaural.vol > 0.005) {
      const prev = state.layers.binaural.vol;
      stopLayerEngine('binaural');
      setTimeout(() => setLayerVolume('binaural', prev), 180);
    }
    persist();
    syncAllUI();
  }

  function stopAll() {
    if (state.localAudioEl) { try { state.localAudioEl.pause(); } catch (_) {} }
    LAYERS_META.forEach(m => setLayerVolume(m.key, 0, true));
    syncAllUI();
  }

  function toggleQuickPlayPause() {
    if (isPlaying()) {
      snapshotNonZeroMix();
      stopAll();
    } else if (state.activeLocalTrackId && state.localAudioEl) {
      ensureBus();
      state.localAudioEl.play().catch(() => {});
      syncAllUI();
    } else {
      const restore = state.lastNonZeroMix || PRESETS.tokyo_rain.mix;
      LAYERS_META.forEach(m => setLayerVolume(m.key, restore[m.key] || 0, true));
      syncAllUI();
    }
  }

  function resumeIfPausedForPomodoro() {
    if (!isPlaying()) toggleQuickPlayPause();
  }

  function pauseIfPlayingForPomodoro() {
    if (isPlaying()) {
      snapshotNonZeroMix();
      stopAll();
    }
  }

  // ==================== 4. SMART AUTO-DUCKING WITH TTS & LISTENING ====================
  let duckRestoreTimer = null;
  function setDucking(shouldDuck) {
    return handleDuckState(shouldDuck);
  }
  function handleDuckState(shouldDuck) {
    if (!state.autoDuck || !state.duckGain) return;
    if (duckRestoreTimer) { clearTimeout(duckRestoreTimer); duckRestoreTimer = null; }
    if (shouldDuck) {
      state.isDucking = true;
      rampGain(state.duckGain.gain, 0.18, 0.14);
    } else {
      duckRestoreTimer = setTimeout(() => {
        state.isDucking = false;
        if (state.duckGain) rampGain(state.duckGain.gain, 1.0, 0.42);
      }, 220);
    }
  }

  window.addEventListener('ielts-tts-state', (ev) => {
    const st = ev && ev.detail ? ev.detail.state : '';
    if (st === 'playing') handleDuckState(true);
    else if (st === 'ready' || st === 'error') handleDuckState(false);
  });

  document.addEventListener('play', (ev) => {
    const el = ev && ev.target;
    if (!el || el === state.localAudioEl) return;
    if (el.tagName === 'AUDIO' || el.tagName === 'VIDEO') {
      if (el.muted || el.closest('#v122HeaderCinemaLayer')) return;
      handleDuckState(true);
    }
  }, true);

  document.addEventListener('pause', (ev) => {
    const el = ev && ev.target;
    if (el && el !== state.localAudioEl && (el.tagName === 'AUDIO' || el.tagName === 'VIDEO') && !el.muted) handleDuckState(false);
  }, true);
  document.addEventListener('ended', (ev) => {
    const el = ev && ev.target;
    if (el && el !== state.localAudioEl && (el.tagName === 'AUDIO' || el.tagName === 'VIDEO') && !el.muted) handleDuckState(false);
  }, true);

  // ==================== 5. HEADER QUICK FOCUS PILL & POPOVER (MINI-PLAYER v3) ====================
  let popoverOpen = false;

  function renderLocalTrackLists() {
    document.querySelectorAll('[data-v124-local-list]').forEach(box => {
      if (!state.localTracks.length) {
        box.innerHTML = '<div class="v124-local-empty">Chưa có bài nhạc cá nhân nào. Bấm "＋ Thêm MP3/M4A" để phát offline cùng tiếng mưa/lò sưởi.</div>';
        return;
      }
      box.innerHTML = state.localTracks.map(t => `
        <div class="v124-local-row ${state.activeLocalTrackId === t.id ? 'is-active' : ''}">
          <button type="button" class="v124-local-play" data-v124-play-local="${t.id}">
            <span>${state.activeLocalTrackId === t.id ? '🔊' : '🎵'}</span>
            <span class="v124-local-name">${t.name}</span>
          </button>
          <button type="button" class="v124-local-del" data-v124-del-local="${t.id}" title="Xóa bài này">✕</button>
        </div>
      `).join('');

      box.querySelectorAll('[data-v124-play-local]').forEach(b => {
        b.addEventListener('click', (e) => {
          e.stopPropagation();
          playLocalTrack(b.getAttribute('data-v124-play-local'));
        });
      });
      box.querySelectorAll('[data-v124-del-local]').forEach(b => {
        b.addEventListener('click', (e) => {
          e.stopPropagation();
          deleteLocalTrack(b.getAttribute('data-v124-del-local'));
        });
      });
    });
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

    const curTrack = getActiveTrack();

    wrap.innerHTML = `
      <div id="v123HeaderFocusPill" class="v123-hdr-pill" role="group" aria-label="Điều khiển âm thanh Focus">
        <button type="button" id="v123HeaderFocusBtn" class="v123-hdr-main-btn" title="Focus Audio Studio v3 (8 bài nhạc & 7 lớp Stereo)">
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
              <div class="v123-pop-title">Focus Audio Studio v3</div>
              <div class="v123-pop-sub" id="v123PopStatus">8 bài nhạc · 7 lớp Stereo 3D</div>
            </div>
          </div>
          <button type="button" id="v123PopMuteBtn" class="v123-pop-mute-btn">▶ Phát</button>
        </div>

        <!-- Mini Track Player v3 -->
        <div class="v124-mini-player">
          <div class="v124-mp-info">
            <span class="v124-mp-ico" id="v124PopTrackIco">${curTrack.icon}</span>
            <div class="v124-mp-meta">
              <div class="v124-mp-title" id="v124PopTrackTitle">${curTrack.title}</div>
              <div class="v124-mp-genre" id="v124PopTrackGenre">${curTrack.genre}</div>
            </div>
          </div>
          <div class="v124-mp-ctrl">
            <button type="button" id="v124PopPrevBtn" class="v124-mp-btn" title="Bài trước">⏮</button>
            <button type="button" id="v124PopNextBtn" class="v124-mp-btn" title="Bài tiếp theo">⏭</button>
            <button type="button" id="v124PopShuffleBtn" class="v124-mp-btn ${state.shuffle ? 'is-on' : ''}" title="Phát ngẫu nhiên (Shuffle)">🔀</button>
          </div>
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

        <div class="v123-pop-foot v124-pop-foot-row">
          <button type="button" id="v123OpenFullFocusBtn" class="v123-pop-full-btn">✨ Focus Room 2K ↗</button>
          <button type="button" id="v124PopZenBtn" class="v124-pop-zen-btn" title="Chế độ Zen toàn màn hình">🌌 Zen</button>
        </div>
      </div>
    `;

    anchor.parentNode.insertBefore(wrap, anchor);

    const mainBtn = wrap.querySelector('#v123HeaderFocusBtn');
    const quickPlayBtn = wrap.querySelector('#v123HeaderQuickPlayBtn');
    const pop = wrap.querySelector('#v123FocusPopover');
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
      const popW = 304;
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

    quickPlayBtn.addEventListener('click', (e) => { e.stopPropagation(); toggleQuickPlayPause(); });
    pop.querySelector('#v123PopMuteBtn').addEventListener('click', (e) => { e.stopPropagation(); toggleQuickPlayPause(); });
    pop.querySelector('#v124PopPrevBtn').addEventListener('click', (e) => { e.stopPropagation(); prevTrack(); });
    pop.querySelector('#v124PopNextBtn').addEventListener('click', (e) => { e.stopPropagation(); nextTrack(false); });
    pop.querySelector('#v124PopShuffleBtn').addEventListener('click', (e) => { e.stopPropagation(); toggleShuffle(); });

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
    pop.querySelector('#v124PopZenBtn').addEventListener('click', () => {
      popoverOpen = false;
      pop.classList.add('hidden');
      if (window.IeltsPomodoroProV124 && typeof window.IeltsPomodoroProV124.openZenMode === 'function') {
        window.IeltsPomodoroProV124.openZenMode();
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

  // ==================== 6. UPGRADE FOCUS ROOM MODAL (8-TRACK DECK + MASTERING + 7 LAYERS) ====================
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
        if (typeof ctx2d.roundRect === 'function') ctx2d.roundRect(x, y, barW, bh, 3);
        else ctx2d.rect(x, y, barW, bh);
        ctx2d.fill();
      }
      vizRaf = requestAnimationFrame(draw);
    };
    vizRaf = requestAnimationFrame(draw);
  }

  function upgradeFocusRoomModal(modalEl) {
    if (!modalEl || modalEl.querySelector('#v123StudioPanel')) return;
    const oldMixerList = modalEl.querySelector('.v97-mixer-list');
    if (!oldMixerList) return;

    const oldSectionLabel = oldMixerList.previousElementSibling;
    if (oldSectionLabel && oldSectionLabel.classList.contains('v96-section-label')) {
      oldSectionLabel.style.display = 'none';
    }
    oldMixerList.style.display = 'none';

    const curTrack = getActiveTrack();
    const panel = document.createElement('div');
    panel.id = 'v123StudioPanel';
    panel.className = 'v123-studio-panel';
    panel.innerHTML = `
      <div class="v123-studio-top">
        <div>
          <div class="v123-studio-title">🎛️ Focus Audio Studio v3 · 8 Bài Nhạc & 7 Lớp Stereo 3D</div>
          <div class="v123-studio-sub">Stereo Reverb · Tape Warmth · Soft Limiter · Smart Auto-Ducking</div>
        </div>
        <canvas id="v123FocusVisualizer" class="v123-viz-canvas" width="180" height="36" aria-label="Sóng âm thanh trực tiếp"></canvas>
      </div>

      <!-- 8-Track Studio Music Deck -->
      <div class="v124-track-deck">
        <div class="v124-td-head">
          <div class="v124-td-now">
            <span class="v124-td-ico" id="v124ModalTrackIco">${curTrack.icon}</span>
            <div>
              <div class="v124-td-title" id="v124ModalTrackTitle">${curTrack.title}</div>
              <div class="v124-td-genre" id="v124ModalTrackGenre">${curTrack.genre}</div>
            </div>
          </div>
          <div class="v124-td-actions">
            <button type="button" id="v124ModalPrevBtn" class="v124-mp-btn" title="Bài trước">⏮</button>
            <button type="button" id="v124ModalNextBtn" class="v124-mp-btn" title="Bài tiếp">⏭</button>
            <button type="button" id="v124ModalShuffleBtn" class="v124-mp-btn ${state.shuffle ? 'is-on' : ''}" title="Phát ngẫu nhiên">🔀</button>
            <label class="v124-import-btn" title="Nhập bài MP3/M4A từ máy (lưu offline)">
              <span>＋ MP3/M4A</span>
              <input type="file" id="v124ImportFileInput" accept="audio/*" style="display:none" />
            </label>
          </div>
        </div>

        <div class="v124-track-grid">
          ${TRACKS.map(t => `
            <button type="button" class="v124-track-chip ${t.id === state.currentTrackId && !state.activeLocalTrackId ? 'is-active' : ''}" data-v124-track="${t.id}">
              <span class="v124-tc-ico">${t.icon}</span>
              <span class="v124-tc-text">
                <strong>${t.title}</strong>
                <small>${t.genre}</small>
              </span>
            </button>
          `).join('')}
        </div>
        <div class="v124-local-box" data-v124-local-list></div>
      </div>

      <!-- Mastering DSP Controls -->
      <div class="v123-dsp-bar v124-dsp-3col">
        <div class="v123-dsp-ctrl">
          <div class="v123-dsp-lbl"><span>🔊 Master</span><strong id="v123ModalMasterVal">${Math.round(state.masterVol * 100)}%</strong></div>
          <input type="range" id="v123ModalMasterSl" class="v123-slider" min="5" max="100" step="5" value="${Math.round(state.masterVol * 100)}" />
        </div>
        <div class="v123-dsp-ctrl">
          <div class="v123-dsp-lbl"><span>🌅 Độ ấm</span><strong id="v123ModalWarmthVal">${state.warmth <= -3 ? 'Ấm sâu' : (state.warmth >= 2 ? 'Sáng rõ' : 'Cân bằng')}</strong></div>
          <input type="range" id="v123ModalWarmthSl" class="v123-slider" min="-10" max="4" step="1" value="${state.warmth}" />
        </div>
        <div class="v123-dsp-ctrl">
          <div class="v123-dsp-lbl"><span>🏛️ Reverb</span><strong id="v124ModalReverbVal">${Math.round(state.reverbMix * 100)}%</strong></div>
          <input type="range" id="v124ModalReverbSl" class="v123-slider" min="0" max="70" step="5" value="${Math.round(state.reverbMix * 100)}" />
        </div>
      </div>

      <div class="v123-binaural-row">
        <span class="v123-bin-lbl">🧠 Sóng não:</span>
        <button type="button" class="v123-bin-btn ${state.binauralHz === 10 ? 'is-on' : ''}" data-v123-hz="10">Alpha 10Hz</button>
        <button type="button" class="v123-bin-btn ${state.binauralHz === 40 ? 'is-on' : ''}" data-v123-hz="40">Gamma 40Hz</button>
        <span class="v123-duck-badge" id="v123ModalDuckBadge">🎙️ Auto-Ducking: ${state.autoDuck ? 'BẬT' : 'TẮT'}</span>
        <label class="v123-sync-chk">
          <input type="checkbox" id="v123ModalSyncHdr" ${state.syncHeader ? 'checked' : ''} />
          <span>Đồng bộ Header</span>
        </label>
      </div>

      <div class="v123-preset-grid">
        ${Object.values(PRESETS).map(p => `
          <button type="button" class="v123-preset-chip" data-v123-preset="${p.id}">
            <span>${p.icon}</span><span>${p.fullLabel}</span>
          </button>
        `).join('')}
        <button type="button" id="v123CustomMixBtn" class="v123-preset-chip ${state.customMix ? '' : 'is-dim'}" title="Phát Mix cá nhân đã lưu">
          <span>⭐</span><span>Mix của tôi</span>
        </button>
        <button type="button" id="v123SaveMixBtn" class="v123-preset-chip v123-save-chip">
          <span>💾</span><span>Lưu Mix này</span>
        </button>
        <button type="button" id="v123MuteAllBtn" class="v123-preset-chip v123-mute-chip">
          <span>🔇</span><span>Tắt hết</span>
        </button>
      </div>

      <div class="v123-layer-grid">
        ${LAYERS_META.map(m => `
          <div class="v123-layer-row">
            <div class="v123-layer-meta">
              <span class="v123-layer-ico">${m.icon}</span>
              <span class="v123-layer-name">${m.label}</span>
              <span class="v123-layer-tag">${m.tag}</span>
            </div>
            <input type="range" class="v123-slider" data-v123-layer="${m.key}" min="0" max="100" step="5" value="${Math.round(state.layers[m.key].vol * 100)}" />
            <span class="v123-layer-val" data-v123-val="${m.key}">${Math.round(state.layers[m.key].vol * 100)}%</span>
          </div>
        `).join('')}
      </div>
    `;

    oldMixerList.parentNode.insertBefore(panel, oldMixerList.nextSibling);

    panel.querySelector('#v124ModalPrevBtn').addEventListener('click', () => prevTrack());
    panel.querySelector('#v124ModalNextBtn').addEventListener('click', () => nextTrack(false));
    panel.querySelector('#v124ModalShuffleBtn').addEventListener('click', () => toggleShuffle());
    panel.querySelector('#v124ImportFileInput').addEventListener('change', (e) => {
      const f = e.target && e.target.files && e.target.files[0];
      if (f) importLocalAudioFile(f);
      e.target.value = '';
    });
    panel.querySelectorAll('[data-v124-track]').forEach(btn => {
      btn.addEventListener('click', () => selectTrack(btn.getAttribute('data-v124-track'), true));
    });

    panel.querySelector('#v123ModalMasterSl').addEventListener('input', (e) => setMasterVolume(parseInt(e.target.value, 10) / 100));
    panel.querySelector('#v123ModalWarmthSl').addEventListener('input', (e) => setWarmth(parseInt(e.target.value, 10)));
    panel.querySelector('#v124ModalReverbSl').addEventListener('input', (e) => setReverbMix(parseInt(e.target.value, 10) / 100));
    panel.querySelector('#v123ModalSyncHdr').addEventListener('change', (e) => { state.syncHeader = Boolean(e.target.checked); persist(); });

    panel.querySelectorAll('[data-v123-hz]').forEach(btn => {
      btn.addEventListener('click', () => setBinauralHz(parseInt(btn.getAttribute('data-v123-hz'), 10)));
    });
    panel.querySelectorAll('[data-v123-preset]').forEach(btn => {
      btn.addEventListener('click', () => applyPreset(btn.getAttribute('data-v123-preset')));
    });
    panel.querySelector('#v123CustomMixBtn').addEventListener('click', () => {
      if (state.customMix) applyCustomMix();
      else if (typeof window.showToast === 'function') window.showToast('⭐ Chưa có Mix lưu — hãy kéo các thanh trượt rồi bấm "Lưu Mix này".');
    });
    panel.querySelector('#v123SaveMixBtn').addEventListener('click', saveCustomMix);
    panel.querySelector('#v123MuteAllBtn').addEventListener('click', stopAll);

    panel.querySelectorAll('[data-v123-layer]').forEach(sl => {
      sl.addEventListener('input', (e) => {
        const k = sl.getAttribute('data-v123-layer');
        state.activePreset = null;
        setLayerVolume(k, parseInt(e.target.value, 10) / 100);
      });
    });

    renderLocalTrackLists();
    startModalVisualizer(panel.querySelector('#v123FocusVisualizer'));
    syncAllUI();
  }

  function syncAllUI() {
    const playing = isPlaying();
    const curTrack = getActiveTrack();
    const localRec = state.activeLocalTrackId ? state.localTracks.find(t => t.id === state.activeLocalTrackId) : null;
    const displayTitle = localRec ? localRec.name : curTrack.title;
    const displayGenre = localRec ? 'Nhạc cá nhân · Offline' : curTrack.genre;
    const displayIco = localRec ? '🎵' : curTrack.icon;

    const pill = document.getElementById('v123HeaderFocusPill');
    const txt = document.getElementById('v123HeaderFocusText');
    const qBtn = document.getElementById('v123HeaderQuickPlayBtn');
    const popDot = document.getElementById('v123PopDot');
    const popStatus = document.getElementById('v123PopStatus');
    const popMute = document.getElementById('v123PopMuteBtn');

    const activePresetObj = state.activePreset && PRESETS[state.activePreset];
    const shortLabel = playing
      ? (localRec ? localRec.name : (activePresetObj ? activePresetObj.label : curTrack.title))
      : 'Focus';

    if (pill) pill.classList.toggle('is-playing', playing);
    if (txt) txt.textContent = shortLabel;
    if (qBtn) qBtn.textContent = playing ? '⏸' : '▶';
    if (popDot) popDot.classList.toggle('is-live', playing);
    if (popStatus) popStatus.textContent = playing
      ? `Đang phát · ${displayTitle}`
      : '8 bài nhạc · 7 lớp Stereo 3D';
    if (popMute) popMute.textContent = playing ? '⏸ Tạm dừng' : '▶ Phát';

    // Sync track title/genre in Popover, Modal, and Zen Mode
    [
      ['v124PopTrackIco', displayIco],
      ['v124PopTrackTitle', displayTitle],
      ['v124PopTrackGenre', displayGenre],
      ['v124ModalTrackIco', displayIco],
      ['v124ModalTrackTitle', displayTitle],
      ['v124ModalTrackGenre', displayGenre],
      ['v124ZenTrackTitle', `${displayIco} ${displayTitle}`]
    ].forEach(([id, val]) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    });

    ['v124PopShuffleBtn', 'v124ModalShuffleBtn'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.classList.toggle('is-on', state.shuffle);
    });

    document.querySelectorAll('[data-v124-track]').forEach(btn => {
      btn.classList.toggle('is-active', !state.activeLocalTrackId && btn.getAttribute('data-v124-track') === state.currentTrackId);
    });

    const masterPct = Math.round(state.masterVol * 100);
    ['v123PopMasterVal', 'v123ModalMasterVal'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = masterPct + '%';
    });
    ['v123PopMasterSlider', 'v123ModalMasterSl'].forEach(id => {
      const el = document.getElementById(id);
      if (el && Number(el.value) !== masterPct) el.value = String(masterPct);
    });
    const wVal = document.getElementById('v123ModalWarmthVal');
    if (wVal) wVal.textContent = state.warmth <= -3 ? 'Ấm sâu' : (state.warmth >= 2 ? 'Sáng rõ' : 'Cân bằng');
    const rVal = document.getElementById('v124ModalReverbVal');
    if (rVal) rVal.textContent = Math.round(state.reverbMix * 100) + '%';

    document.querySelectorAll('[data-v123-layer]').forEach(sl => {
      const k = sl.getAttribute('data-v123-layer');
      const pct = Math.round(((state.layers[k] && state.layers[k].vol) || 0) * 100);
      if (Number(sl.value) !== pct) sl.value = String(pct);
    });
    document.querySelectorAll('[data-v123-val]').forEach(sp => {
      const k = sp.getAttribute('data-v123-val');
      const pct = Math.round(((state.layers[k] && state.layers[k].vol) || 0) * 100);
      sp.textContent = pct + '%';
    });
    document.querySelectorAll('[data-v123-preset]').forEach(btn => {
      btn.classList.toggle('is-active', btn.getAttribute('data-v123-preset') === state.activePreset);
    });
    document.querySelectorAll('[data-v123-hz]').forEach(btn => {
      btn.classList.toggle('is-on', parseInt(btn.getAttribute('data-v123-hz'), 10) === state.binauralHz);
    });
    const customBtn = document.getElementById('v123CustomMixBtn');
    if (customBtn) {
      customBtn.classList.toggle('is-dim', !state.customMix);
      customBtn.classList.toggle('is-active', state.activePreset === 'custom');
    }
    const zenPlayBtn = document.getElementById('v124ZenMusicPlayBtn');
    if (zenPlayBtn) zenPlayBtn.textContent = playing ? '⏸' : '▶';
  }

  function observeFocusRoomModal() {
    const check = () => {
      const m = document.getElementById('v96FocusStage') || document.getElementById('focusRoomModalV96');
      if (m) upgradeFocusRoomModal(m);
    };
    check();
    if (typeof MutationObserver !== 'undefined') {
      const mo = new MutationObserver(() => check());
      mo.observe(document.body, { childList: true, subtree: true });
    }
  }

  function boot() {
    mountHeaderFocusDock();
    setTimeout(mountHeaderFocusDock, 450);
    setTimeout(mountHeaderFocusDock, 1200);
    observeFocusRoomModal();
    loadLocalTracksList();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }

  window.IeltsFocusStudioV123 = {
    version: 'v124.0',
    LAYERS_META,
    PRESETS,
    TRACKS,
    setLayerVolume,
    applyPreset,
    selectTrack,
    nextTrack,
    prevTrack,
    toggleShuffle,
    importLocalAudioFile,
    deleteLocalTrack,
    playLocalTrack,
    saveCustomMix,
    applyCustomMix,
    setMasterVolume,
    setWarmth,
    setReverbMix,
    setBinauralHz,
    toggleQuickPlayPause,
    resumeIfPausedForPomodoro,
    pauseIfPlayingForPomodoro,
    stopAll,
    isPlaying,
    getAnalyser: () => state.analyser,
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
      reverbMix: state.reverbMix,
      autoDuck: state.autoDuck,
      binauralHz: state.binauralHz,
      activePreset: state.activePreset,
      currentTrackId: state.currentTrackId,
      shuffle: state.shuffle,
      localTracksCount: state.localTracks.length,
      playing: isPlaying()
    })
  };
})();
