/* ============================================================================
 * IELTS Mastery Studio — v122.0 Option C Header Cinemagraph + 3-Part Redesign
 * 1. Option C: Seamless Looping Chill Header Cinemagraph Videos + Scene Switcher
 *    + High-Contrast Scrim + Auto-Pause (reduced-motion / hidden tab / Mock Exam)
 * 2. Redesign Part 1: 5-Group Scientific Navigation + Contextual Sub-Pill Bar
 * 3. Redesign Part 2: 3-Tier Streamlined Dashboard (Unified Hero-Command Card,
 *    Collapsible Accordion Roadmap Weeks, Balanced Stats & Badges)
 * 4. Redesign Part 3: Compact 78–84px Skill Room Headers (Reading/Listening/Writing/Speaking)
 * ============================================================================ */
(function () {
  'use strict';

  const STORAGE_SCENE = 'ielts_v122_header_scene';
  const STORAGE_LAST_TAB = 'ielts_v122_last_study_tab';
  const MEDIA_BASE = './assets/art/header/';

  const HEADER_SCENES = {
    tokyo_rain: {
      id: 'tokyo_rain',
      label: 'Mưa Tokyo',
      icon: '🌧️',
      mp4: MEDIA_BASE + 'header_tokyo_rain.mp4',
      poster: MEDIA_BASE + 'header_tokyo_rain.webp'
    },
    oxford_sunset: {
      id: 'oxford_sunset',
      label: 'Hoàng hôn Oxford',
      icon: '🌇',
      mp4: MEDIA_BASE + 'header_oxford_sunset.mp4',
      poster: MEDIA_BASE + 'header_oxford_sunset.webp'
    },
    morning_sun: {
      id: 'morning_sun',
      label: 'Ban mai',
      icon: '☀️',
      mp4: MEDIA_BASE + 'header_morning_sun.mp4',
      poster: MEDIA_BASE + 'header_morning_sun.webp'
    },
    night_library: {
      id: 'night_library',
      label: 'Thư viện đêm',
      icon: '🌙',
      mp4: MEDIA_BASE + 'header_night_library.mp4',
      poster: MEDIA_BASE + 'header_night_library.webp'
    }
  };

  const NAV_GROUPS = [
    {
      id: 'today',
      label: 'Hôm nay',
      icon: '🎯',
      defaultTab: 'dashboard',
      items: [{ type: 'tab', tab: 'dashboard', label: 'Tổng quan', icon: '🎯' }]
    },
    {
      id: 'foundation',
      label: 'Nền tảng',
      icon: '📚',
      defaultTab: 'vocab',
      items: [
        { type: 'tab', tab: 'vocab', label: 'Từ vựng SRS', icon: '📖' },
        { type: 'tab', tab: 'grammar', label: 'Ngữ pháp', icon: '🧩' }
      ]
    },
    {
      id: 'skills',
      label: '4 Kỹ năng',
      icon: '⚡',
      defaultTab: 'reading',
      items: [
        { type: 'tab', tab: 'reading', label: 'Reading', icon: '🔎' },
        { type: 'tab', tab: 'listening', label: 'Listening', icon: '🎧' },
        { type: 'tab', tab: 'writing', label: 'Writing', icon: '✒️' },
        { type: 'tab', tab: 'speaking', label: 'Speaking', icon: '🎙️' }
      ]
    },
    {
      id: 'exam',
      label: 'Phòng thi & Lỗi',
      icon: '📝',
      defaultTab: 'mocktest',
      items: [
        { type: 'tab', tab: 'mocktest', label: 'Thi thử Full Mock', icon: '🏆' },
        { type: 'tab', tab: 'errorlog', label: 'Sổ lỗi sai', icon: '📌', hasErrorBadge: true }
      ]
    },
    {
      id: 'studio',
      label: 'Thư viện & Studio',
      icon: '✨',
      defaultTab: 'handbook',
      items: [
        { type: 'tab', tab: 'handbook', label: 'Cẩm nang', icon: '🧭' },
        { type: 'action', action: 'boss', label: 'Boss Arena 2K', icon: '⚔️' },
        { type: 'action', action: 'desk', label: 'Dream Desk', icon: '🏡' },
        { type: 'action', action: 'focus', label: 'Focus Room', icon: '🎧' }
      ]
    }
  ];

  /* --------------------------------------------------------------------------
   * Helpers
   * -------------------------------------------------------------------------- */
  function detectAutoSceneKey() {
    const h = new Date().getHours();
    if (h >= 5 && h < 12) return 'morning_sun';
    if (h >= 12 && h < 17) return 'tokyo_rain';
    if (h >= 17 && h < 20) return 'oxford_sunset';
    return 'night_library';
  }

  function getSavedSceneMode() {
    try {
      const v = localStorage.getItem(STORAGE_SCENE);
      if (v === 'auto' || v === 'off' || HEADER_SCENES[v]) return v;
    } catch (_) {}
    return 'auto';
  }

  function getResolvedScene() {
    const mode = getSavedSceneMode();
    if (mode === 'off') return null;
    const key = mode === 'auto' ? detectAutoSceneKey() : mode;
    return HEADER_SCENES[key] || HEADER_SCENES.tokyo_rain;
  }

  function prefersReducedMotion() {
    try {
      return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    } catch (_) {
      return false;
    }
  }

  function getActiveTabKey() {
    const activePanel = document.querySelector('section.tab-panel.active[id^="tab-"]');
    if (activePanel) return activePanel.id.replace(/^tab-/, '');
    return 'dashboard';
  }

  function triggerTab(tabKey) {
    try {
      if (tabKey && tabKey !== 'dashboard') {
        localStorage.setItem(STORAGE_LAST_TAB, tabKey);
      }
    } catch (_) {}
    try {
      if (typeof window.switchTab === 'function') {
        window.switchTab(tabKey);
        return;
      }
    } catch (_) {}
    const btn = document.querySelector(`#desktopNav button[data-tab="${tabKey}"]`) ||
                document.querySelector(`[data-tab="${tabKey}"]`);
    if (btn) btn.click();
  }

  function triggerStudioAction(action) {
    if (action === 'boss') {
      if (window.IeltsBossAAA_V120 && typeof window.IeltsBossAAA_V120.openLobby === 'function') {
        window.IeltsBossAAA_V120.openLobby('bosses');
        return;
      }
      const b = document.querySelector('[data-action="open-boss"], #openBossArenaBtn, #v101OpenBossBtn');
      if (b) b.click();
    } else if (action === 'desk') {
      if (window.IeltsDreamDeskV104 && typeof window.IeltsDreamDeskV104.openDreamDeskModal === 'function') {
        window.IeltsDreamDeskV104.openDreamDeskModal();
        return;
      }
      const d = document.querySelector('[data-action="open-studio"], #openStudioDeskBtn, #v104OpenDreamDeskBtn');
      if (d) d.click();
    } else if (action === 'focus') {
      if (window.IeltsGenZRoleplayV96 && typeof window.IeltsGenZRoleplayV96.openFocusRoomModal === 'function') {
        window.IeltsGenZRoleplayV96.openFocusRoomModal();
        return;
      }
      if (window.IeltsFocusV96 && typeof window.IeltsFocusV96.openModal === 'function') {
        window.IeltsFocusV96.openModal();
        return;
      }
      const f = document.querySelector('#v96OpenFocusBtn, [data-action="open-focus"], #openFocusRoomBtn');
      if (f) {
        f.click();
      } else {
        triggerTab('handbook');
      }
    }
  }

  /* --------------------------------------------------------------------------
   * 1. Option C: Animated Chill Header Cinemagraph
   * -------------------------------------------------------------------------- */
  function syncVideoPlayback() {
    const vid = document.getElementById('v122HeaderVideo');
    const mode = getSavedSceneMode();
    const isMock = getActiveTabKey() === 'mocktest';
    document.body.classList.toggle('v122-exam-quiet', isMock);
    if (!vid) return;

    const shouldPause = mode === 'off' || document.hidden || isMock || prefersReducedMotion();
    if (shouldPause) {
      try { vid.pause(); } catch (_) {}
    } else {
      try {
        const p = vid.play();
        if (p && typeof p.catch === 'function') p.catch(function () {});
      } catch (_) {}
    }
  }

  function renderHeaderCinema() {
    const header = document.querySelector('header');
    if (!header) return;

    const mode = getSavedSceneMode();
    const scene = getResolvedScene();

    header.classList.add('v122-cinema-header');
    header.classList.toggle('v122-cinema-off', mode === 'off');

    let wrap = document.getElementById('v122HeaderCinema');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'v122HeaderCinema';
      wrap.className = 'v122-header-cinema';
      wrap.setAttribute('aria-hidden', 'true');
      header.insertBefore(wrap, header.firstChild);
    }

    if (!scene) {
      wrap.innerHTML = '';
      updateSceneControlsUI();
      return;
    }

    const currentSceneId = wrap.dataset.sceneId;
    if (currentSceneId !== scene.id || !document.getElementById('v122HeaderVideo')) {
      wrap.dataset.sceneId = scene.id;
      wrap.innerHTML = `
        <img class="v122-header-poster" src="${scene.poster}" alt="" decoding="async">
        <video id="v122HeaderVideo" class="v122-header-video" autoplay muted loop playsinline preload="metadata" poster="${scene.poster}">
          <source src="${scene.mp4}" type="video/mp4">
        </video>
        <div class="v122-header-scrim"></div>
      `;
    }
    syncVideoPlayback();
    updateSceneControlsUI();
  }

  function setHeaderScene(mode) {
    if (mode !== 'auto' && mode !== 'off' && !HEADER_SCENES[mode]) return;
    try { localStorage.setItem(STORAGE_SCENE, mode); } catch (_) {}
    renderHeaderCinema();
  }

  function cycleHeaderScene() {
    const order = ['auto', 'tokyo_rain', 'oxford_sunset', 'morning_sun', 'night_library', 'off'];
    const curr = getSavedSceneMode();
    const next = order[(order.indexOf(curr) + 1) % order.length];
    setHeaderScene(next);
  }

  function injectHeaderSceneControls() {
    // 1. Compact quick-cycle button right before themeToggleBtn
    const themeBtn = document.getElementById('themeToggleBtn');
    if (themeBtn && !document.getElementById('v122SceneCycleBtn')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'v122SceneCycleBtn';
      btn.className = 'v122-scene-btn p-1.5 sm:p-2 rounded-full transition-colors shrink-0';
      btn.title = 'Đổi khung cảnh nền Header (Cinemagraph)';
      btn.setAttribute('aria-label', 'Đổi khung cảnh nền Header');
      btn.innerHTML = '<span id="v122SceneCycleIcon" aria-hidden="true">🌧️</span>';
      btn.addEventListener('click', cycleHeaderScene);
      themeBtn.insertAdjacentElement('beforebegin', btn);
    }

    // 2. Full scene selector inside Settings popover (#headerUtilityMenu)
    const menu = document.getElementById('headerUtilityMenu');
    if (menu && !document.getElementById('v122HeaderSceneSettings')) {
      const box = document.createElement('div');
      box.id = 'v122HeaderSceneSettings';
      box.className = 'px-2 pt-1 pb-2 border-b border-slate-100 space-y-1.5';
      box.innerHTML = `
        <div class="flex items-center justify-between text-[11px] font-semibold text-slate-500">
          <span class="flex items-center gap-1.5">🎬 Khung cảnh Header</span>
          <span id="v122SceneCurrentLabel" class="text-[10px] font-extrabold text-brand-700">Tự động</span>
        </div>
        <div class="grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1 text-[10.5px] text-center" role="group" aria-label="Chọn khung cảnh nền Header">
          <button type="button" data-v122-scene="auto" class="v122-scene-opt px-1.5 py-1 rounded-lg font-bold transition-colors">🕒 Tự động</button>
          <button type="button" data-v122-scene="tokyo_rain" class="v122-scene-opt px-1.5 py-1 rounded-lg font-bold transition-colors">🌧️ Tokyo</button>
          <button type="button" data-v122-scene="oxford_sunset" class="v122-scene-opt px-1.5 py-1 rounded-lg font-bold transition-colors">🌇 Oxford</button>
          <button type="button" data-v122-scene="morning_sun" class="v122-scene-opt px-1.5 py-1 rounded-lg font-bold transition-colors">☀️ Sáng</button>
          <button type="button" data-v122-scene="night_library" class="v122-scene-opt px-1.5 py-1 rounded-lg font-bold transition-colors">🌙 Đêm</button>
          <button type="button" data-v122-scene="off" class="v122-scene-opt px-1.5 py-1 rounded-lg font-bold transition-colors">⏹ Tắt</button>
        </div>
      `;
      const langRow = document.getElementById('appLangSwitcherRow');
      if (langRow && langRow.nextSibling) {
        menu.insertBefore(box, langRow.nextSibling);
      } else {
        menu.insertBefore(box, menu.firstChild);
      }
      box.querySelectorAll('[data-v122-scene]').forEach(function (optBtn) {
        optBtn.addEventListener('click', function () {
          setHeaderScene(optBtn.dataset.v122Scene);
        });
      });
    }
    updateSceneControlsUI();
  }

  function updateSceneControlsUI() {
    const mode = getSavedSceneMode();
    const resolved = getResolvedScene();
    const iconEl = document.getElementById('v122SceneCycleIcon');
    const lblEl = document.getElementById('v122SceneCurrentLabel');
    if (iconEl) iconEl.textContent = mode === 'off' ? '⏹️' : (resolved ? resolved.icon : '🎬');
    if (lblEl) {
      if (mode === 'auto') lblEl.textContent = 'Auto • ' + (resolved ? resolved.label : '');
      else if (mode === 'off') lblEl.textContent = 'Đã tắt';
      else lblEl.textContent = resolved ? resolved.label : mode;
    }
    document.querySelectorAll('.v122-scene-opt').forEach(function (b) {
      const isAct = b.dataset.v122Scene === mode;
      b.classList.toggle('is-active', isAct);
    });
  }

  /* --------------------------------------------------------------------------
   * 2. Redesign Part 1: 5-Group Scientific Navigation + Sub-Pill Bar
   * -------------------------------------------------------------------------- */
  function findGroupForTab(tabKey) {
    for (let i = 0; i < NAV_GROUPS.length; i++) {
      const g = NAV_GROUPS[i];
      if (g.items.some(function (it) { return it.type === 'tab' && it.tab === tabKey; })) {
        return g;
      }
    }
    return NAV_GROUPS[0];
  }

  function getErrorCountText() {
    const orig = document.getElementById('navErrorBadge');
    if (!orig || orig.classList.contains('hidden')) return '';
    const txt = (orig.textContent || '').trim();
    return txt && txt !== '0' ? txt : '';
  }

  function renderFiveGroupNav() {
    const desktopBar = document.getElementById('desktopNavBar');
    if (!desktopBar) return;

    document.body.classList.add('v122-nav-active');

    let wrap = document.getElementById('v122GroupNavWrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'v122GroupNavWrap';
      wrap.className = 'v122-group-nav-wrap max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';
      desktopBar.appendChild(wrap);
    }

    const activeTab = getActiveTabKey();
    const activeGroup = findGroupForTab(activeTab);
    const errCount = getErrorCountText();

    const groupsHtml = NAV_GROUPS.map(function (g) {
      const isAct = g.id === activeGroup.id;
      const showErr = g.id === 'exam' && errCount;
      return `
        <button type="button" class="v122-group-btn ${isAct ? 'is-active' : ''}" data-v122-group="${g.id}" aria-pressed="${isAct ? 'true' : 'false'}">
          <span class="v122-g-ico" aria-hidden="true">${g.icon}</span>
          <span class="v122-g-lbl">${g.label}</span>
          ${showErr ? `<span class="v122-g-badge">${errCount}</span>` : ''}
        </button>
      `;
    }).join('');

    const showSubBar = activeGroup.items.length > 1;
    const subHtml = showSubBar ? activeGroup.items.map(function (it) {
      const isSubAct = it.type === 'tab' && it.tab === activeTab;
      const showBadge = it.hasErrorBadge && errCount;
      return `
        <button type="button" class="v122-sub-pill ${isSubAct ? 'is-active' : ''} ${it.type === 'action' ? 'is-studio-act' : ''}"
          ${it.type === 'tab' ? `data-v122-tab="${it.tab}"` : `data-v122-act="${it.action}"`}>
          <span aria-hidden="true">${it.icon}</span>
          <span>${it.label}</span>
          ${showBadge ? `<span class="v122-g-badge">${errCount}</span>` : ''}
        </button>
      `;
    }).join('') : '';

    wrap.innerHTML = `
      <nav class="v122-group-row" aria-label="Điều hướng 5 nhóm khoa học">
        ${groupsHtml}
      </nav>
      ${showSubBar ? `<div id="v122SubPillBar" class="v122-sub-row" role="tablist" aria-label="Mục con trong ${activeGroup.label}">${subHtml}</div>` : ''}
    `;

    wrap.querySelectorAll('[data-v122-group]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const g = NAV_GROUPS.find(function (x) { return x.id === btn.dataset.v122Group; });
        if (!g) return;
        // If already in this group, keep current tab; otherwise jump to defaultTab
        const curr = getActiveTabKey();
        const inGroup = g.items.some(function (it) { return it.type === 'tab' && it.tab === curr; });
        if (!inGroup) {
          let targetTab = g.defaultTab;
          if (document.body.classList.contains('foundation-mode-v728')) {
            if (g.id === 'skills') targetTab = 'listening';
            else if (g.id === 'exam') targetTab = 'errorlog';
          } else if (document.body.classList.contains('bridge-mode-v75')) {
            if (g.id === 'exam') targetTab = 'errorlog';
          }
          triggerTab(targetTab);
        }
        setTimeout(renderFiveGroupNav, 30);
      });
    });

    wrap.querySelectorAll('[data-v122-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        triggerTab(btn.dataset.v122Tab);
        setTimeout(renderFiveGroupNav, 30);
      });
    });

    wrap.querySelectorAll('[data-v122-act]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        triggerStudioAction(btn.dataset.v122Act);
      });
    });
  }

  /* --------------------------------------------------------------------------
   * 3. Redesign Part 2: 3-Tier Streamlined Dashboard
   *    - Unified Hero-Command KPI Strip inside #v121HeroBanner
   *    - Collapsible Accordion Roadmap Weeks in #roadmapWeeksGrid
   * -------------------------------------------------------------------------- */
  function readText(id, fallback) {
    const el = document.getElementById(id);
    if (!el) return fallback;
    const t = (el.textContent || '').trim();
    return t || fallback;
  }

  function enhanceUnifiedHeroCommand() {
    const banner = document.getElementById('v121HeroBanner');
    if (!banner) return;
    const mainRow = banner.querySelector('.v121-hero-main');
    if (!mainRow) return;

    const currBand = readText('kpiCurrentOverall', '6.0');
    const targetBand = readText('kpiTargetOverall', '7.5');
    const weakest = readText('kpiWeakestSkill', 'Writing');
    const vocabMastered = readText('kpiVocabMastered', '0');
    const vocabTotal = readText('kpiVocabTotal', '1.939');
    const srsDue = readText('kpiSrsDue', '0');
    const drillsDone = readText('kpiCompletedDrills', '0');
    const openErrors = readText('kpiOpenErrors', '0');

    let lastTab = 'vocab';
    try {
      const saved = localStorage.getItem(STORAGE_LAST_TAB);
      if (saved && saved !== 'dashboard') lastTab = saved;
    } catch (_) {}

    const tabLabels = {
      vocab: 'Từ vựng SRS',
      grammar: 'Ngữ pháp',
      reading: 'Reading',
      listening: 'Listening',
      writing: 'Writing',
      speaking: 'Speaking',
      mocktest: 'Thi thử',
      errorlog: 'Sổ lỗi sai',
      handbook: 'Cẩm nang'
    };

    // Move .v121-hero-badges inside the left column under subtitle for balanced 2-column Hero-Command layout
    const leftCol = mainRow.firstElementChild;
    const badgesEl = mainRow.querySelector('.v121-hero-badges');
    if (leftCol && badgesEl && badgesEl.parentElement === mainRow) {
      leftCol.appendChild(badgesEl);
    }

    let kpiGrid = banner.querySelector('#v122HeroKpiGrid');
    if (!kpiGrid) {
      kpiGrid = document.createElement('div');
      kpiGrid.id = 'v122HeroKpiGrid';
      kpiGrid.className = 'v122-hero-kpi-grid';
      mainRow.appendChild(kpiGrid);
    }

    kpiGrid.innerHTML = `
      <div class="v122-hero-tile" data-v122-jump="stats" title="Xem chi tiết Radar & mục tiêu Band">
        <span class="v122-ht-k">🎯 Band &amp; Mục tiêu</span>
        <strong class="v122-ht-v">${currBand} <small>→ ${targetBand}</small></strong>
        <span class="v122-ht-s">Ưu tiên: ${weakest}</span>
      </div>
      <div class="v122-hero-tile" data-v122-jump="vocab" title="Mở Từ vựng SRS">
        <span class="v122-ht-k">🧠 Từ vựng SRS</span>
        <strong class="v122-ht-v">${vocabMastered} <small>/ ${vocabTotal}</small></strong>
        <span class="v122-ht-s">Cần ôn hôm nay: ${srsDue}</span>
      </div>
      <div class="v122-hero-tile" data-v122-jump="errorlog" title="Xem Sổ lỗi sai & tiến độ bài">
        <span class="v122-ht-k">✅ Bài xong &amp; Lỗi</span>
        <strong class="v122-ht-v">${drillsDone} <small>bài</small></strong>
        <span class="v122-ht-s">Lỗi mở: ${openErrors}</span>
      </div>
    `;

    kpiGrid.querySelectorAll('[data-v122-jump]').forEach(function (tile) {
      tile.addEventListener('click', function () {
        const dest = tile.dataset.v122Jump;
        if (dest === 'stats') {
          const stBtn = document.getElementById('dashSubStatsBtn');
          if (stBtn) stBtn.click();
        } else {
          triggerTab(dest);
        }
      });
    });

    // Inject Primary "Tiếp tục bài đang học" CTA at front of .v121-hero-actions
    const actionsRow = banner.querySelector('.v121-hero-actions');
    if (actionsRow && !actionsRow.querySelector('#v122ContinueStudyBtn')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'v122ContinueStudyBtn';
      btn.className = 'v121-hero-cta primary v122-continue-cta';
      btn.textContent = '▶ Tiếp tục: ' + (tabLabels[lastTab] || 'Học ngay');
      btn.addEventListener('click', function () {
        triggerTab(lastTab);
      });
      // Demote previous primary button to secondary glass style so there is 1 clear primary CTA
      const oldPrimary = actionsRow.querySelector('.v121-hero-cta.primary');
      if (oldPrimary) oldPrimary.classList.remove('primary');
      actionsRow.insertBefore(btn, actionsRow.firstChild);
    }
  }


  function enhanceCompactRoomHeaders() {
    document.querySelectorAll('.v121-room-banner .v121-room-content').forEach(function (content) {
      if (content.querySelector('.v122-room-left')) return;
      const title = content.querySelector('.v121-room-title');
      const sub = content.querySelector('.v121-room-sub');
      if (!title) return;
      const left = document.createElement('div');
      left.className = 'v122-room-left';
      content.insertBefore(left, content.firstChild);
      left.appendChild(title);
      if (sub) left.appendChild(sub);
    });
  }

  function enhanceRoadmapAccordion() {
    const grid = document.getElementById('roadmapWeeksGrid');
    if (!grid) return;
    const cards = Array.from(grid.children).filter(function (el) {
      return el.nodeType === 1 && !el.dataset.v122AccInit;
    });
    if (!cards.length) return;

    // Pick first card with active/current indicator, or index 0
    let activeIdx = cards.findIndex(function (c) {
      return /hiện tại|đang học|tuần 1\b/i.test(c.textContent || '') ||
             c.classList.contains('border-indigo-400') ||
             c.classList.contains('ring-2');
    });
    if (activeIdx < 0) activeIdx = 0;

    cards.forEach(function (card, idx) {
      card.dataset.v122AccInit = '1';
      card.classList.add('v122-week-card');
      const isOpen = idx === activeIdx;
      card.classList.toggle('is-collapsed', !isOpen);

      const header = card.firstElementChild;
      if (header && !header.querySelector('.v122-week-toggle')) {
        header.classList.add('v122-week-head');
        header.setAttribute('role', 'button');
        header.setAttribute('tabindex', '0');
        header.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        const chev = document.createElement('span');
        chev.className = 'v122-week-toggle';
        chev.textContent = isOpen ? 'Thu gọn ▴' : 'Mở tuần ▾';
        header.appendChild(chev);

        const toggleFn = function (e) {
          if (e.target && e.target.closest && e.target.closest('button, a, input, select')) return;
          const nowCollapsed = card.classList.toggle('is-collapsed');
          header.setAttribute('aria-expanded', nowCollapsed ? 'false' : 'true');
          chev.textContent = nowCollapsed ? 'Mở tuần ▾' : 'Thu gọn ▴';
        };
        header.addEventListener('click', toggleFn);
        header.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleFn(e);
          }
        });
      }
    });
  }

  /* --------------------------------------------------------------------------
   * 4. Observers & Bootstrap
   * -------------------------------------------------------------------------- */
  let observersBound = false;
  function bindObservers() {
    if (observersBound) return;
    observersBound = true;

    document.addEventListener('visibilitychange', syncVideoPlayback);

    // Watch active tab changes
    const mainEl = document.querySelector('main');
    if (mainEl && typeof MutationObserver !== 'undefined') {
      const tabObs = new MutationObserver(function () {
        renderFiveGroupNav();
        syncVideoPlayback();
        if (getActiveTabKey() === 'dashboard') {
          setTimeout(enhanceUnifiedHeroCommand, 80);
          setTimeout(enhanceRoadmapAccordion, 120);
        }
      });
      document.querySelectorAll('section.tab-panel').forEach(function (sec) {
        tabObs.observe(sec, { attributes: true, attributeFilter: ['class'] });
      });
    }

    // Watch roadmap grid rerenders
    const rmGrid = document.getElementById('roadmapWeeksGrid');
    if (rmGrid && typeof MutationObserver !== 'undefined') {
      const rmObs = new MutationObserver(function () {
        setTimeout(enhanceRoadmapAccordion, 40);
      });
      rmObs.observe(rmGrid, { childList: true });
    }

    // Watch Hero Banner rerenders (e.g. TOD switcher clicks)
    const dash = document.getElementById('tab-dashboard');
    if (dash && typeof MutationObserver !== 'undefined') {
      const heroObs = new MutationObserver(function () {
        const banner = document.getElementById('v121HeroBanner');
        if (banner && !banner.querySelector('#v122HeroKpiGrid')) {
          enhanceUnifiedHeroCommand();
        }
      });
      heroObs.observe(dash, { childList: true, subtree: true });
    }


    // Watch hidden KPI row so unified Hero-Command KPI tiles stay 100% live-synced
    const kpiRow = document.getElementById('dashKpiCompactRow');
    if (kpiRow && typeof MutationObserver !== 'undefined') {
      let kpiTimer = null;
      const kpiObs = new MutationObserver(function () {
        clearTimeout(kpiTimer);
        kpiTimer = setTimeout(enhanceUnifiedHeroCommand, 120);
      });
      kpiObs.observe(kpiRow, { childList: true, characterData: true, subtree: true });
    }

    // Watch navErrorBadge updates
    const errBadge = document.getElementById('navErrorBadge');
    if (errBadge && typeof MutationObserver !== 'undefined') {
      const errObs = new MutationObserver(function () {
        renderFiveGroupNav();
      });
      errObs.observe(errBadge, { childList: true, characterData: true, attributes: true, subtree: true });
    }
  }

  function initAll() {
    try { document.body.classList.add('v122-redesign'); } catch (_) {}
    renderHeaderCinema();
    injectHeaderSceneControls();
    renderFiveGroupNav();
    enhanceUnifiedHeroCommand();
    enhanceCompactRoomHeaders();
    enhanceRoadmapAccordion();
    bindObservers();
  }

  window.IeltsHeaderCinemaV122 = {
    version: '122.0',
    scenes: HEADER_SCENES,
    navGroups: NAV_GROUPS,
    setHeaderScene: setHeaderScene,
    cycleHeaderScene: cycleHeaderScene,
    getActiveScene: getResolvedScene,
    refresh: initAll
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }
  window.addEventListener('load', function () {
    setTimeout(initAll, 320);
  });
})();
