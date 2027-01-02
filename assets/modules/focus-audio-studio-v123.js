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
    { key: 'binaural',  icon: '🧠', label: 'Sóng não 4 dải', tag: 'Tập trung', quick: true },
    { key: 'brown',     icon: '🌊', label: 'Brown Noise sâu',       tag: 'Chặn ồn',   quick: false },
    { key: 'library',   icon: '🏛️', label: 'Thư viện đêm',          tag: 'Không gian',quick: false },
    { key: 'wind',      icon: '🌲', label: 'Gió rừng thông',        tag: 'Tự nhiên',  quick: false }
  ];

  const BINAURAL_BANDS = [
    { hz: 6,  base: 180, name: 'Theta 6Hz',  desc: 'Thư giãn & Sáng tạo' },
    { hz: 10, base: 200, name: 'Alpha 10Hz', desc: 'Tập trung êm' },
    { hz: 16, base: 210, name: 'Beta 16Hz',  desc: 'Đọc & Phân tích' },
    { hz: 40, base: 220, name: 'Gamma 40Hz', desc: 'Ghi nhớ sâu' }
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
      headerScene: 'tokyo_rain', focusScene: 'rain', trackId: 'tokyo_lofi',
      mix: { rain: 0.55, lofi: 0.48, brown: 0.14 }
    },
    oxford_night: {
      id: 'oxford_night', icon: '🏛️', label: 'Thư viện Đêm', fullLabel: 'Thư viện Đêm Oxford',
      headerScene: 'night_library', focusScene: 'library', trackId: 'oxford_jazz',
      mix: { library: 0.56, fireplace: 0.34, lofi: 0.38, rain: 0.15 }
    },
    writing_hearth: {
      id: 'writing_hearth', icon: '🔥', label: 'Lò Sưởi', fullLabel: 'Lò Sưởi Writing',
      headerScene: 'oxford_sunset', focusScene: 'brown', trackId: 'kyoto_piano',
      mix: { fireplace: 0.60, lofi: 0.46, brown: 0.16 }
    },
    deep_reading: {
      id: 'deep_reading', icon: '🧠', label: 'Deep Alpha', fullLabel: 'Deep Reading Alpha',
      headerScene: null, focusScene: 'lofi', trackId: 'nordic_ambient',
      mix: { brown: 0.44, binaural: 0.34, lofi: 0.30, library: 0.18 }
    },
    cafe_rain: {
      id: 'cafe_rain', icon: '☕', label: 'Cà Phê Mưa', fullLabel: 'Quán Cà Phê Mưa',
      headerScene: 'tokyo_rain', focusScene: 'rain', trackId: 'acoustic_porch',
      mix: { rain: 0.48, lofi: 0.52, library: 0.20 }
    },
    forest_calm: {
      id: 'forest_calm', icon: '🌲', label: 'Rừng Thông', fullLabel: 'Rừng Thông Sáng',
      headerScene: 'morning_sun', focusScene: 'wind', trackId: 'celesta_box',
      mix: { wind: 0.54, lofi: 0.42, rain: 0.16, binaural: 0.18 }
    }
  };

  function escapeHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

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
    binauralHz: [6, 10, 16, 40].includes(Number(saved.binauralHz)) ? Number(saved.binauralHz) : 10,
    localLoopMode: saved.localLoopMode === 'one' ? 'one' : 'all',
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
    state.layers[m.key] = { vol: 0, gain: null, stopFn: null, stopTimer: null };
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
        localLoopMode: state.localLoopMode,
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

  function fmtMediaSec(sec) {
    if (!isFinite(sec) || sec < 0) return '00:00';
    const s = Math.floor(sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function syncLocalSeekUI() {
    const el = state.localAudioEl;
    const cur = (el && isFinite(el.currentTime)) ? el.currentTime : 0;
    const dur = (el && isFinite(el.duration) && el.duration > 0) ? el.duration : 0;
    const pct = dur > 0 ? Math.min(100, Math.round((cur / dur) * 100)) : 0;
    document.querySelectorAll('[data-v125-local-seek]').forEach(sl => {
      if (document.activeElement !== sl) sl.value = String(pct);
    });
    document.querySelectorAll('[data-v125-local-time]').forEach(sp => {
      sp.textContent = `${fmtMediaSec(cur)} / ${fmtMediaSec(dur)}`;
    });
  }

  function seekLocalTrack(pct01) {
    const el = state.localAudioEl;
    if (!el || !isFinite(el.duration) || el.duration <= 0) return;
    el.currentTime = Math.max(0, Math.min(el.duration, el.duration * Math.max(0, Math.min(1, Number(pct01) || 0))));
    syncLocalSeekUI();
  }

  function toggleLocalLoopMode() {
    state.localLoopMode = state.localLoopMode === 'one' ? 'all' : 'one';
    if (state.localAudioEl) {
      state.localAudioEl.loop = (state.localLoopMode === 'one' || state.localTracks.length <= 1);
    }
    persist();
    renderLocalTrackLists();
    syncAllUI();
  }

  function playNextLocalTrack(dir) {
    if (!state.localTracks.length) return;
    const idx = state.localTracks.findIndex(t => t.id === state.activeLocalTrackId);
    let targetIdx = 0;
    if (state.shuffle && state.localTracks.length > 1) {
      let tries = 0;
      do { targetIdx = Math.floor(Math.random() * state.localTracks.length); tries++; } while (targetIdx === idx && tries < 6);
    } else {
      targetIdx = ((idx < 0 ? 0 : idx) + (dir < 0 ? -1 : 1) + state.localTracks.length) % state.localTracks.length;
    }
    playLocalTrack(state.localTracks[targetIdx].id);
  }

  async function importLocalAudioFile(file, skipPlay) {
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
      if (!skipPlay) {
        await playLocalTrack(id);
        if (typeof window.showToast === 'function') window.showToast(`🎵 Đã nhập & phát "${cleanName}" (lưu offline)`);
      }
      return id;
    } catch (err) {
      if (typeof window.showToast === 'function') window.showToast('⚠️ Không thể lưu file nhạc này vào trình duyệt.');
      return null;
    }
  }

  async function importLocalAudioFiles(fileList) {
    const files = Array.from(fileList || []).filter(Boolean);
    if (!files.length) return [];
    const ids = [];
    for (let i = 0; i < files.length; i++) {
      const id = await importLocalAudioFile(files[i], i > 0);
      if (id) ids.push(id);
    }
    if (files.length > 1 && ids.length > 0 && typeof window.showToast === 'function') {
      window.showToast(`🎵 Đã nhập ${ids.length} bài nhạc cá nhân vào playlist offline!`);
    }
    return ids;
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
    if (state.localAudioEl) {
      state.localAudioEl.loop = (state.localLoopMode === 'one' || state.localTracks.length <= 1);
    }
    renderLocalTrackLists();
    syncAllUI();
  }

  // v126.0: Single-track music registry & async race token — guarantees 0 overlapping background tracks
  const activeMusicEngines = new Set();
  let musicGenSeq = 0;

  function killAllMusicEngines(fadeSec) {
    const fade = typeof fadeSec === 'number' ? fadeSec : 0.14;
    activeMusicEngines.forEach(entry => {
      try { entry.stopScheduler(); } catch (_) {}
      try {
        if (entry.gain && state.ctx && fade > 0.01) {
          rampGain(entry.gain.gain, 0.0001, fade);
          setTimeout(() => { try { entry.cleanup(); } catch (_) {} }, Math.round(fade * 1000) + 40);
        } else {
          entry.cleanup();
        }
      } catch (_) {}
    });
    activeMusicEngines.clear();
  }

  function stopLocalAudioEl(skipRender) {
    const hadActive = Boolean(state.activeLocalTrackId);
    state.activeLocalTrackId = null;
    if (state.localAudioEl) {
      try { state.localAudioEl.pause(); state.localAudioEl.currentTime = 0; } catch (_) {}
    }
    if (state.localObjectUrl) {
      try { URL.revokeObjectURL(state.localObjectUrl); } catch (_) {}
      state.localObjectUrl = null;
    }
    if (hadActive && !skipRender) renderLocalTrackLists();
  }

  async function playLocalTrack(id) {
    const mySeq = ++musicGenSeq;
    try {
      const db = await openMusicDb();
      if (mySeq !== musicGenSeq) return;
      const tx = db.transaction(IDB_STORE, 'readonly');
      const rec = await new Promise((res, rej) => {
        const r = tx.objectStore(IDB_STORE).get(id);
        r.onsuccess = () => res(r.result);
        r.onerror = () => rej(r.error);
      });
      if (mySeq !== musicGenSeq || !rec || !rec.blob) return;

      const ctx = ensureBus();
      if (!ctx || mySeq !== musicGenSeq) return;

      // Stop all procedural lofi engines & legacy v96 ambient so they never overlap
      killAllMusicEngines(0.08);
      if (state.layers.lofi) {
        if (state.layers.lofi.stopTimer) { clearTimeout(state.layers.lofi.stopTimer); state.layers.lofi.stopTimer = null; }
        if (state.layers.lofi.stopFn) { try { state.layers.lofi.stopFn(); } catch (_) {} }
        state.layers.lofi.stopFn = null;
        state.layers.lofi.gain = null;
      }
      if (window.IeltsGenZRoleplayV96 && typeof window.IeltsGenZRoleplayV96.stopAllAmbient === 'function') {
        try { window.IeltsGenZRoleplayV96.stopAllAmbient(); } catch (_) {}
      }

      stopLocalAudioEl(true);
      state.activeLocalTrackId = id;
      state.localObjectUrl = URL.createObjectURL(rec.blob);

      if (!state.localAudioEl) {
        const el = document.createElement('audio');
        el.crossOrigin = 'anonymous';
        el.preload = 'auto';
        el.addEventListener('timeupdate', syncLocalSeekUI);
        el.addEventListener('loadedmetadata', syncLocalSeekUI);
        el.addEventListener('ended', () => {
          if (!state.activeLocalTrackId) return;
          if (state.localLoopMode === 'one' || state.localTracks.length <= 1) {
            el.currentTime = 0;
            el.play().catch(() => {});
          } else {
            playNextLocalTrack(1);
          }
        });
        state.localAudioEl = el;
      }
      state.localAudioEl.loop = (state.localLoopMode === 'one' || state.localTracks.length <= 1);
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
      renderLocalTrackLists();
      syncLocalSeekUI();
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

    // Reusable wet-send buses (prevents per-note GainNode accumulation on state.reverbSend)
    const wetBusCache = new Map();
    function getWetBus(wetLevel) {
      if (!state.reverbSend || wetLevel <= 0) return null;
      const key = Math.round(wetLevel * 100);
      if (!wetBusCache.has(key)) {
        const send = ctx.createGain();
        send.gain.value = wetLevel;
        send.connect(state.reverbSend);
        wetBusCache.set(key, send);
        cleanups.push(() => { try { send.disconnect(); } catch (_) {} });
      }
      return wetBusCache.get(key);
    }

    // Helper: route voice to dry + shared stereo reverb send
    function routeToStudio(node, wetLevel) {
      node.connect(gainNode);
      const wetBus = getWetBus(wetLevel);
      if (wetBus) node.connect(wetBus);
    }

    // Pre-allocated percussion noise buffers (zero per-hit GC churn)
    function makePercBuf(sec, expPow) {
      const len = Math.max(64, Math.floor(ctx.sampleRate * sec));
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, expPow);
      return buf;
    }
    const snareBuf = makePercBuf(0.11, 2.6);
    const brushBuf = makePercBuf(0.14, 1.8);
    const hatBuf = makePercBuf(0.045, 3.2);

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
      const src = ctx.createBufferSource();
      src.buffer = isBrush ? brushBuf : snareBuf;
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
      const src = ctx.createBufferSource();
      src.buffer = hatBuf;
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

    // P2 Web Audio Lookahead Scheduler (sample-accurate timing + subtle musical swing)
    const stepSec = beatSec / 2; // Exact 8th-note grid (zero rounding drift)
    const SCHEDULE_AHEAD_SEC = 0.14;
    const LOOKAHEAD_MS = 25;
    let step = 0;
    let barCount = 0;
    let nextNoteTime = ctx.currentTime + 0.04;
    let stopped = false;

    const scheduleStep = (stepNum, time) => {
      const barStep = stepNum % 8; // 8 eighth-notes per bar
      const chordIdx = Math.floor(stepNum / 8) % track.chords.length;
      const chord = track.chords[chordIdx];
      const barDur = beatSec * 4;
      const swingOffset = (barStep % 2 === 1 && (track.style === 'lofi_rhodes' || track.style === 'study_jazz'))
        ? stepSec * 0.12
        : 0;
      const t = time + swingOffset;

      // Chord on beat 1 of each bar
      if (barStep === 0) {
        playChord(chord, t, barDur * 1.08, track.style);
        if (['lofi_rhodes', 'study_jazz', 'acoustic_guitar', 'synth_pulse'].includes(track.style)) {
          playBass(chord[0], t, barDur * 0.9, 0.92);
        }
        barCount++;
        // Auto-shuffle to next track every 24 bars (~75-95s) when shuffle is enabled
        if (state.shuffle && barCount >= 24 && !state.activeLocalTrackId) {
          barCount = 0;
          stopped = true;
          setTimeout(() => nextTrack(true), 20);
          return false;
        }
      }

      // Walking bass mid-bar for jazz
      if (track.style === 'study_jazz' && (barStep === 4 || barStep === 6)) {
        playBass(chord[barStep === 4 ? 1 : 2] || chord[0], t, beatSec * 0.9, 0.78);
      }

      // Soft Percussion Grooves
      if (track.style === 'lofi_rhodes') {
        if (barStep === 0 || barStep === 5) playKick(t, 0.92);
        if (barStep === 2 || barStep === 6) playSnareBrush(t, 0.82, false);
        if (barStep % 2 === 1) playHat(t, 0.75);
      } else if (track.style === 'study_jazz') {
        if (barStep === 0) playKick(t, 0.65);
        if (barStep === 2 || barStep === 6) playSnareBrush(t, 0.9, true);
        if (barStep === 3 || barStep === 7) playHat(t, 0.6);
      } else if (track.style === 'synth_pulse') {
        if (barStep === 0 || barStep === 4) playKick(t, 0.82);
        if (barStep % 2 === 1) playHat(t, 0.65);
      }

      // Melody / Arpeggio
      const melIdx = stepNum % track.melody.length;
      const melFreq = track.melody[melIdx];
      if (melFreq > 0) {
        const noteDur = track.style === 'ambient_pad' || track.style === 'harmonic_drone'
          ? beatSec * 3.5
          : (track.style === 'synth_pulse' ? beatSec * 0.55 : beatSec * 1.35);
        playMelodyNote(melFreq, t, noteDur, track.style);
      }
      return true;
    };

    const lookaheadScheduler = () => {
      if (stopped || !state.ctx || state.ctx.state === 'closed') return;
      // Guard against background-tab sleep burst: snap forward if far behind
      if (nextNoteTime < ctx.currentTime - 0.5) {
        nextNoteTime = ctx.currentTime + 0.04;
      }
      while (!stopped && nextNoteTime < ctx.currentTime + SCHEDULE_AHEAD_SEC) {
        const keepGoing = scheduleStep(step, nextNoteTime);
        if (!keepGoing) break;
        nextNoteTime += stepSec;
        step++;
      }
    };

    lookaheadScheduler();
    const timer = setInterval(lookaheadScheduler, LOOKAHEAD_MS);
    const stopScheduler = () => { stopped = true; clearInterval(timer); };
    cleanups.push(stopScheduler);
    const stopAllFn = () => cleanups.forEach(fn => { try { fn(); } catch (_) {} });
    stopAllFn.stopScheduler = stopScheduler;
    return stopAllFn;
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

    if (window.IeltsGenZRoleplayV96 && typeof window.IeltsGenZRoleplayV96.stopAllAmbient === 'function') {
      try { window.IeltsGenZRoleplayV96.stopAllAmbient(); } catch (_) {}
    }
    if (layer.stopTimer) {
      clearTimeout(layer.stopTimer);
      layer.stopTimer = null;
    }
    if (layer.stopFn) return;
    if (key === 'lofi') {
      killAllMusicEngines(0.16);
    }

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
      const engineEntry = {
        gain,
        stopScheduler: () => { if (stopMusic.stopScheduler) stopMusic.stopScheduler(); },
        cleanup: () => {
          try { stopMusic(); } catch (_) {}
          try { gain.disconnect(); } catch (_) {}
        }
      };
      activeMusicEngines.add(engineEntry);
      cleanups.push(() => {
        activeMusicEngines.delete(engineEntry);
        engineEntry.cleanup();
      });
    } else if (key === 'binaural') {
      const band = BINAURAL_BANDS.find(b => b.hz === state.binauralHz) || BINAURAL_BANDS[1];
      const oscL = ctx.createOscillator();
      const oscR = ctx.createOscillator();
      oscL.type = 'sine';
      oscR.type = 'sine';
      oscL.frequency.value = band.base;
      oscR.frequency.value = band.base + band.hz;
      layer.oscL = oscL;
      layer.oscR = oscR;

      const merger = ctx.createChannelMerger(2);
      const gL = ctx.createGain();
      const gR = ctx.createGain();
      gL.gain.value = 0.22;
      gR.gain.value = 0.22;
      oscL.connect(gL); gL.connect(merger, 0, 0);
      oscR.connect(gR); gR.connect(merger, 0, 1);
      merger.connect(gain);
      oscL.start(); oscR.start();
      cleanups.push(() => {
        layer.oscL = null;
        layer.oscR = null;
        try { oscL.stop(); oscR.stop(); } catch (_) {}
      });
    }

    const stopThis = () => {
      cleanups.forEach(fn => { try { fn(); } catch (_) {} });
      try { gain.disconnect(); } catch (_) {}
      if (layer.gain === gain) layer.gain = null;
      if (layer.stopFn === stopThis) layer.stopFn = null;
    };
    layer.stopFn = stopThis;
  }

  function stopLayerEngine(key) {
    const layer = state.layers[key];
    if (!layer) return;
    if (key === 'lofi' && state.activeLocalTrackId && state.localAudioEl) {
      try { state.localAudioEl.pause(); } catch (_) {}
    }
    if (!layer.stopFn) return;
    if (layer.stopTimer) {
      clearTimeout(layer.stopTimer);
      layer.stopTimer = null;
    }
    if (layer.gain && state.ctx) {
      const fn = layer.stopFn;
      rampGain(layer.gain.gain, 0.0001, 0.14);
      layer.stopTimer = setTimeout(() => {
        layer.stopTimer = null;
        if (layer.vol <= 0.005) {
          try { fn(); } catch (_) {}
        }
      }, 160);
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
    musicGenSeq++;
    stopLocalAudioEl();
    state.currentTrackId = found.id;
    persist();

    const lofiLayer = state.layers.lofi;
    if (lofiLayer.stopTimer) {
      clearTimeout(lofiLayer.stopTimer);
      lofiLayer.stopTimer = null;
    }
    const wasPlaying = lofiLayer.vol > 0.005;
    // Synchronously stop all running music schedulers & fade old gain out without touching new layer refs
    killAllMusicEngines(0.2);
    lofiLayer.stopFn = null;
    lofiLayer.gain = null;

    if (wasPlaying) {
      startLayerEngine('lofi');
      if (lofiLayer.gain) rampGain(lofiLayer.gain.gain, lofiLayer.vol * 0.65, 0.32);
    } else if (autoPlayIfSilent !== false) {
      setLayerVolume('lofi', 0.48, true);
    }
    syncAllUI();
  }

  function nextTrack(fromAutoShuffle) {
    if (state.activeLocalTrackId && state.localTracks.length > 1) {
      playNextLocalTrack(1);
      return;
    }
    const idx = TRACKS.findIndex(t => t.id === state.currentTrackId);
    let nextIdx = (idx + 1) % TRACKS.length;
    if (state.shuffle && TRACKS.length > 1) {
      let tries = 0;
      do { nextIdx = Math.floor(Math.random() * TRACKS.length); tries++; } while (nextIdx === idx && tries < 6);
    }
    selectTrack(TRACKS[nextIdx].id, !fromAutoShuffle);
  }

  function prevTrack() {
    if (state.activeLocalTrackId && state.localTracks.length > 1) {
      playNextLocalTrack(-1);
      return;
    }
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
    musicGenSeq++;
    stopLocalAudioEl();
    state.activePreset = presetId;
    if (preset.trackId && preset.trackId !== state.currentTrackId) {
      state.currentTrackId = preset.trackId;
      killAllMusicEngines(0.14);
      if (state.layers.lofi) {
        if (state.layers.lofi.stopTimer) { clearTimeout(state.layers.lofi.stopTimer); state.layers.lofi.stopTimer = null; }
        state.layers.lofi.stopFn = null;
        state.layers.lofi.gain = null;
      }
    }
    LAYERS_META.forEach(m => {
      const target = preset.mix[m.key] || 0;
      setLayerVolume(m.key, target, true);
    });
    if (state.syncHeader && preset.headerScene && window.IeltsHeaderCinemaV122 && typeof window.IeltsHeaderCinemaV122.setHeaderScene === 'function') {
      try { window.IeltsHeaderCinemaV122.setHeaderScene(preset.headerScene); } catch (_) {}
    }
    if (preset.focusScene) {
      try { window.dispatchEvent(new CustomEvent('ielts-focus-preset-scene', { detail: { scene: preset.focusScene, presetId } })); } catch (_) {}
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
    const band = BINAURAL_BANDS.find(b => b.hz === Number(hz)) || BINAURAL_BANDS[1];
    state.binauralHz = band.hz;
    const binLayer = state.layers.binaural;
    if (binLayer && binLayer.oscL && binLayer.oscR && state.ctx) {
      // Smooth 250ms frequency glide — zero dropout or audio click
      const now = state.ctx.currentTime;
      try {
        binLayer.oscL.frequency.cancelScheduledValues(now);
        binLayer.oscR.frequency.cancelScheduledValues(now);
        binLayer.oscL.frequency.setValueAtTime(binLayer.oscL.frequency.value, now);
        binLayer.oscR.frequency.setValueAtTime(binLayer.oscR.frequency.value, now);
        binLayer.oscL.frequency.linearRampToValueAtTime(band.base, now + 0.25);
        binLayer.oscR.frequency.linearRampToValueAtTime(band.base + band.hz, now + 0.25);
      } catch (_) {
        binLayer.oscL.frequency.value = band.base;
        binLayer.oscR.frequency.value = band.base + band.hz;
      }
    }
    persist();
    syncAllUI();
  }

  function stopAll() {
    musicGenSeq++;
    killAllMusicEngines(0.08);
    if (state.localAudioEl) { try { state.localAudioEl.pause(); } catch (_) {} }
    if (window.IeltsGenZRoleplayV96 && typeof window.IeltsGenZRoleplayV96.stopAllAmbient === 'function') {
      try { window.IeltsGenZRoleplayV96.stopAllAmbient(); } catch (_) {}
    }
    LAYERS_META.forEach(m => setLayerVolume(m.key, 0, true));
    syncAllUI();
  }

  function toggleQuickPlayPause() {
    if (isPlaying()) {
      snapshotNonZeroMix();
      stopAll();
    } else if (state.activeLocalTrackId && state.localAudioEl) {
      ensureBus();
      const restoredVol = (state.lastNonZeroMix && state.lastNonZeroMix.lofi > 0.05) ? state.lastNonZeroMix.lofi : 0.65;
      state.layers.lofi.vol = restoredVol;
      if (state.localGain) rampGain(state.localGain.gain, restoredVol, 0.18);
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
      const activeLocal = state.activeLocalTrackId ? state.localTracks.find(t => t.id === state.activeLocalTrackId) : null;
      const loopLbl = state.localLoopMode === 'one' ? '🔂 Lặp 1' : '🔁 Lặp DS';
      const playerBarHtml = activeLocal ? `
        <div class="v125-local-player-bar" id="v125LocalPlayerBar">
          <input type="range" class="v123-slider v125-local-seek" data-v125-local-seek min="0" max="100" step="1" value="0" aria-label="Tua bài nhạc cá nhân" />
          <span class="v125-local-time" data-v125-local-time>00:00 / 00:00</span>
          <button type="button" class="v125-local-loop-btn ${state.localLoopMode === 'one' ? 'is-one' : ''}" data-v125-local-loop title="Chuyển chế độ lặp 1 bài / lặp danh sách">${loopLbl}</button>
        </div>
      ` : '';
      box.innerHTML = playerBarHtml + state.localTracks.map(t => {
        const safeId = escapeHtml(t.id);
        const safeName = escapeHtml(t.name);
        return `
        <div class="v124-local-row ${state.activeLocalTrackId === t.id ? 'is-active' : ''}">
          <button type="button" class="v124-local-play" data-v124-play-local="${safeId}">
            <span>${state.activeLocalTrackId === t.id ? '🔊' : '🎵'}</span>
            <span class="v124-local-name">${safeName}</span>
          </button>
          <button type="button" class="v124-local-del" data-v124-del-local="${safeId}" title="Xóa bài này">✕</button>
        </div>
      `;
      }).join('');

      box.querySelectorAll('[data-v125-local-seek]').forEach(sl => {
        sl.addEventListener('input', (e) => {
          seekLocalTrack(parseInt(e.target.value, 10) / 100);
        });
      });
      box.querySelectorAll('[data-v125-local-loop]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          toggleLocalLoopMode();
        });
      });
      syncLocalSeekUI();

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
      syncAllUI();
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
  let activeStudioTab = 'tracks'; // 'tracks' | 'mixer'
  const lastLayerNonZero = {};

  function setStudioTab(tab) {
    activeStudioTab = tab === 'mixer' ? 'mixer' : 'tracks';
    const panel = document.getElementById('v123StudioPanel');
    if (!panel) return;
    panel.setAttribute('data-studio-tab', activeStudioTab);
    panel.querySelectorAll('[data-v125-stab]').forEach(btn => {
      const isAct = btn.getAttribute('data-v125-stab') === activeStudioTab;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });
    panel.querySelectorAll('[data-v125-spane]').forEach(pane => {
      pane.classList.toggle('is-hidden', pane.getAttribute('data-v125-spane') !== activeStudioTab);
    });
  }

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
    // Hide legacy v96 preset/mute buttons so they never trigger the old v96 audio engine
    const oldActions = modalEl.querySelector('.v96-roleplay-actions');
    if (oldActions) oldActions.style.display = 'none';

    const curTrack = getActiveTrack();
    const panel = document.createElement('div');
    panel.id = 'v123StudioPanel';
    panel.className = 'v123-studio-panel';
    panel.setAttribute('data-studio-tab', activeStudioTab);
    const activeLayerCount = LAYERS_META.filter(m => (state.layers[m.key] && state.layers[m.key].vol > 0.005)).length;
    panel.innerHTML = `
      <div class="v123-studio-top">
        <div>
          <div class="v123-studio-title">🎛️ Focus Audio Studio v3 · 8 Bài Nhạc & 7 Lớp Stereo</div>
          <div class="v123-studio-sub">Stereo Reverb · Tape Warmth · Soft Limiter · Smart Auto-Ducking</div>
        </div>
        <canvas id="v123FocusVisualizer" class="v123-viz-canvas" width="320" height="30" aria-label="Sóng âm thanh trực tiếp"></canvas>
      </div>

      <!-- P1 Segmented Studio Tabs -->
      <div class="v125-studio-tabs" role="tablist" aria-label="Chế độ Focus Audio Studio">
        <button type="button" class="v125-studio-tab ${activeStudioTab === 'tracks' ? 'is-active' : ''}" data-v125-stab="tracks" role="tab" aria-selected="${activeStudioTab === 'tracks' ? 'true' : 'false'}">🎵 Nhạc &amp; Preset</button>
        <button type="button" class="v125-studio-tab ${activeStudioTab === 'mixer' ? 'is-active' : ''}" data-v125-stab="mixer" role="tab" aria-selected="${activeStudioTab === 'mixer' ? 'true' : 'false'}">🎛️ Mixer &amp; DSP <span id="v125MixerCountBadge" class="v125-tab-badge">${activeLayerCount}</span></button>
      </div>

      <!-- Pane 1: Tracks + Presets -->
      <div class="v125-studio-pane ${activeStudioTab !== 'tracks' ? 'is-hidden' : ''}" data-v125-spane="tracks">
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
              <input type="file" id="v124ImportFileInput" accept="audio/*" multiple style="display:none" />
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
      </div><!-- /Pane 1 -->

      <!-- Pane 2: DSP + 7-Layer Stereo Mixer -->
      <div class="v125-studio-pane ${activeStudioTab !== 'mixer' ? 'is-hidden' : ''}" data-v125-spane="mixer">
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
        ${BINAURAL_BANDS.map(b => `
          <button type="button" class="v123-bin-btn ${state.binauralHz === b.hz ? 'is-on' : ''}" data-v123-hz="${b.hz}" title="${b.desc}">${b.name}</button>
        `).join('')}
        <button type="button" class="v123-duck-badge ${state.autoDuck ? 'is-on' : ''}" id="v123ModalDuckBadge" title="Bật/tắt tự hạ nhạc khi nghe TTS hoặc Listening">🎙️ Auto-Ducking: ${state.autoDuck ? 'BẬT' : 'TẮT'}</button>
        <label class="v123-sync-chk">
          <input type="checkbox" id="v123ModalSyncHdr" ${state.syncHeader ? 'checked' : ''} />
          <span>Đồng bộ Header</span>
        </label>
      </div>

      <div class="v123-layer-grid">
        ${LAYERS_META.map(m => `
          <div class="v123-layer-row">
            <div class="v123-layer-meta">
              <button type="button" class="v125-layer-mute-btn" data-v125-mute-layer="${m.key}" title="Bật / Tắt nhanh ${m.label}">${m.icon}</button>
              <span class="v123-layer-name">${m.label}</span>
              <span class="v123-layer-tag">${m.tag}</span>
            </div>
            <input type="range" class="v123-slider" data-v123-layer="${m.key}" min="0" max="100" step="5" value="${Math.round(state.layers[m.key].vol * 100)}" />
            <span class="v123-layer-val" data-v123-val="${m.key}">${Math.round(state.layers[m.key].vol * 100)}%</span>
          </div>
        `).join('')}
      </div>
      </div><!-- /Pane 2 -->
    `;

    oldMixerList.parentNode.insertBefore(panel, oldMixerList.nextSibling);

    panel.querySelector('#v124ModalPrevBtn').addEventListener('click', () => prevTrack());
    panel.querySelector('#v124ModalNextBtn').addEventListener('click', () => nextTrack(false));
    panel.querySelector('#v124ModalShuffleBtn').addEventListener('click', () => toggleShuffle());
    panel.querySelector('#v124ImportFileInput').addEventListener('change', (e) => {
      const fl = e.target && e.target.files;
      if (fl && fl.length > 1) importLocalAudioFiles(fl);
      else if (fl && fl[0]) importLocalAudioFile(fl[0]);
      e.target.value = '';
    });
    panel.querySelectorAll('[data-v124-track]').forEach(btn => {
      btn.addEventListener('click', () => selectTrack(btn.getAttribute('data-v124-track'), true));
    });

    panel.querySelector('#v123ModalMasterSl').addEventListener('input', (e) => setMasterVolume(parseInt(e.target.value, 10) / 100));
    panel.querySelector('#v123ModalWarmthSl').addEventListener('input', (e) => setWarmth(parseInt(e.target.value, 10)));
    panel.querySelector('#v124ModalReverbSl').addEventListener('input', (e) => setReverbMix(parseInt(e.target.value, 10) / 100));
    panel.querySelector('#v123ModalSyncHdr').addEventListener('change', (e) => { state.syncHeader = Boolean(e.target.checked); persist(); });
    const modalDuckBtn = panel.querySelector('#v123ModalDuckBadge');
    if (modalDuckBtn) {
      modalDuckBtn.addEventListener('click', () => {
        state.autoDuck = !state.autoDuck;
        if (!state.autoDuck && state.duckGain) rampGain(state.duckGain.gain, 1.0, 0.2);
        persist();
        syncAllUI();
      });
    }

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

    panel.querySelectorAll('[data-v125-stab]').forEach(btn => {
      btn.addEventListener('click', () => setStudioTab(btn.getAttribute('data-v125-stab')));
    });
    panel.querySelectorAll('[data-v125-mute-layer]').forEach(btn => {
      btn.addEventListener('click', () => {
        const k = btn.getAttribute('data-v125-mute-layer');
        const cur = (state.layers[k] && state.layers[k].vol) || 0;
        state.activePreset = null;
        if (cur > 0.005) {
          lastLayerNonZero[k] = cur;
          setLayerVolume(k, 0);
        } else {
          setLayerVolume(k, lastLayerNonZero[k] || 0.45);
        }
      });
    });
    panel.querySelectorAll('[data-v123-layer]').forEach(sl => {
      sl.addEventListener('input', (e) => {
        const k = sl.getAttribute('data-v123-layer');
        const v = parseInt(e.target.value, 10) / 100;
        if (v > 0.005) lastLayerNonZero[k] = v;
        state.activePreset = null;
        setLayerVolume(k, v);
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
      const row = sl.closest('.v123-layer-row');
      if (row) row.classList.toggle('is-on', pct > 0);
    });
    const modalDuck = document.getElementById('v123ModalDuckBadge');
    if (modalDuck) {
      modalDuck.textContent = `🎙️ Auto-Ducking: ${state.autoDuck ? 'BẬT' : 'TẮT'}`;
      modalDuck.classList.toggle('is-on', state.autoDuck);
    }
    const popDuck = document.getElementById('v123PopDuckChk');
    if (popDuck && popDuck.checked !== state.autoDuck) popDuck.checked = state.autoDuck;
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
    const zenVolSl = document.getElementById('v124ZenVolSlider');
    if (zenVolSl && Number(zenVolSl.value) !== masterPct) zenVolSl.value = String(masterPct);
    const mixerBadge = document.getElementById('v125MixerCountBadge');
    if (mixerBadge) {
      const cnt = LAYERS_META.filter(m => (state.layers[m.key] && state.layers[m.key].vol > 0.005)).length;
      mixerBadge.textContent = String(cnt);
      mixerBadge.classList.toggle('is-active', cnt > 0);
    }
    const floatAudioBtn = document.getElementById('v124FloatAudioBtn');
    if (floatAudioBtn) {
      floatAudioBtn.classList.toggle('is-playing', playing);
      floatAudioBtn.title = playing ? `Đang phát: ${displayTitle} (Bấm để tạm dừng)` : 'Bật nhanh nhạc nền Focus';
    }
  }

  function observeFocusRoomModal() {
    const check = (ev) => {
      const m = (ev && ev.detail && ev.detail.stage) || document.getElementById('v96FocusStage') || document.getElementById('focusRoomModalV96');
      if (m) upgradeFocusRoomModal(m);
    };
    check();
    window.addEventListener('ielts-focus-modal-open', check);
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
    BINAURAL_BANDS,
    PRESETS,
    TRACKS,
    setLayerVolume,
    applyPreset,
    selectTrack,
    nextTrack,
    prevTrack,
    toggleShuffle,
    importLocalAudioFile,
    importLocalAudioFiles,
    deleteLocalTrack,
    playLocalTrack,
    toggleLocalLoopMode,
    seekLocalTrack,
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
    setStudioTab,
    getLayerVolumes: () => {
      const out = {};
      LAYERS_META.forEach(m => { out[m.key] = (state.layers[m.key] && state.layers[m.key].vol) || 0; });
      return out;
    },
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
      activeLocalTrackId: state.activeLocalTrackId,
      localLoopMode: state.localLoopMode,
      playing: isPlaying()
    })
  };
})();
