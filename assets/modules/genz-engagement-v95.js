/**
 * IELTS Mastery Studio v95.0 — Gen Z Engagement Pack (Combo 1 + 2 + 3)
 * Target: Learners aged 20–25 (university students, fresh grads, early-career professionals)
 *
 * Modules included:
 *   1. Daily Sprint 3 phút (Swipe Collocation Đúng/Sai + Paraphrase nhanh) & Speedrun 60 giây (Combo x2/x3/x5 + SFX/Haptic)
 *   2. Streak Freeze (auto-protect 1 missed day + XP shop) & Share Story 9:16 (HTML5 Canvas PNG + Web Share API)
 *   3. Gen Z Microcopy Polish (VN-only, non-destructive) + 4 Unlockable Theme Packs (Studio, Matcha, Warm Paper, Midnight Neon)
 *   4. One-tap Daily Study Reminder (.ics calendar export for iOS/Android/Google Calendar)
 */
(function initGenZEngagementV95() {
  'use strict';

  if (window.IeltsGenZEngagementV95) return;

  const THEME_LS_KEY = 'ielts_v95_theme_pack';
  const SOUND_LS_KEY = 'ielts_v95_sfx_enabled';
  const FREEZE_COST_XP = 100;
  const FREEZE_MAX = 3;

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
    if (!window.appState || typeof window.appState !== 'object') return null;
    return window.appState;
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
      if (typeof window.saveState === 'function') {
        window.saveState();
      } else {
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
    console.log('[v95]', msg);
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

  // ==================== SOUND & HAPTIC FEEDBACK ====================
  let _audioCtx = null;

  function isSfxEnabled() {
    try {
      return localStorage.getItem(SOUND_LS_KEY) !== '0';
    } catch (_) {
      return true;
    }
  }

  function setSfxEnabled(on) {
    try {
      localStorage.setItem(SOUND_LS_KEY, on ? '1' : '0');
    } catch (_) {}
  }

  function playSfx(kind) {
    if (!isSfxEnabled()) return;
    try {
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        if (kind === 'correct') navigator.vibrate(15);
        else if (kind === 'combo') navigator.vibrate([15, 25, 20]);
        else if (kind === 'wrong') navigator.vibrate(35);
      }
    } catch (_) {}
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!_audioCtx) _audioCtx = new Ctx();
      if (_audioCtx.state === 'suspended') _audioCtx.resume().catch(() => {});
      const now = _audioCtx.currentTime;
      const osc = _audioCtx.createOscillator();
      const gain = _audioCtx.createGain();
      osc.connect(gain);
      gain.connect(_audioCtx.destination);

      if (kind === 'correct') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.09);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
        osc.start(now);
        osc.stop(now + 0.15);
      } else if (kind === 'combo') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(587.33, now);
        osc.frequency.setValueAtTime(880, now + 0.06);
        osc.frequency.setValueAtTime(1174.66, now + 0.12);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.start(now);
        osc.stop(now + 0.23);
      } else if (kind === 'wrong') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(150, now + 0.12);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
        osc.start(now);
        osc.stop(now + 0.15);
      } else if (kind === 'win') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.08);
        osc.frequency.setValueAtTime(783.99, now + 0.16);
        osc.frequency.setValueAtTime(1046.5, now + 0.24);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
        osc.start(now);
        osc.stop(now + 0.43);
      }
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
    if (state.streakFreeze.count >= FREEZE_MAX) {
      return { ok: false, reason: 'max_reached' };
    }
    if ((Number(state.xp) || 0) < FREEZE_COST_XP) {
      return { ok: false, reason: 'not_enough_xp' };
    }
    state.xp -= FREEZE_COST_XP;
    state.streakFreeze.count += 1;
    safeSave();
    safeRefreshHeader();
    renderHubCard();
    return { ok: true, count: state.streakFreeze.count, xpLeft: state.xp };
  }

  // ==================== DATA POOL BUILDERS ====================
  function collectCollocationPairs() {
    const out = [];
    const matcher = window.VOCAB_COLLOCATION_MATCHER;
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
        { correct: 'make a decision', wrong: 'do a decision', explain: 'Luôn dùng "make a decision" (đưa ra quyết định).' },
        { correct: 'heavy traffic', wrong: 'strong traffic', explain: 'Kẹt xe nặng dùng tính từ "heavy traffic".' },
        { correct: 'pay attention to', wrong: 'give attention for', explain: 'Cụm cố định: "pay attention to".' },
        { correct: 'raise public awareness', wrong: 'rise public awareness', explain: 'Dùng ngoại động từ "raise" + tân ngữ.' }
      );
    }
    return out;
  }

  function collectParaphrasePairs() {
    const bank = Array.isArray(window.PARAPHRASE_BANK) ? window.PARAPHRASE_BANK : [];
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
            vi: item.vi || ''
          });
        }
      }
    });
    if (!out.length) {
      out.push(
        { cat: 'Xu hướng', q: 'increase sharply', p: 'surge markedly', fullP: 'surge markedly / soar', vi: 'Tăng mạnh đột biến' },
        { cat: 'Xu hướng', q: 'decrease rapidly', p: 'plummet', fullP: 'plummet / plunge', vi: 'Giảm lao dốc nhanh chóng' },
        { cat: 'Xu hướng', q: 'stay the same', p: 'remain stagnant', fullP: 'remain stagnant / plateau', vi: 'Giữ nguyên không đổi' },
        { cat: 'Tỷ lệ', q: 'the majority of', p: 'the lion’s share', fullP: 'the lion’s share / predominantly', vi: 'Phần lớn' }
      );
    }
    return out;
  }

  function buildDailySprintDeck() {
    const collocs = shuffle(collectCollocationPairs().filter(c => c.wrong));
    const paras = shuffle(collectParaphrasePairs());
    const deck = [];

    // 3 Swipe cards (Collocation True/False)
    for (let i = 0; i < Math.min(3, collocs.length); i++) {
      const c = collocs[i];
      const showCorrect = Math.random() >= 0.45;
      deck.push({
        type: 'swipe',
        tag: 'Collocation Swipe',
        prompt: showCorrect ? c.correct : c.wrong,
        isCorrect: showCorrect,
        answerText: c.correct,
        explain: c.explain
      });
    }

    // 2 Paraphrase quick-pick cards
    for (let i = 0; i < Math.min(2, paras.length); i++) {
      const target = paras[i];
      const distractors = shuffle(paras.filter(x => x.p !== target.p)).slice(0, 3).map(x => x.p);
      const options = shuffle([target.p, ...distractors]);
      deck.push({
        type: 'choice',
        tag: `Paraphrase · ${target.cat}`,
        prompt: target.q,
        vi: target.vi,
        correctOption: target.p,
        options,
        explain: `"${target.q}" ≈ ${target.fullP} (${target.vi})`
      });
    }
    return deck;
  }

  function buildSpeedrunQuestion(lastPrompt) {
    const collocs = collectCollocationPairs().filter(c => c.wrong);
    const paras = collectParaphrasePairs();
    const useColloc = collocs.length > 0 && Math.random() < 0.45;

    if (useColloc) {
      let item = collocs[Math.floor(Math.random() * collocs.length)];
      if (collocs.length > 1 && item.correct === lastPrompt) {
        item = collocs[(collocs.indexOf(item) + 1) % collocs.length];
      }
      const options = shuffle([item.correct, item.wrong]);
      return {
        kind: 'colloc',
        tag: 'Bắt lỗi Collocation',
        prompt: 'Chọn cụm chuẩn IELTS:',
        highlight: '',
        options,
        correctOption: item.correct,
        explain: item.explain
      };
    }

    let item = paras[Math.floor(Math.random() * paras.length)];
    if (paras.length > 1 && item.q === lastPrompt) {
      item = paras[(paras.indexOf(item) + 1) % paras.length];
    }
    const distractors = shuffle(paras.filter(x => x.p !== item.p)).slice(0, 2).map(x => x.p);
    const options = shuffle([item.p, ...distractors]);
    return {
      kind: 'para',
      tag: 'Paraphrase Blitz',
      prompt: item.q,
      highlight: item.vi,
      options,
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
  function getCurrentOverallBand(st) {
    const state = st || getState();
    if (!state) return 5.0;
    const b = state.currentBands || state.bands || {};
    const vals = ['L', 'R', 'W', 'S'].map(k => Number(b[k])).filter(v => !Number.isNaN(v) && v > 0);
    if (!vals.length) return 5.0;
    const avg = vals.reduce((a, c) => a + c, 0) / vals.length;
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

  // ==================== SHARE STORY 9:16 CANVAS ====================
  function renderStoryCanvas(canvas) {
    if (!canvas || typeof canvas.getContext !== 'function') return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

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
    const curBand = getCurrentOverallBand(state);
    const targetBand = getTargetOverallBand(state);
    const milestone = getLifeMilestone(curBand);
    const bestSpeedrun = (state.v95Stats && state.v95Stats.speedrunBestScore) || 0;

    // Background gradient
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, pack.storyGrad[0]);
    bg.addColorStop(0.55, pack.storyGrad[1]);
    bg.addColorStop(1, pack.storyGrad[2]);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Decorative ambient glows
    ctx.save();
    ctx.globalAlpha = 0.22;
    ctx.fillStyle = pack.storyAccent;
    ctx.beginPath();
    ctx.arc(W * 0.85, H * 0.16, 320, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(W * 0.15, H * 0.82, 280, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    function roundRect(x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }

    // Top pill header
    ctx.fillStyle = 'rgba(255,255,255,0.14)';
    roundRect(80, 120, W - 160, 86, 43);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 32px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`IELTS MASTERY STUDIO  •  ${today}`, W / 2, 174);

    // Hero Streak Block
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    roundRect(80, 270, W - 160, 440, 48);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = pack.storyAccent;
    ctx.font = '700 36px Inter, system-ui, sans-serif';
    ctx.fillText('STUDY STREAK HIỆN TẠI', W / 2, 360);

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 176px Inter, system-ui, sans-serif';
    ctx.fillText(`🔥 ${streak}`, W / 2, 540);

    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.font = '600 40px Inter, system-ui, sans-serif';
    ctx.fillText(streak > 0 ? 'ngày liên tiếp không bỏ cuộc' : 'Bắt đầu chuỗi ngày 1 ngay hôm nay!', W / 2, 640);

    // 2x2 Metrics Grid
    const cards = [
      { label: 'BAND MỤC TIÊU', value: `${curBand.toFixed(1)} → ${targetBand.toFixed(1)}`, sub: 'Lộ trình cá nhân' },
      { label: 'XP HÔM NAY', value: `+${todayXp} XP`, sub: `Tổng ${totalXp.toLocaleString('vi-VN')} XP` },
      { label: 'TỪ VỰNG ĐÃ THUỘC', value: `${vocabMastered}`, sub: 'Core & Academic SRS' },
      { label: 'SPEEDRUN 60s', value: bestSpeedrun > 0 ? `${bestSpeedrun} đ` : 'Sẵn sàng', sub: 'Kỷ lục tốc độ' }
    ];
    const cardW = (W - 160 - 36) / 2;
    const cardH = 260;
    cards.forEach((c, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = 80 + col * (cardW + 36);
      const y = 760 + row * (cardH + 36);
      ctx.fillStyle = 'rgba(15,23,42,0.34)';
      roundRect(x, y, cardW, cardH, 36);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.16)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.fillStyle = pack.storyAccent;
      ctx.font = '700 26px Inter, system-ui, sans-serif';
      ctx.fillText(c.label, x + 36, y + 66);

      ctx.fillStyle = '#ffffff';
      ctx.font = '800 62px Inter, system-ui, sans-serif';
      ctx.fillText(c.value, x + 36, y + 154);

      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      ctx.font = '500 28px Inter, system-ui, sans-serif';
      ctx.fillText(c.sub, x + 36, y + 216);
    });

    // Milestone Banner
    ctx.fillStyle = 'rgba(255,255,255,0.15)';
    roundRect(80, 1360, W - 160, 210, 40);
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.fillStyle = pack.storyAccent;
    ctx.font = '700 28px Inter, system-ui, sans-serif';
    ctx.fillText('CỘT MỐC HIỆN TẠI', W / 2, 1430);
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 46px Inter, system-ui, sans-serif';
    ctx.fillText(`${milestone.badge}  ${milestone.title}`, W / 2, 1510);

    // Footer tagline
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.font = '600 34px Inter, system-ui, sans-serif';
    ctx.fillText('Mỗi ngày 3 phút · Tích lũy lên Band thật', W / 2, 1720);
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.font = '500 28px Inter, system-ui, sans-serif';
    ctx.fillText(`#IELTSMasteryStudio  •  Theme: ${pack.name}`, W / 2, 1790);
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
  }

  function openModal(title, bodyHtml, onMount, onCleanup) {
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

    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeModal();
    };
    document.addEventListener('keydown', onKeyDown);

    _activeModalCleanup = () => {
      document.removeEventListener('keydown', onKeyDown);
      if (typeof onCleanup === 'function') onCleanup();
    };

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal();
    });
    const closeBtn = overlay.querySelector('#v95ModalCloseBtn');
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    const sfxBtn = overlay.querySelector('#v95SfxToggleBtn');
    if (sfxBtn) {
      sfxBtn.addEventListener('click', () => {
        const next = !isSfxEnabled();
        setSfxEnabled(next);
        sfxBtn.textContent = next ? '🔊' : '🔇';
        if (next) playSfx('correct');
      });
    }

    if (typeof onMount === 'function') {
      onMount(overlay.querySelector('#v95ModalBody'));
    }
  }

  // ==================== MODAL 1: DAILY SPRINT 3 PHÚT ====================
  function openDailySprintModal() {
    const deck = buildDailySprintDeck();
    let idx = 0;
    let correctCount = 0;
    let answered = false;

    openModal('⚡ Daily Sprint · 3 phút giữ Streak', '<div id="v95SprintStage"></div>', (body) => {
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
        document.removeEventListener('keydown', onKey);
        if (prevCleanup) prevCleanup();
      };

      function submitSwipe(userSaysCorrect) {
        if (answered) return;
        answered = true;
        const card = deck[idx];
        const ok = userSaysCorrect === card.isCorrect;
        if (ok) {
          correctCount++;
          playSfx('correct');
        } else {
          playSfx('wrong');
        }
        showFeedback(ok, card.explain, card.answerText);
      }

      function submitChoice(chosen) {
        if (answered) return;
        answered = true;
        const card = deck[idx];
        const ok = chosen === card.correctOption;
        if (ok) {
          correctCount++;
          playSfx('correct');
        } else {
          playSfx('wrong');
        }
        showFeedback(ok, card.explain, card.correctOption);
      }

      function showFeedback(ok, explain, answerText) {
        const fb = stage.querySelector('#v95SprintFeedback');
        if (!fb) return;
        fb.className = `v95-feedback ${ok ? 'is-ok' : 'is-bad'}`;
        fb.innerHTML =
          `<div class="v95-feedback-head">${ok ? '✅ Chuẩn xác!' : `❌ Chưa đúng · Đáp án chuẩn: <strong>${escapeHtml(answerText)}</strong>`}</div>` +
          `<div class="v95-feedback-body">${escapeHtml(explain)}</div>` +
          `<button type="button" id="v95SprintNextBtn" class="v95-btn-primary v95-mt-3">${idx + 1 < deck.length ? 'Câu tiếp theo →' : 'Hoàn thành & Nhận XP 🎉'}</button>`;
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
            `<h4 class="v95-summary-title">Xong Daily Sprint hôm nay!</h4>` +
            `<p class="v95-summary-sub">Bạn đúng <strong>${correctCount}/${deck.length}</strong> câu · Nhận <strong>+${xpEarned} XP</strong> và đã bảo toàn Streak 🔥</p>` +
            '<div class="v95-summary-actions">' +
              '<button type="button" id="v95SprintShareBtn" class="v95-btn-primary">📸 Chia sẻ Story 9:16</button>' +
              '<button type="button" id="v95SprintSpeedBtn" class="v95-btn-secondary">🔥 Chơi tiếp Speedrun 60s</button>' +
              '<button type="button" id="v95SprintDoneBtn" class="v95-btn-ghost">Về Dashboard</button>' +
            '</div>' +
          '</div>';
        stage.querySelector('#v95SprintShareBtn').addEventListener('click', openShareStoryModal);
        stage.querySelector('#v95SprintSpeedBtn').addEventListener('click', openSpeedrunModal);
        stage.querySelector('#v95SprintDoneBtn').addEventListener('click', closeModal);
      }

      function renderCard() {
        const card = deck[idx];
        const pct = Math.round(((idx) / deck.length) * 100);
        let content = '';
        if (card.type === 'swipe') {
          content =
            '<div id="v95SwipeBox" class="v95-swipe-card">' +
              `<span class="v95-chip">${escapeHtml(card.tag)}</span>` +
              `<div class="v95-swipe-phrase">"${escapeHtml(card.prompt)}"</div>` +
              '<p class="v95-swipe-hint">Vuốt trái (Bẫy sai) · Vuốt phải (Chuẩn IELTS) hoặc bấm nút bên dưới</p>' +
            '</div>' +
            '<div class="v95-swipe-actions">' +
              '<button type="button" id="v95SwipeNo" class="v95-btn-danger">← ❌ Bẫy sai</button>' +
              '<button type="button" id="v95SwipeYes" class="v95-btn-success">✅ Chuẩn IELTS →</button>' +
            '</div>';
        } else {
          content =
            '<div class="v95-choice-card">' +
              `<span class="v95-chip">${escapeHtml(card.tag)}</span>` +
              `<div class="v95-choice-prompt">Tìm Paraphrase Band 7.5+ cho: <strong>"${escapeHtml(card.prompt)}"</strong></div>` +
              (card.vi ? `<div class="v95-choice-vi">${escapeHtml(card.vi)}</div>` : '') +
              '<div class="v95-choice-grid">' +
                card.options.map((opt, oi) =>
                  `<button type="button" class="v95-choice-btn" data-opt="${escapeHtml(opt)}"><span class="v95-choice-idx">${oi + 1}</span><span>${escapeHtml(opt)}</span></button>`
                ).join('') +
              '</div>' +
            '</div>';
        }

        stage.innerHTML =
          '<div class="v95-progress-row">' +
            `<span class="v95-progress-label">Câu ${idx + 1} / ${deck.length}</span>` +
            `<span class="v95-progress-score">Đúng: ${correctCount}</span>` +
          '</div>' +
          `<div class="v95-progress-track"><div class="v95-progress-fill" style="width:${pct}%"></div></div>` +
          content +
          '<div id="v95SprintFeedback"></div>';

        if (card.type === 'swipe') {
          stage.querySelector('#v95SwipeNo').addEventListener('click', () => submitSwipe(false));
          stage.querySelector('#v95SwipeYes').addEventListener('click', () => submitSwipe(true));

          // Touch / pointer swipe support
          const box = stage.querySelector('#v95SwipeBox');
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
              const clamped = Math.max(-110, Math.min(110, dx));
              box.style.transform = `translateX(${clamped}px) rotate(${(clamped / 16).toFixed(1)}deg)`;
              box.style.borderColor = clamped > 25 ? '#16a34a' : (clamped < -25 ? '#dc2626' : '');
            }
          }, { passive: true });
          box.addEventListener('touchend', (e) => {
            box.style.transition = 'transform .18s ease, border-color .18s ease';
            box.style.transform = '';
            box.style.borderColor = '';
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

  // ==================== MODAL 2: SPEEDRUN 60 GIÂY ====================
  function openSpeedrunModal() {
    let timeLeft = 60;
    let score = 0;
    let combo = 0;
    let bestCombo = 0;
    let correct = 0;
    let total = 0;
    let timerId = null;
    let lastPrompt = '';
    let finished = false;

    function getMultiplier(c) {
      if (c >= 10) return 5;
      if (c >= 6) return 3;
      if (c >= 3) return 2;
      return 1;
    }

    openModal('🔥 Speedrun 60 giây · Paraphrase & Collocation', '<div id="v95SpeedStage"></div>', (body) => {
      const stage = body.querySelector('#v95SpeedStage');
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
        if (timerId) {
          clearInterval(timerId);
          timerId = null;
        }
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
        stage.querySelector('#v95SpeedReplayBtn').addEventListener('click', openSpeedrunModal);
        stage.querySelector('#v95SpeedShareBtn').addEventListener('click', openShareStoryModal);
      }

      function renderQuestion() {
        if (finished) return;
        const q = buildSpeedrunQuestion(lastPrompt);
        lastPrompt = q.prompt;
        const mult = getMultiplier(combo);

        stage.innerHTML =
          '<div class="v95-speed-hud">' +
            `<div class="v95-hud-pill ${timeLeft <= 10 ? 'is-urgent' : ''}">⏱ <span id="v95SpeedClock">${timeLeft}</span>s</div>` +
            `<div class="v95-hud-pill">⭐ <strong>${score}</strong> đ</div>` +
            `<div class="v95-hud-pill ${mult > 1 ? 'is-combo' : ''}">🔥 Combo ${combo} (x${mult})</div>` +
          '</div>' +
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
              const pts = 10 * getMultiplier(combo);
              score += pts;
              playSfx(combo >= 3 ? 'combo' : 'correct');
              renderQuestion();
            } else {
              combo = 0;
              playSfx('wrong');
              const fl = stage.querySelector('#v95SpeedFlash');
              if (fl) fl.textContent = `❌ Đáp án đúng: ${q.correctOption}`;
              btn.classList.add('is-wrong');
              setTimeout(() => { if (!finished) renderQuestion(); }, 320);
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
        if (timeLeft <= 0) finishRun();
      }, 1000);

      renderQuestion();
    }, () => {
      if (timerId) clearInterval(timerId);
    });
  }


  // ==================== BOSS FIGHT SỔ LỖI SAI ====================
  function buildBossFightDeck(st) {
    const state = ensureGenZState(st);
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
      const traps = shuffle(collectCollocationPairs().filter(c => c.wrong));
      for (let i = 0; i < traps.length && deck.length < 5; i++) {
        const t = traps[i];
        deck.push({
          errorId: null,
          tag: 'Bẫy phổ biến Band 6.0 → 7.5',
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
            `<div class="v95-summary-emoji">${won ? '🏆' : '⚔️'}</div>` +
            `<h4 class="v95-summary-title">${won ? 'ĐÃ HẠ GỤC BOSS LỖI SAI!' : 'Boss vẫn còn ' + bossHp + '% HP'}</h4>` +
            `<p class="v95-summary-sub">Trúng <strong>${hits}/${deck.length}</strong> đòn${resolvedIds.length ? ` · Đã xóa sạch <strong>${resolvedIds.length}</strong> lỗi trong Sổ lỗi` : ''} · Nhận <strong>+${xpGain} XP</strong></p>` +
            '<div class="v95-summary-actions">' +
              '<button type="button" id="v95BossRetryBtn" class="v95-btn-primary">⚔️ Đánh tiếp trận mới</button>' +
              '<button type="button" id="v95BossShareBtn" class="v95-btn-secondary">📸 Chia sẻ Story 9:16</button>' +
            '</div>' +
          '</div>';
        stage.querySelector('#v95BossRetryBtn').addEventListener('click', openBossFightModal);
        stage.querySelector('#v95BossShareBtn').addEventListener('click', openShareStoryModal);
      }

      function renderTurn() {
        const q = deck[idx];
        if (!q) { renderFinish(); return; }
        stage.innerHTML =
          '<div class="v95-boss-bar-wrap">' +
            '<div class="v95-progress-row"><span>👾 BOSS LỖI SAI</span><span>HP: ' + Math.max(0, bossHp) + '%</span></div>' +
            `<div class="v95-progress-track"><div class="v95-boss-hp-fill" style="width:${Math.max(0, bossHp)}%"></div></div>` +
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
              playSfx('combo');
            } else {
              playSfx('wrong');
            }
            const fb = stage.querySelector('#v95BossFb');
            fb.className = `v95-feedback ${ok ? 'is-ok' : 'is-bad'}`;
            fb.innerHTML =
              `<div class="v95-feedback-head">${ok ? `💥 Trúng chí mạng! Boss mất ${dmgPerHit}% HP` : `🛡️ Boss né được! Đáp án chuẩn: <strong>${escapeHtml(q.correctOption)}</strong>`}</div>` +
              `<div class="v95-feedback-body">${escapeHtml(q.explain)}</div>` +
              `<button type="button" id="v95BossNextBtn" class="v95-btn-primary v95-mt-3">${idx + 1 < deck.length ? 'Đòn tiếp theo →' : 'Xem kết quả 🏆'}</button>`;
            fb.querySelector('#v95BossNextBtn').addEventListener('click', () => {
              idx++;
              if (idx >= deck.length || bossHp <= 0) renderFinish();
              else renderTurn();
            });
          });
        });
      }
      renderTurn();
    });
  }

  // ==================== MODAL 3: STREAK FREEZE SHOP ====================
  function openStreakFreezeModal() {
    function renderBody(body) {
      const state = ensureGenZState();
      const freezeCount = state ? state.streakFreeze.count : 1;
    const openErrCount = (state && Array.isArray(state.errorLog)) ? state.errorLog.filter(e => e && !e.resolved).length : 0;
      const usedDates = state ? state.streakFreeze.usedDates : [];
      const xp = state ? (Number(state.xp) || 0) : 0;
      const canBuy = freezeCount < FREEZE_MAX && xp >= FREEZE_COST_XP;

      body.innerHTML =
        '<div class="v95-freeze-box">' +
          '<div class="v95-freeze-hero">' +
            `<div class="v95-freeze-count">❄️ x${freezeCount}</div>` +
            `<div class="v95-freeze-sub">Tối đa ${FREEZE_MAX} Bùa giữ chuỗi cùng lúc · Tự động kích hoạt nếu bạn bận quên học 1 ngày</div>` +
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
            playSfx('combo');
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

  // ==================== MODAL 4: SHARE STORY 9:16 ====================
  function openShareStoryModal() {
    openModal('📸 Thẻ Study Recap · Chuẩn Story 9:16',
      '<div class="v95-story-wrap">' +
        '<canvas id="v95StoryCanvas" class="v95-story-preview"></canvas>' +
        '<div class="v95-story-actions">' +
          '<button type="button" id="v95StoryDownloadBtn" class="v95-btn-primary">⬇️ Tải ảnh PNG (1080×1920)</button>' +
          '<button type="button" id="v95StoryNativeShareBtn" class="v95-btn-secondary">📤 Chia sẻ ngay</button>' +
        '</div>' +
      '</div>',
      (body) => {
        const canvas = body.querySelector('#v95StoryCanvas');
        renderStoryCanvas(canvas);

        body.querySelector('#v95StoryDownloadBtn').addEventListener('click', () => {
          try {
            const url = canvas.toDataURL('image/png');
            const a = document.createElement('a');
            a.href = url;
            a.download = `ielts-story-${getLocalDateStr()}.png`;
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
          playSfx('correct');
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

    sec.innerHTML =
      '<div class="v95-hub-top">' +
        '<div class="v95-hub-title-wrap">' +
          `<span class="v95-hub-milestone">${milestone.badge} ${escapeHtml(milestone.title)}</span>` +
          `<span class="v95-hub-next">→ ${escapeHtml(milestone.nextLabel)}</span>` +
        '</div>' +
        '<div class="v95-hub-pills">' +
          `<button type="button" id="v95OpenBossBtn" class="v95-pill-btn" title="Diệt Boss Sổ lỗi sai">👾 Boss${openErrCount > 0 ? ' (' + openErrCount + ')' : ''}</button>` +
          `<button type="button" id="v95OpenFreezeBtn" class="v95-pill-btn" title="Bùa giữ chuỗi & Nhắc học">❄️ x${freezeCount}</button>` +
          `<button type="button" id="v95OpenStoryBtn" class="v95-pill-btn" title="Xuất ảnh Story 9:16">📸 Story</button>` +
          `<button type="button" id="v95OpenThemeBtn" class="v95-pill-btn" title="Đổi bộ giao diện">${pack.emoji} Theme</button>` +
        '</div>' +
      '</div>' +
      '<div class="v95-hub-actions">' +
        `<button type="button" id="v95StartSprintBtn" class="v95-action-card is-primary">` +
          `<div class="v95-action-head"><span>⚡ Daily Sprint 3 phút</span><span class="v95-action-tag">${sprintDone ? '✅ Đã xong' : '+30 XP'}</span></div>` +
          '<div class="v95-action-desc">5 thẻ nhanh: Vuốt Collocation + Paraphrase giữ Streak</div>' +
        '</button>' +
        '<button type="button" id="v95StartSpeedBtn" class="v95-action-card is-accent">' +
          `<div class="v95-action-head"><span>🔥 Speedrun 60 giây</span><span class="v95-action-tag">${bestSpeed > 0 ? `Best: ${bestSpeed}đ` : 'Combo x5'}</span></div>` +
          '<div class="v95-action-desc">Đua tốc độ Paraphrase & Bắt lỗi Collocation</div>' +
        '</button>' +
      '</div>';

    sec.querySelector('#v95StartSprintBtn').addEventListener('click', openDailySprintModal);
    sec.querySelector('#v95StartSpeedBtn').addEventListener('click', openSpeedrunModal);
    sec.querySelector('#v95OpenBossBtn').addEventListener('click', openBossFightModal);
    sec.querySelector('#v95OpenFreezeBtn').addEventListener('click', openStreakFreezeModal);
    sec.querySelector('#v95OpenStoryBtn').addEventListener('click', openShareStoryModal);
    sec.querySelector('#v95OpenThemeBtn').addEventListener('click', openThemePickerModal);
  }

  // ==================== NON-DESTRUCTIVE MICROCOPY POLISH ====================
  function applyGenZMicrocopy() {
    if (typeof document === 'undefined') return;
    // Respect English academic mode if active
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
    // Re-ensure hub after roadmap-today-v82 finishes rendering #v79TodayStack
    setTimeout(renderHubCard, 450);
    setTimeout(applyGenZMicrocopy, 800);
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', boot);
    } else {
      boot();
    }
  }

  window.IeltsGenZEngagementV95 = {
    version: '95.0',
    THEME_PACKS,
    LIFE_MILESTONES,
    applyStreakFreezeIfNeeded,
    buyStreakFreeze,
    buildDailySprintDeck,
    buildSpeedrunQuestion,
    isThemeUnlocked,
    unlockThemeWithXp,
    applyThemePack,
    buildDailyReminderIcs,
    renderHubCard,
    openDailySprintModal,
    openSpeedrunModal,
    openStreakFreezeModal,
    openShareStoryModal,
    openThemePickerModal,
    buildBossFightDeck,
    openBossFightModal,
    openModal,
    closeModal,
    touchStreakAndAwardXp
  };
})();
