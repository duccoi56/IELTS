/**
 * IELTS Mastery Studio v124.0 — Pomodoro Pro (Single Source of Truth)
 * Syncs Header + Focus Room Modal + document.title + 1-Tap Zen Fullscreen Mode
 * Auto Work/Break cycles · IELTS Exam Presets (20/40/60) · Skill Tags · 7-Day History · Auto-Flow Music
 */
(function initPomodoroProV124() {
  'use strict';

  if (window.IeltsPomodoroProV124) return;

  const STORAGE_KEY = 'ielts_pomo_pro_v124';
  const BASE_TITLE = document.title || 'IELTS Mastery Studio';

  const PRESETS = [
    { id: 'classic_25', label: '25/5 Cổ điển',  short: '25/5',  work: 25, shortBreak: 5,  longBreak: 15, autoCycle: true },
    { id: 'deep_50',    label: '50/10 Deep',    short: '50/10', work: 50, shortBreak: 10, longBreak: 20, autoCycle: true },
    { id: 'ielts_20',   label: '20p Reading/T1',short: '20p',   work: 20, shortBreak: 5,  longBreak: 10, autoCycle: false },
    { id: 'ielts_40',   label: '40p Task 2',    short: '40p',   work: 40, shortBreak: 8,  longBreak: 15, autoCycle: false },
    { id: 'ielts_60',   label: '60p Full Test', short: '60p',   work: 60, shortBreak: 10, longBreak: 20, autoCycle: false }
  ];

  const SKILLS = [
    { id: 'vocab',     icon: '📚', label: 'Từ vựng' },
    { id: 'reading',   icon: '📖', label: 'Reading' },
    { id: 'listening', icon: '🎧', label: 'Listening' },
    { id: 'writing',   icon: '✍️', label: 'Writing' },
    { id: 'speaking',  icon: '🗣️', label: 'Speaking' },
    { id: 'mock',      icon: '📝', label: 'Thi thử' }
  ];

  function escapeHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function todayKey(offsetDays) {
    const d = new Date();
    if (offsetDays) d.setDate(d.getDate() + offsetDays);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function loadSaved() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return {};
  }

  const saved = loadSaved();
  const initPreset = PRESETS.find(p => p.id === saved.presetId) || PRESETS[0];

  const state = {
    presetId: initPreset.id,
    workMins: initPreset.work,
    shortBreakMins: initPreset.shortBreak,
    longBreakMins: initPreset.longBreak,
    autoCycle: saved.autoCycle !== false,
    autoFlowMusic: saved.autoFlowMusic !== false,
    skillId: saved.skillId || 'reading',
    sessionGoal: typeof saved.sessionGoal === 'string' ? saved.sessionGoal.slice(0, 90) : '',
    dailyTargetMins: [30, 60, 90, 120].includes(Number(saved.dailyTargetMins)) ? Number(saved.dailyTargetMins) : 60,
    notifyEnabled: Boolean(saved.notifyEnabled),
    phase: 'work', // 'work' | 'short_break' | 'long_break'
    cycleCount: 1, // 1..4
    totalSec: initPreset.work * 60,
    remainingSec: initPreset.work * 60,
    running: false,
    endAt: 0,
    tickId: null,
    history: Array.isArray(saved.history) ? saved.history.slice(-120) : [] // [{date, mins, skill, ts}]
  };

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        presetId: state.presetId,
        autoCycle: state.autoCycle,
        autoFlowMusic: state.autoFlowMusic,
        skillId: state.skillId,
        sessionGoal: state.sessionGoal,
        dailyTargetMins: state.dailyTargetMins,
        notifyEnabled: state.notifyEnabled,
        history: state.history.slice(-120)
      }));
    } catch (_) {}
  }

  function fmt(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function getSkillObj() {
    return SKILLS.find(s => s.id === state.skillId) || SKILLS[1];
  }

  function getPhaseLabel() {
    if (state.phase === 'short_break') return `☕ Nghỉ ngắn · ${state.shortBreakMins}p`;
    if (state.phase === 'long_break') return `🌿 Nghỉ dài · ${state.longBreakMins}p`;
    const sk = getSkillObj();
    return `${sk.icon} ${sk.label} · Phiên ${state.cycleCount}/4`;
  }

  // ==================== SOFT TIBETAN BOWL / WOODEN CHIME ====================
  function playZenChime(isBreakEnd) {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const ctx = (window.IeltsPhase1V113 && typeof window.IeltsPhase1V113.getAudioCtx === 'function')
        ? window.IeltsPhase1V113.getAudioCtx()
        : new Ctx();
      if (!ctx) return;
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});

      const now = ctx.currentTime + 0.02;
      const freqs = isBreakEnd ? [523.25, 659.25, 783.99] : [432, 648, 864];
      freqs.forEach((f, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now + i * 0.14);
        g.gain.setValueAtTime(0.0005, now + i * 0.14);
        g.gain.linearRampToValueAtTime(0.11 / (i + 1), now + i * 0.14 + 0.04);
        g.gain.exponentialRampToValueAtTime(0.0005, now + i * 0.14 + 2.2);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(now + i * 0.14);
        osc.stop(now + i * 0.14 + 2.3);
      });
    } catch (_) {}
  }

  // ==================== CORE TIMER ENGINE (DRIFT-FREE) ====================
  function start() {
    if (state.running) return;
    if (state.remainingSec <= 0) state.remainingSec = state.totalSec;
    state.running = true;
    state.endAt = Date.now() + state.remainingSec * 1000;

    if (state.autoFlowMusic && window.IeltsFocusStudioV123) {
      if (state.phase === 'work' && typeof window.IeltsFocusStudioV123.resumeIfPausedForPomodoro === 'function') {
        window.IeltsFocusStudioV123.resumeIfPausedForPomodoro();
      }
    }

    clearInterval(state.tickId);
    state.tickId = setInterval(onTick, 250);
    syncAllDisplays();
  }

  function pause() {
    if (!state.running) return;
    state.remainingSec = Math.max(0, Math.ceil((state.endAt - Date.now()) / 1000));
    state.running = false;
    clearInterval(state.tickId);
    state.tickId = null;
    syncAllDisplays();
  }

  function toggle() {
    if (state.running) pause();
    else start();
  }

  function reset() {
    state.running = false;
    clearInterval(state.tickId);
    state.tickId = null;
    state.phase = 'work';
    state.totalSec = state.workMins * 60;
    state.remainingSec = state.totalSec;
    syncAllDisplays();
  }

  function extendMinutes(mins) {
    const addSec = Math.max(1, mins || 5) * 60;
    state.totalSec += addSec;
    state.remainingSec += addSec;
    if (state.running) state.endAt += addSec * 1000;
    syncAllDisplays();
    if (typeof window.showToast === 'function') window.showToast(`⏱️ Đã gia hạn thêm +${mins || 5} phút`);
  }

  function selectPreset(presetId) {
    const p = PRESETS.find(x => x.id === presetId);
    if (!p) return;
    state.presetId = p.id;
    state.workMins = p.work;
    state.shortBreakMins = p.shortBreak;
    state.longBreakMins = p.longBreak;
    state.autoCycle = Boolean(p.autoCycle);
    state.phase = 'work';
    state.running = false;
    clearInterval(state.tickId);
    state.tickId = null;
    state.totalSec = p.work * 60;
    state.remainingSec = state.totalSec;
    persist();
    syncAllDisplays();
  }

  function setSkill(skillId) {
    if (!SKILLS.some(s => s.id === skillId)) return;
    state.skillId = skillId;
    persist();
    syncAllDisplays();
  }

  function setSessionGoal(text) {
    state.sessionGoal = String(text || '').trim().slice(0, 90);
    persist();
    syncAllDisplays();
  }

  function setDailyTarget(mins) {
    const allowed = [30, 60, 90, 120];
    const next = allowed.includes(Number(mins)) ? Number(mins) : allowed[(allowed.indexOf(state.dailyTargetMins) + 1) % allowed.length];
    state.dailyTargetMins = next;
    persist();
    render7DayChart(true);
    syncAllDisplays();
  }

  async function toggleNotifications() {
    if (typeof Notification === 'undefined') {
      if (typeof window.showToast === 'function') window.showToast('ℹ️ Trình duyệt này không hỗ trợ thông báo nền (Web Notifications).');
      return false;
    }
    if (state.notifyEnabled) {
      state.notifyEnabled = false;
      persist();
      syncAllDisplays();
      if (typeof window.showToast === 'function') window.showToast('🔕 Đã tắt thông báo trình duyệt cho Pomodoro.');
      return false;
    }
    let perm = Notification.permission;
    if (perm === 'default') {
      try { perm = await Notification.requestPermission(); } catch (_) { perm = 'denied'; }
    }
    if (perm === 'granted') {
      state.notifyEnabled = true;
      persist();
      syncAllDisplays();
      if (typeof window.showToast === 'function') window.showToast('🔔 Đã bật thông báo trình duyệt khi hết phiên Focus!');
      return true;
    }
    state.notifyEnabled = false;
    persist();
    syncAllDisplays();
    if (typeof window.showToast === 'function') window.showToast('⚠️ Bạn đã chặn quyền thông báo — hãy bật lại trong cài đặt trình duyệt.');
    return false;
  }

  function sendPhaseNotification(title, body) {
    if (!state.notifyEnabled || typeof Notification === 'undefined' || Notification.permission !== 'granted') return;
    try {
      const n = new Notification(title, { body, tag: 'ielts-pomo-v125', silent: false });
      n.onclick = () => { try { window.focus(); n.close(); } catch (_) {} };
    } catch (_) {}
  }

  function skipBreak() {
    if (state.phase === 'work') return;
    state.phase = 'work';
    state.totalSec = state.workMins * 60;
    state.remainingSec = state.totalSec;
    state.running = false;
    clearInterval(state.tickId);
    state.tickId = null;
    syncAllDisplays();
  }

  function completeCurrentPhase() {
    state.running = false;
    clearInterval(state.tickId);
    state.tickId = null;

    if (state.phase === 'work') {
      const earnedMins = Math.max(1, Math.round(state.totalSec / 60));
      const sk = getSkillObj();
      state.history.push({ date: todayKey(0), mins: earnedMins, skill: sk.id, goal: state.sessionGoal || '', ts: Date.now() });
      persist();

      // Credit XP & daily streak safely via GenZ Engagement engine or fallback
      try {
        if (window.IeltsGenZEngagementV95 && typeof window.IeltsGenZEngagementV95.touchStreakAndAwardXp === 'function') {
          window.IeltsGenZEngagementV95.touchStreakAndAwardXp(earnedMins, `⏱️ Focus ${earnedMins}p ${sk.label}`);
        } else if (window.appState) {
          window.appState.xp = (Number(window.appState.xp) || 0) + earnedMins;
          if (typeof window.saveState === 'function') window.saveState();
        }
        if (typeof window.updateHeaderAndKPIs === 'function') window.updateHeaderAndKPIs();
      } catch (_) {}

      playZenChime(false);
      const goalNote = state.sessionGoal ? ` · 🎯 ${state.sessionGoal}` : '';
      if (typeof window.showToast === 'function') {
        window.showToast(`🎉 Hoàn thành ${earnedMins}p ${sk.label}${goalNote}! +${earnedMins} XP · Nghỉ ngơi nhẹ nhé.`);
      }
      sendPhaseNotification(`🎉 Xong phiên ${earnedMins}p ${sk.label}!`, `+${earnedMins} XP${goalNote}. Đã đến giờ nghỉ ngơi.`);

      // Pause focus music on break if Auto-Flow is ON
      if (state.autoFlowMusic && window.IeltsFocusStudioV123 && typeof window.IeltsFocusStudioV123.pauseIfPlayingForPomodoro === 'function') {
        window.IeltsFocusStudioV123.pauseIfPlayingForPomodoro();
      }

      // Transition to break phase
      if (state.cycleCount >= 4) {
        state.phase = 'long_break';
        state.cycleCount = 1;
        state.totalSec = state.longBreakMins * 60;
      } else {
        state.phase = 'short_break';
        state.cycleCount += 1;
        state.totalSec = state.shortBreakMins * 60;
      }
      state.remainingSec = state.totalSec;
      syncAllDisplays();

      if (state.autoCycle) {
        setTimeout(() => start(), 1200);
      }
    } else {
      playZenChime(true);
      if (typeof window.showToast === 'function') {
        window.showToast('🔔 Hết giờ nghỉ! Sẵn sàng cho phiên Focus tiếp theo.');
      }
      sendPhaseNotification('🔔 Hết giờ nghỉ Pomodoro!', state.sessionGoal ? `Quay lại mục tiêu: ${state.sessionGoal}` : 'Sẵn sàng cho phiên Focus tiếp theo.');
      state.phase = 'work';
      state.totalSec = state.workMins * 60;
      state.remainingSec = state.totalSec;
      syncAllDisplays();
    }
  }

  function onTick() {
    if (!state.running) return;
    const left = Math.ceil((state.endAt - Date.now()) / 1000);
    if (left <= 0) {
      state.remainingSec = 0;
      syncAllDisplays();
      completeCurrentPhase();
      return;
    }
    if (left !== state.remainingSec) {
      state.remainingSec = left;
      syncAllDisplays();
    }
  }

  // ==================== 7-DAY STATS HELPER ====================
  function get7DayStats() {
    const days = [];
    let totalWeek = 0;
    let todayMins = 0;
    const dayNames = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
    for (let i = -6; i <= 0; i++) {
      const k = todayKey(i);
      const d = new Date();
      d.setDate(d.getDate() + i);
      const mins = state.history.filter(h => h.date === k).reduce((sum, h) => sum + (h.mins || 0), 0);
      totalWeek += mins;
      if (i === 0) todayMins = mins;
      days.push({ key: k, label: i === 0 ? 'Nay' : dayNames[d.getDay()], mins });
    }
    const maxMins = Math.max(25, ...days.map(x => x.mins));
    return { days, totalWeek, todayMins, maxMins };
  }


  // ==================== FLOATING TRANSLUCENT BOTTOM-CORNER POMODORO DOCK ====================
  let floatMinimized = (typeof window !== 'undefined' && window.innerWidth <= 768);
  let floatOnLeft = false;
  try { floatOnLeft = localStorage.getItem('ielts_pomo_float_side') === 'left'; } catch (_) {}

  function mountFloatingPomoDock() {
    if (document.getElementById('v124FloatPomoDock')) return;
    // Remove legacy v96 floating badge if present so there is never a duplicate
    const oldV96 = document.getElementById('v96FocusFloatPill');
    if (oldV96) oldV96.remove();

    const audioPlaying = Boolean(window.IeltsFocusStudioV123 && typeof window.IeltsFocusStudioV123.isPlaying === 'function' && window.IeltsFocusStudioV123.isPlaying());
    const dock = document.createElement('div');
    dock.id = 'v124FloatPomoDock';
    dock.className = 'v124-float-pomo' + (floatOnLeft ? ' is-left' : '') + (floatMinimized ? ' is-minimized' : '');
    dock.setAttribute('role', 'region');
    dock.setAttribute('aria-label', 'Pomodoro nổi góc dưới');
    dock.innerHTML = `
      <button type="button" id="v124FloatOpenBtn" class="v124-fp-main" title="Mở Focus Room & Pomodoro Pro">
        <span class="v124-fp-ring-wrap" aria-hidden="true">
          <svg viewBox="0 0 28 28" width="24" height="24">
            <circle class="v124-fp-ring-bg" cx="14" cy="14" r="11" />
            <circle id="v124FloatRingArc" class="v124-fp-ring-arc" cx="14" cy="14" r="11" stroke-dasharray="69.1" stroke-dashoffset="0" />
          </svg>
          <span id="v124FloatSkillIco" class="v124-fp-ico">${getSkillObj().icon}</span>
        </span>
        <span id="v124FloatTime" class="v124-fp-time">${fmt(state.remainingSec)}</span>
      </button>
      <div class="v124-fp-actions">
        <button type="button" id="v124FloatToggleBtn" class="v124-fp-btn" title="Bắt đầu / Tạm dừng Pomodoro">${state.running ? '⏸' : '▶'}</button>
        <button type="button" id="v124FloatAudioBtn" class="v124-fp-btn v124-fp-audio ${audioPlaying ? 'is-playing' : ''}" title="Bật / Tắt nhanh nhạc nền Focus">🎧</button>
        <button type="button" id="v124FloatZenBtn" class="v124-fp-btn" title="Chế độ Zen toàn màn hình">🌌</button>
        <button type="button" id="v124FloatSideBtn" class="v124-fp-btn" title="Đổi góc trái / phải">⇄</button>
        <button type="button" id="v124FloatMinBtn" class="v124-fp-btn v124-fp-min" title="Thu gọn / Mở rộng">−</button>
      </div>
    `;
    document.body.appendChild(dock);

    dock.querySelector('#v124FloatOpenBtn').addEventListener('click', () => {
      if (floatMinimized) {
        floatMinimized = false;
        dock.classList.remove('is-minimized');
        return;
      }
      if (window.IeltsGenZRoleplayV96 && typeof window.IeltsGenZRoleplayV96.openFocusRoomModal === 'function') {
        window.IeltsGenZRoleplayV96.openFocusRoomModal();
      }
    });
    dock.querySelector('#v124FloatToggleBtn').addEventListener('click', (e) => {
      e.stopPropagation();
      toggle();
    });
    dock.querySelector('#v124FloatAudioBtn').addEventListener('click', (e) => {
      e.stopPropagation();
      if (window.IeltsFocusStudioV123 && typeof window.IeltsFocusStudioV123.toggleQuickPlayPause === 'function') {
        window.IeltsFocusStudioV123.toggleQuickPlayPause();
      }
    });
    dock.querySelector('#v124FloatZenBtn').addEventListener('click', (e) => {
      e.stopPropagation();
      openZenMode();
    });
    dock.querySelector('#v124FloatSideBtn').addEventListener('click', (e) => {
      e.stopPropagation();
      floatOnLeft = !floatOnLeft;
      dock.classList.toggle('is-left', floatOnLeft);
      try { localStorage.setItem('ielts_pomo_float_side', floatOnLeft ? 'left' : 'right'); } catch (_) {}
    });
    dock.querySelector('#v124FloatMinBtn').addEventListener('click', (e) => {
      e.stopPropagation();
      floatMinimized = !floatMinimized;
      dock.classList.toggle('is-minimized', floatMinimized);
    });
  }

  // ==================== HEADER POMODORO SYNC ====================
  function bindHeaderPomodoro() {
    const toggleBtn = document.getElementById('pomoToggleBtn');
    const resetBtn = document.getElementById('pomoResetBtn');
    if (toggleBtn && !toggleBtn.dataset.v124Bound) {
      const cloneT = toggleBtn.cloneNode(true);
      cloneT.dataset.v124Bound = '1';
      toggleBtn.parentNode.replaceChild(cloneT, toggleBtn);
      cloneT.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); toggle(); });
    }
    if (resetBtn && !resetBtn.dataset.v124Bound) {
      const cloneR = resetBtn.cloneNode(true);
      cloneR.dataset.v124Bound = '1';
      resetBtn.parentNode.replaceChild(cloneR, resetBtn);
      cloneR.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); reset(); });
    }
    syncAllDisplays();
  }

  // ==================== FOCUS ROOM MODAL POMODORO PRO CARD ====================
  function upgradeModalPomodoro(modalEl) {
    if (!modalEl || modalEl.querySelector('#v124PomoProCard')) return;
    const oldTimerCard = modalEl.querySelector('.v96-focus-clock-box');
    if (!oldTimerCard) return;

    oldTimerCard.style.display = 'none';

    const card = document.createElement('div');
    card.id = 'v124PomoProCard';
    card.className = 'v124-pomo-card';
    card.innerHTML = `
      <div class="v124-pomo-top">
        <span class="v124-phase-pill" id="v124ModalPhasePill">${getPhaseLabel()}</span>
        <div class="v124-pomo-top-acts">
          <label class="v124-autoflow-chk" title="Tự động chuyển sang giờ nghỉ sau khi hoàn thành phiên">
            <input type="checkbox" id="v124AutoCycleChk" ${state.autoCycle ? 'checked' : ''} />
            <span>🔄 Tự chuyển pha</span>
          </label>
          <label class="v124-autoflow-chk" title="Tự bật nhạc khi học, tạm dừng khi nghỉ">
            <input type="checkbox" id="v124AutoFlowChk" ${state.autoFlowMusic ? 'checked' : ''} />
            <span>🔗 Auto-Flow Nhạc</span>
          </label>
          <button type="button" id="v125NotifyBtn" class="v125-notify-btn ${state.notifyEnabled ? 'is-on' : ''}" title="Bật/tắt thông báo trình duyệt khi hết giờ (hữu ích khi chuyển tab)">${state.notifyEnabled ? '🔔 Thông báo: BẬT' : '🔕 Thông báo'}</button>
          <button type="button" id="v124OpenZenBtn" class="v124-zen-btn">🌌 Zen Toàn màn hình</button>
        </div>
      </div>

      <!-- Skill Tag Selector -->
      <div class="v124-skill-row">
        ${SKILLS.map(s => `
          <button type="button" class="v124-skill-chip ${s.id === state.skillId ? 'is-active' : ''}" data-v124-skill="${s.id}">
            <span>${s.icon}</span><span>${s.label}</span>
          </button>
        `).join('')}
      </div>

      <!-- P2 Session Goal Input -->
      <div class="v125-goal-row">
        <span class="v125-goal-ico" aria-hidden="true">🎯</span>
        <input type="text" id="v125SessionGoalInput" class="v125-goal-input" maxlength="90" placeholder="Mục tiêu phiên này (VD: Cam 18 Reading Passage 2)..." value="${escapeHtml(state.sessionGoal || '')}" />
      </div>

      <div class="v124-pomo-main">
        <div class="v124-ring-wrap">
          <svg class="v124-ring-svg" viewBox="0 0 132 132" width="136" height="136">
            <circle class="v124-ring-bg" cx="66" cy="66" r="58" />
            <circle id="v124ModalRingArc" class="v124-ring-arc" cx="66" cy="66" r="58" stroke-dasharray="364.4" stroke-dashoffset="0" />
          </svg>
          <div class="v124-ring-center">
            <div class="v124-ring-time" id="v124ModalTime">${fmt(state.remainingSec)}</div>
            <div class="v124-ring-sub" id="v124ModalSub">${state.phase === 'work' ? 'Tập trung' : 'Nghỉ ngơi'}</div>
          </div>
        </div>

        <div class="v124-pomo-right">
          <div class="v124-preset-row">
            ${PRESETS.map(p => `
              <button type="button" class="v124-pomo-preset ${p.id === state.presetId ? 'is-active' : ''}" data-v124-pomo-preset="${p.id}">${p.label}</button>
            `).join('')}
          </div>

          <div class="v124-ctrl-row">
            <button type="button" id="v124ModalStartBtn" class="v124-btn-primary">${state.running ? '⏸ Tạm dừng' : '▶ Bắt đầu Focus'}</button>
            <button type="button" id="v124ModalExtendBtn" class="v124-btn-sec" title="Thêm 5 phút">+5p</button>
            <button type="button" id="v124ModalResetBtn" class="v124-btn-sec" title="Đặt lại">↺</button>
            <button type="button" id="v124ModalSkipBtn" class="v124-btn-sec hidden" title="Bỏ qua giờ nghỉ">⏭ Nghỉ</button>
          </div>

          <!-- 7-Day Focus History Mini Chart -->
          <div class="v124-stats-box" id="v124StatsBox"></div>
        </div>
      </div>
    `;

    oldTimerCard.parentNode.insertBefore(card, oldTimerCard.nextSibling);

    const autoCycleChk = card.querySelector('#v124AutoCycleChk');
    if (autoCycleChk) {
      autoCycleChk.addEventListener('change', (e) => {
        state.autoCycle = Boolean(e.target.checked);
        persist();
      });
    }
    card.querySelector('#v124AutoFlowChk').addEventListener('change', (e) => {
      state.autoFlowMusic = Boolean(e.target.checked);
      persist();
    });
    const notifyBtn = card.querySelector('#v125NotifyBtn');
    if (notifyBtn) notifyBtn.addEventListener('click', () => { toggleNotifications(); });
    const goalInp = card.querySelector('#v125SessionGoalInput');
    if (goalInp) {
      goalInp.addEventListener('input', (e) => {
        state.sessionGoal = String(e.target.value || '').slice(0, 90);
        persist();
        const zGoal = document.getElementById('v125ZenGoalText');
        if (zGoal) {
          zGoal.textContent = state.sessionGoal ? `🎯 ${state.sessionGoal}` : '';
          zGoal.classList.toggle('hidden', !state.sessionGoal);
        }
      });
    }
    card.querySelector('#v124OpenZenBtn').addEventListener('click', () => openZenMode());
    card.querySelector('#v124ModalStartBtn').addEventListener('click', () => toggle());
    card.querySelector('#v124ModalExtendBtn').addEventListener('click', () => extendMinutes(5));
    card.querySelector('#v124ModalResetBtn').addEventListener('click', () => reset());
    card.querySelector('#v124ModalSkipBtn').addEventListener('click', () => skipBreak());

    card.querySelectorAll('[data-v124-skill]').forEach(b => {
      b.addEventListener('click', () => setSkill(b.getAttribute('data-v124-skill')));
    });
    card.querySelectorAll('[data-v124-pomo-preset]').forEach(b => {
      b.addEventListener('click', () => selectPreset(b.getAttribute('data-v124-pomo-preset')));
    });

    syncAllDisplays();
  }

  let lastChartSig = '';
  function render7DayChart(force) {
    const box = document.getElementById('v124StatsBox');
    if (!box) return;
    const st = get7DayStats();
    const target = state.dailyTargetMins || 60;
    const pctGoal = Math.min(100, Math.round((st.todayMins / target) * 100));
    const goalDone = st.todayMins >= target;
    const sig = `${todayKey(0)}|${state.history.length}|${st.todayMins}|${st.totalWeek}|${target}`;
    if (!force && box.childElementCount > 0 && sig === lastChartSig) return;
    lastChartSig = sig;
    box.innerHTML = `
      <div class="v124-stats-head">
        <span>📊 Lịch sử 7 ngày</span>
        <div class="v125-stats-right">
          <button type="button" id="v125DailyGoalBtn" class="v125-daily-goal-btn ${goalDone ? 'is-done' : ''}" title="Bấm để đổi mục tiêu học mỗi ngày (30 / 60 / 90 / 120 phút)">${goalDone ? '🏆 ' : '🎯 '}${st.todayMins}/${target}p</button>
          <strong>Tuần: ${st.totalWeek}p</strong>
        </div>
      </div>
      <div class="v125-daily-goal-bar" id="v125DailyGoalBar" title="Tiến độ mục tiêu hôm nay: ${pctGoal}%">
        <div class="v125-daily-goal-fill ${goalDone ? 'is-done' : ''}" style="width:${pctGoal}%"></div>
      </div>
      <div class="v124-bars-row">
        ${st.days.map(d => {
          const pct = Math.max(8, Math.round((d.mins / st.maxMins) * 100));
          return `
            <div class="v124-bar-col" title="${d.key}: ${d.mins} phút">
              <div class="v124-bar-track"><div class="v124-bar-fill ${d.mins > 0 ? 'has-val' : ''}" style="height:${pct}%"></div></div>
              <span>${d.label}</span>
            </div>
          `;
        }).join('')}
      </div>
    `;
    const gBtn = box.querySelector('#v125DailyGoalBtn');
    if (gBtn) gBtn.addEventListener('click', () => setDailyTarget());
  }

  // ==================== 1-TAP ZEN FULLSCREEN MODE ====================
  let zenVizRaf = null;
  let activeZenCleanup = null;

  function openZenMode() {
    if (document.getElementById('v124ZenOverlay')) return;
    const overlay = document.createElement('div');
    overlay.id = 'v124ZenOverlay';
    overlay.className = 'v124-zen-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-label', 'Chế độ Zen Tập trung Toàn màn hình');

    const studioState = window.IeltsFocusStudioV123 && window.IeltsFocusStudioV123.getState ? window.IeltsFocusStudioV123.getState() : {};
    const trackObj = window.IeltsFocusStudioV123 && window.IeltsFocusStudioV123.TRACKS
      ? (window.IeltsFocusStudioV123.TRACKS.find(t => t.id === studioState.currentTrackId) || window.IeltsFocusStudioV123.TRACKS[0])
      : { icon: '🌃', title: 'Tokyo Midnight Lo-fi' };

    // Resolve active 2K Focus Scene for Zen backdrop
    const zenScenes = [];
    if (window.IeltsGenZRoleplayV96 && window.IeltsGenZRoleplayV96.FOCUS_SCENES) {
      Object.keys(window.IeltsGenZRoleplayV96.FOCUS_SCENES).forEach(k => {
        zenScenes.push({ id: k, img: window.IeltsGenZRoleplayV96.FOCUS_SCENES[k].img, label: window.IeltsGenZRoleplayV96.FOCUS_SCENES[k].label });
      });
    }
    if (window.IeltsDreamDeskV104 && typeof window.IeltsDreamDeskV104.loadState === 'function' && typeof window.IeltsDreamDeskV104.getDeskArtPath === 'function') {
      const dst = window.IeltsDreamDeskV104.loadState();
      if (dst && dst.theme) zenScenes.push({ id: 'desk', img: window.IeltsDreamDeskV104.getDeskArtPath(dst.theme), label: '🪴 Dream Desk' });
    }
    const activeScene = (window.IeltsGenZRoleplayV96 && typeof window.IeltsGenZRoleplayV96.getActiveFocusScene === 'function')
      ? window.IeltsGenZRoleplayV96.getActiveFocusScene()
      : (zenScenes[0] || { id: 'rain', img: './assets/art/focus/focus_rain.webp', label: '🌧️ Quán Café Mưa' });
    let zenSceneIdx = Math.max(0, zenScenes.findIndex(s => s.id === activeScene.id));
    const masterPct = Math.round((typeof studioState.masterVol === 'number' ? studioState.masterVol : 0.78) * 100);

    overlay.innerHTML = `
      <div class="v124-zen-bg">
        <img id="v124ZenBgImg" class="v124-zen-bg-img" src="${activeScene.img}" alt="${activeScene.label}" />
        <div class="v124-zen-scrim" aria-hidden="true"></div>
      </div>
      <div class="v124-zen-top">
        <span class="v124-zen-badge" id="v124ZenPhasePill">${getPhaseLabel()}</span>
        <div class="v124-zen-top-acts">
          <button type="button" id="v124ZenSceneBtn" class="v124-zen-close" title="Đổi cảnh nền 2K">🖼️ ${activeScene.label}</button>
          <button type="button" id="v124ZenFsBtn" class="v124-zen-close" title="Toàn màn hình trình duyệt (Phím F)">⛶ Toàn màn hình</button>
          <button type="button" id="v124ZenCloseBtn" class="v124-zen-close">✕ Thoát (Esc)</button>
        </div>
      </div>

      <div class="v124-zen-center">
        <div class="v124-zen-ring-wrap">
          <svg class="v124-zen-ring-svg" viewBox="0 0 220 220" width="240" height="240">
            <circle class="v124-zen-ring-bg" cx="110" cy="110" r="98" />
            <circle id="v124ZenRingArc" class="v124-zen-ring-arc" cx="110" cy="110" r="98" stroke-dasharray="615.8" stroke-dashoffset="0" />
          </svg>
          <div class="v124-zen-time-box">
            <div class="v124-zen-time" id="v124ZenTime">${fmt(state.remainingSec)}</div>
            <div class="v124-zen-sub" id="v124ZenSub">${getSkillObj().icon} ${getSkillObj().label}</div>
          </div>
        </div>

        <div id="v125ZenGoalText" class="v125-zen-goal ${state.sessionGoal ? '' : 'hidden'}">${state.sessionGoal ? '🎯 ' + escapeHtml(state.sessionGoal) : ''}</div>
        <div class="v124-zen-controls">
          <button type="button" id="v124ZenStartBtn" class="v124-btn-primary">${state.running ? '⏸ Tạm dừng' : '▶ Bắt đầu Focus'}</button>
          <button type="button" id="v124ZenExtendBtn" class="v124-btn-sec">+5 phút</button>
          <button type="button" id="v124ZenResetBtn" class="v124-btn-sec">↺ Đặt lại</button>
          <button type="button" id="v124ZenSkipBtn" class="v124-btn-sec ${state.phase === 'work' ? 'hidden' : ''}">⏭ Bỏ qua nghỉ</button>
        </div>
      </div>

      <div class="v124-zen-bottom-wrap">
        <div class="v124-zen-dock">
          <canvas id="v124ZenViz" width="130" height="26"></canvas>
          <div class="v124-zen-track" id="v124ZenTrackTitle">${trackObj.icon} ${trackObj.title}</div>
          <div class="v124-zen-vol-wrap" title="Âm lượng tổng">
            <span>🔊</span>
            <input type="range" id="v124ZenVolSlider" class="v123-slider v124-zen-vol" min="5" max="100" step="5" value="${masterPct}" />
          </div>
          <div class="v124-zen-mctrl">
            <button type="button" id="v124ZenPrevBtn" class="v124-mp-btn" title="Bài trước">⏮</button>
            <button type="button" id="v124ZenMusicPlayBtn" class="v124-mp-btn" title="Phát/Dừng nhạc (Phím M)">${studioState.playing ? '⏸' : '▶'}</button>
            <button type="button" id="v124ZenNextBtn" class="v124-mp-btn" title="Bài tiếp">⏭</button>
          </div>
        </div>
        <div class="v124-zen-hints">Phím tắt: <kbd>Space</kbd> Chạy/Dừng · <kbd>M</kbd> Nhạc · <kbd>F</kbd> Toàn màn hình · <kbd>Esc</kbd> Thoát</div>
      </div>
    `;

    document.body.appendChild(overlay);
    document.documentElement.classList.add('v124-zen-lock');

    const fsBtn = overlay.querySelector('#v124ZenFsBtn');
    const getFsEl = () => document.fullscreenElement || document.webkitFullscreenElement || null;
    const syncFsBtnLabel = () => {
      if (!fsBtn) return;
      const isFs = Boolean(getFsEl()) || overlay.classList.contains('is-immersive-fs');
      fsBtn.textContent = isFs ? '⛶ Thu gọn' : '⛶ Toàn màn hình';
      fsBtn.setAttribute('aria-pressed', isFs ? 'true' : 'false');
    };
    const onFsChange = () => syncFsBtnLabel();
    document.addEventListener('fullscreenchange', onFsChange);
    document.addEventListener('webkitfullscreenchange', onFsChange);

    const toggleImmersiveFallback = () => {
      overlay.classList.toggle('is-immersive-fs');
      syncFsBtnLabel();
    };

    const toggleFullscreen = () => {
      try {
        const fsEl = getFsEl();
        if (!fsEl) {
          if (overlay.classList.contains('is-immersive-fs')) {
            toggleImmersiveFallback();
            return;
          }
          const req = overlay.requestFullscreen || overlay.webkitRequestFullscreen || document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen;
          if (typeof req === 'function') {
            const p = req.call(overlay.requestFullscreen || overlay.webkitRequestFullscreen ? overlay : document.documentElement);
            if (p && typeof p.then === 'function') {
              p.then(syncFsBtnLabel).catch(() => toggleImmersiveFallback());
            } else {
              setTimeout(() => { if (!getFsEl()) toggleImmersiveFallback(); else syncFsBtnLabel(); }, 120);
            }
          } else {
            // iPhone / iOS Safari does not support Fullscreen API — use true edge-to-edge Immersive 2K mode
            toggleImmersiveFallback();
          }
        } else {
          const exitFn = document.exitFullscreen || document.webkitExitFullscreen;
          if (typeof exitFn === 'function') {
            const p = exitFn.call(document);
            if (p && typeof p.then === 'function') p.then(syncFsBtnLabel).catch(() => { overlay.classList.remove('is-immersive-fs'); syncFsBtnLabel(); });
          } else {
            overlay.classList.remove('is-immersive-fs');
            syncFsBtnLabel();
          }
        }
      } catch (_) {
        toggleImmersiveFallback();
      }
    };

    const onKeyDown = (e) => {
      const tag = e.target && e.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopImmediatePropagation();
        closeZen();
      } else if (e.code === 'Space' || e.key === ' ') {
        e.preventDefault();
        toggle();
      } else if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        if (window.IeltsFocusStudioV123 && typeof window.IeltsFocusStudioV123.toggleQuickPlayPause === 'function') {
          window.IeltsFocusStudioV123.toggleQuickPlayPause();
        }
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleFullscreen();
      }
    };

    const closeZen = () => {
      if (zenVizRaf) { cancelAnimationFrame(zenVizRaf); zenVizRaf = null; }
      window.removeEventListener('keydown', onKeyDown, true);
      document.removeEventListener('fullscreenchange', onFsChange);
      document.removeEventListener('webkitfullscreenchange', onFsChange);
      document.documentElement.classList.remove('v124-zen-lock');
      activeZenCleanup = null;
      try {
        const exitFn = document.exitFullscreen || document.webkitExitFullscreen;
        if (getFsEl() && typeof exitFn === 'function') {
          const p = exitFn.call(document);
          if (p && typeof p.catch === 'function') p.catch(() => {});
        }
      } catch (_) {}
      if (overlay.parentNode) overlay.remove();
      syncAllDisplays();
    };
    activeZenCleanup = closeZen;
    window.addEventListener('keydown', onKeyDown, true);

    overlay.querySelector('#v124ZenCloseBtn').addEventListener('click', closeZen);
    overlay.querySelector('#v124ZenFsBtn').addEventListener('click', toggleFullscreen);
    overlay.querySelector('#v124ZenSceneBtn').addEventListener('click', () => {
      if (!zenScenes.length) return;
      zenSceneIdx = (zenSceneIdx + 1) % zenScenes.length;
      const next = zenScenes[zenSceneIdx];
      const bgImg = overlay.querySelector('#v124ZenBgImg');
      const scBtn = overlay.querySelector('#v124ZenSceneBtn');
      if (bgImg) { bgImg.src = next.img; bgImg.alt = next.label; }
      if (scBtn) scBtn.textContent = `🖼️ ${next.label}`;
    });
    overlay.querySelector('#v124ZenStartBtn').addEventListener('click', () => toggle());
    overlay.querySelector('#v124ZenExtendBtn').addEventListener('click', () => extendMinutes(5));
    overlay.querySelector('#v124ZenResetBtn').addEventListener('click', () => reset());
    overlay.querySelector('#v124ZenSkipBtn').addEventListener('click', () => skipBreak());
    overlay.querySelector('#v124ZenVolSlider').addEventListener('input', (e) => {
      if (window.IeltsFocusStudioV123 && typeof window.IeltsFocusStudioV123.setMasterVolume === 'function') {
        window.IeltsFocusStudioV123.setMasterVolume(parseInt(e.target.value, 10) / 100);
      }
    });
    overlay.querySelector('#v124ZenPrevBtn').addEventListener('click', () => window.IeltsFocusStudioV123 && window.IeltsFocusStudioV123.prevTrack());
    overlay.querySelector('#v124ZenMusicPlayBtn').addEventListener('click', () => window.IeltsFocusStudioV123 && window.IeltsFocusStudioV123.toggleQuickPlayPause());
    overlay.querySelector('#v124ZenNextBtn').addEventListener('click', () => window.IeltsFocusStudioV123 && window.IeltsFocusStudioV123.nextTrack(false));

    // Animate Zen mini-visualizer
    const cv = overlay.querySelector('#v124ZenViz');
    if (cv && cv.getContext) {
      const ctx2d = cv.getContext('2d');
      const draw = () => {
        if (!document.body.contains(cv)) { zenVizRaf = null; return; }
        ctx2d.clearRect(0, 0, cv.width, cv.height);
        const analyser = window.IeltsFocusStudioV123 && window.IeltsFocusStudioV123.getAnalyser ? window.IeltsFocusStudioV123.getAnalyser() : null;
        const playing = window.IeltsFocusStudioV123 && window.IeltsFocusStudioV123.isPlaying ? window.IeltsFocusStudioV123.isPlaying() : false;
        let freq = null;
        if (analyser && playing) {
          freq = new Uint8Array(analyser.frequencyBinCount);
          analyser.getByteFrequencyData(freq);
        }
        const t = performance.now() * 0.003;
        const bars = 20;
        for (let i = 0; i < bars; i++) {
          const r = (freq && playing)
            ? Math.max(0.16, Math.min(0.95, (freq[i % freq.length] / 255) * 1.1 + Math.sin(t + i * 0.5) * 0.1))
            : 0.16 + Math.sin(t + i * 0.4) * 0.06;
          const bh = Math.max(3, Math.round(cv.height * r));
          ctx2d.fillStyle = playing ? '#fbbf24' : 'rgba(148,163,184,0.45)';
          ctx2d.fillRect(i * 8, cv.height - bh, 5, bh);
        }
        zenVizRaf = requestAnimationFrame(draw);
      };
      zenVizRaf = requestAnimationFrame(draw);
    }

    syncAllDisplays();
  }

  function closeZenMode() {
    if (typeof activeZenCleanup === 'function') {
      activeZenCleanup();
      return;
    }
    if (zenVizRaf) { cancelAnimationFrame(zenVizRaf); zenVizRaf = null; }
    const ov = document.getElementById('v124ZenOverlay');
    if (ov) ov.remove();
    syncAllDisplays();
  }

  // ==================== SYNC ALL SURFACES ====================
  function syncAllDisplays() {
    const timeStr = fmt(state.remainingSec);
    const ratio = state.totalSec > 0 ? Math.max(0, Math.min(1, state.remainingSec / state.totalSec)) : 1;
    const isBreak = state.phase !== 'work';

    // 1. Header Pomodoro Pill
    const hdrDisp = document.getElementById('pomoDisplay');
    const hdrToggle = document.getElementById('pomoToggleBtn');
    if (hdrDisp) hdrDisp.textContent = timeStr;
    if (hdrToggle) hdrToggle.textContent = state.running ? 'Dừng' : 'Bắt đầu';

    // 2. Document Title
    if (state.running) {
      const sk = getSkillObj();
      document.title = `[${timeStr}] ${isBreak ? '☕ Nghỉ' : sk.icon + ' ' + sk.label} · IELTS Studio`;
    } else {
      document.title = BASE_TITLE;
    }

    // 3. Focus Room Modal Pomodoro Pro Card
    const mTime = document.getElementById('v124ModalTime');
    const mSub = document.getElementById('v124ModalSub');
    const mArc = document.getElementById('v124ModalRingArc');
    const mPhase = document.getElementById('v124ModalPhasePill');
    const mStart = document.getElementById('v124ModalStartBtn');
    const mSkip = document.getElementById('v124ModalSkipBtn');
    if (mTime) mTime.textContent = timeStr;
    if (mSub) mSub.textContent = isBreak ? 'Đang nghỉ' : (state.running ? 'Đang tập trung' : 'Sẵn sàng');
    if (mArc) {
      const circ = 2 * Math.PI * 58;
      mArc.setAttribute('stroke-dashoffset', String((circ * (1 - ratio)).toFixed(1)));
      mArc.classList.toggle('is-break', isBreak);
    }
    if (mPhase) mPhase.textContent = getPhaseLabel();
    if (mStart) mStart.textContent = state.running ? '⏸ Tạm dừng' : '▶ Bắt đầu Focus';
    if (mSkip) mSkip.classList.toggle('hidden', !isBreak);
    const mAutoCycle = document.getElementById('v124AutoCycleChk');
    if (mAutoCycle && mAutoCycle.checked !== state.autoCycle) mAutoCycle.checked = state.autoCycle;
    const mNotify = document.getElementById('v125NotifyBtn');
    if (mNotify) {
      mNotify.classList.toggle('is-on', state.notifyEnabled);
      mNotify.textContent = state.notifyEnabled ? '🔔 Thông báo: BẬT' : '🔕 Thông báo';
    }
    const mGoal = document.getElementById('v125SessionGoalInput');
    if (mGoal && document.activeElement !== mGoal && mGoal.value !== state.sessionGoal) {
      mGoal.value = state.sessionGoal;
    }
    const zGoal = document.getElementById('v125ZenGoalText');
    if (zGoal) {
      zGoal.textContent = state.sessionGoal ? `🎯 ${state.sessionGoal}` : '';
      zGoal.classList.toggle('hidden', !state.sessionGoal);
    }

    document.querySelectorAll('[data-v124-skill]').forEach(b => {
      b.classList.toggle('is-active', b.getAttribute('data-v124-skill') === state.skillId);
    });
    document.querySelectorAll('[data-v124-pomo-preset]').forEach(b => {
      b.classList.toggle('is-active', b.getAttribute('data-v124-pomo-preset') === state.presetId);
    });
    render7DayChart();

    // 3b. Floating Bottom-Corner Translucent Pomodoro Dock
    const fDock = document.getElementById('v124FloatPomoDock');
    if (fDock) {
      fDock.classList.toggle('is-running', state.running);
      fDock.classList.toggle('is-break', isBreak);
      fDock.classList.toggle('is-hidden-zen', !!document.getElementById('v124ZenOverlay') || !!document.getElementById('v96FocusStage'));
      const fTime = document.getElementById('v124FloatTime');
      const fToggle = document.getElementById('v124FloatToggleBtn');
      const fIco = document.getElementById('v124FloatSkillIco');
      const fArc = document.getElementById('v124FloatRingArc');
      if (fTime) fTime.textContent = timeStr;
      if (fToggle) fToggle.textContent = state.running ? '⏸' : '▶';
      if (fIco) fIco.textContent = isBreak ? '☕' : getSkillObj().icon;
      if (fArc) {
        const circF = 2 * Math.PI * 11;
        fArc.setAttribute('stroke-dashoffset', String((circF * (1 - ratio)).toFixed(1)));
        fArc.classList.toggle('is-break', isBreak);
      }
    }

    // 4. Zen Fullscreen Overlay
    const zTime = document.getElementById('v124ZenTime');
    const zSub = document.getElementById('v124ZenSub');
    const zPhase = document.getElementById('v124ZenPhasePill');
    const zArc = document.getElementById('v124ZenRingArc');
    const zStart = document.getElementById('v124ZenStartBtn');
    const zSkip = document.getElementById('v124ZenSkipBtn');
    if (zTime) zTime.textContent = timeStr;
    if (zSub) zSub.textContent = isBreak ? '☕ Nghỉ ngơi nhẹ' : `${getSkillObj().icon} ${getSkillObj().label}`;
    if (zPhase) zPhase.textContent = getPhaseLabel();
    if (zStart) zStart.textContent = state.running ? '⏸ Tạm dừng' : '▶ Bắt đầu Focus';
    if (zSkip) zSkip.classList.toggle('hidden', !isBreak);
    if (zArc) {
      const circZ = 2 * Math.PI * 98;
      zArc.setAttribute('stroke-dashoffset', String((circZ * (1 - ratio)).toFixed(1)));
      zArc.classList.toggle('is-break', isBreak);
    }
  }

  function observeModal() {
    const onOpen = (ev) => {
      const m = (ev && ev.detail && ev.detail.stage) || document.getElementById('v96FocusStage') || document.getElementById('focusRoomModalV96');
      if (m) {
        upgradeModalPomodoro(m);
        syncAllDisplays();
      }
    };
    const onClose = () => { setTimeout(syncAllDisplays, 0); };
    onOpen();
    window.addEventListener('ielts-focus-modal-open', onOpen);
    window.addEventListener('ielts-focus-modal-close', onClose);
  }

  function boot() {
    bindHeaderPomodoro();
    mountFloatingPomoDock();
    setTimeout(bindHeaderPomodoro, 500);
    setTimeout(bindHeaderPomodoro, 1300);
    observeModal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }

  window.IeltsPomodoroProV124 = {
    version: 'v124.0',
    PRESETS,
    SKILLS,
    start,
    pause,
    toggle,
    reset,
    extendMinutes,
    selectPreset,
    setSkill,
    setSessionGoal,
    setDailyTarget,
    toggleNotifications,
    skipBreak,
    openZenMode,
    closeZenMode,
    get7DayStats,
    getState: () => ({
      presetId: state.presetId,
      workMins: state.workMins,
      skillId: state.skillId,
      phase: state.phase,
      cycleCount: state.cycleCount,
      remainingSec: state.remainingSec,
      running: state.running,
      autoFlowMusic: state.autoFlowMusic,
      sessionGoal: state.sessionGoal,
      dailyTargetMins: state.dailyTargetMins,
      notifyEnabled: state.notifyEnabled,
      historyCount: state.history.length
    })
  };
})();
