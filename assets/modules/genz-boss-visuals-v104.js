/* ==========================================================================
 * IELTS Mastery Studio v105.0 — Flagship RPG Boss Arena Visuals, Canvas FX & SFX
 *  - Backward-compatible `window.IeltsBossVisualsV104` + new `window.IeltsBossArenaV105`
 *  - 4 Animated SVG Arena Backdrops (Ancient Sanctuary, Firefly Forest, Hourglass Library, Mirror Corridor)
 *  - 5 Animated Boss SVG States (idle, charge, stagger, enraged, defeated)
 *  - 60fps Canvas FX Engine (Energy Slash, Lightning Arc, Spark Burst, Shatter-Glass, Freeze Aura, Ash Dissolve)
 *  - Procedural Web Audio SFX Engine (0 KB offline, mute toggle)
 *  - 3 Difficulty Tiers + 9:16 Boss Slayer Story Card Exporter
 * ========================================================================== */
(function () {
  'use strict';

  const BADGE_STORAGE_KEY = 'ielts_boss_badges_v104';
  const SLAYER_STORAGE_KEY = 'ielts_boss_slayer_v105';
  const SFX_MUTE_KEY = 'ielts_boss_sfx_muted_v105';

  const DIFFICULTIES = {
    normal: {
      id: 'normal',
      label: 'Thường',
      emoji: '⚔️',
      bossHp: 100,
      shields: 3,
      critSec: 3.5,
      limitSec: 8.5,
      rewardMult: 1,
      baseCoins: 25,
      baseXp: 45
    },
    hard: {
      id: 'hard',
      label: 'Thử Thách',
      emoji: '🔥',
      bossHp: 130,
      shields: 3,
      critSec: 3.2,
      limitSec: 7.2,
      rewardMult: 1.5,
      baseCoins: 40,
      baseXp: 65
    },
    nightmare: {
      id: 'nightmare',
      label: 'Ác Mộng 8.0+',
      emoji: '💀',
      bossHp: 160,
      shields: 2,
      critSec: 2.8,
      limitSec: 6.2,
      rewardMult: 2,
      baseCoins: 65,
      baseXp: 95
    }
  };

  const BOSS_PROFILES = {
    grammar: {
      key: 'grammar',
      name: 'Golem Lỗi Sai',
      titleEn: 'THE GRAMMAR COLOSSUS · BAND 8.0 GATEKEEPER',
      subtitle: 'Grammar Proofreading Boss',
      arenaName: 'Thánh địa Đá Cổ',
      mechanicName: 'Giáp Đá',
      mechanicIcon: '🪨',
      mechanicDesc: 'Mỗi 3 lượt bật Giáp Đá (-50% sát thương). Phá giáp bằng Combo ≥ 2 hoặc ⚡ Tất Sát!',
      accent: '#d97706',
      accent2: '#f59e0b',
      glow: 'rgba(245, 158, 11, 0.38)',
      bgTop: '#1c1917',
      bgBot: '#292524',
      taunts: [
        '“Although… but” là cái bẫy yêu thích của ta!',
        'Thiếu hòa hợp chủ–vị? Đừng mơ qua cửa Band 7.0!',
        'Giáp Đá của ta cứng hơn cả mệnh đề quan hệ của ngươi!'
      ]
    },
    vocab: {
      key: 'vocab',
      name: 'Ảo ảnh Collocation',
      titleEn: 'NINE-TAILED LEXICAL PHANTOM · C1 ILLUSIONIST',
      subtitle: 'Academic Vocab Boss',
      arenaName: 'Rừng Sương Đom Đóm',
      mechanicName: 'Huyễn Ảnh',
      mechanicDesc: 'Khi vào Phase 2 (HP ≤ 40%), nếu do dự quá 4.5s Boss sẽ phủ sương mờ 1 đáp án.',
      accent: '#059669',
      accent2: '#10b981',
      glow: 'rgba(16, 185, 129, 0.38)',
      bgTop: '#062c22',
      bgBot: '#0f172a',
      taunts: [
        '“Make a mistake” hay “do a mistake”? Sương mù sẽ đánh lừa ngươi!',
        'Từ vựng rời rạc sẽ chìm nghỉm trong rừng đom đóm!',
        'Chỉ collocation chuẩn C1 mới xuyên thủng được ảo ảnh của ta!'
      ]
    },
    reading: {
      key: 'reading',
      name: 'Cú Bẫy Distractor',
      titleEn: 'ARCHMAGE OF DISTRACTORS · TIMEKEEPER',
      subtitle: 'Reading Trap Boss',
      arenaName: 'Thư viện Đồng Hồ Cát',
      mechanicName: 'Bẫy Chữ Độc',
      mechanicDesc: 'Mỗi câu gài 1 bẫy Distractor: né trúng +30% Nộ, đạp nhầm mất 1.5 Khiên!',
      accent: '#4f46e5',
      accent2: '#818cf8',
      glow: 'rgba(99, 102, 241, 0.42)',
      bgTop: '#1e1b4b',
      bgBot: '#0f172a',
      taunts: [
        'False hay Not Given? Cát thời gian đang cạn dần rồi đấy!',
        'Từ khóa trùng y hệt bài đọc… nhưng có chắc là đúng không?',
        'Đừng để bẫy suy diễn ngoài văn bản nuốt chửng khiên của ngươi!'
      ]
    },
    errors: {
      key: 'errors',
      name: 'Bóng ma Sổ lỗi',
      titleEn: 'PHANTOM OF BROKEN MIRRORS · ERROR REVENANT',
      subtitle: 'Error Log Revenge Boss',
      arenaName: 'Hành lang Gương Vỡ',
      mechanicName: 'Hút Máu Ký Ức',
      mechanicDesc: 'Trả lời sai Boss hồi +15 HP từ ký ức lỗi cũ. Hạ gục để thanh tẩy Sổ lỗi SRS!',
      accent: '#e11d48',
      accent2: '#fb7185',
      glow: 'rgba(225, 29, 72, 0.42)',
      bgTop: '#310a1a',
      bgBot: '#0f172a',
      taunts: [
        'Ngươi từng sai câu này rồi… liệu hôm nay có lặp lại?',
        'Mỗi lần ngươi sai, ta lại hút thêm +15 HP sinh lực!',
        'Hãy đập tan những mảnh gương lỗi cũ để chạm Band 8.0+!'
      ]
    },
    examiner: {
      key: 'examiner',
      name: 'Giám Khảo Ánh Kim',
      titleEn: 'THE GRAND EXAMINER · BAND 9.0 CELESTIAL SOVEREIGN',
      subtitle: 'Band 9.0 Hidden Raid Boss · 3 Phases',
      arenaName: 'Điện Đường Hoàng Kim 9.0',
      mechanicName: 'Thẩm Định 3 Tầng + Bẫy Nghe',
      mechanicIcon: '👑',
      mechanicDesc: '250 HP · 3 Phase: Trộn 4 kỹ năng + câu Nghe bẫy âm UK/US 0ms. Hạ gục để nhận Thẻ Mythic Foil & danh hiệu Band 9.0 Grandmaster!',
      baseHp: 250,
      isHiddenRaid: true,
      accent: '#eab308',
      accent2: '#a855f7',
      glow: 'rgba(234, 179, 8, 0.48)',
      bgTop: '#1e1b4b',
      bgBot: '#0f172a',
      taunts: [
        'Chào mừng tới Điện Đường 9.0. Hãy chứng minh phản xạ học thuật của ngươi!',
        'Đừng để đôi tai đánh lừa — nghe thật kỹ từng nguyên âm chuẩn UK/US!',
        'Phase 3: Phán Quyết Band 9.0! Chỉ học giả toàn diện mới vượt qua được ta!'
      ]
    }
  };

  function getProfile(key) {
    return BOSS_PROFILES[key] || BOSS_PROFILES.grammar;
  }

  function getDifficulty(id) {
    return DIFFICULTIES[id] || DIFFICULTIES.normal;
  }

  function loadBadges() {
    try {
      const raw = localStorage.getItem(BADGE_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') return parsed;
      }
    } catch (_) {}
    return {};
  }

  function saveBadgeWin(bossKey, shieldsLeft, maxCombo) {
    const map = loadBadges();
    const prev = map[bossKey] || { wins: 0, bestShields: 0, bestCombo: 0, tier: 'none' };
    const wins = (Number(prev.wins) || 0) + 1;
    const bestShields = Math.max(Number(prev.bestShields) || 0, Number(shieldsLeft) || 0);
    const bestCombo = Math.max(Number(prev.bestCombo) || 0, Number(maxCombo) || 0);
    let tier = 'bronze';
    if (wins >= 3 || bestShields >= 3) tier = 'gold';
    if (wins >= 5 || (bestShields >= 3 && bestCombo >= 4)) tier = 'crown';
    map[bossKey] = { wins, bestShields, bestCombo, tier, lastWin: Date.now() };
    try { localStorage.setItem(BADGE_STORAGE_KEY, JSON.stringify(map)); } catch (_) {}
    return map[bossKey];
  }

  function loadSlayerStats() {
    try {
      const raw = localStorage.getItem(SLAYER_STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        if (p && typeof p === 'object') return p;
      }
    } catch (_) {}
    return { rushClears: 0, bestRushSec: 0, totalWins: 0, title: '', lastClearAt: 0 };
  }

  function saveBossRushWin(clearSec, maxCombo, critRate) {
    const st = loadSlayerStats();
    st.rushClears = (Number(st.rushClears) || 0) + 1;
    st.totalWins = (Number(st.totalWins) || 0) + 1;
    st.bestRushSec = st.bestRushSec ? Math.min(st.bestRushSec, clearSec) : clearSec;
    st.bestCombo = Math.max(Number(st.bestCombo) || 0, Number(maxCombo) || 0);
    st.bestCritRate = Math.max(Number(st.bestCritRate) || 0, Number(critRate) || 0);
    st.title = '👑 IELTS Boss Slayer';
    st.lastClearAt = Date.now();
    try { localStorage.setItem(SLAYER_STORAGE_KEY, JSON.stringify(st)); } catch (_) {}
    return st;
  }

  function getTierLabel(tier) {
    if (tier === 'crown') return '👑 Huy hiệu Vương miện Band 8+';
    if (tier === 'gold') return '🥇 Huy hiệu Vàng';
    if (tier === 'bronze') return '🥉 Huy hiệu Đồng';
    return '🔒 Chưa mở khóa';
  }

  // ==================== 1. PROCEDURAL WEB AUDIO SFX ENGINE (0 KB OFFLINE) ====================
  const BossSfx = (function () {
    let ctx = null;
    function isMuted() {
      try { return localStorage.getItem(SFX_MUTE_KEY) === '1'; } catch (_) { return false; }
    }
    function setMuted(v) {
      try { localStorage.setItem(SFX_MUTE_KEY, v ? '1' : '0'); } catch (_) {}
      return !!v;
    }
    function toggleMute() { return setMuted(!isMuted()); }
    function getCtx() {
      if (isMuted() || typeof window === 'undefined') return null;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!ctx) {
        try { ctx = window.__IeltsSharedAudioCtx || (window.__IeltsSharedAudioCtx = new AC()); } catch (_) { return null; }
      }
      if (ctx && ctx.state === 'suspended') {
        try { ctx.resume(); } catch (_) {}
      }
      return ctx;
    }
    function tone(freq, dur, type, vol, delay, slideTo) {
      const c = getCtx();
      if (!c) return;
      try {
        const t0 = c.currentTime + (delay || 0);
        const osc = c.createOscillator();
        const gain = c.createGain();
        osc.type = type || 'triangle';
        osc.frequency.setValueAtTime(freq, t0);
        if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), t0 + dur);
        gain.gain.setValueAtTime(0.0001, t0);
        gain.gain.linearRampToValueAtTime(vol || 0.14, t0 + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        osc.connect(gain);
        gain.connect(c.destination);
        osc.start(t0);
        osc.stop(t0 + dur + 0.03);
      } catch (_) {}
    }
    const PENTATONIC = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66];
    return {
      isMuted,
      setMuted,
      toggleMute,
      slash() {
        tone(420, 0.12, 'sawtooth', 0.1, 0, 140);
        tone(660, 0.09, 'triangle', 0.12, 0.02, 880);
      },
      combo(n) {
        const idx = Math.max(0, Math.min(PENTATONIC.length - 1, (Number(n) || 1) - 1));
        tone(PENTATONIC[idx], 0.18, 'triangle', 0.14, 0.03, PENTATONIC[idx] * 1.03);
      },
      crit() {
        tone(523.25, 0.16, 'sawtooth', 0.12, 0, 1046.5);
        tone(783.99, 0.22, 'triangle', 0.14, 0.05, 1174.66);
        tone(1046.5, 0.28, 'sine', 0.15, 0.1, 1318.5);
      },
      ultimate() {
        tone(180, 0.35, 'sawtooth', 0.16, 0, 65);
        tone(523.25, 0.25, 'triangle', 0.15, 0.04, 1046.5);
        tone(659.25, 0.28, 'triangle', 0.14, 0.09, 1318.5);
        tone(1046.5, 0.38, 'sine', 0.16, 0.14, 1567.98);
      },
      shieldHit() {
        tone(190, 0.24, 'sawtooth', 0.16, 0, 72);
        tone(120, 0.28, 'square', 0.1, 0.05, 55);
      },
      freeze() {
        tone(1174.66, 0.18, 'sine', 0.11, 0, 1567.98);
        tone(1567.98, 0.26, 'sine', 0.1, 0.08, 2093.0);
      },
      purge() {
        tone(698.46, 0.14, 'triangle', 0.12, 0, 440);
        tone(880, 0.16, 'sine', 0.11, 0.07, 1046.5);
      },
      phase2Horn() {
        tone(146.83, 0.45, 'sawtooth', 0.14, 0, 138.59);
        tone(220.0, 0.45, 'triangle', 0.12, 0.06, 207.65);
      },
      chestOpen() {
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.24, 'triangle', 0.13, i * 0.07));
      },
      victoryFanfare() {
        [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => tone(f, 0.3, 'triangle', 0.14, i * 0.09));
      },
      defeat() {
        [329.63, 293.66, 246.94, 196.0].forEach((f, i) => tone(f, 0.28, 'sawtooth', 0.1, i * 0.11));
      }
    };
  })();

  // ==================== 1B. DYNAMIC 2-TIER BATTLE BGM ENGINE (v110.0, 0 KB OFFLINE) ====================
  const BGM_MUTE_KEY = 'ielts_boss_bgm_muted_v110';
  const BGM_VOL_KEY = 'ielts_boss_bgm_vol_v110';

  const BossBgm = (function () {
    let ctx = null;
    let masterGain = null;
    let timerId = null;
    let running = false;
    let currentBoss = 'grammar';
    let currentPhase = 1; // 1 = normal (~112 BPM), 2 = enraged (~138 BPM)
    let step = 0;

    // 4 distinct Boss motifs (bass Hz + lead arpeggio Hz)
    const MOTIFS = {
      grammar: {
        bass: [146.83, 146.83, 130.81, 110.0, 146.83, 164.81, 174.61, 130.81],
        lead: [293.66, 349.23, 440.0, 523.25, 440.0, 392.0, 349.23, 329.63],
        wave: 'sawtooth'
      },
      vocab: {
        bass: [164.81, 164.81, 196.0, 146.83, 164.81, 220.0, 196.0, 146.83],
        lead: [329.63, 392.0, 493.88, 587.33, 659.25, 587.33, 493.88, 392.0],
        wave: 'triangle'
      },
      reading: {
        bass: [110.0, 110.0, 130.81, 146.83, 110.0, 164.81, 146.83, 123.47],
        lead: [440.0, 523.25, 659.25, 523.25, 493.88, 587.33, 659.25, 440.0],
        wave: 'triangle'
      },
      errors: {
        bass: [130.81, 130.81, 138.59, 116.54, 130.81, 155.56, 138.59, 116.54],
        lead: [261.63, 311.13, 392.0, 415.30, 392.0, 311.13, 277.18, 261.63],
        wave: 'sawtooth'
      },
      examiner: {
        bass: [130.81, 146.83, 164.81, 196.0, 174.61, 164.81, 146.83, 196.0],
        lead: [523.25, 659.25, 783.99, 1046.5, 987.77, 880.0, 783.99, 659.25],
        wave: 'triangle'
      }
    };

    function isMuted() {
      try { return localStorage.getItem(BGM_MUTE_KEY) === '1'; } catch (_) { return false; }
    }
    function getVolume() {
      try {
        const raw = localStorage.getItem(BGM_VOL_KEY);
        if (raw !== null) {
          const v = Number(raw);
          if (Number.isFinite(v)) return Math.max(0, Math.min(1, v));
        }
      } catch (_) {}
      return 0.45;
    }
    function _applyGain() {
      if (!ctx || !masterGain) return;
      const target = isMuted() ? 0.0001 : Math.max(0.0001, getVolume() * 0.24);
      try {
        masterGain.gain.setTargetAtTime(target, ctx.currentTime, 0.06);
      } catch (_) {}
    }
    function setMuted(v) {
      try { localStorage.setItem(BGM_MUTE_KEY, v ? '1' : '0'); } catch (_) {}
      _applyGain();
      return !!v;
    }
    function toggleMute() {
      const next = setMuted(!isMuted());
      if (!next && !running) start(currentBoss, currentPhase);
      return next;
    }
    function setVolume(vol) {
      const clamped = Math.max(0, Math.min(1, Number(vol)));
      try { localStorage.setItem(BGM_VOL_KEY, String(clamped)); } catch (_) {}
      if (clamped > 0 && isMuted()) {
        try { localStorage.setItem(BGM_MUTE_KEY, '0'); } catch (_) {}
      }
      _applyGain();
      return clamped;
    }
    function _ensureCtx() {
      if (typeof window === 'undefined') return null;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!ctx) {
        try {
          ctx = window.__IeltsSharedAudioCtx || (window.__IeltsSharedAudioCtx = new AC());
          masterGain = ctx.createGain();
          masterGain.gain.value = 0.0001;
          masterGain.connect(ctx.destination);
        } catch (_) { return null; }
      }
      if (ctx.state === 'suspended') {
        try { ctx.resume(); } catch (_) {}
      }
      _applyGain();
      return ctx;
    }

    function _playNote(freq, dur, wave, gainAmt, filterHz) {
      if (!ctx || !masterGain || isMuted()) return;
      try {
        const t0 = ctx.currentTime;
        const osc = ctx.createOscillator();
        const filt = ctx.createBiquadFilter();
        const g = ctx.createGain();
        osc.type = wave || 'triangle';
        osc.frequency.setValueAtTime(freq, t0);
        filt.type = 'lowpass';
        filt.frequency.setValueAtTime(filterHz || 1400, t0);
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(gainAmt, t0 + 0.018);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        osc.connect(filt);
        filt.connect(g);
        g.connect(masterGain);
        osc.start(t0);
        osc.stop(t0 + dur + 0.03);
      } catch (_) {}
    }

    function _playTick(isStrong) {
      if (!ctx || !masterGain || isMuted()) return;
      try {
        const t0 = ctx.currentTime;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(isStrong ? 140 : 95, t0);
        osc.frequency.exponentialRampToValueAtTime(38, t0 + 0.07);
        g.gain.setValueAtTime(isStrong ? 0.34 : 0.16, t0);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.08);
        osc.connect(g);
        g.connect(masterGain);
        osc.start(t0);
        osc.stop(t0 + 0.09);
      } catch (_) {}
    }

    function _tick() {
      if (!running) return;
      if (isMuted()) { step++; return; }
      const c = _ensureCtx();
      if (!c) return;
      const m = MOTIFS[currentBoss] || MOTIFS.grammar;
      const p2 = currentPhase >= 2;
      const idx = step % 8;
      const filtHz = p2 ? 2600 : 1250;

      // Sub-bass pulse on every 2 steps (Phase 1) or every step (Phase 2)
      if (p2 || idx % 2 === 0) {
        _playNote(m.bass[idx], p2 ? 0.18 : 0.32, 'sawtooth', p2 ? 0.24 : 0.18, p2 ? 780 : 480);
      }
      // Lead arpeggio melody
      const leadFreq = m.lead[idx] * (p2 && idx % 4 === 3 ? 2 : 1);
      _playNote(leadFreq, p2 ? 0.16 : 0.24, m.wave, p2 ? 0.20 : 0.14, filtHz);

      // Rhythmic battle drum pulse
      if (idx % 2 === 0) _playTick(idx % 4 === 0);
      else if (p2) _playTick(false);

      step++;
    }

    function _reschedule() {
      if (timerId) { clearInterval(timerId); timerId = null; }
      if (!running) return;
      const intervalMs = currentPhase >= 2 ? 215 : 268; // ~139 BPM vs ~112 BPM
      timerId = setInterval(_tick, intervalMs);
    }

    let pausedFocusByBoss = false;
    function start(bossKey, phase) {
      currentBoss = MOTIFS[bossKey] ? bossKey : 'grammar';
      currentPhase = Number(phase) >= 2 ? 2 : 1;
      running = true;
      if (!isMuted() && window.IeltsFocusStudioV123 && typeof window.IeltsFocusStudioV123.isPlaying === 'function' && window.IeltsFocusStudioV123.isPlaying()) {
        pausedFocusByBoss = true;
        try { window.IeltsFocusStudioV123.pauseIfPlayingForPomodoro(); } catch (_) {}
      }
      _ensureCtx();
      _reschedule();
      return { running, bossKey: currentBoss, phase: currentPhase };
    }

    function setPhase(phase) {
      const nextP = Number(phase) >= 2 ? 2 : 1;
      if (nextP !== currentPhase) {
        currentPhase = nextP;
        if (running) _reschedule();
      }
      return currentPhase;
    }

    function stop() {
      running = false;
      if (timerId) { clearInterval(timerId); timerId = null; }
      if (ctx && masterGain) {
        try { masterGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.05); } catch (_) {}
      }
      if (pausedFocusByBoss) {
        pausedFocusByBoss = false;
        if (window.IeltsFocusStudioV123 && typeof window.IeltsFocusStudioV123.resumeIfPausedForPomodoro === 'function') {
          try { window.IeltsFocusStudioV123.resumeIfPausedForPomodoro(); } catch (_) {}
        }
      }
    }

    function getState() {
      return { running, bossKey: currentBoss, phase: currentPhase, muted: isMuted(), volume: getVolume() };
    }

    return { start, stop, setPhase, isMuted, setMuted, toggleMute, getVolume, setVolume, getState };
  })();

  // ==================== 2. 4 ANIMATED ARENA BACKDROPS ====================
  function getArenaBackdropSvg(bossKey, isPhase2) {
    const p2 = !!isPhase2;
    if (bossKey === 'grammar') {
      // Thánh địa Đá Cổ (Ancient Rune Sanctuary)
      const runeCol = p2 ? '#ef4444' : '#fbbf24';
      const sky1 = p2 ? '#3b0a0a' : '#1c1917';
      const sky2 = p2 ? '#1f1014' : '#292524';
      return (
        '<svg viewBox="0 0 600 230" preserveAspectRatio="xMidYMid slice" class="v105-backdrop-svg" aria-hidden="true">' +
          `<defs><linearGradient id="v105BgG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${sky1}"/><stop offset="100%" stop-color="${sky2}"/></linearGradient>` +
          `<radialGradient id="v105GlowG" cx="50%" cy="62%" r="48%"><stop offset="0%" stop-color="${runeCol}" stop-opacity="0.34"/><stop offset="100%" stop-color="#000" stop-opacity="0"/></radialGradient></defs>` +
          '<rect width="600" height="230" fill="url(#v105BgG)"/>' +
          '<ellipse cx="300" cy="140" rx="250" ry="100" fill="url(#v105GlowG)"/>' +
          // Ancient stone monolith pillars
          '<g opacity="0.55">' +
            '<polygon points="48,230 62,48 92,42 104,230" fill="#44403c"/>' +
            '<polygon points="122,230 132,88 154,84 162,230" fill="#292524"/>' +
            '<polygon points="496,230 508,42 538,48 552,230" fill="#44403c"/>' +
            '<polygon points="438,230 446,84 468,88 478,230" fill="#292524"/>' +
          '</g>' +
          // Rotating rune circle on floor
          `<g opacity="0.45"><ellipse cx="300" cy="188" rx="170" ry="26" fill="none" stroke="${runeCol}" stroke-width="2" stroke-dasharray="10 8"/>` +
          `<ellipse cx="300" cy="188" rx="122" ry="17" fill="none" stroke="${runeCol}" stroke-width="1.3" stroke-dasharray="4 6"/></g>` +
          // Glowing carved runes on pillars
          `<path d="M74,78 L80,92 L72,106 M522,78 L516,92 L524,106" stroke="${runeCol}" stroke-width="2.2" fill="none" opacity="0.7"/>` +
          (p2 ? '<path d="M180,225 L230,192 L265,204 M420,225 L370,190 L335,205" stroke="#f97316" stroke-width="2.5" fill="none" opacity="0.85"/>' : '') +
        '</svg>'
      );
    }
    if (bossKey === 'vocab') {
      // Rừng Sương Đom Đóm (Misty Firefly Forest)
      const firefly = p2 ? '#fb7185' : '#34d399';
      const sky1 = p2 ? '#2e0b22' : '#052e26';
      const sky2 = p2 ? '#140c1f' : '#0f172a';
      return (
        '<svg viewBox="0 0 600 230" preserveAspectRatio="xMidYMid slice" class="v105-backdrop-svg" aria-hidden="true">' +
          `<defs><linearGradient id="v105BgV" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${sky1}"/><stop offset="100%" stop-color="${sky2}"/></linearGradient>` +
          `<radialGradient id="v105MoonV" cx="50%" cy="35%" r="44%"><stop offset="0%" stop-color="${firefly}" stop-opacity="0.32"/><stop offset="100%" stop-color="#000" stop-opacity="0"/></radialGradient></defs>` +
          '<rect width="600" height="230" fill="url(#v105BgV)"/>' +
          '<ellipse cx="300" cy="105" rx="230" ry="95" fill="url(#v105MoonV)"/>' +
          // Moon / Blood Eclipse
          `<circle cx="495" cy="48" r="24" fill="${p2 ? '#f43f5e' : '#a7f3d0'}" opacity="0.82"/>` +
          `<circle cx="504" cy="44" r="21" fill="${sky1}"/>` +
          // Layered pine forest silhouettes
          '<path d="M0,230 L0,140 L34,92 L60,138 L92,72 L128,142 L156,112 L192,160 L220,230 Z" fill="#064e3b" opacity="0.55"/>' +
          '<path d="M600,230 L600,135 L562,86 L532,140 L496,68 L462,144 L430,108 L398,162 L370,230 Z" fill="#064e3b" opacity="0.55"/>' +
          // Glowing fireflies
          `<g fill="${firefly}" opacity="0.85"><circle cx="135" cy="78" r="2.6"/><circle cx="195" cy="128" r="2"/><circle cx="420" cy="86" r="2.8"/><circle cx="465" cy="134" r="2.2"/><circle cx="245" cy="64" r="1.9"/><circle cx="365" cy="58" r="2.4"/></g>` +
          // Mist wave
          `<path d="M0,192 Q150,172 300,192 T600,192 L600,230 L0,230 Z" fill="${firefly}" opacity="0.12"/>` +
        '</svg>'
      );
    }
    if (bossKey === 'reading') {
      // Thư viện Đồng Hồ Cát (Hourglass Grand Library)
      const gold = p2 ? '#f43f5e' : '#a5b4fc';
      const sky1 = p2 ? '#2b0b28' : '#1e1b4b';
      const sky2 = p2 ? '#130b1d' : '#0f172a';
      return (
        '<svg viewBox="0 0 600 230" preserveAspectRatio="xMidYMid slice" class="v105-backdrop-svg" aria-hidden="true">' +
          `<defs><linearGradient id="v105BgR" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${sky1}"/><stop offset="100%" stop-color="${sky2}"/></linearGradient>` +
          `<radialGradient id="v105GlowR" cx="50%" cy="52%" r="48%"><stop offset="0%" stop-color="${gold}" stop-opacity="0.34"/><stop offset="100%" stop-color="#000" stop-opacity="0"/></radialGradient></defs>` +
          '<rect width="600" height="230" fill="url(#v105BgR)"/>' +
          '<ellipse cx="300" cy="120" rx="240" ry="96" fill="url(#v105GlowR)"/>' +
          // Cathedral library arches
          '<g fill="none" stroke="rgba(165,180,252,0.22)" stroke-width="2.5">' +
            '<path d="M36,230 L36,92 Q86,38 136,92 L136,230"/>' +
            '<path d="M464,230 L464,92 Q514,38 564,92 L564,230"/>' +
            '<circle cx="300" cy="115" r="78" stroke-dasharray="6 7"/>' +
            '<circle cx="300" cy="115" r="96" stroke-dasharray="3 9" opacity="0.7"/>' +
          '</g>' +
          // Floating arcane book pages
          `<g fill="${gold}" opacity="0.45"><rect x="115" y="64" width="18" height="12" rx="2" transform="rotate(-14 124 70)"/><rect x="466" y="72" width="18" height="12" rx="2" transform="rotate(16 475 78)"/></g>` +
          // Subtle hourglass watermark behind Boss
          `<path d="M276,42 L324,42 L304,112 L324,182 L276,182 L296,112 Z" fill="none" stroke="${gold}" stroke-width="1.6" opacity="0.28"/>` +
        '</svg>'
      );
    }
    // errors — Hành lang Gương Vỡ (Shattered Mirror Corridor)
    const shard = p2 ? '#facc15' : '#fb7185';
    const sky1 = p2 ? '#3f0713' : '#2a0a18';
    const sky2 = '#0f172a';
    return (
      '<svg viewBox="0 0 600 230" preserveAspectRatio="xMidYMid slice" class="v105-backdrop-svg" aria-hidden="true">' +
        `<defs><linearGradient id="v105BgE" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${sky1}"/><stop offset="100%" stop-color="${sky2}"/></linearGradient>` +
        `<radialGradient id="v105GlowE" cx="50%" cy="55%" r="48%"><stop offset="0%" stop-color="${shard}" stop-opacity="0.34"/><stop offset="100%" stop-color="#000" stop-opacity="0"/></radialGradient></defs>` +
        '<rect width="600" height="230" fill="url(#v105BgE)"/>' +
        '<ellipse cx="300" cy="122" rx="235" ry="96" fill="url(#v105GlowE)"/>' +
        // Perspective mirror frames
        '<g fill="none" stroke="rgba(251,113,133,0.26)" stroke-width="2">' +
          '<rect x="65" y="42" width="64" height="146" rx="30"/>' +
          '<rect x="471" y="42" width="64" height="146" rx="30"/>' +
          '<line x1="0" y1="210" x2="600" y2="210"/>' +
        '</g>' +
        // Floating mirror shards
        `<g fill="${shard}" opacity="0.55">` +
          '<polygon points="154,68 174,56 168,84"/>' +
          '<polygon points="438,62 458,78 432,88"/>' +
          '<polygon points="185,152 204,142 198,166"/>' +
          '<polygon points="402,148 424,158 408,172"/>' +
        '</g>' +
      '</svg>'
    );
  }

  // ==================== 3. 5 ANIMATED BOSS SVG STATES ====================
  function getBossSvg(bossKey, hp, state) {
    const numHp = Number(hp != null ? hp : 100);
    const p2Threshold = bossKey === 'examiner' ? 65 : 40;
    const p2 = state === 'enraged' || (numHp <= p2Threshold && numHp > 0);
    const effState = state || (numHp <= 0 ? 'defeated' : (p2 ? 'enraged' : 'idle'));
    const stateCls = `v104-boss-svg ${p2 ? 'is-phase2' : ''} is-state-${effState}`;

    const staggerStars = effState === 'stagger'
      ? '<g class="v105-stagger-stars" fill="#facc15" stroke="#fff" stroke-width="0.6">' +
          '<text x="54" y="26" font-size="14">★</text>' +
          '<text x="86" y="16" font-size="16">★</text>' +
          '<text x="118" y="26" font-size="14">★</text>' +
        '</g>'
      : '';
    const chargeRing = effState === 'charge'
      ? '<ellipse cx="90" cy="72" rx="64" ry="48" fill="none" stroke="#f97316" stroke-width="3" stroke-dasharray="9 6" class="v105-charge-ring"/>'
      : '';

    if (bossKey === 'grammar') {
      const eye = p2 ? '#ef4444' : (effState === 'charge' ? '#fb923c' : '#fde047');
      const core = p2 ? '#dc2626' : '#f59e0b';
      return (
        `<svg viewBox="0 0 180 140" class="${stateCls}" aria-hidden="true">` +
          '<defs>' +
            `<radialGradient id="v104GolemAura" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="${core}" stop-opacity="0.5"/><stop offset="100%" stop-color="${core}" stop-opacity="0"/></radialGradient>` +
            '<linearGradient id="v104Stone" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#94a3b8"/><stop offset="55%" stop-color="#475569"/><stop offset="100%" stop-color="#1e293b"/></linearGradient>' +
          '</defs>' +
          '<ellipse cx="90" cy="72" rx="70" ry="50" fill="url(#v104GolemAura)"/>' +
          chargeRing +
          '<ellipse cx="90" cy="126" rx="46" ry="7" fill="rgba(0,0,0,0.34)"/>' +
          '<g class="v104-boss-float">' +
            '<polygon points="44,50 66,24 114,24 136,50 128,104 52,104" fill="url(#v104Stone)" stroke="#cbd5e1" stroke-width="2"/>' +
            '<polygon points="22,62 44,52 48,88 26,94" fill="#64748b" stroke="#cbd5e1" stroke-width="1.5"/>' +
            '<polygon points="158,62 136,52 132,88 154,94" fill="#64748b" stroke="#cbd5e1" stroke-width="1.5"/>' +
            `<path d="M68,28 L76,48 L64,60 M112,28 L104,50 L118,64" stroke="${core}" stroke-width="2.4" fill="none" stroke-linecap="round"/>` +
            `<polygon points="62,56 82,62 66,68" fill="${eye}"/><polygon points="118,56 98,62 114,68" fill="${eye}"/>` +
            `<polygon points="90,72 100,84 90,96 80,84" fill="${core}" stroke="#fef3c7" stroke-width="1.6"/>` +
            (p2 ? '<path d="M40,32 L54,44 M140,32 L126,44 M90,10 L90,22" stroke="#ef4444" stroke-width="2.8" stroke-linecap="round"/>' : '') +
          '</g>' +
          staggerStars +
        '</svg>'
      );
    }
    if (bossKey === 'vocab') {
      const eye = p2 ? '#f43f5e' : '#34d399';
      return (
        `<svg viewBox="0 0 180 140" class="${stateCls}" aria-hidden="true">` +
          '<defs>' +
            '<radialGradient id="v104FoxAura" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#10b981" stop-opacity="0.46"/><stop offset="100%" stop-color="#059669" stop-opacity="0"/></radialGradient>' +
            '<linearGradient id="v104FoxBody" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#34d399"/><stop offset="55%" stop-color="#047857"/><stop offset="100%" stop-color="#064e3b"/></linearGradient>' +
          '</defs>' +
          '<ellipse cx="90" cy="72" rx="70" ry="50" fill="url(#v104FoxAura)"/>' +
          chargeRing +
          '<ellipse cx="90" cy="126" rx="44" ry="7" fill="rgba(0,0,0,0.34)"/>' +
          '<g class="v104-boss-float">' +
            '<path d="M48,96 C18,90 14,56 36,46 C26,64 38,78 56,82 Z" fill="#10b981" opacity="0.88"/>' +
            '<path d="M132,96 C162,90 166,56 144,46 C154,64 142,78 124,82 Z" fill="#10b981" opacity="0.88"/>' +
            '<polygon points="56,50 48,14 78,38" fill="#059669" stroke="#a7f3d0" stroke-width="1.6"/>' +
            '<polygon points="124,50 132,14 102,38" fill="#059669" stroke="#a7f3d0" stroke-width="1.6"/>' +
            '<path d="M52,58 Q90,26 128,58 L112,102 Q90,118 68,102 Z" fill="url(#v104FoxBody)" stroke="#a7f3d0" stroke-width="2"/>' +
            '<polygon points="90,44 96,54 90,64 84,54" fill="#fef08a"/>' +
            `<ellipse cx="73" cy="68" rx="8" ry="4.5" fill="${eye}"/><ellipse cx="107" cy="68" rx="8" ry="4.5" fill="${eye}"/>` +
            '<circle cx="73" cy="68" r="2" fill="#022c22"/><circle cx="107" cy="68" r="2" fill="#022c22"/>' +
            '<path d="M82,86 Q90,93 98,86" fill="none" stroke="#d1fae5" stroke-width="2.2" stroke-linecap="round"/>' +
            (p2 ? '<circle cx="32" cy="40" r="6" fill="#f43f5e" opacity="0.85"/><circle cx="148" cy="40" r="6" fill="#f43f5e" opacity="0.85"/>' : '') +
          '</g>' +
          staggerStars +
        '</svg>'
      );
    }
    if (bossKey === 'reading') {
      const eye = p2 ? '#f43f5e' : '#38bdf8';
      return (
        `<svg viewBox="0 0 180 140" class="${stateCls}" aria-hidden="true">` +
          '<defs>' +
            '<radialGradient id="v104OwlAura" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#6366f1" stop-opacity="0.5"/><stop offset="100%" stop-color="#312e81" stop-opacity="0"/></radialGradient>' +
            '<linearGradient id="v104OwlBody" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#818cf8"/><stop offset="55%" stop-color="#4338ca"/><stop offset="100%" stop-color="#1e1b4b"/></linearGradient>' +
          '</defs>' +
          '<ellipse cx="90" cy="72" rx="72" ry="52" fill="url(#v104OwlAura)"/>' +
          chargeRing +
          '<ellipse cx="90" cy="126" rx="44" ry="7" fill="rgba(0,0,0,0.34)"/>' +
          '<g class="v104-boss-float">' +
            '<path d="M54,60 C24,52 14,76 28,96 C40,88 48,84 56,84 Z" fill="#4f46e5" stroke="#c7d2fe" stroke-width="1.5"/>' +
            '<path d="M126,60 C156,52 166,76 152,96 C140,88 132,84 124,84 Z" fill="#4f46e5" stroke="#c7d2fe" stroke-width="1.5"/>' +
            '<ellipse cx="90" cy="72" rx="38" ry="42" fill="url(#v104OwlBody)" stroke="#c7d2fe" stroke-width="2"/>' +
            '<polygon points="62,36 52,18 76,30" fill="#6366f1"/><polygon points="118,36 128,18 104,30" fill="#6366f1"/>' +
            '<circle cx="74" cy="60" r="11" fill="#0f172a" stroke="#e0e7ff" stroke-width="1.8"/>' +
            '<circle cx="106" cy="60" r="11" fill="#0f172a" stroke="#e0e7ff" stroke-width="1.8"/>' +
            `<circle cx="74" cy="60" r="5.5" fill="${eye}"/><circle cx="106" cy="60" r="5.5" fill="${eye}"/>` +
            '<polygon points="90,68 96,78 90,82 84,78" fill="#fbbf24"/>' +
            '<path d="M72,92 L78,86 L84,92 L90,86 L96,92 L102,86 L108,92" fill="none" stroke="#c7d2fe" stroke-width="1.8" stroke-linecap="round"/>' +
            (p2 ? '<ellipse cx="90" cy="70" rx="58" ry="44" fill="none" stroke="#ef4444" stroke-width="2.2" stroke-dasharray="7 5"/>' : '') +
          '</g>' +
          staggerStars +
        '</svg>'
      );
    }
    const flame = p2 ? '#facc15' : '#fb7185';
    return (
      `<svg viewBox="0 0 180 140" class="${stateCls}" aria-hidden="true">` +
        '<defs>' +
          '<radialGradient id="v104ErrAura" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#e11d48" stop-opacity="0.5"/><stop offset="100%" stop-color="#000" stop-opacity="0"/></radialGradient>' +
          '<linearGradient id="v104Flame" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#fb7185"/><stop offset="55%" stop-color="#be123c"/><stop offset="100%" stop-color="#4c0519"/></linearGradient>' +
        '</defs>' +
        '<ellipse cx="90" cy="74" rx="68" ry="50" fill="url(#v104ErrAura)"/>' +
        chargeRing +
        '<ellipse cx="90" cy="126" rx="40" ry="7" fill="rgba(0,0,0,0.34)"/>' +
        '<g class="v104-boss-float">' +
          '<path d="M90,14 C112,38 134,54 128,88 C124,108 108,118 90,118 C72,118 56,108 52,88 C46,54 68,38 90,14 Z" fill="url(#v104Flame)" stroke="#fda4af" stroke-width="2"/>' +
          `<polygon points="70,64 85,72 72,76" fill="${flame}"/><polygon points="110,64 95,72 108,76" fill="${flame}"/>` +
          '<path d="M74,90 Q90,82 106,90" fill="none" stroke="#ffe4e6" stroke-width="2.5" stroke-linecap="round"/>' +
          (p2 ? '<path d="M46,56 L58,64 M134,56 L122,64 M90,6 L90,16" stroke="#facc15" stroke-width="2.6" stroke-linecap="round"/>' : '') +
        '</g>' +
        staggerStars +
      '</svg>'
    );
  }

  // ==================== 4. 60FPS CANVAS FX ENGINE ====================
  function createCanvasFx(canvas, accentHex) {
    if (!canvas || typeof canvas.getContext !== 'function') {
      return {
        playSlash() {},
        playCritBurst() {},
        playShieldShatter() {},
        playFreezeAura() {},
        playDefeatDissolve() {},
        destroy() {}
      };
    }
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    let alive = true;
    const particles = [];
    const slashes = [];
    let flashAlpha = 0;
    let flashColor = '#ffffff';
    const ambient = [];
    const accent = accentHex || '#f59e0b';

    function resize() {
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(240, Math.round(rect.width || 560));
      const h = Math.max(140, Math.round(rect.height || 200));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    }
    resize();

    for (let i = 0; i < 16; i++) {
      ambient.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: 1.2 + Math.random() * 2.2,
        vy: -0.25 - Math.random() * 0.45,
        vx: (Math.random() - 0.5) * 0.3,
        a: 0.25 + Math.random() * 0.45
      });
    }

    function spawnParticles(cx, cy, count, colors, speed, gravity) {
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = (0.35 + Math.random() * 0.85) * speed;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          r: 2 + Math.random() * 3.5,
          life: 1,
          decay: 0.022 + Math.random() * 0.02,
          color: colors[i % colors.length],
          g: gravity || 0.08
        });
      }
    }

    let frameCount = 0;
    function tick() {
      if (!alive) return;
      if (typeof canvas.isConnected === 'boolean' && !canvas.isConnected) {
        alive = false;
        return;
      }
      if ((frameCount++ % 30) === 0) resize();
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Ambient particles
      for (let i = 0; i < ambient.length; i++) {
        const p = ambient[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -6) { p.y = h + 6; p.x = Math.random() * w; }
        if (p.x < -6) p.x = w + 6;
        if (p.x > w + 6) p.x = -6;
        ctx.globalAlpha = p.a;
        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Active slashes / lightning arcs
      for (let i = slashes.length - 1; i >= 0; i--) {
        const s = slashes[i];
        s.life -= 0.055;
        if (s.life <= 0) { slashes.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = Math.max(0, s.life);
        ctx.strokeStyle = s.color;
        ctx.lineWidth = s.width * s.life;
        ctx.lineCap = 'round';
        ctx.shadowColor = s.color;
        ctx.shadowBlur = 18;
        ctx.beginPath();
        ctx.moveTo(s.x1, s.y1);
        ctx.quadraticCurveTo(s.cx, s.cy, s.x2, s.y2);
        ctx.stroke();
        if (s.bolt) {
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = Math.max(1.5, s.width * 0.35 * s.life);
          ctx.beginPath();
          ctx.moveTo(w * 0.5, 0);
          ctx.lineTo(w * 0.46, h * 0.32);
          ctx.lineTo(w * 0.54, h * 0.52);
          ctx.lineTo(w * 0.5, h * 0.78);
          ctx.stroke();
        }
        ctx.restore();
      }

      // Burst particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.g;
        p.life -= p.decay;
        if (p.life <= 0) { particles.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Vignette / impact flash
      if (flashAlpha > 0.01) {
        ctx.save();
        ctx.globalAlpha = flashAlpha;
        ctx.fillStyle = flashColor;
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
        flashAlpha *= 0.84;
      }

      rafId = requestAnimationFrame(tick);
    }

    if (typeof requestAnimationFrame === 'function') {
      rafId = requestAnimationFrame(tick);
    }

    return {
      playSlash(isUltimate) {
        resize();
        const w = canvas.width, h = canvas.height;
        slashes.push({
          x1: w * 0.25, y1: h * 0.78,
          cx: w * 0.5, cy: h * 0.42,
          x2: w * 0.76, y2: h * 0.16,
          width: isUltimate ? 16 : 9,
          color: isUltimate ? '#facc15' : '#38bdf8',
          bolt: !!isUltimate,
          life: 1
        });
        if (isUltimate) {
          slashes.push({
            x1: w * 0.74, y1: h * 0.76,
            cx: w * 0.5, cy: h * 0.45,
            x2: w * 0.26, y2: h * 0.18,
            width: 13,
            color: '#c084fc',
            bolt: false,
            life: 1
          });
          flashColor = '#fef08a';
          flashAlpha = 0.34;
          spawnParticles(w * 0.5, h * 0.48, 36, ['#facc15', '#38bdf8', '#c084fc', '#ffffff'], 6.5, 0.06);
        } else {
          spawnParticles(w * 0.5, h * 0.48, 16, ['#38bdf8', '#ffffff', accent], 4.4, 0.08);
        }
      },
      playCritBurst() {
        resize();
        const w = canvas.width, h = canvas.height;
        flashColor = '#fef08a';
        flashAlpha = 0.24;
        spawnParticles(w * 0.5, h * 0.46, 28, ['#facc15', '#f97316', '#ffffff', '#38bdf8'], 5.8, 0.07);
      },
      playShieldShatter() {
        resize();
        const w = canvas.width, h = canvas.height;
        flashColor = '#ef4444';
        flashAlpha = 0.36;
        spawnParticles(w * 0.5, h * 0.5, 26, ['#ef4444', '#fca5a5', '#fb7185', '#ffffff'], 5.2, 0.14);
      },
      playFreezeAura() {
        resize();
        const w = canvas.width, h = canvas.height;
        flashColor = '#38bdf8';
        flashAlpha = 0.25;
        spawnParticles(w * 0.5, h * 0.45, 24, ['#38bdf8', '#bae6fd', '#ffffff'], 3.2, -0.02);
      },
      playDefeatDissolve() {
        resize();
        const w = canvas.width, h = canvas.height;
        flashColor = '#fde047';
        flashAlpha = 0.32;
        spawnParticles(w * 0.5, h * 0.52, 46, ['#facc15', accent, '#ffffff', '#f97316'], 4.2, -0.08);
      },
      destroy() {
        alive = false;
        if (rafId && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(rafId);
      }
    };
  }

  const BOSS_ART_ASSETS = {
    grammar: {
      arena: './assets/boss-art/arena_grammar.webp',
      p1: './assets/boss-art/boss_grammar_p1.webp',
      p2: './assets/boss-art/boss_grammar_p2.webp'
    },
    vocab: {
      arena: './assets/boss-art/arena_vocab.webp',
      p1: './assets/boss-art/boss_vocab_p1.webp',
      p2: './assets/boss-art/boss_vocab_p2.webp'
    },
    reading: {
      arena: './assets/boss-art/arena_reading.webp',
      p1: './assets/boss-art/boss_reading_p1.webp',
      p2: './assets/boss-art/boss_reading_p2.webp'
    },
    errors: {
      arena: './assets/boss-art/arena_errors.webp',
      p1: './assets/boss-art/boss_errors_p1.webp',
      p2: './assets/boss-art/boss_errors_p2.webp'
    },
    examiner: {
      arena: './assets/boss-art/arena_examiner.webp',
      p1: './assets/boss-art/boss_examiner_p1.webp',
      p2: './assets/boss-art/boss_examiner_p2.webp',
      p3: './assets/boss-art/boss_examiner_p3.webp'
    }
  };

  function getBossArtPaths(bossKey) {
    return BOSS_ART_ASSETS[bossKey] || BOSS_ART_ASSETS.grammar;
  }

  function preloadBossArt(bossKey) {
    if (typeof Image === 'undefined') return;
    const keys = bossKey ? [bossKey] : Object.keys(BOSS_ART_ASSETS);
    const urls = [];
    keys.forEach(k => {
      const a = getBossArtPaths(k);
      urls.push(a.arena, a.p1, a.p2);
      if (a.p3) urls.push(a.p3);
    });
    HERO_AVATARS.forEach(h => { urls.push(h.img); if (h.cutin) urls.push(h.cutin); });
    RELIC_CATALOG.forEach(r => { if (r.img) urls.push(r.img); });
    urls.push(CHEST_ART.closed, CHEST_ART.open);
    urls.forEach(u => {
      try {
        if (!_imgCache[u]) {
          const img = new Image();
          img.src = u;
          _imgCache[u] = img;
        }
      } catch (_) {}
    });
  }

  function preloadBossArtSmart(activeBossKey) {
    // Tier 1 (Immediate): active boss + skill icons + avatars + chests
    preloadBossArt(activeBossKey || 'grammar');
    Object.values(SKILL_ICONS).forEach(u => {
      try { if (typeof Image !== 'undefined' && !_imgCache[u]) { const i = new Image(); i.src = u; _imgCache[u] = i; } } catch (_) {}
    });
    // Tier 2 (Idle background): remaining bosses so switching has 0ms flicker
    const others = Object.keys(BOSS_ART_ASSETS).filter(k => k !== (activeBossKey || 'grammar'));
    const loadRest = () => others.forEach(k => preloadBossArt(k));
    if (typeof window !== 'undefined' && typeof window.requestIdleCallback === 'function') {
      window.requestIdleCallback(loadRest, { timeout: 1500 });
    } else if (typeof setTimeout === 'function') {
      setTimeout(loadRest, 350);
    }
  }

  function getPreloadStats() {
    const allUrls = [];
    Object.keys(BOSS_ART_ASSETS).forEach(k => {
      const a = BOSS_ART_ASSETS[k];
      allUrls.push(a.arena, a.p1, a.p2);
      if (a.p3) allUrls.push(a.p3);
    });
    Object.values(SKILL_ICONS).forEach(u => allUrls.push(u));
    HERO_AVATARS.forEach(h => { allUrls.push(h.img); if (h.cutin) allUrls.push(h.cutin); });
    RELIC_CATALOG.forEach(r => { if (r.img) allUrls.push(r.img); });
    allUrls.push(CHEST_ART.closed, CHEST_ART.open);
    const loaded = allUrls.filter(u => _imgCache[u] && _imgCache[u].complete && (_imgCache[u].naturalWidth == null || _imgCache[u].naturalWidth > 0)).length;
    return { loaded, total: allUrls.length };
  }

  function getBossArtHtml(bossKey, hpPct, state) {
    const numHp = Number(hpPct != null ? hpPct : 100);
    const p2Cut = bossKey === 'examiner' ? 65 : 40;
    const p3 = bossKey === 'examiner' && numHp <= 33 && numHp > 0;
    const p2 = p3 || state === 'enraged' || (numHp <= p2Cut && numHp > 0);
    const effState = state || (numHp <= 0 ? 'defeated' : (p2 ? 'enraged' : 'idle'));
    const prof = getProfile(bossKey);
    const art = getBossArtPaths(bossKey);
    const imgSrc = (p3 && art.p3) ? art.p3 : (p2 ? art.p2 : art.p1);
    const staggerOverlay = effState === 'stagger'
      ? '<div class="v107-stagger-orbit" aria-hidden="true"><span>★</span><span>★</span><span>★</span></div>'
      : '';
    const chargeOverlay = effState === 'charge'
      ? '<div class="v107-charge-aura" aria-hidden="true"></div>'
      : '';
    return (
      `<div class="v107-boss-art-wrap is-state-${effState} ${p2 ? 'is-phase2' : ''} ${p3 ? 'is-phase3 v115-examiner-p3' : ''}">` +
        chargeOverlay +
        `<img class="v107-boss-art-img" src="${imgSrc}" alt="${prof.name}" decoding="async" />` +
        '<div class="v107-boss-ground-shadow" aria-hidden="true"></div>' +
        staggerOverlay +
      '</div>'
    );
  }

  function attachParallax(arenaEl) {
    if (!arenaEl || typeof arenaEl.addEventListener !== 'function') return () => {};
    const applyOffset = (clientX, clientY) => {
      const r = arenaEl.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const nx = Math.max(-0.5, Math.min(0.5, (clientX - r.left) / r.width - 0.5));
      const ny = Math.max(-0.5, Math.min(0.5, (clientY - r.top) / r.height - 0.5));
      arenaEl.style.setProperty('--px', (nx * 14).toFixed(1) + 'px');
      arenaEl.style.setProperty('--py', (ny * 8).toFixed(1) + 'px');
    };
    const onPointerMove = (e) => applyOffset(e.clientX, e.clientY);
    const onTouchMove = (e) => {
      const t = e.touches && e.touches[0];
      if (t) applyOffset(t.clientX, t.clientY);
    };
    const onLeave = () => {
      arenaEl.style.setProperty('--px', '0px');
      arenaEl.style.setProperty('--py', '0px');
    };
    arenaEl.addEventListener('pointermove', onPointerMove);
    arenaEl.addEventListener('pointerleave', onLeave);
    arenaEl.addEventListener('pointercancel', onLeave);
    arenaEl.addEventListener('touchmove', onTouchMove, { passive: true });
    arenaEl.addEventListener('touchend', onLeave, { passive: true });
    return () => {
      arenaEl.removeEventListener('pointermove', onPointerMove);
      arenaEl.removeEventListener('pointerleave', onLeave);
      arenaEl.removeEventListener('pointercancel', onLeave);
      arenaEl.removeEventListener('touchmove', onTouchMove);
      arenaEl.removeEventListener('touchend', onLeave);
    };
  }

  const SKILL_ICONS = {
    ultimate: './assets/boss-art/skill_ultimate.webp',
    purge: './assets/boss-art/skill_purge.webp',
    freeze: './assets/boss-art/skill_freeze.webp'
  };

  const HERO_AVATAR_STORAGE_KEY = 'ielts_boss_avatar_v109';
  const HERO_AVATARS = [
    {
      id: 'mage', name: 'Pháp sư Từ vựng', short: 'Pháp sư', role: 'Lexical Mage',
      img: './assets/boss-art/avatar_mage.webp', cutin: './assets/boss-art/cutin_mage.webp', accent: '#10b981',
      passiveTitle: 'Tụ Nộ Huyễn Thuật',
      passiveDesc: '+20% tốc độ nạp Nộ · Miễn nhiễm sương mờ Huyễn Ảnh',
      passiveEffects: { rageMult: 1.2, illusionImmune: true }
    },
    {
      id: 'blade', name: 'Kiếm sĩ Ngữ pháp', short: 'Kiếm sĩ', role: 'Grammar Blade',
      img: './assets/boss-art/avatar_blade.webp', cutin: './assets/boss-art/cutin_blade.webp', accent: '#f59e0b',
      passiveTitle: 'Phá Giáp Chuẩn C1',
      passiveDesc: 'Xuyên Giáp Đá từ Combo x1 · +4 sát thương cơ bản',
      passiveEffects: { armorPierceCombo: 1, baseDmgBonus: 4 }
    },
    {
      id: 'ranger', name: 'Trinh sát Reading', short: 'Trinh sát', role: 'Reading Ranger',
      img: './assets/boss-art/avatar_ranger.webp', cutin: './assets/boss-art/cutin_ranger.webp', accent: '#6366f1',
      passiveTitle: 'Nhãn Quan Distractor',
      passiveDesc: '+0.8s cửa sổ Speed-Crit · Né bẫy Distractor +20% Nộ',
      passiveEffects: { critSecBonus: 0.8, trapDodgeRageBonus: 20 }
    },
    {
      id: 'champion', name: 'Chiến binh Band 8.5', short: 'Chiến binh', role: 'Band 8.5 Champion',
      img: './assets/boss-art/avatar_champion.webp', cutin: './assets/boss-art/cutin_champion.webp', accent: '#f43f5e',
      passiveTitle: 'Bất Khuất Band 8.5',
      passiveDesc: '+1 Khiên khởi đầu · Đòn Tất Sát tăng lên ×3.0 DMG',
      passiveEffects: { bonusShields: 1, ultMult: 3.0 }
    }
  ];

  const RELIC_STORAGE_KEY = 'ielts_boss_relics_v111';
  const RELIC_CATALOG = [
    { id: 'oxford_lens', icon: '🔍', img: './assets/boss-art/relic_oxford_lens.webp', name: 'Kính Lúp Oxford', cost: 0, desc: 'Miễn phí 1 lần Tẩy Nhiễu 50/50 không tốn Nộ mỗi trận' },
    { id: 'aegis_charm', icon: '🛡️', img: './assets/boss-art/relic_aegis_charm.webp', name: 'Bùa Chặn Lỗi', cost: 40, desc: 'Hấp thụ hoàn toàn đòn mất Khiên đầu tiên mỗi trận' },
    { id: 'gold_hourglass', icon: '⏳', img: './assets/boss-art/relic_gold_hourglass.webp', name: 'Đồng Hồ Cát Vàng', cost: 55, desc: '+1.2s cửa sổ Speed-Crit ×1.5 DMG' },
    { id: 'rage_quill', icon: '🪶', img: './assets/boss-art/relic_rage_quill.webp', name: 'Bút Lông Tụ Nộ', cost: 65, desc: 'Khởi đầu trận với 55% Nộ thay vì 25%' },
    { id: 'echo_crystal', icon: '🎧', img: './assets/boss-art/relic_echo_crystal.webp', name: 'Pha Lê Thính Giác', cost: 75, desc: '+30% DMG câu Nghe UK/US & +15% Nộ khi nghe đúng' },
    { id: 'band_crown', icon: '👑', img: './assets/boss-art/relic_band_crown.webp', name: 'Vương Miện Band 9', cost: 85, desc: '+25% sát thương khi Combo ≥ 3 & +20% Matcha Coins' }
  ];

  const CODEX_FOIL_FRAMES = {
    rare: { key: 'rare', label: '◆ RARE EMERALD FOIL', crest: '◈', accent: '#38bdf8' },
    ssr: { key: 'ssr', label: '★ SSR IMPERIAL GOLD', crest: '✦', accent: '#f59e0b' },
    mythic: { key: 'mythic', label: '✦ MYTHIC PRISM FOIL', crest: '❖', accent: '#ec4899' },
    examiner: { key: 'examiner', label: '👑 BAND 9.0 CELESTIAL FOIL', crest: '♛', accent: '#a855f7' }
  };

  function getCodexFrame(card) {
    if (card && card.bossKey === 'examiner') return CODEX_FOIL_FRAMES.examiner;
    const r = (card && card.rarity) || 'rare';
    return CODEX_FOIL_FRAMES[r] || CODEX_FOIL_FRAMES.rare;
  }

  function loadRelicState() {
    const def = { owned: ['oxford_lens'], equipped: ['oxford_lens'] };
    try {
      const raw = localStorage.getItem(RELIC_STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        if (p && Array.isArray(p.owned) && Array.isArray(p.equipped)) {
          if (!p.owned.includes('oxford_lens')) p.owned.unshift('oxford_lens');
          p.equipped = p.equipped.filter(id => p.owned.includes(id)).slice(0, 2);
          return p;
        }
      }
    } catch (_) {}
    return def;
  }

  function saveRelicState(st) {
    try { localStorage.setItem(RELIC_STORAGE_KEY, JSON.stringify(st)); } catch (_) {}
    return st;
  }

  function getMatchaCoins() {
    try {
      if (typeof window !== 'undefined' && window.IeltsDreamDeskV104 && typeof window.IeltsDreamDeskV104.loadState === 'function') {
        return Number(window.IeltsDreamDeskV104.loadState().coins) || 0;
      }
    } catch (_) {}
    return 0;
  }

  function spendMatchaCoins(cost) {
    try {
      if (typeof window !== 'undefined' && window.IeltsDreamDeskV104 && typeof window.IeltsDreamDeskV104.loadState === 'function') {
        const ds = window.IeltsDreamDeskV104.loadState();
        const cur = Number(ds.coins) || 0;
        if (cur < cost) return { ok: false, coins: cur };
        ds.coins = cur - cost;
        window.IeltsDreamDeskV104.saveState(ds);
        return { ok: true, coins: ds.coins };
      }
    } catch (_) {}
    return { ok: false, coins: 0 };
  }

  function buyRelic(id) {
    const item = RELIC_CATALOG.find(r => r.id === id);
    if (!item) return { ok: false, reason: 'not_found' };
    const st = loadRelicState();
    if (st.owned.includes(id)) return { ok: true, alreadyOwned: true, state: st };
    if (item.cost > 0) {
      const sp = spendMatchaCoins(item.cost);
      if (!sp.ok) return { ok: false, reason: 'insufficient_coins', need: item.cost, have: sp.coins };
    }
    st.owned.push(id);
    if (st.equipped.length < 2) st.equipped.push(id);
    saveRelicState(st);
    return { ok: true, state: st };
  }

  function toggleEquipRelic(id) {
    const st = loadRelicState();
    if (!st.owned.includes(id)) return { ok: false, reason: 'not_owned', state: st };
    const idx = st.equipped.indexOf(id);
    if (idx >= 0) {
      st.equipped.splice(idx, 1);
    } else {
      if (st.equipped.length >= 2) st.equipped.shift();
      st.equipped.push(id);
    }
    saveRelicState(st);
    return { ok: true, state: st };
  }

  // ==================== 4B. FINISHER FOIL 3D CODEX ALBUM (v112.0) ====================
  const CODEX_STORAGE_KEY = 'ielts_boss_codex_v112';
  const RARITY_ORDER = { rare: 1, ssr: 2, mythic: 3 };

  function loadFinisherCodex() {
    try {
      const raw = localStorage.getItem(CODEX_STORAGE_KEY);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) return arr;
      }
    } catch (_) {}
    return [];
  }

  function saveFinisherCard(card) {
    if (!card || !card.text) return loadFinisherCodex();
    const list = loadFinisherCodex();
    const norm = String(card.text).trim();
    const rarity = RARITY_ORDER[card.rarity] ? card.rarity : 'rare';
    const existingIdx = list.findIndex(c => c && c.text === norm);
    const entry = {
      id: (existingIdx >= 0 && list[existingIdx].id) ? list[existingIdx].id : ('foil_' + Date.now() + '_' + Math.floor(Math.random() * 999)),
      text: norm,
      bossKey: card.bossKey || 'grammar',
      bossName: card.bossName || getProfile(card.bossKey || 'grammar').name,
      heroId: card.heroId || loadHeroAvatar().id,
      heroName: card.heroName || getHeroAvatar(card.heroId || loadHeroAvatar().id).name,
      heroImg: card.heroImg || getHeroAvatar(card.heroId || loadHeroAvatar().id).img,
      rarity: existingIdx >= 0 && (RARITY_ORDER[list[existingIdx].rarity] || 1) > (RARITY_ORDER[rarity] || 1) ? list[existingIdx].rarity : rarity,
      diffLabel: card.diffLabel || 'Thường',
      collectedAt: Date.now()
    };
    if (existingIdx >= 0) list.splice(existingIdx, 1);
    list.unshift(entry);
    const trimmed = list.slice(0, 60);
    try { localStorage.setItem(CODEX_STORAGE_KEY, JSON.stringify(trimmed)); } catch (_) {}
    return trimmed;
  }

  // ==================== 4C. DAILY BOSS SEED & SPEED RANK S/S+/SSS (v112.0) ====================
  const DAILY_STORAGE_KEY = 'ielts_boss_daily_v112';
  const DAILY_BOSS_CYCLE = ['grammar', 'vocab', 'reading', 'errors', 'examiner'];

  function createSeededRng(seed) {
    let a = (Number(seed) || 1) >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function getDailySeedInfo(dateOverride) {
    const d = dateOverride ? new Date(dateOverride) : new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const dateKey = `${y}-${m}-${day}`;
    const numSeed = Number(`${y}${m}${day}`) ^ 0x5A3C9;
    const bossKey = DAILY_BOSS_CYCLE[(y + d.getMonth() + d.getDate()) % DAILY_BOSS_CYCLE.length];
    const codeHash = ((numSeed >>> 0).toString(36).toUpperCase()).slice(-3).padStart(3, '0');
    return {
      dateKey,
      seed: numSeed >>> 0,
      bossKey,
      bossName: getProfile(bossKey).name,
      challengeCode: `DAILY-${y}${m}${day}-${codeHash}`
    };
  }

  function computeSpeedRank(clearSec, maxHp) {
    const sec = Math.max(1, Number(clearSec) || 60);
    const scale = (Number(maxHp) || 100) >= 200 ? 2.0 : 1.0;
    if (sec <= Math.round(22 * scale)) return { rank: 'SSS', label: '🏆 SSS · Thần Tốc', color: '#facc15' };
    if (sec <= Math.round(35 * scale)) return { rank: 'S+', label: '⚡ S+ · Siêu Phản Xạ', color: '#c084fc' };
    if (sec <= Math.round(52 * scale)) return { rank: 'S', label: '✨ S · Chuẩn Band 8+', color: '#38bdf8' };
    return { rank: 'A', label: '⚔️ A · Vững Chắc', color: '#34d399' };
  }

  function loadDailyRecord() {
    try {
      const raw = localStorage.getItem(DAILY_STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        if (p && typeof p === 'object') return p;
      }
    } catch (_) {}
    return { byDate: {}, totalClears: 0 };
  }

  function saveDailyClear(dateKey, clearSec, rankObj, bossKey, maxCombo, critRate) {
    const rec = loadDailyRecord();
    if (!rec.byDate) rec.byDate = {};
    const prev = rec.byDate[dateKey];
    const isNewPb = !prev || clearSec < prev.bestSec;
    rec.byDate[dateKey] = {
      bestSec: isNewPb ? clearSec : prev.bestSec,
      bestRank: isNewPb ? (rankObj ? rankObj.rank : 'S') : prev.bestRank,
      bossKey: bossKey || (prev && prev.bossKey) || 'grammar',
      maxCombo: Math.max(Number(maxCombo) || 0, prev ? (Number(prev.maxCombo) || 0) : 0),
      critRate: Math.max(Number(critRate) || 0, prev ? (Number(prev.critRate) || 0) : 0),
      clears: (prev ? (Number(prev.clears) || 0) : 0) + 1
    };
    rec.totalClears = (Number(rec.totalClears) || 0) + 1;
    try { localStorage.setItem(DAILY_STORAGE_KEY, JSON.stringify(rec)); } catch (_) {}
    return { record: rec.byDate[dateKey], isNewPb, totalClears: rec.totalClears };
  }
  const CHEST_ART = {
    closed: './assets/boss-art/chest_closed.webp',
    open: './assets/boss-art/chest_open.webp'
  };
  const _imgCache = {};

  function getHeroAvatar(id) {
    return HERO_AVATARS.find(h => h.id === id) || HERO_AVATARS[0];
  }
  function loadHeroAvatar() {
    try {
      const saved = localStorage.getItem(HERO_AVATAR_STORAGE_KEY);
      if (saved) return getHeroAvatar(saved);
    } catch (_) {}
    return HERO_AVATARS[0];
  }
  function saveHeroAvatar(id) {
    const hero = getHeroAvatar(id);
    try { localStorage.setItem(HERO_AVATAR_STORAGE_KEY, hero.id); } catch (_) {}
    return hero;
  }

  function attachFoilTilt(cardEl) {
    if (!cardEl || typeof cardEl.addEventListener !== 'function') return () => {};
    const applyTilt = (clientX, clientY) => {
      const r = cardEl.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const px = Math.max(0, Math.min(1, (clientX - r.left) / r.width));
      const py = Math.max(0, Math.min(1, (clientY - r.top) / r.height));
      const ry = ((px - 0.5) * 16).toFixed(2) + 'deg';
      const rx = ((0.5 - py) * 14).toFixed(2) + 'deg';
      cardEl.style.setProperty('--rx', rx);
      cardEl.style.setProperty('--ry', ry);
      cardEl.style.setProperty('--gx', (px * 100).toFixed(1) + '%');
      cardEl.style.setProperty('--gy', (py * 100).toFixed(1) + '%');
      cardEl.classList.add('is-tilting');
    };
    const onPointerMove = (e) => applyTilt(e.clientX, e.clientY);
    const onTouchMove = (e) => {
      const t = e.touches && e.touches[0];
      if (t) applyTilt(t.clientX, t.clientY);
    };
    const onLeave = () => {
      cardEl.style.setProperty('--rx', '0deg');
      cardEl.style.setProperty('--ry', '0deg');
      cardEl.style.setProperty('--gx', '50%');
      cardEl.style.setProperty('--gy', '50%');
      cardEl.classList.remove('is-tilting');
    };
    cardEl.addEventListener('pointermove', onPointerMove);
    cardEl.addEventListener('pointerleave', onLeave);
    cardEl.addEventListener('pointercancel', onLeave);
    cardEl.addEventListener('touchmove', onTouchMove, { passive: true });
    cardEl.addEventListener('touchend', onLeave, { passive: true });
    return () => {
      cardEl.removeEventListener('pointermove', onPointerMove);
      cardEl.removeEventListener('pointerleave', onLeave);
      cardEl.removeEventListener('pointercancel', onLeave);
      cardEl.removeEventListener('touchmove', onTouchMove);
      cardEl.removeEventListener('touchend', onLeave);
    };
  }

  function showBossEntranceSplash(arenaEl, bossKey, opts, onDone) {
    const done = typeof onDone === 'function' ? onDone : () => {};
    if (!arenaEl || typeof document === 'undefined') { done(); return () => {}; }
    const existing = arenaEl.querySelector('.v108-entrance-splash');
    if (existing) existing.remove();

    const prof = getProfile(bossKey);
    const art = getBossArtPaths(bossKey);
    const o = opts || {};
    const bannerTag = o.isRush
      ? `👑 BOSS RUSH · TẦNG ${o.rushStep || 1}/4`
      : `⚔️ ${o.diffLabel || 'THỬ THÁCH'} · ${prof.arenaName.toUpperCase()}`;

    const el = document.createElement('div');
    el.className = 'v108-entrance-splash';
    el.innerHTML =
      '<div class="v108-entrance-slash">' +
        `<img class="v108-entrance-portrait" src="${art.p1}" alt="${prof.name}" />` +
        '<div class="v108-entrance-copy">' +
          `<span class="v108-entrance-kicker">${bannerTag}</span>` +
          `<strong class="v108-entrance-name">${prof.name}</strong>` +
          `<small class="v108-entrance-en">${prof.titleEn || prof.subtitle}</small>` +
        '</div>' +
        '<span class="v108-entrance-skip">Chạm để bỏ qua ▸</span>' +
      '</div>';

    arenaEl.appendChild(el);
    let closed = false;
    const finish = () => {
      if (closed) return;
      closed = true;
      el.classList.add('is-out');
      setTimeout(() => { try { el.remove(); } catch (_) {} }, 220);
      done();
    };
    const timer = setTimeout(finish, 1150);
    el.addEventListener('click', () => { clearTimeout(timer); finish(); });
    return () => { clearTimeout(timer); try { el.remove(); } catch (_) {} };
  }

  function playUltimateCutIn(arenaEl, bossKey, heroId) {
    if (!arenaEl || typeof document === 'undefined') return;
    const prev = arenaEl.querySelector('.v108-ult-cutin');
    if (prev) prev.remove();
    const prof = getProfile(bossKey);
    const hero = getHeroAvatar(heroId || loadHeroAvatar().id);
    const multTxt = (hero.passiveEffects && hero.passiveEffects.ultMult) ? `×${hero.passiveEffects.ultMult.toFixed(1)}` : '×2.5';

    arenaEl.classList.add('is-hitstop', 'is-ult-darken');
    const cut = document.createElement('div');
    cut.className = 'v108-ult-cutin v115-hero-cutin';
    cut.style.setProperty('--cutin-accent', hero.accent || '#f59e0b');
    cut.innerHTML =
      '<div class="v115-cutin-banner">' +
        (hero.cutin ? `<img class="v115-cutin-art" src="${hero.cutin}" alt="${hero.name}" decoding="async" />` : '') +
        '<div class="v115-cutin-slash" aria-hidden="true"></div>' +
        '<div class="v108-ult-ribbon v115-cutin-ribbon">' +
          `<img class="v108-ult-ico" src="${SKILL_ICONS.ultimate}" alt="" />` +
          '<div class="v108-ult-text">' +
            `<strong>⚡ ${hero.name.toUpperCase()} · ${hero.passiveTitle.toUpperCase()}!</strong>` +
            `<small>TẤT SÁT XUYÊN GIÁP ${multTxt} DMG → ${prof.name.toUpperCase()}</small>` +
          '</div>' +
        '</div>' +
      '</div>';
    arenaEl.appendChild(cut);

    setTimeout(() => {
      if (!arenaEl.isConnected) return;
      arenaEl.classList.remove('is-hitstop');
      arenaEl.classList.remove('is-shake');
      void arenaEl.offsetWidth;
      arenaEl.classList.add('is-shake');
    }, 85);

    setTimeout(() => {
      cut.classList.add('is-out');
      if (arenaEl.isConnected) arenaEl.classList.remove('is-ult-darken');
      setTimeout(() => { try { cut.remove(); } catch (_) {} }, 260);
    }, 820);
  }

  function animateHpDamage(container, prevPct, nextPct) {
    if (!container) return;
    const fill = container.querySelector('.v104-hp-fill');
    const trail = container.querySelector('#v108HpTrail');
    const pPrev = Math.max(0, Math.min(100, Number(prevPct)));
    const pNext = Math.max(0, Math.min(100, Number(nextPct)));
    if (fill) fill.style.width = `${pNext}%`;
    if (trail) {
      if (pNext < pPrev) {
        trail.style.transition = 'none';
        trail.style.width = `${pPrev}%`;
        void trail.offsetWidth;
        setTimeout(() => {
          trail.style.transition = 'width 0.58s cubic-bezier(0.22, 1, 0.36, 1)';
          trail.style.width = `${pNext}%`;
        }, 210);
      } else {
        trail.style.width = `${pNext}%`;
      }
    }
  }

  // ==================== 5. ARENA HTML RENDERER (v104 + v105 + v107 HIGH-ART) ====================
  function renderArenaHtml(opts) {
    const o = opts || {};
    const bossKey = o.bossKey || 'grammar';
    const maxHp = Math.max(100, Number(o.maxHp || 100));
    const hp = Math.max(0, Math.min(maxHp, Number(o.hp != null ? o.hp : maxHp)));
    const hpPct = Math.round((hp / maxHp) * 100);
    const maxShields = Math.max(2, Number(o.maxShields || 3));
    const shields = Math.max(0, Math.min(maxShields, Number(o.shields != null ? o.shields : maxShields)));
    const combo = Math.max(0, Number(o.combo || 0));
    const rage = Math.max(0, Math.min(100, Number(o.rage != null ? o.rage : 0)));
    const taunt = o.taunt || '';
    const bossState = o.bossState || (hp <= 0 ? 'defeated' : (hpPct <= 40 ? 'enraged' : 'idle'));
    const prof = getProfile(bossKey);
    const isExaminer = bossKey === 'examiner';
    const p3 = isExaminer && hpPct <= 33 && hp > 0;
    const p2 = (isExaminer ? hpPct <= 65 : hpPct <= 40) && hp > 0;
    const fullS = Math.floor(shields);
    const halfS = (shields - fullS) >= 0.4 ? 1 : 0;
    const emptyS = Math.max(0, maxShields - fullS - halfS);
    const shieldStr = '🛡️'.repeat(fullS) + (halfS ? '💔' : '') + '🤍'.repeat(emptyS);

    const mechanicChip = o.mechanicBadge
      ? `<span class="v105-mech-badge ${o.mechanicActive ? 'is-hot' : ''}">${o.mechanicBadge}</span>`
      : '';
    const rushBanner = o.rushInfo
      ? `<div class="v105-rush-strip">👑 BOSS RUSH ${o.rushInfo.step}/${o.rushInfo.total} · ${o.rushInfo.arenaLabel || prof.arenaName}</div>`
      : '';
    const ultimateTag = o.ultimateArmed
      ? '<span class="v105-ult-armed-tag">⚡ TẤT SÁT ĐÃ NẠP (×2.5 DMG · XUYÊN GIÁP)</span>'
      : '';

    return (
      `<div class="v104-boss-arena v105-boss-arena ${p2 ? 'is-phase2' : ''} ${p3 ? 'is-phase3' : ''} ${isExaminer ? 'is-examiner' : ''} ${o.frozen ? 'is-frozen' : ''}" id="v104BossArenaStage" style="--boss-accent:${prof.accent};--boss-accent2:${prof.accent2};--boss-glow:${prof.glow}">` +
        `<div class="v105-backdrop-wrap v107-parallax-bg"><img class="v107-arena-img" src="${getBossArtPaths(bossKey).arena}" alt="${prof.arenaName}" decoding="async" /><div class="v107-arena-vignette"></div></div>` +
        '<canvas id="v105ArenaCanvas" class="v105-fx-canvas" aria-hidden="true"></canvas>' +
        '<div class="v105-arena-foreground">' +
          rushBanner +
          '<div class="v104-arena-top">' +
            `<div class="v104-boss-id"><strong>${prof.name}</strong><small>${prof.arenaName}${p3 ? ' · ⚡ PHASE 3 PHÁN QUYẾT 9.0' : (p2 ? (isExaminer ? ' · 🎧 PHASE 2 THÍNH GIÁC' : ' · 🔥 PHASE 2 ENRAGED') : '')}</small></div>` +
            '<div class="v104-player-hud">' +
              `<span class="v104-hud-chip" title="Khiên bảo vệ">${shieldStr}</span>` +
              `<span class="v104-hud-chip ${combo >= 3 ? 'is-crit' : ''}" title="Chuỗi combo">${combo >= 3 ? '⚡ CRIT' : '🔥'} x${combo}</span>` +
            '</div>' +
          '</div>' +
          (mechanicChip || ultimateTag ? `<div class="v105-status-row">${mechanicChip}${ultimateTag}</div>` : '') +
          '<div class="v104-boss-stage-center">' +
            (function () {
              const hero = getHeroAvatar(o.heroId || loadHeroAvatar().id);
              const shieldTone = shields <= 1 ? 'is-low' : (shields >= maxShields ? 'is-full' : 'is-mid');
              return (
                `<div class="v109-hero-badge ${shieldTone}" id="v109HeroBadge" style="--hero-accent:${hero.accent}" title="${hero.name} (${hero.role})">` +
                  '<div class="v109-hero-ring-wrap">' +
                    '<span class="v109-hero-shield-ring" aria-hidden="true"></span>' +
                    `<img class="v109-hero-avatar-img" src="${hero.img}" alt="${hero.name}" decoding="async" />` +
                    `<span class="v109-hero-shield-pip">🛡️${shields}</span>` +
                  '</div>' +
                  `<span class="v109-hero-name">${hero.short}</span>` +
                '</div>'
              );
            })() +
            `<div class="v104-boss-figure v107-boss-figure" id="v104BossFigure">${getBossArtHtml(bossKey, hpPct, bossState)}</div>` +
            '<div class="v104-dmg-layer" id="v104DmgLayer"></div>' +
          '</div>' +
          '<div class="v105-bars-grid">' +
            '<div class="v104-hp-wrap">' +
              '<div class="v104-hp-bar v108-hp-frame">' +
                `<div id="v108HpTrail" class="v108-hp-trail" style="width:${hpPct}%"></div>` +
                `<div class="v104-hp-fill v108-hp-fill-shimmer" style="width:${hpPct}%"></div>` +
                '<span class="v105-p2-marker" title="Mốc Phase 2 (40% HP)"></span>' +
              '</div>' +
              `<span class="v104-hp-txt">HP ${hp}/${maxHp}</span>` +
            '</div>' +
            '<div class="v105-rage-wrap">' +
              `<div class="v105-rage-bar"><div class="v105-rage-fill ${rage >= 100 ? 'is-full' : ''}" style="width:${rage}%"></div></div>` +
              `<span class="v105-rage-txt">⚡ Nộ ${rage}%</span>` +
            '</div>' +
          '</div>' +
          (taunt ? `<div class="v104-boss-taunt">💬 ${taunt}</div>` : '') +
        '</div>' +
      '</div>'
    );
  }

  function triggerCombatFx(container, isHit, dmgText) {
    if (!container) return;
    const arena = container.querySelector('#v104BossArenaStage');
    const fig = container.querySelector('#v104BossFigure');
    const layer = container.querySelector('#v104DmgLayer');
    if (fig) {
      fig.classList.remove('is-hit', 'is-attack');
      void fig.offsetWidth;
      fig.classList.add(isHit ? 'is-hit' : 'is-attack');
    }
    if (arena && !isHit) {
      arena.classList.remove('is-shake');
      void arena.offsetWidth;
      arena.classList.add('is-shake');
      const heroBadge = container.querySelector('#v109HeroBadge');
      if (heroBadge) {
        heroBadge.classList.remove('is-shield-crack');
        void heroBadge.offsetWidth;
        heroBadge.classList.add('is-shield-crack');
      }
    }
    if (layer && dmgText) {
      const pop = document.createElement('span');
      pop.className = 'v104-dmg-pop ' + (isHit ? 'is-hit' : 'is-miss');
      pop.textContent = dmgText;
      layer.appendChild(pop);
      setTimeout(() => { try { pop.remove(); } catch (_) {} }, 980);
    }
  }

  // ==================== 6. HIGH-ART 9:16 BOSS SLAYER STORY CARD EXPORTER (v109.0) ====================
  function _loadImageSafe(src) {
    return new Promise((resolve) => {
      if (!src || typeof Image === 'undefined') { resolve(null); return; }
      const cached = _imgCache[src];
      if (cached && cached.complete && cached.naturalWidth > 0) { resolve(cached); return; }
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => { _imgCache[src] = img; resolve(img); };
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  function _drawStoryCard(stats, bossImg, heroImg) {
    if (typeof document === 'undefined') return '';
    const s = stats || {};
    const hero = getHeroAvatar(s.heroId || loadHeroAvatar().id);
    const c = document.createElement('canvas');
    c.width = 1080;
    c.height = 1920;
    const ctx = c.getContext('2d');
    if (!ctx) return '';

    // Royal obsidian-indigo-gold gradient background
    const bg = ctx.createLinearGradient(0, 0, 1080, 1920);
    bg.addColorStop(0, '#0b1120');
    bg.addColorStop(0.45, '#1e1b4b');
    bg.addColorStop(1, '#2d102c');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1080, 1920);

    // Ambient radial glow behind Boss artwork
    const rad = ctx.createRadialGradient(540, 480, 40, 540, 480, 480);
    rad.addColorStop(0, 'rgba(250, 204, 21, 0.34)');
    rad.addColorStop(0.55, 'rgba(16, 185, 129, 0.14)');
    rad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, 1080, 1920);

    // Decorative double gold border frame
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.62)';
    ctx.lineWidth = 6;
    ctx.strokeRect(48, 48, 984, 1824);
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.25)';
    ctx.lineWidth = 2;
    ctx.strokeRect(64, 64, 952, 1792);

    // Top pill
    ctx.fillStyle = 'rgba(250, 204, 21, 0.16)';
    ctx.fillRect(250, 108, 580, 64);
    ctx.fillStyle = '#fde047';
    ctx.font = 'bold 28px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('IELTS MASTERY STUDIO · v113.0 HIGH-ART', 540, 150);

    // High-Art Boss P2 portrait (or crown fallback)
    if (bossImg && bossImg.naturalWidth > 0) {
      ctx.save();
      ctx.shadowColor = 'rgba(250, 204, 21, 0.45)';
      ctx.shadowBlur = 42;
      ctx.drawImage(bossImg, 320, 200, 440, 440);
      ctx.restore();
    } else {
      ctx.font = '150px system-ui, sans-serif';
      ctx.fillText(s.isRush ? '👑' : '🏆', 540, 440);
    }

    // Speed Rank Medallion (top-left of Boss showcase)
    if (s.speedRank) {
      const rx = 265, ry = 315, rr = 78;
      ctx.save();
      ctx.beginPath();
      ctx.arc(rx, ry, rr + 6, 0, Math.PI * 2);
      ctx.fillStyle = s.speedRankColor || '#facc15';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(rx, ry, rr, 0, Math.PI * 2);
      ctx.fillStyle = '#0f172a';
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.fillStyle = '#94a3b8';
      ctx.font = '800 22px system-ui, sans-serif';
      ctx.fillText('RANK', rx, ry - 18);
      ctx.fillStyle = s.speedRankColor || '#facc15';
      ctx.font = '900 54px system-ui, sans-serif';
      ctx.fillText(String(s.speedRank), rx, ry + 34);
      ctx.restore();
    }

    // Circular Hero Avatar medallion badge at bottom-right of Boss showcase
    if (heroImg && heroImg.naturalWidth > 0) {
      const cx = 770, cy = 560, r = 84;
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r + 8, 0, Math.PI * 2);
      ctx.fillStyle = '#fde047';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(heroImg, cx - r, cy - r, r * 2, r * 2);
      ctx.restore();
    }

    // Title & Hero Tag
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 68px system-ui, sans-serif';
    ctx.fillText(s.isRush ? 'IELTS BOSS SLAYER' : 'BOSS DEFEATED!', 540, 725);
    ctx.fillStyle = '#c7d2fe';
    ctx.font = '600 34px system-ui, sans-serif';
    ctx.fillText(s.subtitle || 'Đấu trường Boss 4 Kỹ năng', 540, 782);
    ctx.fillStyle = '#6ee7b7';
    ctx.font = '700 28px system-ui, sans-serif';
    ctx.fillText(`⚔️ Học giả: ${hero.name}`, 540, 830);

    // Stats Cards
    const rows = [
      ['Độ khó', s.diffLabel || 'Thường'],
      ['Max Combo', `🔥 x${s.maxCombo || 0}`],
      ['Tỉ lệ Speed-Crit', `${s.critRate || 0}% ⚡`],
      ['Thời gian hạ gục', `${s.clearSec || 0}s ⏱️`],
      ['Chiến lợi phẩm', `+${s.xp || 0} XP · +${s.coins || 0} 🪙`]
    ];
    let y = 890;
    rows.forEach(([k, v]) => {
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      ctx.fillRect(110, y, 860, 124);
      ctx.strokeStyle = 'rgba(250,204,21,0.28)';
      ctx.lineWidth = 2;
      ctx.strokeRect(110, y, 860, 124);
      ctx.textAlign = 'left';
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '600 32px system-ui, sans-serif';
      ctx.fillText(k, 155, y + 74);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#fde047';
      ctx.font = '800 38px system-ui, sans-serif';
      ctx.fillText(String(v), 925, y + 76);
      y += 150;
    });

    // Footer
    ctx.textAlign = 'center';
    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 28px system-ui, sans-serif';
    ctx.fillText(s.dailyCode ? `Daily Seed: ${s.dailyCode} · #IELTSBossSlayer` : 'Chinh phục Band 8.0+ mỗi ngày · #IELTSBossSlayer', 540, 1790);
    return c.toDataURL('image/png');
  }

  function renderBossSlayerStoryDataUrl(stats) {
    const s = stats || {};
    const bossSrc = getBossArtPaths(s.bossKey || 'grammar').p2;
    const heroSrc = getHeroAvatar(s.heroId || loadHeroAvatar().id).img;
    const bImg = _imgCache[bossSrc] && _imgCache[bossSrc].complete ? _imgCache[bossSrc] : null;
    const hImg = _imgCache[heroSrc] && _imgCache[heroSrc].complete ? _imgCache[heroSrc] : null;
    return _drawStoryCard(s, bImg, hImg);
  }

  async function renderBossSlayerStoryAsync(stats) {
    const s = stats || {};
    const bossSrc = getBossArtPaths(s.bossKey || 'grammar').p2;
    const heroSrc = getHeroAvatar(s.heroId || loadHeroAvatar().id).img;
    const [bImg, hImg] = await Promise.all([_loadImageSafe(bossSrc), _loadImageSafe(heroSrc)]);
    return _drawStoryCard(s, bImg, hImg);
  }

  function exportBossSlayerCard(stats) {
    renderBossSlayerStoryAsync(stats).then((dataUrl) => {
      if (!dataUrl) return;
      try {
        const a = document.createElement('a');
        a.href = dataUrl;
        a.download = `ielts-boss-slayer-v112-${Date.now()}.png`;
        document.body.appendChild(a);
        a.click();
        a.remove();
      } catch (_) {}
    });
    return renderBossSlayerStoryDataUrl(stats);
  }

  window.IeltsBossVisualsV104 = {
    version: '115.0',
    BOSS_PROFILES,
    DIFFICULTIES,
    HERO_AVATARS,
    RELIC_CATALOG,
    CODEX_FOIL_FRAMES,
    getCodexFrame,
    loadRelicState,
    saveRelicState,
    buyRelic,
    toggleEquipRelic,
    getMatchaCoins,
    loadFinisherCodex,
    saveFinisherCard,
    createSeededRng,
    getDailySeedInfo,
    computeSpeedRank,
    loadDailyRecord,
    saveDailyClear,
    CHEST_ART,
    getProfile,
    getDifficulty,
    getHeroAvatar,
    loadHeroAvatar,
    saveHeroAvatar,
    attachFoilTilt,
    BOSS_ART_ASSETS,
    SKILL_ICONS,
    showBossEntranceSplash,
    playUltimateCutIn,
    animateHpDamage,
    getBossArtPaths,
    preloadBossArt,
    preloadBossArtSmart,
    getPreloadStats,
    getBossArtHtml,
    attachParallax,
    getBossSvg,
    getArenaBackdropSvg,
    renderArenaHtml,
    triggerCombatFx,
    createCanvasFx,
    BossSfx,
    BossBgm,
    loadBadges,
    saveBadgeWin,
    loadSlayerStats,
    saveBossRushWin,
    getTierLabel,
    renderBossSlayerStoryDataUrl,
    renderBossSlayerStoryAsync,
    exportBossSlayerCard
  };

  window.IeltsBossArenaV105 = window.IeltsBossVisualsV104;
})();
