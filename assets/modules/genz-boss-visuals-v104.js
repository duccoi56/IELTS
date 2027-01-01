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
        try { ctx = new AC(); } catch (_) { return null; }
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
    const p2 = state === 'enraged' || (numHp <= 40 && numHp > 0);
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

    function tick() {
      if (!alive) return;
      resize();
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

  // ==================== 5. ARENA HTML RENDERER (v104 + v105) ====================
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
    const p2 = hpPct <= 40 && hp > 0;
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
      `<div class="v104-boss-arena v105-boss-arena ${p2 ? 'is-phase2' : ''} ${o.frozen ? 'is-frozen' : ''}" id="v104BossArenaStage" style="--boss-accent:${prof.accent};--boss-accent2:${prof.accent2};--boss-glow:${prof.glow}">` +
        `<div class="v105-backdrop-wrap">${getArenaBackdropSvg(bossKey, p2)}</div>` +
        '<canvas id="v105ArenaCanvas" class="v105-fx-canvas" aria-hidden="true"></canvas>' +
        '<div class="v105-arena-foreground">' +
          rushBanner +
          '<div class="v104-arena-top">' +
            `<div class="v104-boss-id"><strong>${prof.name}</strong><small>${prof.arenaName}${p2 ? ' · 🔥 PHASE 2 ENRAGED' : ''}</small></div>` +
            '<div class="v104-player-hud">' +
              `<span class="v104-hud-chip" title="Khiên bảo vệ">${shieldStr}</span>` +
              `<span class="v104-hud-chip ${combo >= 3 ? 'is-crit' : ''}" title="Chuỗi combo">${combo >= 3 ? '⚡ CRIT' : '🔥'} x${combo}</span>` +
            '</div>' +
          '</div>' +
          (mechanicChip || ultimateTag ? `<div class="v105-status-row">${mechanicChip}${ultimateTag}</div>` : '') +
          '<div class="v104-boss-stage-center">' +
            `<div class="v104-boss-figure" id="v104BossFigure">${getBossSvg(bossKey, hpPct, bossState)}</div>` +
            '<div class="v104-dmg-layer" id="v104DmgLayer"></div>' +
          '</div>' +
          '<div class="v105-bars-grid">' +
            '<div class="v104-hp-wrap">' +
              '<div class="v104-hp-bar">' +
                `<div class="v104-hp-fill" style="width:${hpPct}%"></div>` +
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
    }
    if (layer && dmgText) {
      const pop = document.createElement('span');
      pop.className = 'v104-dmg-pop ' + (isHit ? 'is-hit' : 'is-miss');
      pop.textContent = dmgText;
      layer.appendChild(pop);
      setTimeout(() => { try { pop.remove(); } catch (_) {} }, 980);
    }
  }

  // ==================== 6. STORY 9:16 BOSS SLAYER CARD EXPORTER ====================
  function renderBossSlayerStoryDataUrl(stats) {
    if (typeof document === 'undefined') return '';
    const s = stats || {};
    const c = document.createElement('canvas');
    c.width = 1080;
    c.height = 1920;
    const ctx = c.getContext('2d');
    if (!ctx) return '';

    // Royal obsidian-indigo-gold gradient background
    const bg = ctx.createLinearGradient(0, 0, 1080, 1920);
    bg.addColorStop(0, '#0f172a');
    bg.addColorStop(0.45, '#1e1b4b');
    bg.addColorStop(1, '#31102f');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1080, 1920);

    // Ambient radial glow
    const rad = ctx.createRadialGradient(540, 520, 40, 540, 520, 520);
    rad.addColorStop(0, 'rgba(250, 204, 21, 0.28)');
    rad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, 1080, 1920);

    // Decorative gold border frame
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.55)';
    ctx.lineWidth = 6;
    ctx.strokeRect(56, 56, 968, 1808);

    // Top pill
    ctx.fillStyle = 'rgba(250, 204, 21, 0.16)';
    ctx.fillRect(280, 130, 520, 68);
    ctx.fillStyle = '#fde047';
    ctx.font = 'bold 30px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('IELTS MASTERY STUDIO · v105.0', 540, 174);

    // Crown & Title
    ctx.font = '150px system-ui, sans-serif';
    ctx.fillText(s.isRush ? '👑' : '🏆', 540, 420);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 72px system-ui, sans-serif';
    ctx.fillText(s.isRush ? 'IELTS BOSS SLAYER' : 'BOSS DEFEATED!', 540, 540);
    ctx.fillStyle = '#c7d2fe';
    ctx.font = '600 36px system-ui, sans-serif';
    ctx.fillText(s.subtitle || 'Đấu trường Boss 4 Kỹ năng', 540, 608);

    // Stats Cards
    const rows = [
      ['Độ khó', s.diffLabel || 'Thường'],
      ['Max Combo', `🔥 x${s.maxCombo || 0}`],
      ['Tỉ lệ Speed-Crit', `${s.critRate || 0}% ⚡`],
      ['Thời gian hạ gục', `${s.clearSec || 0}s ⏱️`],
      ['Chiến lợi phẩm', `+${s.xp || 0} XP · +${s.coins || 0} 🪙`]
    ];
    let y = 720;
    rows.forEach(([k, v]) => {
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      ctx.fillRect(120, y, 840, 128);
      ctx.strokeStyle = 'rgba(148,163,184,0.28)';
      ctx.lineWidth = 2;
      ctx.strokeRect(120, y, 840, 128);
      ctx.textAlign = 'left';
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '600 32px system-ui, sans-serif';
      ctx.fillText(k, 165, y + 76);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#fde047';
      ctx.font = '800 38px system-ui, sans-serif';
      ctx.fillText(String(v), 915, y + 78);
      y += 156;
    });

    // Footer
    ctx.textAlign = 'center';
    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 28px system-ui, sans-serif';
    ctx.fillText('Chinh phục Band 8.0+ mỗi ngày · #IELTSBossSlayer', 540, 1780);
    return c.toDataURL('image/png');
  }

  function exportBossSlayerCard(stats) {
    const dataUrl = renderBossSlayerStoryDataUrl(stats);
    if (!dataUrl) return '';
    try {
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = `ielts-boss-slayer-v105-${Date.now()}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (_) {}
    return dataUrl;
  }

  window.IeltsBossVisualsV104 = {
    version: '105.0',
    BOSS_PROFILES,
    DIFFICULTIES,
    getProfile,
    getDifficulty,
    getBossSvg,
    getArenaBackdropSvg,
    renderArenaHtml,
    triggerCombatFx,
    createCanvasFx,
    BossSfx,
    loadBadges,
    saveBadgeWin,
    loadSlayerStats,
    saveBossRushWin,
    getTierLabel,
    renderBossSlayerStoryDataUrl,
    exportBossSlayerCard
  };

  window.IeltsBossArenaV105 = window.IeltsBossVisualsV104;
})();
