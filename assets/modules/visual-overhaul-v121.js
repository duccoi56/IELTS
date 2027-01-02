/* ============================================================================
 * IELTS Mastery Studio — v121.0 Visual Overhaul (Phương án 3 — AAA 2K)
 * - Dynamic Time-of-Day 2K Dashboard Hero Banner (Morning / Golden / Night)
 * - Interactive 2K IELTS Journey World Map (8 Glowing Milestones + Scholar Pin)
 * - 4 Atmospheric 2K Skill Studio Room Headers (Reading/Listening/Writing/Speaking)
 * - 3D Holographic Flashcards + Sparkle Burst
 * - 3D Metallic Tilt Band Badges (5.0 -> 9.0) + Neon-Glass Radar Glow
 * ============================================================================ */
(function () {
  'use strict';

  const STORAGE_TOD = 'ielts_v121_hero_tod';
  const STORAGE_MOTION = 'ielts_v128_hero_motion';
  const STORAGE_STAGE = 'ielts_v121_world_stage';
  const ART_BASE = './assets/art/world/';

  const HERO_SCENE_ALIASES = {
    morning: 'morning_sun',
    golden: 'oxford_sunset',
    night: 'night_library'
  };

  const HERO_SCENES = {
    morning_sun: {
      id: 'morning_sun',
      label: 'Sáng nắng',
      icon: '☀️',
      greeting: 'Chào buổi sáng, Học giả IELTS',
      subtitle: 'Ánh nắng ban mai chuyển động nhẹ — hoàn hảo cho 15 phút Từ vựng & Reading tập trung.',
      img: './assets/art/header/header_morning_sun.webp',
      video: './assets/art/header/header_morning_sun.mp4',
      fx: 'sunmotes',
      motionClass: 'v128-kb-pan-right'
    },
    oxford_sunset: {
      id: 'oxford_sunset',
      label: 'Oxford chiều',
      icon: '🌇',
      greeting: 'Chiều vàng Oxford, sẵn sàng bứt phá',
      subtitle: 'Giờ vàng luyện Speaking, Listening & nâng cấp cấu trúc học thuật C1/C2.',
      img: './assets/art/header/header_oxford_sunset.webp',
      video: './assets/art/header/header_oxford_sunset.mp4',
      fx: 'sunmotes',
      motionClass: 'v128-kb-zoom-in'
    },
    tokyo_rain: {
      id: 'tokyo_rain',
      label: 'Tokyo mưa',
      icon: '🌧️',
      greeting: 'Mưa đêm Tokyo — tập trung sâu',
      subtitle: 'Nhịp mưa rơi thư giãn giúp tăng độ sâu khi luyện Listening & Reading dài.',
      img: './assets/art/header/header_tokyo_rain.webp',
      video: './assets/art/header/header_tokyo_rain.mp4',
      fx: 'rain',
      motionClass: 'v128-kb-pan-left'
    },
    night_library: {
      id: 'night_library',
      label: 'Thư viện đêm',
      icon: '🌙',
      greeting: 'Thư viện đêm tĩnh lặng, chiều sâu học thuật',
      subtitle: 'Không gian ánh đèn ấm lý tưởng cho Writing Essay & ôn tập SRS.',
      img: './assets/art/header/header_night_library.webp',
      video: './assets/art/header/header_night_library.mp4',
      fx: 'fireflies',
      motionClass: 'v128-kb-zoom-out'
    },
    sakura_studio: {
      id: 'sakura_studio',
      label: 'Hoa anh đào',
      icon: '🌸',
      greeting: 'Mùa hoa anh đào — cảm hứng mỗi ngày',
      subtitle: 'Cánh hoa rơi chậm rãi cùng bàn học 2K giúp duy trì chuỗi Streak bền bỉ.',
      img: './assets/art/desk/desk_sakura.webp',
      fx: 'sakura',
      motionClass: 'v128-kb-pan-right'
    },
    kyoto_matcha: {
      id: 'kyoto_matcha',
      label: 'Kyoto Matcha',
      icon: '🍵',
      greeting: 'Tĩnh tại kiểu Kyoto, học chắc từng Band',
      subtitle: 'Không gian xanh dịu mắt giảm mỏi khi đọc hiểu & phân tích đề Writing.',
      img: './assets/art/desk/desk_matcha.webp',
      fx: 'sunmotes',
      motionClass: 'v128-kb-zoom-in'
    },
    alpine_snow: {
      id: 'alpine_snow',
      label: 'Cabin tuyết',
      icon: '❄️',
      greeting: 'Cabin tuyết ấm áp — giữ nhịp học ổn định',
      subtitle: 'Tuyết rơi nhẹ ngoài khung cửa, tập trung trọn vẹn cho mục tiêu IELTS hôm nay.',
      img: './assets/art/desk/desk_alpine_cabin.webp',
      fx: 'snow',
      motionClass: 'v128-kb-pan-left'
    },
    lofi_aurora: {
      id: 'lofi_aurora',
      label: 'Đêm cực quang',
      icon: '🌌',
      greeting: 'Đêm cực quang — bứt tốc mục tiêu Band',
      subtitle: 'Ánh sao chuyển động êm dịu cho phiên ôn tập sâu & chinh phục Boss 2K.',
      img: './assets/art/focus/focus_lofi.webp',
      fx: 'aurora',
      motionClass: 'v128-kb-zoom-out'
    }
  };
  const HERO_SCENE_ORDER = [
    'morning_sun', 'oxford_sunset', 'tokyo_rain', 'night_library',
    'sakura_studio', 'kyoto_matcha', 'alpine_snow', 'lofi_aurora'
  ];

  const WORLD_STAGES = [
    { id: 1, band: 'A0–A1', name: 'Làng Khởi Đầu', x: 11, y: 74, tab: 'vocab', icon: '🌱', desc: 'Xây nền phát âm chuẩn IPA, 800 từ vựng cốt lõi và thói quen học 15 phút mỗi ngày.' },
    { id: 2, band: 'A2 / 4.5', name: 'Cánh Đồng Ngữ Pháp', x: 23, y: 57, tab: 'grammar', icon: '🌾', desc: 'Làm chủ 12 thì cốt lõi, mệnh đề quan hệ và cấu trúc câu học thuật không sai vặt.' },
    { id: 3, band: 'B1 / 5.0', name: 'Thư Viện Cổ Điển', x: 35, y: 70, tab: 'reading', icon: '📚', desc: 'Luyện Skimming & Scanning, xử lý bẫy True/False/Not Given và nghe hiểu ý chính.' },
    { id: 4, band: '5.5', name: 'Cầu Hổ Phách', x: 47, y: 49, tab: 'listening', icon: '🌉', desc: 'Nắm vững Paraphrasing, Collocations học thuật và bắt bẫy Distractors trong Listening.' },
    { id: 5, band: '6.0', name: 'Tháp Đồng Hồ', x: 58, y: 63, tab: 'writing', icon: '🕰️', desc: 'Viết mạch lạc Writing Task 1 Overview & phản xạ tự nhiên Speaking Part 1–2.' },
    { id: 6, band: '6.5–7.0', name: 'Học Viện Oxford', x: 70, y: 42, tab: 'speaking', icon: '🏛️', desc: 'Lập luận sắc bén Writing Task 2, đọc hiểu đoạn học thuật dài và Speaking Part 3.' },
    { id: 7, band: '7.5–8.0', name: 'Đỉnh Thiên Văn', x: 81, y: 54, tab: 'reading', icon: '🔭', desc: 'Đảo ngữ C1/C2, từ vựng sắc thái chính xác và tốc độ xử lý đề áp lực cao.' },
    { id: 8, band: '8.5–9.0', name: 'Thành Cổ Thiên Đường', x: 90, y: 26, tab: 'mocktest', icon: '👑', desc: 'Chinh phục Full Mock Exam 4 kỹ năng & đạt đẳng cấp học giả Band 8.5–9.0.' }
  ];

  const SKILL_ROOMS = [
    {
      tabId: 'tab-reading',
      key: 'reading',
      badge: 'OXFORD CLASSICAL LIBRARY • 2K',
      title: 'Phòng Đọc Học Thuật',
      subtitle: 'Tập trung sâu — Skimming, Scanning, Evidence Highlight & giải bẫy TFNG.',
      img: ART_BASE + 'room_reading.webp',
      accent: '#d97706',
      icon: '📖'
    },
    {
      tabId: 'tab-listening',
      key: 'listening',
      badge: 'BBC LONDON ACOUSTIC STUDIO • 2K',
      title: 'Phòng Thu Nghe Quốc Tế',
      subtitle: 'Rèn tai chuẩn Anh-Úc — Shadowing, Dictation & bắt bẫy Distractors 0ms.',
      img: ART_BASE + 'room_listening.webp',
      accent: '#6366f1',
      icon: '🎧'
    },
    {
      tabId: 'tab-writing',
      key: 'writing',
      badge: 'MAHOGANY SCHOLAR STUDY • 2K',
      title: 'Phòng Viết Học Thuật C1/C2',
      subtitle: 'Lập luận sắc bén — Task 1 Overview, Task 2 Essay & nâng cấp Paraphrase.',
      img: ART_BASE + 'room_writing.webp',
      accent: '#0d9488',
      icon: '✒️'
    },
    {
      tabId: 'tab-speaking',
      key: 'speaking',
      badge: 'BRITISH CONSERVATORY LOUNGE • 2K',
      title: 'Phòng Phỏng Vấn 1-1',
      subtitle: 'Tự tin trôi chảy — Cue Card Part 2, phản xạ Part 3 & chấm phát âm trực quan.',
      img: ART_BASE + 'room_speaking.webp',
      accent: '#059669',
      icon: '🎙️'
    }
  ];


  const BAND_MEDALLIONS = [
    { band: 5.0, code: '5.0', title: 'Bronze Scholar', vi: 'Học Giả Đồng', tier: 'bronze', icon: '🥉', req: 'Nền tảng vững chắc' },
    { band: 6.0, code: '6.0', title: 'Silver Strategist', vi: 'Chiến Lược Bạc', tier: 'silver', icon: '🥈', req: 'Mở khóa Du học' },
    { band: 7.0, code: '7.0', title: 'Gold Fellow', vi: 'Học Viện Vàng', tier: 'gold', icon: '🥇', req: 'Chuẩn Học Bổng' },
    { band: 8.0, code: '8.0', title: 'Emerald Laureate', vi: 'Ngọc Lục Bảo', tier: 'emerald', icon: '💎', req: 'Xuất sắc C1+' },
    { band: 9.0, code: '9.0', title: 'Diamond Sovereign', vi: 'Kim Cương Đỉnh Cao', tier: 'diamond', icon: '👑', req: 'Bậc Thầy IELTS' }
  ];

  function detectAutoTod() {
    const h = new Date().getHours();
    if (h >= 5 && h < 15) return 'morning_sun';
    if (h >= 15 && h < 19) return 'oxford_sunset';
    if (h >= 19 && h < 22) return 'tokyo_rain';
    return 'night_library';
  }

  function getSavedTod() {
    try {
      let v = localStorage.getItem(STORAGE_TOD);
      if (v && HERO_SCENE_ALIASES[v]) v = HERO_SCENE_ALIASES[v];
      if (v && HERO_SCENES[v]) return v;
    } catch (_) {}
    return 'auto';
  }

  function isHeroMotionEnabled() {
    try {
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
      const v = localStorage.getItem(STORAGE_MOTION);
      if (v === '0') return false;
    } catch (_) {}
    return true;
  }

  function toggleHeroMotion() {
    const next = !isHeroMotionEnabled();
    try { localStorage.setItem(STORAGE_MOTION, next ? '1' : '0'); } catch (_) {}
    renderHeroBanner();
    setTimeout(ensureDashboardOrder, 250);
    setTimeout(ensureDashboardOrder, 900);
    const dashEl = document.getElementById('tab-dashboard');
    if (dashEl && typeof MutationObserver !== 'undefined' && !dashEl.dataset.v128OrderObs) {
      dashEl.dataset.v128OrderObs = '1';
      let obsLock = false;
      new MutationObserver(function () {
        if (obsLock) return;
        const subBar = document.getElementById('dashSubTabsBar');
        const hero = document.getElementById('v121HeroBanner');
        if (subBar && hero && subBar.parentNode === dashEl && subBar.nextElementSibling !== hero) {
          obsLock = true;
          subBar.insertAdjacentElement('afterend', hero);
          setTimeout(function () { obsLock = false; }, 0);
        }
      }).observe(dashEl, { childList: true });
    }
  }

  function getActiveTodKey() {
    const saved = getSavedTod();
    return saved === 'auto' ? detectAutoTod() : saved;
  }

  function computeBandFromState(st) {
    if (!st || typeof st !== 'object') return null;
    const b = st.bands || st.currentBands;
    if (b && typeof b === 'object') {
      const vals = [b.listening, b.reading, b.writing, b.speaking]
        .map(v => parseFloat(v))
        .filter(v => Number.isFinite(v) && v >= 1 && v <= 9);
      if (vals.length === 4) {
        const avg = vals.reduce((a, c) => a + c, 0) / 4;
        return Math.min(9, Math.max(4, Math.round(avg * 2) / 2));
      }
    }
    const xp = Number(st.xp || 0);
    if (xp >= 2500) return 8.0;
    if (xp >= 1200) return 7.0;
    if (xp >= 450) return 6.5;
    if (xp >= 150) return 6.0;
    return null;
  }

  function detectUserBand() {
    try {
      const bandEl = document.getElementById('kpiCurrentOverall') ||
                     document.getElementById('dashOverallBand') ||
                     document.getElementById('v79BandPill');
      if (bandEl) {
        const m = String(bandEl.textContent || '').match(/(\d(?:\.\d)?)/);
        if (m) return Math.min(9, Math.max(4, parseFloat(m[1])));
      }
      if (window.appState) {
        const fromLive = computeBandFromState(window.appState);
        if (fromLive !== null) return fromLive;
      }
      const raw = localStorage.getItem('ielts_mastery_state_v2') ||
                  localStorage.getItem('ielts_app_state_v1') ||
                  localStorage.getItem('ieltsState');
      if (raw) {
        const parsed = JSON.parse(raw);
        const fromLs = computeBandFromState(parsed);
        if (fromLs !== null) return fromLs;
      }
    } catch (_) {}
    return 6.0;
  }

  function detectUserStage() {
    try {
      const saved = parseInt(localStorage.getItem(STORAGE_STAGE) || '', 10);
      if (saved >= 1 && saved <= 8) return saved;
    } catch (_) {}
    const b = detectUserBand();
    if (b >= 8.5) return 8;
    if (b >= 7.5) return 7;
    if (b >= 6.5) return 6;
    if (b >= 6.0) return 5;
    if (b >= 5.5) return 4;
    if (b >= 5.0) return 3;
    return 2;
  }

  function switchAppTab(tabKey) {
    try {
      if (typeof window.switchTab === 'function') {
        window.switchTab(tabKey);
        return;
      }
      const btn = document.querySelector(`[data-tab="${tabKey}"]`) ||
                  document.querySelector(`button[onclick*="switchTab('${tabKey}')"]`);
      if (btn) btn.click();
    } catch (_) {}
  }

  function attachParallax(el, imgSelector, strength) {
    if (!el || el.dataset.v121Parallax === '1') return;
    el.dataset.v121Parallax = '1';
    const maxShift = strength || 10;
    el.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      const img = imgSelector ? el.querySelector(imgSelector) : el;
      if (img) {
        img.style.transform = `scale(1.06) translate3d(${(-nx * maxShift).toFixed(1)}px, ${(-ny * maxShift).toFixed(1)}px, 0)`;
      }
    });
    el.addEventListener('pointerleave', function () {
      const img = imgSelector ? el.querySelector(imgSelector) : el;
      if (img) img.style.transform = 'scale(1.03) translate3d(0,0,0)';
    });
  }

  /* --------------------------------------------------------------------------
   * 1. Dynamic Animated 2K Dashboard Hero Banner (Top of Today)
   * -------------------------------------------------------------------------- */
  let heroFxRaf = 0;

  function stopHeroFx() {
    if (heroFxRaf) {
      cancelAnimationFrame(heroFxRaf);
      heroFxRaf = 0;
    }
  }

  function startHeroFxCanvas(canvas, fxType) {
    stopHeroFx();
    if (!canvas || !fxType) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    function resize() {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(240, Math.round(rect.width * dpr));
      canvas.height = Math.max(140, Math.round(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();

    const w = () => canvas.clientWidth || 360;
    const h = () => canvas.clientHeight || 220;
    const count = fxType === 'rain' ? 42 : fxType === 'snow' ? 36 : fxType === 'sakura' ? 22 : 26;
    const particles = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * w(),
        y: Math.random() * h(),
        r: fxType === 'sakura' ? (3.5 + Math.random() * 3.5) : fxType === 'snow' ? (1.4 + Math.random() * 2.4) : (1.2 + Math.random() * 2.6),
        vx: fxType === 'rain' ? -1.4 : fxType === 'sakura' ? (-0.45 - Math.random() * 0.65) : ((Math.random() - 0.5) * 0.4),
        vy: fxType === 'rain' ? (5.5 + Math.random() * 3.5) : fxType === 'snow' ? (0.55 + Math.random() * 0.85) : fxType === 'sakura' ? (0.45 + Math.random() * 0.65) : (-0.18 - Math.random() * 0.35),
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.04,
        alpha: 0.3 + Math.random() * 0.55
      });
    }

    let lastT = 0;
    function tick(ts) {
      if (!canvas.isConnected) { stopHeroFx(); return; }
      if (document.hidden) {
        heroFxRaf = requestAnimationFrame(tick);
        return;
      }
      if (ts - lastT < 28) {
        heroFxRaf = requestAnimationFrame(tick);
        return;
      }
      lastT = ts;
      const cw = w();
      const ch = h();
      ctx.clearRect(0, 0, cw, ch);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.phase += 0.03;
        p.x += p.vx + (fxType !== 'rain' ? Math.sin(p.phase) * 0.3 : 0);
        p.y += p.vy;
        p.rot += p.vrot;

        if (p.y > ch + 12) { p.y = -10; p.x = Math.random() * cw; }
        if (p.y < -12) { p.y = ch + 10; p.x = Math.random() * cw; }
        if (p.x > cw + 14) p.x = -10;
        if (p.x < -14) p.x = cw + 10;

        if (fxType === 'rain') {
          ctx.strokeStyle = 'rgba(186, 230, 253, ' + (p.alpha * 0.55).toFixed(2) + ')';
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - 3.5, p.y + 13);
          ctx.stroke();
        } else if (fxType === 'sakura') {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = 'rgba(255, 209, 224, ' + p.alpha.toFixed(2) + ')';
          ctx.beginPath();
          ctx.ellipse(0, 0, p.r, p.r * 0.56, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (fxType === 'snow') {
          ctx.fillStyle = 'rgba(241, 245, 249, ' + p.alpha.toFixed(2) + ')';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        } else if (fxType === 'aurora') {
          const glow = 0.35 + 0.45 * Math.abs(Math.sin(p.phase));
          ctx.fillStyle = (i % 2 === 0 ? 'rgba(110, 231, 183, ' : 'rgba(165, 180, 252, ') + glow.toFixed(2) + ')';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // sunmotes & fireflies
          const glow = 0.25 + 0.55 * Math.abs(Math.sin(p.phase));
          ctx.fillStyle = (fxType === 'fireflies' ? 'rgba(253, 224, 71, ' : 'rgba(254, 243, 199, ') + glow.toFixed(2) + ')';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      heroFxRaf = requestAnimationFrame(tick);
    }
    heroFxRaf = requestAnimationFrame(tick);
  }

  function renderHeroBanner() {
    const dash = document.getElementById('tab-dashboard');
    const subBar = document.getElementById('dashSubTabsBar');
    if (!dash || !subBar) return;

    let banner = document.getElementById('v121HeroBanner');
    if (!banner) {
      banner = document.createElement('section');
      banner.id = 'v121HeroBanner';
      banner.className = 'v121-hero-banner';
      banner.setAttribute('aria-label', 'Không gian IELTS 2K chuyển động');
    }
    if (subBar.nextElementSibling !== banner) {
      subBar.insertAdjacentElement('afterend', banner);
    }

    const saved = getSavedTod();
    const activeKey = getActiveTodKey();
    const scene = HERO_SCENES[activeKey] || HERO_SCENES.morning_sun;
    const motionOn = isHeroMotionEnabled();
    const band = detectUserBand().toFixed(1);
    const stageId = detectUserStage();
    const stageObj = WORLD_STAGES[stageId - 1] || WORLD_STAGES[0];

    banner.dataset.tod = activeKey;
    banner.dataset.motion = motionOn ? 'on' : 'off';

    const sceneBtnsHtml = HERO_SCENE_ORDER.map(function (key) {
      const sc = HERO_SCENES[key];
      const active = saved === key ? 'is-active' : '';
      return `<button type="button" class="v121-tod-btn ${active}" data-tod="${sc.id}" title="Phông nền ${sc.label}${sc.video ? ' (Video chuyển động)' : ' (2K chuyển động)'}">${sc.icon} ${sc.label}</button>`;
    }).join('');

    const videoLayer = (scene.video && motionOn)
      ? `<video class="v128-hero-video" autoplay loop muted playsinline preload="metadata" poster="${scene.img}" aria-hidden="true"><source src="${scene.video}" type="video/mp4"></video>`
      : '';

    banner.innerHTML = `
      <img class="v121-hero-bg ${motionOn ? ('v128-hero-animated ' + (scene.motionClass || 'v128-kb-pan-right')) : ''}" src="${scene.img}" alt="${scene.greeting}" loading="eager" decoding="async">
      ${videoLayer}
      <canvas class="v128-hero-fx-canvas" aria-hidden="true"></canvas>
      <div class="v121-hero-scrim"></div>
      <div class="v121-hero-content">
        <div class="v121-hero-top">
          <div class="v128-hero-brand-row">
            <span class="v121-hero-pill">✨ IELTS STUDIO 2K • ${scene.icon} ${scene.label.toUpperCase()}</span>
            <button type="button" class="v128-motion-toggle ${motionOn ? 'is-on' : ''}" id="v128HeroMotionBtn" title="Bật/tắt chuyển động phông nền">
              <span class="v128-live-dot"></span>${motionOn ? 'Nền động' : 'Nền tĩnh'}
            </button>
          </div>
          <div class="v121-tod-switcher v128-scene-strip" role="group" aria-label="Chọn phông nền chuyển động">
            <button type="button" class="v121-tod-btn ${saved === 'auto' ? 'is-active' : ''}" data-tod="auto" title="Tự động theo giờ máy">🕒 Tự động</button>
            ${sceneBtnsHtml}
          </div>
        </div>
        <div class="v121-hero-main">
          <div>
            <h2 class="v121-hero-title">${scene.greeting}</h2>
            <p class="v121-hero-sub">${scene.subtitle}</p>
          </div>
          <div class="v121-hero-badges">
            <span class="v121-hero-stat">🎯 Band ${band}</span>
            <span class="v121-hero-stat">🗺️ Chặng ${stageObj.id}/8 • ${stageObj.name}</span>
          </div>
        </div>
        <div class="v121-hero-actions">
          <button type="button" class="v121-hero-cta primary" data-v121-action="roadmap">🗺️ Mở Bản đồ 8 Chặng</button>
          <button type="button" class="v121-hero-cta" data-v121-action="boss">⚔️ Boss Arena 2K</button>
          <button type="button" class="v121-hero-cta" data-v121-action="desk">🏡 Dream Desk</button>
        </div>
      </div>
    `;

    banner.querySelectorAll('.v121-tod-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setHeroTimeOfDay(btn.dataset.tod);
      });
    });

    const motionBtn = banner.querySelector('#v128HeroMotionBtn');
    if (motionBtn) {
      motionBtn.addEventListener('click', toggleHeroMotion);
    }

    const vid = banner.querySelector('.v128-hero-video');
    if (vid) {
      vid.play().catch(function () {});
    }

    const fxCanvas = banner.querySelector('.v128-hero-fx-canvas');
    if (motionOn && fxCanvas) {
      startHeroFxCanvas(fxCanvas, scene.fx);
    } else {
      stopHeroFx();
    }

    banner.querySelectorAll('[data-v121-action]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const act = btn.dataset.v121Action;
        if (act === 'roadmap') {
          const rmBtn = document.getElementById('dashSubRoadmapBtn');
          if (rmBtn) rmBtn.click();
          setTimeout(function () {
            const wm = document.getElementById('v121WorldMapCard');
            if (wm) wm.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 120);
        } else if (act === 'boss') {
          if (window.IeltsBossAAA_V120 && typeof window.IeltsBossAAA_V120.openLobby === 'function') {
            window.IeltsBossAAA_V120.openLobby('bosses');
          } else {
            const bBtn = document.querySelector('[data-action="open-boss"], #openBossArenaBtn, #v101OpenBossBtn');
            if (bBtn) bBtn.click();
          }
        } else if (act === 'desk') {
          if (window.IeltsDreamDeskV104 && typeof window.IeltsDreamDeskV104.openDreamDeskModal === 'function') {
            window.IeltsDreamDeskV104.openDreamDeskModal();
          } else {
            const sBtn = document.querySelector('[data-action="open-studio"], #openStudioDeskBtn, #v104OpenDreamDeskBtn');
            if (sBtn) sBtn.click();
          }
        }
      });
    });

    attachParallax(banner, '.v121-hero-bg', 10);
  }

  function setHeroTimeOfDay(mode) {
    const valid = mode === 'auto' || !!HERO_SCENES[mode];
    if (!valid) return;
    try { localStorage.setItem(STORAGE_TOD, mode); } catch (_) {}
    renderHeroBanner();
  }

  /* --------------------------------------------------------------------------
   * 2. Interactive 2K IELTS Journey World Map (8 Glowing Milestones)
   * -------------------------------------------------------------------------- */
  function renderWorldMap() {
    const dash = document.getElementById('tab-dashboard');
    const subBar = document.getElementById('dashSubTabsBar');
    if (!dash || !subBar) return;

    let card = document.getElementById('v121WorldMapCard');
    if (!card) {
      card = document.createElement('section');
      card.id = 'v121WorldMapCard';
      card.className = 'v121-worldmap-card';
      card.setAttribute('aria-label', 'Bản đồ Thế giới 8 Chặng IELTS 2K');
    }
    const hero = document.getElementById('v121HeroBanner');
    const anchor = hero || subBar;
    if (anchor.nextElementSibling !== card) {
      anchor.insertAdjacentElement('afterend', card);
    }

    const activeStage = detectUserStage();
    const selObj = WORLD_STAGES[activeStage - 1] || WORLD_STAGES[0];

    const svgPoints = WORLD_STAGES.map(s => `${s.x},${s.y}`).join(' ');
    const completedPoints = WORLD_STAGES.slice(0, activeStage).map(s => `${s.x},${s.y}`).join(' ');

    const nodesHtml = WORLD_STAGES.map(function (s) {
      const stateClass = s.id < activeStage ? 'is-done' : (s.id === activeStage ? 'is-current' : 'is-locked');
      return `
        <button type="button" class="v121-map-node ${stateClass}" data-stage="${s.id}"
          style="left:${s.x}%;top:${s.y}%;"
          title="Chặng ${s.id}: ${s.name} (${s.band})"
          aria-label="Chặng ${s.id} ${s.name} ${s.band}">
          ${s.id === activeStage ? '<span class="v121-scholar-pin" aria-hidden="true">🎓</span>' : ''}
          <span class="v121-node-dot">${s.id}</span>
          <span class="v121-node-label">${s.band}</span>
        </button>
      `;
    }).join('');

    card.innerHTML = `
      <div class="v121-wm-head">
        <div>
          <span class="v121-wm-eyebrow">🗺️ INTERACTIVE 2K WORLD MAP • LỘ TRÌNH 8 CHẶNG</span>
          <h3 class="v121-wm-title">Hành trình chinh phục Band 8.5+</h3>
        </div>
        <span class="v121-wm-progress-pill">Chặng hiện tại: <strong>${selObj.id}/8 (${selObj.band})</strong></span>
      </div>
      <div class="v121-wm-stage-wrap">
        <img class="v121-wm-bg" src="${ART_BASE}world_map_8stages.webp" alt="Bản đồ 8 chặng IELTS 2K" loading="lazy" decoding="async">
        <svg class="v121-wm-path" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <polyline points="${svgPoints}" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="0.9" stroke-dasharray="1.8 1.4" stroke-linecap="round" stroke-linejoin="round" />
          <polyline points="${completedPoints}" fill="none" stroke="#fbbf24" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" class="v121-wm-glow-line" />
        </svg>
        ${nodesHtml}
      </div>
      <div class="v121-wm-briefing" id="v121WorldMapBriefing">
        <div class="v121-wm-brief-left">
          <span class="v121-wm-brief-icon">${selObj.icon}</span>
          <div>
            <div class="v121-wm-brief-title">Chặng ${selObj.id}: ${selObj.name} <span class="v121-wm-brief-band">${selObj.band}</span></div>
            <p class="v121-wm-brief-desc">${selObj.desc}</p>
          </div>
        </div>
        <button type="button" class="v121-wm-go-btn" data-go-tab="${selObj.tab}">Vào luyện chặng này →</button>
      </div>
    `;

    card.querySelectorAll('.v121-map-node').forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectWorldStage(parseInt(btn.dataset.stage, 10));
      });
    });

    const goBtn = card.querySelector('.v121-wm-go-btn');
    if (goBtn) {
      goBtn.addEventListener('click', function () {
        switchAppTab(goBtn.dataset.goTab || 'vocab');
      });
    }

    attachParallax(card.querySelector('.v121-wm-stage-wrap'), '.v121-wm-bg', 8);
  }

  function selectWorldStage(stageId) {
    if (!(stageId >= 1 && stageId <= 8)) return;
    try { localStorage.setItem(STORAGE_STAGE, String(stageId)); } catch (_) {}
    renderWorldMap();
    renderHeroBanner();
  }

  /* --------------------------------------------------------------------------
   * 3. 4 Atmospheric 2K Skill Studio Room Headers
   * -------------------------------------------------------------------------- */
  function renderSkillRoomHeaders() {
    SKILL_ROOMS.forEach(function (room) {
      const sec = document.getElementById(room.tabId);
      if (!sec) return;
      const bannerId = 'v121RoomBanner-' + room.key;
      if (document.getElementById(bannerId)) return;

      const el = document.createElement('div');
      el.id = bannerId;
      el.className = 'v121-room-banner';
      el.style.setProperty('--v121-room-accent', room.accent);
      el.innerHTML = `
        <img class="v121-room-bg" src="${room.img}" alt="${room.title}" loading="lazy" decoding="async">
        <div class="v121-room-scrim"></div>
        <div class="v121-room-content">
          <span class="v121-room-badge">${room.icon} ${room.badge}</span>
          <h2 class="v121-room-title">${room.title}</h2>
          <p class="v121-room-sub">${room.subtitle}</p>
        </div>
      `;
      sec.insertBefore(el, sec.firstChild);
      attachParallax(el, '.v121-room-bg', 10);
    });
  }

  /* --------------------------------------------------------------------------
   * 4. 3D Holographic Flashcards + Sparkle Burst
   * -------------------------------------------------------------------------- */
  function triggerSparkleBurst(anchorEl) {
    const target = anchorEl || document.getElementById('vocabFlipStage');
    if (!target) return;
    const rect = target.getBoundingClientRect();
    const host = document.createElement('div');
    host.className = 'v121-sparkle-host';
    host.style.left = (rect.left + rect.width / 2) + 'px';
    host.style.top = (rect.top + rect.height / 2) + 'px';
    const colors = ['#fbbf24', '#38bdf8', '#a855f7', '#34d399', '#f472b6'];
    for (let i = 0; i < 14; i++) {
      const p = document.createElement('span');
      p.className = 'v121-sparkle-dot';
      const angle = (Math.PI * 2 * i) / 14 + (Math.random() * 0.25);
      const dist = 42 + Math.random() * 54;
      p.style.setProperty('--dx', (Math.cos(angle) * dist).toFixed(1) + 'px');
      p.style.setProperty('--dy', (Math.sin(angle) * dist).toFixed(1) + 'px');
      p.style.background = colors[i % colors.length];
      host.appendChild(p);
    }
    document.body.appendChild(host);
    setTimeout(function () { host.remove(); }, 750);
  }

  function enhanceHolographicFlashcards() {
    const stage = document.getElementById('vocabFlipStage');
    if (!stage || stage.dataset.v121Holo === '1') return;
    stage.dataset.v121Holo = '1';
    stage.classList.add('v121-holo-stage');

    const faces = [
      document.getElementById('vocabCardTapArea'),
      document.getElementById('cardRevealContainer')
    ].filter(Boolean);

    faces.forEach(function (face) {
      face.classList.add('v121-holo-card');
    });

    stage.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      const rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = ((e.clientX - rect.left) / rect.width) * 100;
      const py = ((e.clientY - rect.top) / rect.height) * 100;
      const rx = ((py - 50) / 50) * -6;
      const ry = ((px - 50) / 50) * 6;
      stage.style.setProperty('--hx', px.toFixed(1) + '%');
      stage.style.setProperty('--hy', py.toFixed(1) + '%');
      stage.style.setProperty('--rx', rx.toFixed(2) + 'deg');
      stage.style.setProperty('--ry', ry.toFixed(2) + 'deg');
    });

    stage.addEventListener('pointerleave', function () {
      stage.style.setProperty('--hx', '50%');
      stage.style.setProperty('--hy', '50%');
      stage.style.setProperty('--rx', '0deg');
      stage.style.setProperty('--ry', '0deg');
    });

    stage.addEventListener('click', function () {
      triggerSparkleBurst(stage);
    });
  }

  /* --------------------------------------------------------------------------
   * 5. 3D Metallic Tilt Band Badges (5.0 -> 9.0) + Neon-Glass Radar Glow
   * -------------------------------------------------------------------------- */
  function renderBandBadges() {
    const dash = document.getElementById('tab-dashboard');
    const radar = document.getElementById('dashBandRadarCard');
    if (!dash || !radar) return;

    radar.classList.add('v121-radar-glow');

    let card = document.getElementById('v121BandBadgesCard');
    if (!card) {
      card = document.createElement('section');
      card.id = 'v121BandBadgesCard';
      card.className = 'v121-badges-card';
      card.setAttribute('aria-label', 'Bộ Huy Chương Kim Loại 3D Band 5.0 đến 9.0');
      radar.insertAdjacentElement('beforebegin', card);
    }

    const userBand = detectUserBand();

    const itemsHtml = BAND_MEDALLIONS.map(function (m) {
      const unlocked = userBand >= m.band;
      return `
        <div class="v121-medal v121-medal-${m.tier} ${unlocked ? 'is-unlocked' : 'is-locked'}" tabindex="0">
          <div class="v121-medal-shine"></div>
          <div class="v121-medal-icon">${m.icon}</div>
          <div class="v121-medal-band">Band ${m.code}</div>
          <div class="v121-medal-title">${m.vi}</div>
          <div class="v121-medal-status">${unlocked ? '✓ Đã mở khóa' : m.req}</div>
        </div>
      `;
    }).join('');

    card.innerHTML = `
      <div class="v121-badges-head">
        <div>
          <span class="v121-badges-eyebrow">🏅 BỘ SƯU TẬP HUY CHƯƠNG KIM LOẠI 3D</span>
          <h3 class="v121-badges-title">Cột mốc Danh hiệu Band 5.0 → 9.0</h3>
        </div>
        <span class="v121-badges-curr">Hiện tại: <strong>Band ${userBand.toFixed(1)}</strong></span>
      </div>
      <div class="v121-medals-grid">${itemsHtml}</div>
    `;

    card.querySelectorAll('.v121-medal').forEach(function (medal) {
      medal.addEventListener('pointermove', function (e) {
        if (e.pointerType === 'touch') return;
        const r = medal.getBoundingClientRect();
        if (!r.width || !r.height) return;
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        const rx = (0.5 - y) * 18;
        const ry = (x - 0.5) * 18;
        medal.style.transform = `perspective(650px) rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg) translateY(-3px)`;
        medal.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
        medal.style.setProperty('--my', (y * 100).toFixed(1) + '%');
      });
      medal.addEventListener('pointerleave', function () {
        medal.style.transform = 'perspective(650px) rotateX(0deg) rotateY(0deg) translateY(0)';
      });
    });
  }

  /* --------------------------------------------------------------------------
   * 6. Bootstrap & Public API
   * -------------------------------------------------------------------------- */
  function ensureDashboardOrder() {
    const subBar = document.getElementById('dashSubTabsBar');
    const hero = document.getElementById('v121HeroBanner');
    const wm = document.getElementById('v121WorldMapCard');
    if (subBar && hero && subBar.nextElementSibling !== hero) {
      subBar.insertAdjacentElement('afterend', hero);
    }
    const anchor = hero || subBar;
    if (anchor && wm && anchor.nextElementSibling !== wm) {
      anchor.insertAdjacentElement('afterend', wm);
    }
  }

  function bindDashboardSubtabSync() {
    if (document.body.dataset.v121SubSync === '1') return;
    document.body.dataset.v121SubSync = '1';
    ['dashSubTodayBtn', 'dashSubRoadmapBtn', 'dashSubStatsBtn'].forEach(function (id) {
      const btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener('click', function () {
          setTimeout(function () {
            ensureDashboardOrder();
            renderBandBadges();
            renderHeroBanner();
          }, 30);
          setTimeout(ensureDashboardOrder, 160);
        });
      }
    });
    const sliders = document.getElementById('bandSlidersContainer');
    if (sliders) {
      sliders.addEventListener('change', function () {
        setTimeout(function () {
          renderBandBadges();
          renderHeroBanner();
          renderWorldMap();
        }, 60);
      });
    }
  }

  function initAll() {
    try { document.body.classList.add('v121-visual-overhaul'); } catch (_) {}
    renderHeroBanner();
    renderWorldMap();
    renderSkillRoomHeaders();
    const oldGallery = document.getElementById('v121VocabDeckGallery'); if (oldGallery) oldGallery.remove();
    enhanceHolographicFlashcards();
    renderBandBadges();
    ensureDashboardOrder();
    bindDashboardSubtabSync();
  }

  window.IeltsVisualOverhaulV121 = {
    version: 'v121.0',
    heroScenes: HERO_SCENES,
    worldStages: WORLD_STAGES,
    skillRooms: SKILL_ROOMS,
    bandMedallions: BAND_MEDALLIONS,
    setHeroTimeOfDay: setHeroTimeOfDay,
    selectWorldStage: selectWorldStage,
    triggerSparkleBurst: triggerSparkleBurst,
    refresh: initAll,
    getManifest: function () {
      return {
        version: 'v121.0',
        heroCount: Object.keys(HERO_SCENES).length,
        worldStages: WORLD_STAGES.length,
        skillRooms: SKILL_ROOMS.length,
        bandMedallions: BAND_MEDALLIONS.length,
        activeTod: getActiveTodKey(),
        activeStage: detectUserStage()
      };
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }
  window.addEventListener('load', function () {
    setTimeout(initAll, 250);
  });
})();
