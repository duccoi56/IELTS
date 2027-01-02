/**
 * IELTS Mastery Studio v97.0 — Gen Z Engagement Pack (Gói A + B + C)
 * Target: Learners aged 20–25 (university students, fresh grads, early-career professionals)
 *
 * Upgraded in v97.0:
 *   - Daily Sprint Smart Deck (prioritizes due SRS & Error Log + Swipe live stamps + fly-out + Confetti)
 *   - Speedrun 60s Mode Filter (Mixed / Paraphrase / Collocation) + Dynamic Pentatonic Combo SFX + 10s countdown tick
 *   - Boss Fight Sổ lỗi sai with 3-state Animated SVG Boss, screen-shake & floating -20 HP damage
 *   - Share Story 9:16 v2 with 3 Editorial Layouts (Minimal / Cyber Neon / Academic Polaroid), 4-skill Radar & 7-day Flame Strip
 *   - Streak Freeze (auto-protect + XP shop), 4 Unlockable Theme Packs, Microcopy Polish & .ics Reminder
 */
(function initGenZEngagementV95() {
  'use strict';

  if (window.IeltsGenZEngagementV95) return;

  const THEME_LS_KEY = 'ielts_v95_theme_pack';
  const SOUND_LS_KEY = 'ielts_v95_sfx_enabled';
  const FREEZE_COST_XP = 100;
  const FREEZE_MAX = 3;

  const ARCADE_ART_V115 = {
    tarotBack: './assets/art/arcade/tarot_back.webp',
    tarotHeader: './assets/art/arcade/tarot_header.webp',
    speedrunArena: './assets/art/arcade/speedrun_arena.webp',
    speedrunFever: './assets/art/arcade/speedrun_fever.webp'
  };

  // Pentatonic scale (C5 -> E6) for escalating Speedrun combo SFX
  const COMBO_FREQS = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];

  const STORY_LAYOUTS = [
    { id: 'minimal', name: 'Editorial', emoji: '✨' },
    { id: 'neon', name: 'Cyber Neon', emoji: '⚡' },
    { id: 'polaroid', name: 'Polaroid', emoji: '📜' }
  ];

  const THEME_PACKS = [
    {
      id: 'studio',
      name: 'Studio Indigo',
      emoji: '💎',
      desc: 'Tối giản, sắc nét mặc định',
      reqStreak: 0,
      reqXp: 0,
      preview: ['#4f46e5', '#eef2ff', '#0f172a'],
      storyGrad: ['#312e81', '#4f46e5', '#0f172a'],
      storyAccent: '#a5b4fc'
    },
    {
      id: 'matcha',
      name: 'Matcha Minimal',
      emoji: '🍵',
      desc: 'Xanh dịu mắt, tập trung sâu',
      reqStreak: 3,
      reqXp: 50,
      preview: ['#15803d', '#f0fdf4', '#14532d'],
      storyGrad: ['#14532d', '#15803d', '#052e16'],
      storyAccent: '#86efac'
    },
    {
      id: 'paper',
      name: 'Warm Paper',
      emoji: '📜',
      desc: 'Giấy ấm kiểu Notion / Kindle',
      reqStreak: 7,
      reqXp: 150,
      preview: ['#c2410c', '#faf7f2', '#431407'],
      storyGrad: ['#7c2d12', '#c2410c', '#1c1917'],
      storyAccent: '#fdba74'
    },
    {
      id: 'neon',
      name: 'Midnight Neon',
      emoji: '⚡',
      desc: 'Tím điện nổi bật cho cú đêm',
      reqStreak: 14,
      reqXp: 300,
      preview: ['#7c3aed', '#f5f3ff', '#090d1f'],
      storyGrad: ['#4c1d95', '#7c3aed', '#090d1f'],
      storyAccent: '#67e8f9'
    },
    {
      id: 'oxford',
      name: 'Oxford Library',
      emoji: '🏛️',
      desc: 'Đỏ rượu vang & vàng cổ điển (Band 6.5+)',
      reqBand: 6.5,
      reqStreak: 14,
      reqXp: 200,
      preview: ['#881337', '#fff1f2', '#4c0519'],
      storyGrad: ['#4c0519', '#881337', '#1c1917'],
      storyAccent: '#fbbf24'
    },
    {
      id: 'nordic',
      name: 'Nordic Minimal',
      emoji: '❄️',
      desc: 'Băng thanh lịch, tập trung cao (Band 7.0+)',
      reqBand: 7.0,
      reqStreak: 21,
      reqXp: 280,
      preview: ['#0284c7', '#f0f9ff', '#0c4a6e'],
      storyGrad: ['#0c4a6e', '#0369a1', '#0f172a'],
      storyAccent: '#7dd3fc'
    },
    {
      id: 'aurora',
      name: 'Aurora Band 8',
      emoji: '🌌',
      desc: 'Cực quang ngọc lục bảo (Band 7.5+)',
      reqBand: 7.5,
      reqStreak: 30,
      reqXp: 350,
      preview: ['#059669', '#ecfdf5', '#1e1b4b'],
      storyGrad: ['#064e3b', '#0d9488', '#312e81'],
      storyAccent: '#34d399'
    }
  ];

  const LIFE_MILESTONES = [
    { minBand: 0,   maxBand: 5.0, badge: '🌱', title: 'Khởi động Nền tảng', nextLabel: 'Mốc 5.5 — Chuẩn ra trường' },
    { minBand: 5.0, maxBand: 6.0, badge: '🎓', title: 'Chuẩn Ra Trường (5.5+)', nextLabel: 'Mốc 6.5 — Mở khóa CV Quốc tế' },
    { minBand: 6.0, maxBand: 7.0, badge: '💼', title: 'Mở khóa CV Quốc tế (6.5+)', nextLabel: 'Mốc 7.5 — Săn Học bổng' },
    { minBand: 7.0, maxBand: 8.0, badge: '✈️', title: 'Săn Học bổng (7.5+)', nextLabel: 'Mốc 8.0+ — Mastery' },
    { minBand: 8.0, maxBand: 9.5, badge: '🏆', title: 'IELTS Mastery (8.0+)', nextLabel: 'Duy trì phong độ đỉnh cao' }
  ];

  const MICROCOPY_MAP = [
    { match: 'Phòng Luyện Word Family, Nominalization & Sắc thái Band 8.0+', replace: '🧬 Biến hóa Từ loại · Nâng Band 8.0+' },
    { match: 'Kho 52 Cặp Paraphrase Vàng (Reading & Listening 7.0–8.5+)', replace: '🔁 Kho Paraphrase Ăn điểm (7.0–8.5+)' },
    { match: 'Phòng Ghép Cặp Collocation Chuẩn IELTS (<5.0 → 8.5+)', replace: '🧩 Ghép Collocation Tự nhiên (<5.0 → 8.5+)' },
    { match: 'Phòng Ngữ pháp Thực chiến IELTS (39 Chuyên đề • 360 Bài tập)', replace: '⚡ Ngữ pháp Thực chiến · 39 Chủ điểm' },
    { match: 'Phòng Sửa Lỗi Đoạn Văn IELTS (18 đoạn Task 1 & Task 2 — KHÔNG bôi đỏ sẵn)', replace: '🔍 Bắt lỗi Đoạn văn · 18 Bài thực chiến' },
    { match: 'Phòng Nâng Cấp Câu (32 bài Sentence Combining & Band Upgrade 5.0 → 8.5+)', replace: '🚀 Nâng cấp Câu · 32 Bài lên Band 8.5+' },
    { match: 'Gợi ý 30 phút học hiệu quả hôm nay', replace: '⚡ Nhiệm vụ nhanh hôm nay' },
    { match: 'Bảng Theo Dõi 160 Section Chữa Sâu & 15–20 Full Test', replace: '🎧 Theo dõi Chữa sâu Listening & Full Test' }
  ];

  // ==================== SAFE HELPERS ====================
  function getState() {
    return (window.appState && typeof window.appState === 'object') ? window.appState : null;
  }

  function getLocalDateStr(d) {
    const dt = d ? new Date(d) : new Date();
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, '0');
    const day = String(dt.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function getOffsetDateStr(daysAgo) {
    const dt = new Date();
    dt.setDate(dt.getDate() - daysAgo);
    return getLocalDateStr(dt);
  }

  function safeSave() {
    try {
      if (typeof window.saveState === 'function') window.saveState();
      else {
        const st = getState();
        if (st) localStorage.setItem('ielts_mastery_state_v2', JSON.stringify(st));
      }
    } catch (_) {}
  }

  function safeRefreshHeader() {
    try {
      if (typeof window.updateHeaderAndKPIs === 'function') window.updateHeaderAndKPIs();
      if (typeof window.__refreshTodayStackV79 === 'function') window.__refreshTodayStackV79();
    } catch (_) {}
  }

  function safeToast(msg, type) {
    try {
      if (typeof window.showToast === 'function') {
        window.showToast(msg, type || 'info');
        return;
      }
    } catch (_) {}
    console.log('[v97]', msg);
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  // ==================== DYNAMIC PITCH SFX & CONFETTI ====================
  let _audioCtx = null;

  function isSfxEnabled() {
    try { return localStorage.getItem(SOUND_LS_KEY) !== '0'; } catch (_) { return true; }
  }

  function setSfxEnabled(on) {
    try { localStorage.setItem(SOUND_LS_KEY, on ? '1' : '0'); } catch (_) {}
  }

  function playSfx(kind, comboStep) {
    if (!isSfxEnabled()) return;
    try {
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        if (kind === 'correct') navigator.vibrate(14);
        else if (kind === 'combo') navigator.vibrate([15, 22, 18]);
        else if (kind === 'wrong') navigator.vibrate(36);
      }
    } catch (_) {}
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!_audioCtx) _audioCtx = window.__IeltsSharedAudioCtx || (window.__IeltsSharedAudioCtx = new Ctx());
      if (_audioCtx.state === 'suspended') _audioCtx.resume().catch(() => {});
      const now = _audioCtx.currentTime;
      const osc = _audioCtx.createOscillator();
      const gain = _audioCtx.createGain();
      osc.connect(gain);
      gain.connect(_audioCtx.destination);

      if (kind === 'correct' || kind === 'combo') {
        const idx = Math.min(COMBO_FREQS.length - 1, Math.max(0, (Number(comboStep) || 1) - 1));
        const baseFreq = COMBO_FREQS[idx];
        osc.type = kind === 'combo' ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(baseFreq, now);
        osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.25, now + 0.11);
        gain.gain.setValueAtTime(0.085, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.start(now);
        osc.stop(now + 0.19);
      } else if (kind === 'tick') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(880, now);
        gain.gain.setValueAtTime(0.035, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
        osc.start(now);
        osc.stop(now + 0.05);
      } else if (kind === 'wrong') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(145, now + 0.13);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
        osc.start(now);
        osc.stop(now + 0.16);
      } else if (kind === 'win') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.08);
        osc.frequency.setValueAtTime(783.99, now + 0.16);
        osc.frequency.setValueAtTime(1046.5, now + 0.24);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
        osc.start(now);
        osc.stop(now + 0.46);
      }
    } catch (_) {}
  }

  function launchConfetti(container) {
    if (typeof document === 'undefined' || !container) return;
    try {
      const cvs = document.createElement('canvas');
      cvs.className = 'v97-confetti-canvas';
      cvs.width = 460;
      cvs.height = 260;
      container.style.position = 'relative';
      container.appendChild(cvs);
      const ctx = cvs.getContext && cvs.getContext('2d');
      if (!ctx) return;
      const colors = ['#4f46e5', '#22c55e', '#f59e0b', '#ec4899', '#06b6d4'];
      const parts = Array.from({ length: 42 }, () => ({
        x: cvs.width / 2 + (Math.random() - 0.5) * 90,
        y: 90,
        vx: (Math.random() - 0.5) * 8,
        vy: -Math.random() * 6 - 2,
        s: Math.random() * 6 + 4,
        c: colors[Math.floor(Math.random() * colors.length)],
        r: Math.random() * Math.PI
      }));
      let frame = 0;
      function step() {
        frame++;
        ctx.clearRect(0, 0, cvs.width, cvs.height);
        parts.forEach(p => {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.24;
          p.r += 0.14;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.r);
          ctx.fillStyle = p.c;
          ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * 0.6);
          ctx.restore();
        });
        if (frame < 55 && cvs.parentNode) {
          if (typeof requestAnimationFrame === 'function') requestAnimationFrame(step);
        } else if (cvs.parentNode) {
          cvs.remove();
        }
      }
      if (typeof requestAnimationFrame === 'function') requestAnimationFrame(step);
    } catch (_) {}
  }

  // ==================== STREAK FREEZE & XP AWARD ====================
  function ensureGenZState(st) {
    const state = st || getState();
    if (!state) return null;
    if (!state.streak || typeof state.streak !== 'object') {
      state.streak = { count: 0, lastStudyDate: '', best: 0 };
    }
    if (!state.streakFreeze || typeof state.streakFreeze !== 'object') {
      state.streakFreeze = { count: 1, usedDates: [], grantedStarter: true };
    }
    if (typeof state.streakFreeze.count !== 'number' || Number.isNaN(state.streakFreeze.count)) {
      state.streakFreeze.count = 1;
    }
    if (!Array.isArray(state.streakFreeze.usedDates)) {
      state.streakFreeze.usedDates = [];
    }
    if (!state.v95Stats || typeof state.v95Stats !== 'object') {
      state.v95Stats = {
        sprintLastDate: '',
        sprintCount: 0,
        speedrunBestScore: 0,
        speedrunBestCombo: 0,
        speedrunPlays: 0,
        bossDefeated: 0,
        unlockedThemes: ['studio']
      };
    }
    if (!Array.isArray(state.v95Stats.unlockedThemes)) {
      state.v95Stats.unlockedThemes = ['studio'];
    }
    return state;
  }

  function applyStreakFreezeIfNeeded(st, todayOverride) {
    const state = ensureGenZState(st);
    if (!state) return { protected: false, streakCount: 0 };
    const todayDt = todayOverride ? new Date(todayOverride + 'T12:00:00') : new Date();
    const yestDt = new Date(todayDt); yestDt.setDate(yestDt.getDate() - 1);
    const twoDaysDt = new Date(todayDt); twoDaysDt.setDate(twoDaysDt.getDate() - 2);
    const yestStr = getLocalDateStr(yestDt);
    const twoDaysStr = getLocalDateStr(twoDaysDt);

    if (
      state.streak.count > 0 &&
      state.streak.lastStudyDate === twoDaysStr &&
      state.streakFreeze.count > 0
    ) {
      state.streakFreeze.count = Math.max(0, state.streakFreeze.count - 1);
      if (!state.streakFreeze.usedDates.includes(yestStr)) {
        state.streakFreeze.usedDates.push(yestStr);
        if (state.streakFreeze.usedDates.length > 30) {
          state.streakFreeze.usedDates = state.streakFreeze.usedDates.slice(-30);
        }
      }
      state.streak.lastStudyDate = yestStr;
      safeSave();
      safeRefreshHeader();
      return { protected: true, streakCount: state.streak.count, protectedDate: yestStr };
    }
    return { protected: false, streakCount: state.streak.count || 0 };
  }

  function getActiveStreakSafe(st) {
    const state = ensureGenZState(st);
    if (!state || !state.streak || !state.streak.lastStudyDate) return 0;
    const today = getLocalDateStr();
    const yest = getOffsetDateStr(1);
    if (state.streak.lastStudyDate === today || state.streak.lastStudyDate === yest) {
      return Number(state.streak.count) || 0;
    }
    return 0;
  }

  function touchStreakAndAwardXp(xpAmount, reason) {
    const state = ensureGenZState();
    if (!state) return;
    const today = getLocalDateStr();
    const yest = getOffsetDateStr(1);
    if (state.streak.lastStudyDate !== today) {
      if (state.streak.lastStudyDate === yest) {
        state.streak.count = (Number(state.streak.count) || 0) + 1;
      } else {
        state.streak.count = 1;
      }
      state.streak.lastStudyDate = today;
      state.streak.best = Math.max(Number(state.streak.best) || 0, state.streak.count);
    }
    const gain = Math.max(0, Math.round(Number(xpAmount) || 0));
    state.xp = (Number(state.xp) || 0) + gain;
    if (!state.dailyXp || state.dailyXp.date !== today) {
      state.dailyXp = { date: today, xp: 0 };
    }
    state.dailyXp.xp = (Number(state.dailyXp.xp) || 0) + gain;
    safeSave();
    safeRefreshHeader();
    renderHubCard();
    if (reason && gain > 0) {
      safeToast(`${reason} (+${gain} XP)`, 'success');
    }
  }

  function buyStreakFreeze(st) {
    const state = ensureGenZState(st);
    if (!state) return { ok: false, reason: 'no_state' };
    if (state.streakFreeze.count >= FREEZE_MAX) return { ok: false, reason: 'max_reached' };
    if ((Number(state.xp) || 0) < FREEZE_COST_XP) return { ok: false, reason: 'not_enough_xp' };
    state.xp -= FREEZE_COST_XP;
    state.streakFreeze.count += 1;
    safeSave();
    safeRefreshHeader();
    renderHubCard();
    return { ok: true, count: state.streakFreeze.count, xpLeft: state.xp };
  }

  // ==================== STAGE-AWARE SMART DATA POOLS (v100.0) ====================
  const GAME_STAGE_META = [
    { id: 'auto', short: 'Tự động', full: 'Tự động theo Band' },
    { id: 'starter', short: 'Chặng 0', full: 'Chặng 0 (<5.5)' },
    { id: 'bridge', short: 'Chặng 1–2', full: 'Chặng 1–2 (5.5–7.0)' },
    { id: 'advanced', short: 'Chặng 3', full: 'Chặng 3 (7.0+)' },
    { id: 'all', short: 'Tất cả', full: 'Tất cả chặng' }
  ];

  function getRecommendedStage(st) {
    const band = getCurrentOverallBand(st);
    if (band < 5.5) return 'starter';
    if (band < 7.0) return 'bridge';
    return 'advanced';
  }

  function getEffectiveGameStage(st, stageOverride) {
    if (stageOverride && ['starter', 'bridge', 'advanced', 'all'].includes(stageOverride)) {
      return stageOverride;
    }
    const state = ensureGenZState(st);
    const pref = (state && state.v95Stats && state.v95Stats.gameStage) || 'auto';
    if (pref === 'starter' || pref === 'bridge' || pref === 'advanced' || pref === 'all') return pref;
    return getRecommendedStage(state);
  }

  function setGameStagePreference(stageId) {
    const valid = ['auto', 'starter', 'bridge', 'advanced', 'all'].includes(stageId) ? stageId : 'auto';
    const state = ensureGenZState();
    if (state && state.v95Stats) {
      state.v95Stats.gameStage = valid;
      safeSave();
    }
    renderHubCard();
  }

  function getStageDisplayLabel(stageKey) {
    if (stageKey === 'starter') return 'Chặng 0 (<5.5)';
    if (stageKey === 'bridge') return 'Chặng 1–2 (5.5–7.0)';
    if (stageKey === 'advanced') return 'Chặng 3 (7.0+)';
    return 'Tất cả chặng';
  }

  let _v103CachedVocabData = null;
  function getLazyVocabData() {
    if (_v103CachedVocabData) return _v103CachedVocabData;
    try {
      if (window.__INLINE_SKILL_DATA__ && typeof window.__INLINE_SKILL_DATA__.vocab === 'function') {
        const d = window.__INLINE_SKILL_DATA__.vocab() || {};
        if (window.IeltsGamesStageBankV100 && typeof window.IeltsGamesStageBankV100.applyToVocabData === 'function') {
          window.IeltsGamesStageBankV100.applyToVocabData(d);
        }
        _v103CachedVocabData = d;
        return _v103CachedVocabData;
      }
    } catch (_) {}
    return {};
  }

  function collectCollocationPairs(stageFilter) {
    const out = [];
    let matcher = window.VOCAB_COLLOCATION_MATCHER || getLazyVocabData().VOCAB_COLLOCATION_MATCHER;
    if ((!matcher || !Object.keys(matcher).length) && window.IeltsGamesStageBankV100 && window.IeltsGamesStageBankV100.COLLOCATION_V100_EXTRA) {
      matcher = {};
      window.IeltsGamesStageBankV100.applyToVocabData({ VOCAB_COLLOCATION_MATCHER: matcher });
    }
    if (matcher && typeof matcher === 'object') {
      Object.keys(matcher).forEach(stageKey => {
        const group = matcher[stageKey];
        const pairs = group && Array.isArray(group.pairs) ? group.pairs : [];
        pairs.forEach(p => {
          if (p && p.left && p.right) {
            out.push({
              correct: `${p.left} ${p.right}`.trim(),
              wrong: p.wrongTrap ? String(p.wrongTrap).trim() : '',
              explain: p.explain || `Cụm chuẩn IELTS: "${p.left} ${p.right}".`,
              stage: stageKey
            });
          }
        });
      });
    }
    if (!out.length) {
      out.push(
        { correct: 'make a decision', wrong: 'do a decision', explain: 'Luôn dùng "make a decision" (đưa ra quyết định).', stage: 'starter' },
        { correct: 'heavy traffic', wrong: 'strong traffic', explain: 'Kẹt xe nặng dùng tính từ "heavy traffic".', stage: 'starter' },
        { correct: 'pay attention to', wrong: 'give attention for', explain: 'Cụm cố định: "pay attention to".', stage: 'starter' },
        { correct: 'raise public awareness', wrong: 'rise public awareness', explain: 'Dùng ngoại động từ "raise" + tân ngữ.', stage: 'bridge' }
      );
    }
    if (stageFilter && stageFilter !== 'all') {
      const filtered = out.filter(item => item.stage === stageFilter);
      if (filtered.length >= 4) return filtered;
    }
    return out;
  }

  function collectParaphrasePairs(stageFilter) {
    const lazyVocab = getLazyVocabData();
    const bank = Array.isArray(window.PARAPHRASE_BANK) && window.PARAPHRASE_BANK.length
      ? window.PARAPHRASE_BANK
      : (Array.isArray(lazyVocab.PARAPHRASE_BANK) ? lazyVocab.PARAPHRASE_BANK : []);
    const classify = window.IeltsGamesStageBankV100 && window.IeltsGamesStageBankV100.classifyParaphraseStage;
    const out = [];
    bank.forEach(item => {
      if (item && item.q && item.p) {
        const primary = String(item.p).split('/')[0].trim();
        if (primary) {
          out.push({
            cat: item.cat || 'Academic',
            q: String(item.q).trim(),
            p: primary,
            fullP: String(item.p).trim(),
            vi: item.vi || '',
            stage: item.stage || (classify ? classify(item) : 'bridge')
          });
        }
      }
    });
    if (!out.length) {
      out.push(
        { cat: 'Xu hướng', q: 'increase sharply', p: 'surge markedly', fullP: 'surge markedly / soar', vi: 'Tăng mạnh đột biến', stage: 'starter' },
        { cat: 'Xu hướng', q: 'decrease rapidly', p: 'plummet', fullP: 'plummet / plunge', vi: 'Giảm lao dốc nhanh chóng', stage: 'starter' },
        { cat: 'Xu hướng', q: 'stay the same', p: 'remain stagnant', fullP: 'remain stagnant / plateau', vi: 'Giữ nguyên không đổi', stage: 'starter' },
        { cat: 'Tỷ lệ', q: 'the majority of', p: 'the lion’s share', fullP: 'the lion’s share / predominantly', vi: 'Phần lớn', stage: 'bridge' }
      );
    }
    if (stageFilter && stageFilter !== 'all') {
      const filtered = out.filter(item => item.stage === stageFilter);
      if (filtered.length >= 4) return filtered;
    }
    return out;
  }

  /**
   * Smart Daily Sprint Deck (v97.0):
   * Prioritizes unresolved Error Log / saved SRS phrases first, then fills with Collocation Swipe & Paraphrase cards (5 total).
   */
  function buildDailySprintDeck(st, stageOverride) {
    const state = ensureGenZState(st);
    const activeStage = getEffectiveGameStage(state, stageOverride);
    const collocs = shuffle(collectCollocationPairs(activeStage).filter(c => c.wrong));
    const paras = shuffle(collectParaphrasePairs(activeStage));
    const deck = [];

    // 1. Prioritize up to 1 unresolved error from Error Log as a Swipe/Choice smart card
    const openErrs = (state && Array.isArray(state.errorLog))
      ? state.errorLog.filter(e => e && !e.resolved && e.prompt && e.correctAns && e.userAns && e.userAns !== e.correctAns)
      : [];

    let swipeTarget = 3;
    if (openErrs.length > 0) {
      const err = openErrs[0];
      const showCorrect = Math.random() >= 0.5;
      deck.push({
        type: 'swipe',
        smartSource: 'errorLog',
        tag: '🎯 Ôn lỗi cũ của bạn',
        prompt: showCorrect ? String(err.correctAns) : String(err.userAns),
        isCorrect: showCorrect,
        answerText: String(err.correctAns),
        explain: err.explain || `Trong ngữ cảnh "${err.prompt}", đáp án đúng là "${err.correctAns}".`
      });
      swipeTarget = 2;
    }

    // 2. Collocation Swipe cards
    for (let i = 0; i < Math.min(swipeTarget, collocs.length); i++) {
      const c = collocs[i];
      const showCorrect = Math.random() >= 0.45;
      deck.push({
        type: 'swipe',
        smartSource: 'collocation',
        tag: `Collocation · ${getStageDisplayLabel(c.stage || activeStage)}`,
        stage: c.stage || activeStage,
        prompt: showCorrect ? c.correct : c.wrong,
        isCorrect: showCorrect,
        answerText: c.correct,
        explain: c.explain
      });
    }

    // 3. Prioritize up to 1 saved SRS Gen Z phrase if available, then Paraphrase cards (2 choice total)
    const savedSrs = (state && Array.isArray(state.v96SavedPhrases)) ? state.v96SavedPhrases : [];
    let choiceTarget = 2;
    if (savedSrs.length > 0 && paras.length >= 3) {
      const pick = savedSrs[Math.floor(Math.random() * savedSrs.length)];
      const distractors = shuffle(paras.map(x => x.p).filter(p => p !== pick.phrase)).slice(0, 3);
      deck.push({
        type: 'choice',
        smartSource: 'vocabSrs',
        tag: '🧠 Ôn cụm SRS đã lưu',
        prompt: pick.meaning || 'Chọn cụm Band 7.5+ bạn đã lưu vào SRS',
        vi: `Chủ đề: ${pick.topic || 'Speaking Roleplay'}`,
        correctOption: pick.phrase,
        options: shuffle([pick.phrase, ...distractors]),
        explain: `"${pick.phrase}" = ${pick.meaning}`
      });
      choiceTarget = 1;
    }

    for (let i = 0; i < Math.min(choiceTarget, paras.length); i++) {
      const target = paras[i];
      const distractors = shuffle(paras.filter(x => x.p !== target.p)).slice(0, 3).map(x => x.p);
      deck.push({
        type: 'choice',
        smartSource: 'paraphrase',
        stage: target.stage || activeStage,
        tag: `Paraphrase · ${getStageDisplayLabel(target.stage || activeStage)} · ${target.cat}`,
        prompt: target.q,
        vi: target.vi,
        correctOption: target.p,
        options: shuffle([target.p, ...distractors]),
        explain: `"${target.q}" ≈ ${target.fullP} (${target.vi})`
      });
    }
    return deck;
  }

  function buildSpeedrunQuestion(lastPrompt, modeFilter, stageOverride) {
    const mode = modeFilter || 'mixed'; // 'mixed' | 'paraphrase' | 'collocation'
    const activeStage = getEffectiveGameStage(null, stageOverride);
    const collocs = collectCollocationPairs(activeStage).filter(c => c.wrong);
    const paras = collectParaphrasePairs(activeStage);
    const useColloc = mode === 'collocation' || (mode === 'mixed' && collocs.length > 0 && Math.random() < 0.45);

    if (useColloc && collocs.length > 0) {
      let item = collocs[Math.floor(Math.random() * collocs.length)];
      if (collocs.length > 1 && item.correct === lastPrompt) {
        item = collocs[(collocs.indexOf(item) + 1) % collocs.length];
      }
      return {
        kind: 'colloc',
        stage: item.stage || activeStage,
        tag: `Collocation · ${getStageDisplayLabel(item.stage || activeStage)}`, 
        prompt: 'Chọn cụm chuẩn IELTS:',
        highlight: '',
        options: shuffle([item.correct, item.wrong]),
        correctOption: item.correct,
        explain: item.explain
      };
    }

    let item = paras[Math.floor(Math.random() * paras.length)];
    if (paras.length > 1 && item.q === lastPrompt) {
      item = paras[(paras.indexOf(item) + 1) % paras.length];
    }
    const distractors = shuffle(paras.filter(x => x.p !== item.p)).slice(0, 2).map(x => x.p);
    return {
      kind: 'para',
      stage: item.stage || activeStage,
      tag: `Paraphrase · ${getStageDisplayLabel(item.stage || activeStage)} · ${item.cat}`,
      prompt: item.q,
      highlight: item.vi,
      options: shuffle([item.p, ...distractors]),
      correctOption: item.p,
      explain: `${item.q} → ${item.fullP}`
    };
  }

  // ==================== THEME PACKS ====================
  function isThemeUnlocked(packId, st) {
    const pack = THEME_PACKS.find(t => t.id === packId);
    if (!pack) return false;
    if (pack.reqStreak === 0 && pack.reqXp === 0) return true;
    const state = ensureGenZState(st);
    if (!state) return false;
    if (state.v95Stats.unlockedThemes.includes(packId)) return true;
    if (pack.reqBand && getCurrentOverallBand(state) >= pack.reqBand) return true;
    const bestStreak = Math.max(getActiveStreakSafe(state), Number(state.streak && state.streak.best) || 0);
    return bestStreak >= pack.reqStreak;
  }

  function unlockThemeWithXp(packId, st) {
    const pack = THEME_PACKS.find(t => t.id === packId);
    const state = ensureGenZState(st);
    if (!pack || !state) return { ok: false, reason: 'invalid' };
    if (isThemeUnlocked(packId, state)) return { ok: true, already: true };
    if ((Number(state.xp) || 0) < pack.reqXp) {
      return { ok: false, reason: 'not_enough_xp', need: pack.reqXp };
    }
    state.xp -= pack.reqXp;
    if (!state.v95Stats.unlockedThemes.includes(packId)) {
      state.v95Stats.unlockedThemes.push(packId);
    }
    safeSave();
    safeRefreshHeader();
    return { ok: true, xpLeft: state.xp };
  }

  function getActiveThemePackId() {
    const st = getState();
    let id = (st && st.themePack) || '';
    if (!id) {
      try { id = localStorage.getItem(THEME_LS_KEY) || 'studio'; } catch (_) { id = 'studio'; }
    }
    return THEME_PACKS.some(t => t.id === id) ? id : 'studio';
  }

  function applyThemePack(packId) {
    const valid = THEME_PACKS.some(t => t.id === packId) ? packId : 'studio';
    if (typeof document !== 'undefined' && document.body) {
      if (valid === 'studio') document.body.removeAttribute('data-theme-pack');
      else document.body.setAttribute('data-theme-pack', valid);
    }
    try { localStorage.setItem(THEME_LS_KEY, valid); } catch (_) {}
    const st = getState();
    if (st) {
      st.themePack = valid;
      safeSave();
    }
    return valid;
  }

  // ==================== MILESTONE & METRICS ====================
  function getSkillBands(st) {
    const state = st || getState() || {};
    const b = state.currentBands || state.bands || {};
    return {
      L: Number(b.L) || 5.0,
      R: Number(b.R) || 5.0,
      W: Number(b.W) || 5.0,
      S: Number(b.S) || 5.0
    };
  }

  function getCurrentOverallBand(st) {
    const b = getSkillBands(st);
    const avg = (b.L + b.R + b.W + b.S) / 4;
    return Math.round(avg * 2) / 2;
  }

  function getTargetOverallBand(st) {
    const state = st || getState();
    if (!state || !state.targetBands) return 7.0;
    const b = state.targetBands;
    const vals = ['L', 'R', 'W', 'S'].map(k => Number(b[k])).filter(v => !Number.isNaN(v) && v > 0);
    if (!vals.length) return 7.0;
    const avg = vals.reduce((a, c) => a + c, 0) / vals.length;
    return Math.round(avg * 2) / 2;
  }

  function getLifeMilestone(band) {
    for (let i = 0; i < LIFE_MILESTONES.length; i++) {
      const m = LIFE_MILESTONES[i];
      if (band >= m.minBand && band < m.maxBand) return m;
    }
    return LIFE_MILESTONES[LIFE_MILESTONES.length - 1];
  }

  // ==================== .ICS DAILY REMINDER EXPORT ====================
  function buildDailyReminderIcs(hourStr) {
    const parts = String(hourStr || '21:00').split(':');
    const hh = String(Math.min(23, Math.max(0, parseInt(parts[0], 10) || 21))).padStart(2, '0');
    const mm = String(Math.min(59, Math.max(0, parseInt(parts[1], 10) || 0))).padStart(2, '0');
    const endDate = new Date(2027, 0, 1, parseInt(hh, 10), parseInt(mm, 10) + 15);
    const ehh = String(endDate.getHours()).padStart(2, '0');
    const emm = String(endDate.getMinutes()).padStart(2, '0');
    const todayCompact = getLocalDateStr().replace(/-/g, '');
    const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    return [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//IELTS Mastery Studio//Daily Sprint Reminder//VI',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      `UID:ielts-daily-sprint-${todayCompact}@ielts-mastery-studio`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${todayCompact}T${hh}${mm}00`,
      `DTEND:${todayCompact}T${ehh}${emm}00`,
      'RRULE:FREQ=DAILY',
      'SUMMARY:⚡ Daily Sprint 3 phút — Giữ Streak IELTS',
      'DESCRIPTION:Chỉ 3 phút Swipe Collocation + Paraphrase trên IELTS Mastery Studio để giữ chuỗi học liên tiếp!',
      'BEGIN:VALARM',
      'TRIGGER:-PT5M',
      'ACTION:DISPLAY',
      'DESCRIPTION:Sắp đến giờ Daily Sprint 3 phút IELTS!',
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');
  }

  function downloadReminderIcs(hourStr) {
    try {
      const content = buildDailyReminderIcs(hourStr || '21:00');
      const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'ielts-daily-sprint-reminder.ics';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      safeToast('⏰ Đã tải lịch nhắc Daily Sprint (.ics) — mở tệp để thêm vào Lịch điện thoại!', 'success');
    } catch (_) {
      safeToast('Không thể tạo tệp lịch nhắc trên trình duyệt này.', 'error');
    }
  }

  // ==================== SHARE STORY 9:16 v2 (3 LAYOUTS + RADAR + 7-DAY FLAMES) ====================
  function renderStoryCanvas(canvas, layoutId) {
    if (!canvas || typeof canvas.getContext !== 'function') return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const layout = layoutId || 'minimal';
    const W = 1080;
    const H = 1920;
    canvas.width = W;
    canvas.height = H;

    const state = ensureGenZState() || {};
    const packId = getActiveThemePackId();
    const pack = THEME_PACKS.find(t => t.id === packId) || THEME_PACKS[0];
    const streak = getActiveStreakSafe(state);
    const totalXp = Number(state.xp) || 0;
    const today = getLocalDateStr();
    const todayXp = (state.dailyXp && state.dailyXp.date === today) ? (Number(state.dailyXp.xp) || 0) : 0;
    const vocabMastered = state.vocabMastery ? Object.values(state.vocabMastery).filter(Boolean).length : 0;
    const bands = getSkillBands(state);
    const curBand = getCurrentOverallBand(state);
    const targetBand = getTargetOverallBand(state);
    const milestone = getLifeMilestone(curBand);
    const bestSpeedrun = (state.v95Stats && state.v95Stats.speedrunBestScore) || 0;

    function roundRect(x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }

    const isPolaroid = layout === 'polaroid';
    const isNeon = layout === 'neon';

    // Background by layout
    if (isPolaroid) {
      ctx.fillStyle = '#f6f1e7';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#ffffff';
      roundRect(56, 72, W - 112, H - 180, 44);
      ctx.fill();
      ctx.strokeStyle = '#e2d7c5';
      ctx.lineWidth = 4;
      ctx.stroke();
    } else if (isNeon) {
      const bg = ctx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, '#070917');
      bg.addColorStop(0.5, '#121036');
      bg.addColorStop(1, '#050814');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);
    } else {
      const bg = ctx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, pack.storyGrad[0]);
      bg.addColorStop(0.55, pack.storyGrad[1]);
      bg.addColorStop(1, pack.storyGrad[2]);
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);
    }

    // Subtle editorial dot grid
    ctx.save();
    ctx.globalAlpha = isPolaroid ? 0.08 : 0.1;
    ctx.fillStyle = isPolaroid ? '#78716c' : (isNeon ? '#22d3ee' : '#ffffff');
    for (let gx = 90; gx < W - 60; gx += 72) {
      for (let gy = 110; gy < H - 90; gy += 72) {
        ctx.beginPath();
        ctx.arc(gx, gy, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();

    const fgMain = isPolaroid ? '#1c1917' : '#ffffff';
    const fgSub = isPolaroid ? '#57534e' : 'rgba(255,255,255,0.78)';
    const accent = isPolaroid ? '#c2410c' : (isNeon ? '#22d3ee' : pack.storyAccent);
    const cardBg = isPolaroid ? '#faf6ef' : (isNeon ? 'rgba(34,211,238,0.08)' : 'rgba(15,23,42,0.32)');
    const cardStroke = isPolaroid ? '#e5d9c6' : (isNeon ? 'rgba(34,211,238,0.45)' : 'rgba(255,255,255,0.2)');

    // Header pill
    ctx.fillStyle = cardBg;
    roundRect(92, 118, W - 184, 82, 41);
    ctx.fill();
    ctx.strokeStyle = cardStroke;
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.fillStyle = fgMain;
    ctx.font = '700 30px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`IELTS MASTERY STUDIO  •  ${today}`, W / 2, 170);

    // Streak + 7-day flame row
    ctx.fillStyle = cardBg;
    roundRect(92, 240, W - 184, 420, 44);
    ctx.fill();
    ctx.strokeStyle = cardStroke;
    ctx.stroke();

    ctx.fillStyle = accent;
    ctx.font = '700 32px Inter, system-ui, sans-serif';
    ctx.fillText('STUDY STREAK HIỆN TẠI', W / 2, 312);

    ctx.fillStyle = fgMain;
    ctx.font = '800 156px Inter, system-ui, sans-serif';
    ctx.fillText(`🔥 ${streak}`, W / 2, 466);

    // 7-day Mon-Sun flame dots
    const daysVi = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
    const litCount = Math.min(7, Math.max(0, streak));
    const startX = W / 2 - 3 * 112;
    daysVi.forEach((lbl, di) => {
      const cx = startX + di * 112;
      const cy = 570;
      const lit = di >= (7 - litCount);
      ctx.beginPath();
      ctx.arc(cx, cy, 34, 0, Math.PI * 2);
      ctx.fillStyle = lit ? accent : (isPolaroid ? '#e7e5e4' : 'rgba(255,255,255,0.14)');
      ctx.fill();
      ctx.fillStyle = lit ? (isPolaroid ? '#ffffff' : '#090d1f') : fgSub;
      ctx.font = '800 24px Inter, system-ui, sans-serif';
      ctx.fillText(lbl, cx, cy + 9);
    });

    // Middle Row: Mini 4-Skill Radar Chart (Left) + Band & XP Stack (Right)
    const radarCardX = 92, radarCardY = 700, radarCardW = 436, radarCardH = 440;
    ctx.fillStyle = cardBg;
    roundRect(radarCardX, radarCardY, radarCardW, radarCardH, 36);
    ctx.fill();
    ctx.strokeStyle = cardStroke;
    ctx.stroke();

    ctx.fillStyle = accent;
    ctx.font = '700 26px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('RADAR 4 KỸ NĂNG', radarCardX + radarCardW / 2, radarCardY + 52);

    const rcx = radarCardX + radarCardW / 2;
    const rcy = radarCardY + 245;
    const maxR = 128;
    const axes = [
      { k: 'L', v: bands.L, ang: -Math.PI / 2 },
      { k: 'R', v: bands.R, ang: 0 },
      { k: 'W', v: bands.W, ang: Math.PI / 2 },
      { k: 'S', v: bands.S, ang: Math.PI }
    ];

    // Radar guide diamonds
    [0.33, 0.66, 1].forEach(ratio => {
      ctx.beginPath();
      axes.forEach((a, i) => {
        const px = rcx + Math.cos(a.ang) * maxR * ratio;
        const py = rcy + Math.sin(a.ang) * maxR * ratio;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      });
      ctx.closePath();
      ctx.strokeStyle = isPolaroid ? 'rgba(28,25,23,0.14)' : 'rgba(255,255,255,0.18)';
      ctx.lineWidth = 2;
      ctx.stroke();
    });

    // Radar data polygon
    ctx.beginPath();
    axes.forEach((a, i) => {
      const ratio = Math.min(1, Math.max(0.2, a.v / 9));
      const px = rcx + Math.cos(a.ang) * maxR * ratio;
      const py = rcy + Math.sin(a.ang) * maxR * ratio;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    });
    ctx.closePath();
    ctx.fillStyle = isPolaroid ? 'rgba(194,65,12,0.25)' : 'rgba(34,211,238,0.28)';
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 4;
    ctx.stroke();

    // Radar labels
    ctx.fillStyle = fgMain;
    ctx.font = '800 26px Inter, system-ui, sans-serif';
    axes.forEach(a => {
      const lx = rcx + Math.cos(a.ang) * (maxR + 38);
      const ly = rcy + Math.sin(a.ang) * (maxR + 34) + 8;
      ctx.fillText(`${a.k} ${a.v.toFixed(1)}`, lx, ly);
    });

    // Right metric cards (Band Target & Today XP)
    const rightX = 556, rightW = 432;
    [
      { y: 700, label: 'LỘ TRÌNH BAND', value: `${curBand.toFixed(1)} → ${targetBand.toFixed(1)}`, sub: `${vocabMastered} từ vựng đã thuộc` },
      { y: 936, label: 'NĂNG LƯỢNG HÔM NAY', value: `+${todayXp} XP`, sub: `Tổng ${totalXp.toLocaleString('vi-VN')} XP · Best ${bestSpeedrun}đ` }
    ].forEach(c => {
      ctx.fillStyle = cardBg;
      roundRect(rightX, c.y, rightW, 204, 34);
      ctx.fill();
      ctx.strokeStyle = cardStroke;
      ctx.stroke();
      ctx.textAlign = 'left';
      ctx.fillStyle = accent;
      ctx.font = '700 24px Inter, system-ui, sans-serif';
      ctx.fillText(c.label, rightX + 32, c.y + 52);
      ctx.fillStyle = fgMain;
      ctx.font = '800 58px Inter, system-ui, sans-serif';
      ctx.fillText(c.value, rightX + 32, c.y + 126);
      ctx.fillStyle = fgSub;
      ctx.font = '600 26px Inter, system-ui, sans-serif';
      ctx.fillText(c.sub, rightX + 32, c.y + 174);
    });

    // Milestone banner
    ctx.fillStyle = cardBg;
    roundRect(92, 1185, W - 184, 215, 38);
    ctx.fill();
    ctx.strokeStyle = cardStroke;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillStyle = accent;
    ctx.font = '700 28px Inter, system-ui, sans-serif';
    ctx.fillText('CỘT MỐC HIỆN TẠI', W / 2, 1254);
    ctx.fillStyle = fgMain;
    ctx.font = '800 46px Inter, system-ui, sans-serif';
    ctx.fillText(`${milestone.badge}  ${milestone.title}`, W / 2, 1336);

    // Footer editorial tagline
    ctx.fillStyle = fgMain;
    ctx.font = '700 34px Inter, system-ui, sans-serif';
    ctx.fillText('Mỗi ngày 3 phút · Tích lũy lên Band thật', W / 2, 1545);
    ctx.fillStyle = fgSub;
    ctx.font = '500 28px Inter, system-ui, sans-serif';
    ctx.fillText(`#IELTSMasteryStudio  •  ${pack.name}`, W / 2, 1605);
  }

  // ==================== ANIMATED SVG BOSS RENDERER ====================
  function renderBossSvg(hp) {
    const mood = hp <= 0 ? 'ko' : (hp <= 50 ? 'panic' : 'smug');
    const bodyFill = mood === 'ko' ? '#64748b' : (mood === 'panic' ? '#f97316' : '#ef4444');
    const eyes = mood === 'ko'
      ? '<path d="M36 42 L48 54 M48 42 L36 54 M72 42 L84 54 M84 42 L72 54" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>'
      : mood === 'panic'
        ? '<circle cx="42" cy="48" r="9" fill="#ffffff"/><circle cx="42" cy="48" r="4" fill="#0f172a"/><circle cx="78" cy="48" r="9" fill="#ffffff"/><circle cx="78" cy="48" r="4" fill="#0f172a"/><path d="M96 34 C102 44 96 52 92 46 Z" fill="#38bdf8"/>'
        : '<path d="M32 42 L52 48 L36 54 Z" fill="#fef08a"/><path d="M88 42 L68 48 L84 54 Z" fill="#fef08a"/>';
    const mouth = mood === 'ko'
      ? '<path d="M44 76 Q60 68 76 76" stroke="#ffffff" stroke-width="4" fill="none" stroke-linecap="round"/>'
      : mood === 'panic'
        ? '<ellipse cx="60" cy="76" rx="12" ry="9" fill="#0f172a"/>'
        : '<path d="M38 72 Q60 88 82 72" stroke="#ffffff" stroke-width="4" fill="none" stroke-linecap="round"/>';
    return (
      `<svg class="v97-boss-svg is-${mood}" viewBox="0 0 120 110" width="84" height="78" aria-hidden="true">` +
        '<path d="M26 26 L38 8 L46 24 Z M94 26 L82 8 L74 24 Z" fill="#1e293b"/>' +
        `<rect x="18" y="20" width="84" height="76" rx="26" fill="${bodyFill}"/>` +
        eyes + mouth +
      '</svg>'
    );
  }

  // ==================== MODAL INFRASTRUCTURE ====================
  let _activeModalCleanup = null;

  function closeModal() {
    if (typeof document === 'undefined') return;
    if (typeof _activeModalCleanup === 'function') {
      try { _activeModalCleanup(); } catch (_) {}
      _activeModalCleanup = null;
    }
    const existing = document.getElementById('v95ModalOverlay');
    if (existing) existing.remove();
    // Prevent overlapping v101 Skill Arcade / Boss Arena modals (stops BGM & 50ms timers cleanly)
    document.querySelectorAll('.v101-modal-overlay').forEach(el => {
      if (el._cleanup) { try { el._cleanup(); } catch (_) {} }
      el.remove();
    });
  }

  function openModal(title, bodyHtml, onMount, onCleanup) {
    if (typeof document === 'undefined') return;
    closeModal();
    const overlay = document.createElement('div');
    overlay.id = 'v95ModalOverlay';
    overlay.className = 'v95-modal-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.innerHTML =
      '<div class="v95-modal-card">' +
        '<div class="v95-modal-header">' +
          `<h3 class="v95-modal-title">${title}</h3>` +
          '<div class="v95-modal-header-actions">' +
            `<button type="button" id="v95SfxToggleBtn" class="v95-icon-btn" title="Bật/tắt âm thanh hiệu ứng">${isSfxEnabled() ? '🔊' : '🔇'}</button>` +
            '<button type="button" id="v95ModalCloseBtn" class="v95-icon-btn" aria-label="Đóng">✕</button>' +
          '</div>' +
        '</div>' +
        `<div id="v95ModalBody" class="v95-modal-body">${bodyHtml}</div>` +
      '</div>';

    document.body.appendChild(overlay);

    const onKeyDown = (e) => { if (e.key === 'Escape') closeModal(); };
    document.addEventListener('keydown', onKeyDown);

    _activeModalCleanup = () => {
      document.removeEventListener('keydown', onKeyDown);
      if (typeof onCleanup === 'function') onCleanup();
    };

    overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
    const closeBtn = overlay.querySelector('#v95ModalCloseBtn');
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    const sfxBtn = overlay.querySelector('#v95SfxToggleBtn');
    if (sfxBtn) {
      sfxBtn.addEventListener('click', () => {
        const next = !isSfxEnabled();
        setSfxEnabled(next);
        sfxBtn.textContent = next ? '🔊' : '🔇';
        if (next) playSfx('correct', 2);
      });
    }

    if (typeof onMount === 'function') onMount(overlay.querySelector('#v95ModalBody'));
  }

  // ==================== MODAL 1: DAILY SPRINT 3 PHÚT (SMART DECK + STAMPS + CONFETTI) ====================
  function openDailySprintModal() {
    const deck = buildDailySprintDeck();
    let idx = 0;
    let correctCount = 0;
    let answered = false;

    let tarotFlipTimer = null;
    openModal('🔮 Daily Sprint · IELTS Tarot 3 phút', '<div id="v95SprintStage"></div>', (body) => {
      const stage = body.querySelector('#v95SprintStage');

      const onKey = (e) => {
        const card = deck[idx];
        if (!card) return;
        if (answered) {
          if (e.key === 'Enter' || e.key === ' ') {
            const nxt = stage.querySelector('#v95SprintNextBtn');
            if (nxt) { e.preventDefault(); nxt.click(); }
          }
          return;
        }
        if (card.type === 'swipe') {
          if (e.key === 'ArrowLeft') submitSwipe(false);
          else if (e.key === 'ArrowRight') submitSwipe(true);
        } else if (card.type === 'choice' && ['1', '2', '3', '4'].includes(e.key)) {
          const optIdx = parseInt(e.key, 10) - 1;
          if (card.options && card.options[optIdx]) submitChoice(card.options[optIdx]);
        }
      };
      document.addEventListener('keydown', onKey);
      const prevCleanup = _activeModalCleanup;
      _activeModalCleanup = () => {
        if (tarotFlipTimer) { clearTimeout(tarotFlipTimer); tarotFlipTimer = null; }
        document.removeEventListener('keydown', onKey);
        if (prevCleanup) prevCleanup();
      };

      function submitSwipe(userSaysCorrect) {
        if (answered) return;
        answered = true;
        const card = deck[idx];
        const ok = userSaysCorrect === card.isCorrect;
        if (ok) { correctCount++; playSfx('correct', correctCount); }
        else playSfx('wrong');
        showFeedback(ok, card.explain, card.answerText);
      }

      function submitChoice(chosen) {
        if (answered) return;
        answered = true;
        const card = deck[idx];
        const ok = chosen === card.correctOption;
        if (ok) { correctCount++; playSfx('correct', correctCount); }
        else playSfx('wrong');
        showFeedback(ok, card.explain, card.correctOption);
      }

      function showFeedback(ok, explain, answerText) {
        const fb = stage.querySelector('#v95SprintFeedback');
        if (!fb) return;
        fb.className = `v95-feedback ${ok ? 'is-ok' : 'is-bad'}`;
        fb.innerHTML =
          `<div class="v95-feedback-head">${ok ? '✅ Chuẩn xác!' : `❌ Chưa đúng · Đáp án chuẩn: <strong>${escapeHtml(answerText)}</strong>`}</div>` +
          `<div class="v95-feedback-body">${escapeHtml(explain)}</div>` +
          `<button type="button" id="v95SprintNextBtn" class="v95-btn-primary v95-mt-3">${idx + 1 < deck.length ? 'Câu tiếp theo (Enter) →' : 'Hoàn thành & Nhận XP 🎉'}</button>`;
        fb.querySelector('#v95SprintNextBtn').addEventListener('click', () => {
          idx++;
          answered = false;
          if (idx >= deck.length) renderSummary();
          else renderCard();
        });
      }

      function renderSummary() {
        playSfx('win');
        const state = ensureGenZState();
        const today = getLocalDateStr();
        const alreadyDoneToday = state && state.v95Stats.sprintLastDate === today;
        const xpEarned = alreadyDoneToday ? 10 : (20 + correctCount * 4);
        if (state) {
          state.v95Stats.sprintLastDate = today;
          state.v95Stats.sprintCount = (state.v95Stats.sprintCount || 0) + 1;
        }
        touchStreakAndAwardXp(xpEarned, '⚡ Hoàn thành Daily Sprint 3 phút');

        stage.innerHTML =
          '<div class="v95-summary">' +
            '<div class="v95-summary-emoji">🎉</div>' +
            '<h4 class="v95-summary-title">Xong Daily Sprint hôm nay!</h4>' +
            `<p class="v95-summary-sub">Bạn đúng <strong>${correctCount}/${deck.length}</strong> câu · Nhận <strong>+${xpEarned} XP</strong> và đã bảo toàn Streak 🔥</p>` +
            '<div class="v95-summary-actions">' +
              '<button type="button" id="v95SprintShareBtn" class="v95-btn-primary">📸 Chia sẻ Story 9:16</button>' +
              '<button type="button" id="v95SprintSpeedBtn" class="v95-btn-secondary">🔥 Chơi tiếp Speedrun 60s</button>' +
              '<button type="button" id="v95SprintDoneBtn" class="v95-btn-ghost">Về Dashboard</button>' +
            '</div>' +
          '</div>';
        launchConfetti(stage);
        stage.querySelector('#v95SprintShareBtn').addEventListener('click', openShareStoryModal);
        stage.querySelector('#v95SprintSpeedBtn').addEventListener('click', openSpeedrunModal);
        stage.querySelector('#v95SprintDoneBtn').addEventListener('click', closeModal);
      }

      function renderCard() {
        const card = deck[idx];
        const pct = Math.round((idx / deck.length) * 100);
        let content = '';
        if (card.type === 'swipe') {
          content =
            '<div class="v115-tarot-scene">' +
              '<div id="v115TarotCard" class="v115-tarot-card is-dealing">' +
                `<div class="v115-tarot-face is-back" aria-hidden="true"><img src="${ARCADE_ART_V115.tarotBack}" alt="Tarot" decoding="async" /></div>` +
                '<div id="v95SwipeBox" class="v95-swipe-card v115-tarot-face is-front">' +
                  '<span id="v97StampYes" class="v97-swipe-stamp is-yes">✅ CHUẨN</span>' +
                  '<span id="v97StampNo" class="v97-swipe-stamp is-no">❌ BẪY SAI</span>' +
                  `<div class="v115-tarot-arcana">✦ LÁ BÀI ${idx + 1}/${deck.length} · ${escapeHtml(card.tag)} ✦</div>` +
                  `<div class="v95-swipe-phrase">"${escapeHtml(card.prompt)}"</div>` +
                  '<p class="v95-swipe-hint">Vuốt trái (Bẫy sai) · Vuốt phải (Chuẩn IELTS) hoặc phím ← / →</p>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="v95-swipe-actions">' +
              '<button type="button" id="v95SwipeNo" class="v95-btn-danger">← ✕ Bẫy sai</button>' +
              '<button type="button" id="v95SwipeYes" class="v95-btn-success">✅ Chuẩn IELTS →</button>' +
            '</div>';
        } else {
          content =
            '<div class="v95-choice-card">' +
              `<span class="v95-chip">${escapeHtml(card.tag)}</span>` +
              `<div class="v95-choice-prompt">Chọn cụm tương đương: <strong>"${escapeHtml(card.prompt)}"</strong></div>` +
              (card.vi ? `<div class="v95-choice-vi">${escapeHtml(card.vi)}</div>` : '') +
              '<div class="v95-choice-grid">' +
                card.options.map((opt, oi) =>
                  `<button type="button" class="v95-choice-btn" data-opt="${escapeHtml(opt)}"><span class="v95-choice-idx">${oi + 1}</span><span>${escapeHtml(opt)}</span></button>`
                ).join('') +
              '</div>' +
            '</div>';
        }

        stage.innerHTML =
          '<div class="v115-tarot-banner">' +
            `<img class="v115-tarot-banner-bg" src="${ARCADE_ART_V115.tarotHeader}" alt="IELTS Tarot Table" decoding="async" />` +
            '<div class="v115-tarot-banner-overlay">' +
              `<span class="v115-tarot-pill">🔮 Lá bài ${idx + 1} / ${deck.length}</span>` +
              `<span class="v115-tarot-pill is-gold">✨ Chuẩn: ${correctCount}</span>` +
            '</div>' +
          '</div>' +
          `<div class="v95-progress-track"><div class="v95-progress-fill" style="width:${pct}%"></div></div>` +
          content +
          '<div id="v95SprintFeedback"></div>';
        const tarotEl = stage.querySelector('#v115TarotCard');
        if (tarotEl) {
          if (tarotFlipTimer) clearTimeout(tarotFlipTimer);
          tarotFlipTimer = setTimeout(() => { tarotFlipTimer = null; tarotEl.classList.remove('is-dealing'); }, 220);
        }

        if (card.type === 'swipe') {
          stage.querySelector('#v95SwipeNo').addEventListener('click', () => submitSwipe(false));
          stage.querySelector('#v95SwipeYes').addEventListener('click', () => submitSwipe(true));

          const box = stage.querySelector('#v95SwipeBox');
          const stampYes = stage.querySelector('#v97StampYes');
          const stampNo = stage.querySelector('#v97StampNo');
          let startX = 0, startY = 0;
          box.addEventListener('touchstart', (e) => {
            if (e.touches && e.touches[0]) {
              startX = e.touches[0].clientX;
              startY = e.touches[0].clientY;
              box.style.transition = 'none';
            }
          }, { passive: true });
          box.addEventListener('touchmove', (e) => {
            if (answered || !e.touches || !e.touches[0]) return;
            const dx = e.touches[0].clientX - startX;
            const dy = e.touches[0].clientY - startY;
            if (Math.abs(dx) > Math.abs(dy)) {
              const clamped = Math.max(-120, Math.min(120, dx));
              box.style.transform = `translateX(${clamped}px) rotate(${(clamped / 15).toFixed(1)}deg)`;
              box.style.borderColor = clamped > 22 ? '#16a34a' : (clamped < -22 ? '#dc2626' : '');
              if (stampYes) stampYes.style.opacity = clamped > 18 ? String(Math.min(1, clamped / 85)) : '0';
              if (stampNo) stampNo.style.opacity = clamped < -18 ? String(Math.min(1, Math.abs(clamped) / 85)) : '0';
            }
          }, { passive: true });
          box.addEventListener('touchend', (e) => {
            box.style.transition = 'transform .18s ease, border-color .18s ease';
            box.style.transform = '';
            box.style.borderColor = '';
            if (stampYes) stampYes.style.opacity = '0';
            if (stampNo) stampNo.style.opacity = '0';
            if (!e.changedTouches || !e.changedTouches[0]) return;
            const dx = e.changedTouches[0].clientX - startX;
            const dy = e.changedTouches[0].clientY - startY;
            if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.2) submitSwipe(dx > 0);
          }, { passive: true });
        } else {
          stage.querySelectorAll('.v95-choice-btn').forEach(btn => {
            btn.addEventListener('click', () => submitChoice(btn.getAttribute('data-opt')));
          });
        }
      }

      renderCard();
    });
  }

  // ==================== MODAL 2: SPEEDRUN 60s (MODE FILTER + PENTATONIC SFX + 10s TICK) ====================
  function openSpeedrunModal(initialMode) {
    let modeFilter = initialMode || 'mixed';
    let timeLeft = 60;
    let score = 0;
    let combo = 0;
    let bestCombo = 0;
    let correct = 0;
    let total = 0;
    let timerId = null;
    let nextQTimeoutId = null;
    let feverRafId = null;
    let feverPeakCount = 0;
    let lastPrompt = '';
    let finished = false;

    function isFeverActive(c) { return c >= 5; }

    function getMultiplier(c) {
      if (c >= 10) return 5;
      if (c >= 6) return 3;
      if (c >= 3) return 2;
      return 1;
    }

    openModal('🔥 Speedrun 60 giây · Fever Overdrive 2K', '<div id="v115SpeedArena" class="v115-speed-arena">' +
      `<img class="v115-speed-bg is-base" src="${ARCADE_ART_V115.speedrunArena}" alt="Speedrun Arena" decoding="async" />` +
      `<img class="v115-speed-bg is-fever" src="${ARCADE_ART_V115.speedrunFever}" alt="Fever Overdrive" decoding="async" />` +
      '<canvas id="v115SpeedCanvas" class="v115-speed-canvas" aria-hidden="true"></canvas>' +
      '<div id="v95SpeedStage" class="v115-speed-fg"></div>' +
    '</div>', (body) => {
      const arenaWrap = body.querySelector('#v115SpeedArena');
      const speedCanvas = body.querySelector('#v115SpeedCanvas');
      const stage = body.querySelector('#v95SpeedStage');
      function stopFeverFx() {
        if (feverRafId) { try { cancelAnimationFrame(feverRafId); } catch (_) {} feverRafId = null; }
      }
      function startFeverFx() {
        if (!speedCanvas || typeof requestAnimationFrame !== 'function') return;
        const ctx = speedCanvas.getContext && speedCanvas.getContext('2d');
        if (!ctx) return;
        const streaks = Array.from({ length: 28 }, (_, i) => ({
          ang: (i / 28) * Math.PI * 2 + Math.random() * 0.2,
          dist: 20 + Math.random() * 140,
          len: 18 + Math.random() * 44,
          spd: 2.6 + Math.random() * 4.2
        }));
        let frame = 0;
        const loop = () => {
          if (finished || !speedCanvas.isConnected) { feverRafId = null; return; }
          if (frame % 30 === 0) {
            const w = speedCanvas.clientWidth || 560;
            const h = speedCanvas.clientHeight || 420;
            if (speedCanvas.width !== w || speedCanvas.height !== h) { speedCanvas.width = w; speedCanvas.height = h; }
          }
          frame++;
          const w = speedCanvas.width || 560;
          const h = speedCanvas.height || 420;
          ctx.clearRect(0, 0, w, h);
          const fever = isFeverActive(combo);
          if (arenaWrap) arenaWrap.classList.toggle('is-fever', fever);
          const cx = w * 0.5, cy = h * 0.5;
          const multSpd = fever ? 2.5 : (combo >= 3 ? 1.4 : 0.75);
          ctx.lineWidth = fever ? 2.2 : 1.2;
          for (let i = 0; i < streaks.length; i++) {
            const s = streaks[i];
            s.dist += s.spd * multSpd;
            if (s.dist > Math.max(w, h) * 0.65) s.dist = 30 + Math.random() * 50;
            const x1 = cx + Math.cos(s.ang) * s.dist;
            const y1 = cy + Math.sin(s.ang) * s.dist;
            const x2 = cx + Math.cos(s.ang) * (s.dist + s.len * (fever ? 1.5 : 0.8));
            const y2 = cy + Math.sin(s.ang) * (s.dist + s.len * (fever ? 1.5 : 0.8));
            ctx.strokeStyle = fever ? 'rgba(251,191,36,0.45)' : 'rgba(56,189,248,0.22)';
            ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
          }
          feverRafId = requestAnimationFrame(loop);
        };
        feverRafId = requestAnimationFrame(loop);
      }
      startFeverFx();
      const onSpeedKey = (e) => {
        if (finished) return;
        if (['1', '2', '3', '4'].includes(e.key)) {
          const btns = stage.querySelectorAll('.v95-choice-btn');
          const targetBtn = btns[parseInt(e.key, 10) - 1];
          if (targetBtn) targetBtn.click();
        }
      };
      document.addEventListener('keydown', onSpeedKey);
      const prevSpeedCleanup = _activeModalCleanup;
      _activeModalCleanup = () => {
        document.removeEventListener('keydown', onSpeedKey);
        if (prevSpeedCleanup) prevSpeedCleanup();
      };

      function stopTimer() {
        if (timerId) { clearInterval(timerId); timerId = null; }
        if (nextQTimeoutId) { clearTimeout(nextQTimeoutId); nextQTimeoutId = null; }
        stopFeverFx();
      }

      function finishRun() {
        if (finished) return;
        finished = true;
        stopTimer();
        playSfx('win');
        const state = ensureGenZState();
        const prevBest = (state && state.v95Stats.speedrunBestScore) || 0;
        const isNewRecord = score > prevBest && score > 0;
        const xpGain = Math.min(45, Math.max(5, Math.round(score / 12)));
        if (state) {
          state.v95Stats.speedrunPlays = (state.v95Stats.speedrunPlays || 0) + 1;
          if (score > prevBest) state.v95Stats.speedrunBestScore = score;
          if (bestCombo > (state.v95Stats.speedrunBestCombo || 0)) state.v95Stats.speedrunBestCombo = bestCombo;
        }
        touchStreakAndAwardXp(xpGain, `🔥 Speedrun 60s: ${score} điểm`);

        stage.innerHTML =
          '<div class="v95-summary">' +
            `<div class="v95-summary-emoji">${isNewRecord ? '🏆' : '⚡'}</div>` +
            `<h4 class="v95-summary-title">${isNewRecord ? 'KỶ LỤC MỚI!' : 'Hết giờ!'} · ${score} điểm</h4>` +
            `<p class="v95-summary-sub">Đúng <strong>${correct}/${total}</strong> câu · Combo cao nhất <strong>x${getMultiplier(bestCombo)} (${bestCombo} chuỗi)</strong> · Nhận <strong>+${xpGain} XP</strong></p>` +
            '<div class="v95-summary-actions">' +
              '<button type="button" id="v95SpeedReplayBtn" class="v95-btn-primary">🔁 Chơi lại phá kỷ lục</button>' +
              '<button type="button" id="v95SpeedShareBtn" class="v95-btn-secondary">📸 Khoe lên Story 9:16</button>' +
            '</div>' +
          '</div>';
        if (isNewRecord || score >= 100) launchConfetti(stage);
        stage.querySelector('#v95SpeedReplayBtn').addEventListener('click', () => openSpeedrunModal(modeFilter));
        stage.querySelector('#v95SpeedShareBtn').addEventListener('click', openShareStoryModal);
      }

      function renderQuestion() {
        if (finished) return;
        const q = buildSpeedrunQuestion(lastPrompt, modeFilter);
        lastPrompt = q.prompt;
        const mult = getMultiplier(combo);
        const feverOn = isFeverActive(combo);
        const feverPct = Math.min(100, Math.round((combo / 5) * 100));
        if (arenaWrap) arenaWrap.classList.toggle('is-fever', feverOn);

        stage.innerHTML =
          '<div class="v97-mode-filter-row">' +
            [
              { id: 'mixed', label: '🔥 Hỗn hợp' },
              { id: 'paraphrase', label: '🔁 Paraphrase' },
              { id: 'collocation', label: '🧩 Collocation' }
            ].map(m =>
              `<button type="button" class="v95-pill-btn ${modeFilter === m.id ? 'v96-pill-active' : ''}" data-srmode="${m.id}">${m.label}</button>`
            ).join('') +
          '</div>' +
          '<div class="v95-speed-hud">' +
            `<div class="v95-hud-pill ${timeLeft <= 10 ? 'is-urgent' : ''}">⏱ <span id="v95SpeedClock">${timeLeft}</span>s</div>` +
            `<div class="v95-hud-pill">⭐ <strong>${score}</strong> đ</div>` +
            `<div class="v95-hud-pill ${mult > 1 ? 'is-combo' : ''} ${feverOn ? 'v115-fever-pill' : ''}">${feverOn ? '⚡ FEVER x' + mult : '🔥 Combo ' + combo + ' (x' + mult + ')'}</div>` +
          '</div>' +
          `<div class="v115-fever-bar-wrap ${feverOn ? 'is-fever' : ''}"><div class="v115-fever-bar-track"><div class="v115-fever-bar-fill" style="width:${feverPct}%"></div></div><span class="v115-fever-label">${feverOn ? '🔥 FEVER OVERDRIVE (+50% ĐIỂM)!' : `Nạp Fever: ${combo}/5 combo`}</span></div>` +
          '<div class="v95-choice-card">' +
            `<span class="v95-chip">${escapeHtml(q.tag)}</span>` +
            `<div class="v95-choice-prompt">${escapeHtml(q.prompt)}</div>` +
            (q.highlight ? `<div class="v95-choice-vi">${escapeHtml(q.highlight)}</div>` : '') +
            '<div class="v95-choice-grid">' +
              q.options.map((opt, oi) =>
                `<button type="button" class="v95-choice-btn" data-opt="${escapeHtml(opt)}"><span class="v95-choice-idx">${oi + 1}</span><span>${escapeHtml(opt)}</span></button>`
              ).join('') +
            '</div>' +
          '</div>' +
          '<div id="v95SpeedFlash" class="v95-speed-flash"></div>';

        stage.querySelectorAll('[data-srmode]').forEach(btn => {
          btn.addEventListener('click', () => {
            if (finished) return;
            if (nextQTimeoutId) { clearTimeout(nextQTimeoutId); nextQTimeoutId = null; }
            modeFilter = btn.getAttribute('data-srmode');
            renderQuestion();
          });
        });

        let locked = false;
        stage.querySelectorAll('.v95-choice-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            if (finished || locked) return;
            locked = true;
            total++;
            const chosen = btn.getAttribute('data-opt');
            if (chosen === q.correctOption) {
              correct++;
              combo++;
              if (combo > bestCombo) bestCombo = combo;
              const basePts = 10 * getMultiplier(combo);
              const feverBonus = isFeverActive(combo) ? Math.round(basePts * 0.5) : 0;
              if (isFeverActive(combo)) feverPeakCount++;
              score += basePts + feverBonus;
              playSfx(combo >= 3 ? 'combo' : 'correct', combo);
              renderQuestion();
            } else {
              combo = 0;
              playSfx('wrong');
              const fl = stage.querySelector('#v95SpeedFlash');
              if (fl) fl.textContent = `❌ Đáp án đúng: ${q.correctOption}`;
              btn.classList.add('is-wrong');
              if (nextQTimeoutId) clearTimeout(nextQTimeoutId);
              nextQTimeoutId = setTimeout(() => { nextQTimeoutId = null; if (!finished) renderQuestion(); }, 320);
            }
          });
        });
      }

      timerId = setInterval(() => {
        timeLeft--;
        const clk = stage.querySelector('#v95SpeedClock');
        if (clk) {
          clk.textContent = String(Math.max(0, timeLeft));
          if (timeLeft <= 10 && clk.parentElement) clk.parentElement.classList.add('is-urgent');
        }
        if (timeLeft > 0 && timeLeft <= 10) playSfx('tick');
        if (timeLeft <= 0) finishRun();
      }, 1000);

      renderQuestion();
    }, () => {
      finished = true;
      stopTimer();
    });
  }

  // ==================== BOSS FIGHT SỔ LỖI SAI v2 (SVG BOSS + SHAKE + FLOATING DMG) ====================
  function buildBossFightDeck(st, stageOverride) {
    const state = ensureGenZState(st);
    const activeStage = getEffectiveGameStage(state, stageOverride);
    const errors = (state && Array.isArray(state.errorLog))
      ? state.errorLog.filter(e => e && !e.resolved && e.prompt && e.correctAns)
      : [];
    const deck = [];
    const seen = new Set();

    errors.slice(0, 5).forEach(err => {
      const key = String(err.id || err.prompt);
      if (seen.has(key)) return;
      seen.add(key);
      const wrongOpt = err.userAns && String(err.userAns).trim() !== String(err.correctAns).trim()
        ? String(err.userAns).trim()
        : 'Đáp án bẫy khác';
      deck.push({
        errorId: err.id || null,
        tag: `Lỗi ${err.skill || 'IELTS'} của bạn`,
        prompt: String(err.prompt),
        correctOption: String(err.correctAns).trim(),
        options: shuffle([String(err.correctAns).trim(), wrongOpt]),
        explain: err.explain || `Đáp án chuẩn: ${err.correctAns}`
      });
    });

    if (deck.length < 5) {
      const traps = shuffle(collectCollocationPairs(activeStage).filter(c => c.wrong));
      for (let i = 0; i < traps.length && deck.length < 5; i++) {
        const t = traps[i];
        deck.push({
          errorId: null,
          stage: t.stage || activeStage,
          tag: `Bẫy ${getStageDisplayLabel(t.stage || activeStage)}`,
          prompt: 'Chọn cụm đúng để gây sát thương lên Boss:',
          correctOption: t.correct,
          options: shuffle([t.correct, t.wrong]),
          explain: t.explain
        });
      }
    }
    return deck;
  }

  function openBossFightModal() {
    const deck = buildBossFightDeck();
    let idx = 0;
    let bossHp = 100;
    const dmgPerHit = Math.round(100 / Math.max(1, deck.length));
    let resolvedIds = [];
    let hits = 0;

    openModal('👾 Diệt Boss Lỗi Sai · Xóa nợ Band', '<div id="v95BossStage"></div>', (body) => {
      const stage = body.querySelector('#v95BossStage');

      function renderFinish() {
        const won = bossHp <= 0 || hits >= Math.ceil(deck.length * 0.6);
        playSfx(won ? 'win' : 'wrong');
        const state = ensureGenZState();
        if (state && Array.isArray(state.errorLog) && resolvedIds.length) {
          state.errorLog.forEach(e => {
            if (e && resolvedIds.includes(e.id)) e.resolved = true;
          });
        }
        const xpGain = won ? 40 : (hits * 6);
        if (state) {
          state.v95Stats.bossDefeated = (state.v95Stats.bossDefeated || 0) + (won ? 1 : 0);
        }
        touchStreakAndAwardXp(xpGain, won ? '👾 Hạ gục Boss Lỗi Sai!' : '⚔️ Hoàn thành lượt đánh Boss');

        stage.innerHTML =
          '<div class="v95-summary">' +
            `<div class="v97-boss-avatar-wrap">${renderBossSvg(won ? 0 : bossHp)}</div>` +
            `<h4 class="v95-summary-title">${won ? 'ĐÃ HẠ GỤC BOSS LỖI SAI!' : 'Boss vẫn còn ' + bossHp + '% HP'}</h4>` +
            `<p class="v95-summary-sub">Trúng <strong>${hits}/${deck.length}</strong> đòn${resolvedIds.length ? ` · Đã xóa sạch <strong>${resolvedIds.length}</strong> lỗi trong Sổ lỗi` : ''} · Nhận <strong>+${xpGain} XP</strong></p>` +
            '<div class="v95-summary-actions">' +
              '<button type="button" id="v95BossRetryBtn" class="v95-btn-primary">⚔️ Đánh tiếp trận mới</button>' +
              '<button type="button" id="v95BossShareBtn" class="v95-btn-secondary">📸 Chia sẻ Story 9:16</button>' +
            '</div>' +
          '</div>';
        if (won) launchConfetti(stage);
        stage.querySelector('#v95BossRetryBtn').addEventListener('click', openBossFightModal);
        stage.querySelector('#v95BossShareBtn').addEventListener('click', openShareStoryModal);
      }

      function renderTurn(hitDmg) {
        const q = deck[idx];
        if (!q) { renderFinish(); return; }
        stage.innerHTML =
          `<div class="v95-boss-bar-wrap ${hitDmg ? 'v97-shake' : ''}">` +
            '<div class="v97-boss-arena">' +
              `<div class="v97-boss-avatar-wrap">${renderBossSvg(bossHp)}${hitDmg ? `<span class="v97-dmg-pop">-${hitDmg} HP!</span>` : ''}</div>` +
              '<div class="v97-boss-hp-col">' +
                `<div class="v95-progress-row"><span>👾 BOSS LỖI SAI</span><span>HP: ${Math.max(0, bossHp)}%</span></div>` +
                `<div class="v95-progress-track"><div class="v95-boss-hp-fill" style="width:${Math.max(0, bossHp)}%"></div></div>` +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="v95-choice-card">' +
            `<span class="v95-chip">${escapeHtml(q.tag)} · Đòn ${idx + 1}/${deck.length}</span>` +
            `<div class="v95-choice-prompt">${escapeHtml(q.prompt)}</div>` +
            '<div class="v95-choice-grid">' +
              q.options.map((opt, oi) =>
                `<button type="button" class="v95-choice-btn" data-opt="${escapeHtml(opt)}"><span class="v95-choice-idx">${oi + 1}</span><span>${escapeHtml(opt)}</span></button>`
              ).join('') +
            '</div>' +
          '</div>' +
          '<div id="v95BossFb"></div>';

        let answered = false;
        stage.querySelectorAll('.v95-choice-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            if (answered) return;
            answered = true;
            const chosen = btn.getAttribute('data-opt');
            const ok = chosen === q.correctOption;
            if (ok) {
              hits++;
              bossHp = Math.max(0, bossHp - dmgPerHit);
              if (q.errorId) resolvedIds.push(q.errorId);
              playSfx('combo', hits + 1);
            } else {
              playSfx('wrong');
            }
            const fb = stage.querySelector('#v95BossFb');
            fb.className = `v95-feedback ${ok ? 'is-ok' : 'is-bad'}`;
            fb.innerHTML =
              `<div class="v95-feedback-head">${ok ? `💥 Trúng chí mạng! Boss mất ${dmgPerHit}% HP` : `🛡️ Boss né được! Đáp án chuẩn: <strong>${escapeHtml(q.correctOption)}</strong>`}</div>` +
              `<div class="v95-feedback-body">${escapeHtml(q.explain)}</div>` +
              `<button type="button" id="v95BossNextBtn" class="v95-btn-primary v95-mt-3">${idx + 1 < deck.length && bossHp > 0 ? 'Đòn tiếp theo →' : 'Xem kết quả 🏆'}</button>`;
            fb.querySelector('#v95BossNextBtn').addEventListener('click', () => {
              idx++;
              if (idx >= deck.length || bossHp <= 0) renderFinish();
              else renderTurn(ok ? dmgPerHit : 0);
            });
          });
        });
      }
      renderTurn(0);
    });
  }

  // ==================== MODAL 3: STREAK FREEZE SHOP ====================
  function openStreakFreezeModal() {
    function renderBody(body) {
      const state = ensureGenZState();
      const freezeCount = state ? state.streakFreeze.count : 1;
      const usedDates = state ? state.streakFreeze.usedDates : [];
      const xp = state ? (Number(state.xp) || 0) : 0;
      const canBuy = freezeCount < FREEZE_MAX && xp >= FREEZE_COST_XP;

      body.innerHTML =
        '<div class="v95-freeze-box">' +
          '<div class="v95-freeze-hero">' +
            `<div class="v95-freeze-count">❄️ x${freezeCount}</div>` +
            `<div class="v95-freeze-sub">Tối đa ${FREEZE_MAX} Bùa giữ chuỗi · Tự động kích hoạt nếu bạn bận quên học 1 ngày</div>` +
          '</div>' +
          '<div class="v95-freeze-shop">' +
            `<div><strong>Đổi thêm +1 Bùa giữ chuỗi</strong><div class="v95-muted">Hiện có ${xp} XP · Giá ${FREEZE_COST_XP} XP</div></div>` +
            `<button type="button" id="v95BuyFreezeBtn" class="v95-btn-primary" ${canBuy ? '' : 'disabled'}>${freezeCount >= FREEZE_MAX ? 'Đã đầy (3/3)' : `Đổi ${FREEZE_COST_XP} XP`}</button>` +
          '</div>' +
          '<div class="v95-reminder-row">' +
            '<div><strong>⏰ Nhắc học hằng ngày trên điện thoại</strong><div class="v95-muted">Thêm sự kiện lặp 15 phút vào Apple / Google Calendar</div></div>' +
            '<div class="v95-reminder-controls">' +
              '<input type="time" id="v95ReminderTime" value="21:00" class="v95-time-input" />' +
              '<button type="button" id="v95ExportIcsBtn" class="v95-btn-secondary">Tải .ics</button>' +
            '</div>' +
          '</div>' +
          (usedDates.length
            ? `<div class="v95-freeze-history">Các ngày đã được bảo vệ: ${usedDates.slice(-5).map(d => `<span class="v95-chip">${escapeHtml(d)}</span>`).join(' ')}</div>`
            : '') +
        '</div>';

      const buyBtn = body.querySelector('#v95BuyFreezeBtn');
      if (buyBtn) {
        buyBtn.addEventListener('click', () => {
          const res = buyStreakFreeze();
          if (res.ok) {
            playSfx('combo', 4);
            safeToast(`❄️ Đã đổi thành công +1 Bùa giữ chuỗi (Hiện có ${res.count}/${FREEZE_MAX})!`, 'success');
            renderBody(body);
          } else if (res.reason === 'not_enough_xp') {
            safeToast(`Bạn cần ${FREEZE_COST_XP} XP để đổi Bùa giữ chuỗi.`, 'warning');
          }
        });
      }
      const icsBtn = body.querySelector('#v95ExportIcsBtn');
      const timeInput = body.querySelector('#v95ReminderTime');
      if (icsBtn) {
        icsBtn.addEventListener('click', () => downloadReminderIcs(timeInput ? timeInput.value : '21:00'));
      }
    }

    openModal('❄️ Bùa giữ chuỗi & Nhắc học', '', renderBody);
  }

  // ==================== MODAL 4: SHARE STORY 9:16 v2 (3 LAYOUT SWITCHER) ====================
  function openShareStoryModal() {
    let activeLayout = 'minimal';
    openModal('📸 Thẻ Study Recap · 3 Layout Story 9:16',
      '<div class="v95-story-wrap">' +
        '<div class="v97-mode-filter-row" id="v97StoryLayoutRow">' +
          STORY_LAYOUTS.map(l =>
            `<button type="button" class="v95-pill-btn ${l.id === activeLayout ? 'v96-pill-active' : ''}" data-slayout="${l.id}">${l.emoji} ${l.name}</button>`
          ).join('') +
        '</div>' +
        '<canvas id="v95StoryCanvas" class="v95-story-preview"></canvas>' +
        '<div class="v95-story-actions">' +
          '<button type="button" id="v95StoryDownloadBtn" class="v95-btn-primary">⬇️ Tải ảnh PNG (1080×1920)</button>' +
          '<button type="button" id="v95StoryNativeShareBtn" class="v95-btn-secondary">📤 Chia sẻ ngay</button>' +
        '</div>' +
      '</div>',
      (body) => {
        const canvas = body.querySelector('#v95StoryCanvas');
        renderStoryCanvas(canvas, activeLayout);

        body.querySelectorAll('[data-slayout]').forEach(btn => {
          btn.addEventListener('click', () => {
            activeLayout = btn.getAttribute('data-slayout') || 'minimal';
            body.querySelectorAll('[data-slayout]').forEach(b => b.classList.remove('v96-pill-active'));
            btn.classList.add('v96-pill-active');
            renderStoryCanvas(canvas, activeLayout);
          });
        });

        body.querySelector('#v95StoryDownloadBtn').addEventListener('click', () => {
          try {
            const url = canvas.toDataURL('image/png');
            const a = document.createElement('a');
            a.href = url;
            a.download = `ielts-story-${activeLayout}-${getLocalDateStr()}.png`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            safeToast('📸 Đã tải ảnh Story 9:16! Sẵn sàng đăng IG/Threads/TikTok.', 'success');
          } catch (_) {
            safeToast('Không thể xuất ảnh trên trình duyệt này.', 'error');
          }
        });

        body.querySelector('#v95StoryNativeShareBtn').addEventListener('click', async () => {
          try {
            if (navigator.share && canvas.toBlob) {
              canvas.toBlob(async (blob) => {
                if (!blob) return;
                const file = new File([blob], `ielts-story-${getLocalDateStr()}.png`, { type: 'image/png' });
                if (navigator.canShare && navigator.canShare({ files: [file] })) {
                  await navigator.share({
                    title: 'IELTS Study Streak',
                    text: 'Giữ chuỗi học IELTS mỗi ngày trên IELTS Mastery Studio!',
                    files: [file]
                  });
                  return;
                }
                body.querySelector('#v95StoryDownloadBtn').click();
              }, 'image/png');
            } else {
              body.querySelector('#v95StoryDownloadBtn').click();
            }
          } catch (_) {}
        });
      }
    );
  }

  // ==================== MODAL 5: THEME PACKS ====================
  function openThemePickerModal() {
    function renderBody(body) {
      const state = ensureGenZState();
      const activeId = getActiveThemePackId();
      const xp = state ? (Number(state.xp) || 0) : 0;

      body.innerHTML =
        `<p class="v95-muted v95-mb-3">Mở khóa giao diện mới bằng <strong>Streak</strong> hoặc đổi nhanh bằng <strong>XP</strong> (Hiện có: <strong>${xp} XP</strong>).</p>` +
        '<div class="v95-theme-grid">' +
          THEME_PACKS.map(pack => {
            const unlocked = isThemeUnlocked(pack.id, state);
            const active = activeId === pack.id;
            return (
              `<div class="v95-theme-card ${active ? 'is-active' : ''}">` +
                '<div class="v95-theme-swatches">' +
                  pack.preview.map(c => `<span style="background:${c}"></span>`).join('') +
                '</div>' +
                `<div class="v95-theme-name">${pack.emoji} ${escapeHtml(pack.name)}</div>` +
                `<div class="v95-theme-desc">${escapeHtml(pack.desc)}</div>` +
                '<div class="v95-theme-foot">' +
                  (active
                    ? '<span class="v95-badge-active">Đang dùng</span>'
                    : unlocked
                      ? `<button type="button" class="v95-btn-primary v95-btn-sm" data-apply-theme="${pack.id}">Áp dụng</button>`
                      : `<button type="button" class="v95-btn-secondary v95-btn-sm" data-unlock-theme="${pack.id}">🔓 Streak ${pack.reqStreak}d hoặc ${pack.reqXp} XP</button>`
                  ) +
                '</div>' +
              '</div>'
            );
          }).join('') +
        '</div>';

      body.querySelectorAll('[data-apply-theme]').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-apply-theme');
          applyThemePack(id);
          playSfx('correct', 3);
          safeToast('🎨 Đã đổi bộ giao diện mới!', 'success');
          renderBody(body);
          renderHubCard();
        });
      });

      body.querySelectorAll('[data-unlock-theme]').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-unlock-theme');
          const res = unlockThemeWithXp(id);
          if (res.ok) {
            applyThemePack(id);
            playSfx('win');
            safeToast('🎉 Đã mở khóa & áp dụng bộ giao diện mới!', 'success');
            renderBody(body);
            renderHubCard();
          } else {
            safeToast(`Cần ${res.need} XP (hoặc đạt đủ Streak) để mở khóa giao diện này.`, 'warning');
          }
        });
      });
    }

    openModal('🎨 Bộ Giao diện · Mở khóa theo Streak', '', renderBody);
  }

  // ==================== HUB CARD ON DASHBOARD TODAY ====================
  function renderHubCard() {
    if (typeof document === 'undefined') return;
    const dash = document.getElementById('tab-dashboard');
    if (!dash) return;
    const stack = document.getElementById('v79TodayStack') || dash;
    let sec = document.getElementById('v95GenZHub');
    if (!sec) {
      sec = document.createElement('section');
      sec.id = 'v95GenZHub';
      sec.className = 'v95-hub-card';
    }
    // Always relocate to the very top of #v79TodayStack once roadmap-today-v82 mounts it
    if (sec.parentNode !== stack || stack.firstChild !== sec) {
      if (stack.firstChild) stack.insertBefore(sec, stack.firstChild);
      else stack.appendChild(sec);
    }

    const state = ensureGenZState();
    const today = getLocalDateStr();
    const sprintDone = Boolean(state && state.v95Stats.sprintLastDate === today);
    const freezeCount = state ? state.streakFreeze.count : 1;
    const openErrCount = (state && Array.isArray(state.errorLog)) ? state.errorLog.filter(e => e && !e.resolved).length : 0;
    const bestSpeed = (state && state.v95Stats.speedrunBestScore) || 0;
    const curBand = getCurrentOverallBand(state);
    const milestone = getLifeMilestone(curBand);
    const pack = THEME_PACKS.find(t => t.id === getActiveThemePackId()) || THEME_PACKS[0];
    const bandSpan = Math.max(0.5, (milestone.maxBand || 9) - (milestone.minBand || 0));
    const bandPct = Math.max(8, Math.min(100, Math.round(((curBand - (milestone.minBand || 0)) / bandSpan) * 100)));

    const effStage = getEffectiveGameStage(state);
    const stageShortLbl = getStageDisplayLabel(effStage).split(' ')[0] + ' ' + (getStageDisplayLabel(effStage).split(' ')[1] || '');
    const collocLive = collectCollocationPairs(effStage).filter(c => c.wrong).length;
    const paraLive = collectParaphrasePairs(effStage).length;

    sec.innerHTML =
      '<div class="v95-hub-top v104-hub-compact-top v126-hub-redesign">' +
        '<div class="v95-hub-title-wrap v126-hub-head">' +
          '<div class="v126-hub-head-row1">' +
            `<span class="v95-hub-milestone">${milestone.badge} ${escapeHtml(milestone.title)}</span>` +
            `<button type="button" id="v104ToggleStageBtn" class="v104-stage-toggle-pill v126-stage-pill" aria-expanded="false" title="Đổi chặng độ khó mini-game">🎯 ${escapeHtml(stageShortLbl.trim())} · ${collocLive}/${paraLive} ▾</button>` +
          '</div>' +
          '<div class="v99-band-track-wrap v126-band-row">' +
            `<span class="v99-band-chip">Band ${Number(curBand || 0).toFixed(1)}</span>` +
            `<div class="v99-band-track"><div class="v99-band-fill" style="width:${bandPct}%"></div></div>` +
            `<span class="v99-band-pct">${bandPct}%</span>` +
            `<span class="v95-hub-next v126-hub-next">→ ${escapeHtml(milestone.nextLabel)}</span>` +
          '</div>' +
        '</div>' +
        '<div class="v95-hub-pills v104-hub-pills-clean v126-pills-row">' +
          '<button type="button" id="v104OpenDreamDeskBtn" class="v95-pill-btn v104-pill-studio" title="Dream Desk & Matcha Studio">🪴 Studio</button>' +
          `<button type="button" id="v95OpenThemeBtn" class="v95-pill-btn" title="Đổi bộ giao diện">${pack.emoji} Theme</button>` +
          '<div class="v104-more-wrap">' +
            '<button type="button" id="v104HubMoreBtn" class="v95-pill-btn" aria-expanded="false" title="Thêm tiện ích (Boss, Story, Freeze, Buddy)">✨ Thêm ▾</button>' +
            '<div id="v104MoreDrawer" class="v104-more-drawer hidden">' +
              `<button type="button" id="v95OpenBossBtn" class="v104-more-item" title="Diệt Boss Sổ lỗi sai">👾 Boss Lỗi${openErrCount > 0 ? ' (' + openErrCount + ')' : ''}</button>` +
              `<button type="button" id="v95OpenFreezeBtn" class="v104-more-item" title="Bùa giữ chuỗi & Nhắc học">❄️ Freeze x${freezeCount}</button>` +
              '<button type="button" id="v95OpenStoryBtn" class="v104-more-item" title="Xuất ảnh Story 9:16">📸 Story 9:16</button>' +
              '<button type="button" id="v119OpenWeatherDrawerBtn" class="v104-more-item" title="Hiệu ứng Thời tiết 2K">✨ Thời tiết 2K</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div id="v104StageDrawer" class="v100-stage-bar v104-stage-collapsed" role="group" aria-label="Chọn chặng độ khó mini game">' +
        '<span class="v100-stage-label">🎯 Độ khó:</span>' +
        GAME_STAGE_META.map(sm => {
          const pref = (state && state.v95Stats && state.v95Stats.gameStage) || 'auto';
          const isAct = pref === sm.id;
          const autoHint = sm.id === 'auto' ? ` (${stageShortLbl.trim()})` : '';
          return `<button type="button" class="v100-stage-chip${isAct ? ' is-active' : ''}" data-v100-stage="${sm.id}">${sm.short}${autoHint}</button>`;
        }).join('') +
        `<span class="v100-pool-meta">${collocLive} Colloc · ${paraLive} Para</span>` +
      '</div>' +
      '<div class="v95-hub-actions">' +
        '<button type="button" id="v95StartSprintBtn" class="v95-action-card is-primary">' +
          `<div class="v95-action-head"><span>⚡ Daily Sprint 3 phút</span><span class="v95-action-tag">${sprintDone ? '✅ Đã xong' : '+30 XP'}</span></div>` +
          '<div class="v95-action-desc">Smart Deck: Ưu tiên lỗi cũ, SRS & Collocation Swipe</div>' +
        '</button>' +
        '<button type="button" id="v95StartSpeedBtn" class="v95-action-card is-accent">' +
          `<div class="v95-action-head"><span>🔥 Speedrun 60 giây</span><span class="v95-action-tag">${bestSpeed > 0 ? `Best: ${bestSpeed}đ` : 'Combo x5'}</span></div>` +
          '<div class="v95-action-desc">Chọn chế độ · Combo ngũ cung & đua kỷ lục</div>' +
        '</button>' +
      '</div>';

    sec.querySelector('#v95StartSprintBtn').addEventListener('click', openDailySprintModal);
    sec.querySelector('#v95StartSpeedBtn').addEventListener('click', () => openSpeedrunModal('mixed'));
    const closeMore = () => { const md = sec.querySelector('#v104MoreDrawer'); const mb = sec.querySelector('#v104HubMoreBtn'); if (md) md.classList.add('hidden'); if (mb) mb.setAttribute('aria-expanded', 'false'); };
    sec.querySelector('#v95OpenBossBtn').addEventListener('click', () => { closeMore(); openBossFightModal(); });
    sec.querySelector('#v95OpenFreezeBtn').addEventListener('click', () => { closeMore(); openStreakFreezeModal(); });
    sec.querySelector('#v95OpenStoryBtn').addEventListener('click', () => { closeMore(); openShareStoryModal(); });
    const wDrawerBtn = sec.querySelector('#v119OpenWeatherDrawerBtn');
    if (wDrawerBtn) {
      wDrawerBtn.addEventListener('click', () => {
        closeMore();
        if (window.IeltsAtmosphereV118 && typeof window.IeltsAtmosphereV118.openPicker === 'function') {
          window.IeltsAtmosphereV118.openPicker();
        }
      });
    }
    sec.querySelector('#v95OpenThemeBtn').addEventListener('click', openThemePickerModal);
    const ddBtn = sec.querySelector('#v104OpenDreamDeskBtn');
    if (ddBtn) {
      ddBtn.addEventListener('click', () => {
        if (window.IeltsDreamDeskV104 && window.IeltsDreamDeskV104.openDreamDeskModal) {
          window.IeltsDreamDeskV104.openDreamDeskModal();
        }
      });
    }
    const stageToggle = sec.querySelector('#v104ToggleStageBtn');
    const stageDrawer = sec.querySelector('#v104StageDrawer');
    if (stageToggle && stageDrawer) {
      stageToggle.addEventListener('click', () => {
        const open = stageDrawer.classList.toggle('is-open');
        stageToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }
    const moreBtn = sec.querySelector('#v104HubMoreBtn');
    const moreDrawer = sec.querySelector('#v104MoreDrawer');
    if (moreBtn && moreDrawer) {
      moreBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isHidden = moreDrawer.classList.toggle('hidden');
        moreBtn.setAttribute('aria-expanded', isHidden ? 'false' : 'true');
        if (!isHidden) {
          try {
            const r = moreBtn.getBoundingClientRect();
            const vw = window.innerWidth || document.documentElement.clientWidth || 390;
            if (r.left < vw * 0.52) {
              moreDrawer.style.left = '0px';
              moreDrawer.style.right = 'auto';
            } else {
              moreDrawer.style.right = '0px';
              moreDrawer.style.left = 'auto';
            }
          } catch (_) {}
        }
      });
      document.addEventListener('click', (e) => {
        if (!moreDrawer.classList.contains('hidden') && !moreDrawer.contains(e.target) && e.target !== moreBtn) {
          moreDrawer.classList.add('hidden');
          moreBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }
    sec.querySelectorAll('[data-v100-stage]').forEach(btn => {
      btn.addEventListener('click', () => setGameStagePreference(btn.getAttribute('data-v100-stage')));
    });
  }

  // ==================== NON-DESTRUCTIVE MICROCOPY POLISH ====================
  function applyGenZMicrocopy() {
    if (typeof document === 'undefined') return;
    const lang = (document.documentElement && document.documentElement.lang) || 'vi';
    if (lang.toLowerCase().startsWith('en')) return;
    const headings = document.querySelectorAll('h2, h3, h4');
    headings.forEach(el => {
      if (el.getAttribute('data-v95-polished') === '1') return;
      const txt = (el.textContent || '').replace(/\s+/g, ' ').trim();
      for (let i = 0; i < MICROCOPY_MAP.length; i++) {
        if (txt.includes(MICROCOPY_MAP[i].match)) {
          el.textContent = MICROCOPY_MAP[i].replace;
          el.setAttribute('data-v95-polished', '1');
          break;
        }
      }
    });
  }

  // ==================== BOOTSTRAP ====================
  function boot() {
    applyThemePack(getActiveThemePackId());
    const freezeRes = applyStreakFreezeIfNeeded();
    if (freezeRes.protected) {
      setTimeout(() => {
        safeToast(`❄️ Bùa giữ chuỗi đã tự động bảo vệ Streak ${freezeRes.streakCount} ngày của bạn!`, 'info');
      }, 600);
    }
    renderHubCard();
    applyGenZMicrocopy();
    setTimeout(renderHubCard, 450);
    setTimeout(renderHubCard, 1500);
    setTimeout(applyGenZMicrocopy, 800);
    if (typeof MutationObserver !== 'undefined') {
      const dashEl = document.getElementById('tab-dashboard');
      if (dashEl) {
        let _relocating = false;
        const hubObs = new MutationObserver(() => {
          if (_relocating) return;
          const stEl = document.getElementById('v79TodayStack');
          const hubEl = document.getElementById('v95GenZHub');
          if (stEl && (!hubEl || hubEl.parentNode !== stEl || stEl.firstChild !== hubEl)) {
            _relocating = true;
            try { renderHubCard(); } finally { _relocating = false; }
          }
        });
        hubObs.observe(dashEl, { childList: true, subtree: false });
      }
    }
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
    else boot();
  }

  window.IeltsGenZEngagementV95 = {
    version: '117.0',
    ARCADE_ART_V115,
    THEME_PACKS,
    STORY_LAYOUTS,
    LIFE_MILESTONES,
    applyStreakFreezeIfNeeded,
    buyStreakFreeze,
    buildDailySprintDeck,
    buildSpeedrunQuestion,
    buildBossFightDeck,
    renderBossSvg,
    renderStoryCanvas,
    isThemeUnlocked,
    unlockThemeWithXp,
    applyThemePack,
    buildDailyReminderIcs,
    renderHubCard,
    getRecommendedStage,
    getEffectiveGameStage,
    setGameStagePreference,
    collectCollocationPairs,
    collectParaphrasePairs,
    openDailySprintModal,
    openSpeedrunModal,
    openBossFightModal,
    openStreakFreezeModal,
    openShareStoryModal,
    openThemePickerModal,
    openModal,
    closeModal,
    touchStreakAndAwardXp
  };
})();
