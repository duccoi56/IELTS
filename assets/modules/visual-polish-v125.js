/**
 * IELTS Mastery Studio v125.0 — Visual Polish Engine
 * 1. Smooth crossfade + dominant color backdrop for 6x 2K Focus Room scenes (zero hitch/flash)
 * 2. Adaptive Contrast Scrim for light/dark background images (WCAG AA readability)
 * 3. Automatic prefers-reduced-motion & battery-saver guard (pauses decorative video/particles)
 */
(function initVisualPolishV125() {
  'use strict';

  if (window.IeltsVisualPolishV125) return;

  const SCENE_DOMINANT_COLORS = {
    rain:    '#1b2838',
    brown:   '#3b1f14',
    lofi:    '#261c34',
    library: '#221b15',
    wind:    '#192c27',
    desk:    '#2a261e'
  };

  const FOCUS_SCENE_URLS = [
    './assets/art/focus/focus_rain.webp',
    './assets/art/focus/focus_brown.webp',
    './assets/art/focus/focus_lofi.webp',
    './assets/art/focus/focus_library.webp',
    './assets/art/focus/focus_wind.webp',
    './assets/art/desk/desk_matcha.webp'
  ];

  const preloadedCache = new Map();
  let sceneTransitionToken = 0;
  let sceneSwapTimer = null;
  let reducedMotionActive = false;
  let manualReducedOverride = null;

  // ==================== 1. IDLE PRELOAD + ZERO-HITCH 2K SCENE CROSSFADE ====================
  function preloadSceneUrl(url) {
    if (!url || preloadedCache.has(url)) return preloadedCache.get(url);
    const img = new Image();
    img.decoding = 'async';
    img.src = url;
    preloadedCache.set(url, img);
    return img;
  }

  function warmFocusScenesOnIdle() {
    const run = () => {
      FOCUS_SCENE_URLS.forEach(u => preloadSceneUrl(u));
      try {
        if (window.IeltsDreamDeskV104 && typeof window.IeltsDreamDeskV104.loadState === 'function' && typeof window.IeltsDreamDeskV104.getDeskArtPath === 'function') {
          const st = window.IeltsDreamDeskV104.loadState();
          if (st && st.theme) preloadSceneUrl(window.IeltsDreamDeskV104.getDeskArtPath(st.theme));
        }
      } catch (_) {}
    };
    if (typeof window.requestIdleCallback === 'function') {
      window.requestIdleCallback(run, { timeout: 2500 });
    } else {
      setTimeout(run, 1400);
    }
  }

  function applyDominantBackdrop(artStage, sceneId) {
    if (!artStage) return;
    const color = SCENE_DOMINANT_COLORS[sceneId] || '#1e293b';
    artStage.style.backgroundColor = color;
    artStage.setAttribute('data-v125-scene', sceneId || 'rain');
  }

  function transitionFocusScene(stageEl, sceneObj) {
    if (!stageEl || !sceneObj) return false;
    const artStage = stageEl.querySelector('#v114FocusArtStage');
    const baseImg = stageEl.querySelector('#v114FocusSceneImg');
    const badge = stageEl.querySelector('#v114FocusSceneBadge');
    if (!artStage || !baseImg) return false;

    const sceneId = sceneObj.id || 'rain';
    const nextUrl = sceneObj.img;
    const nextLabel = sceneObj.label || 'Focus 2K';

    // Update active chip state immediately
    stageEl.querySelectorAll('[data-fscene]').forEach(btn => {
      btn.classList.toggle('v96-pill-active', btn.getAttribute('data-fscene') === sceneId);
    });
    if (badge) badge.textContent = `${nextLabel} · 2K Live`;
    applyDominantBackdrop(artStage, sceneId);

    // If same image already shown, nothing to fade
    if (baseImg.getAttribute('src') === nextUrl) return true;

    // Cancel any stale in-flight crossfade timer/overlay
    const myToken = ++sceneTransitionToken;
    if (sceneSwapTimer) { clearTimeout(sceneSwapTimer); sceneSwapTimer = null; }
    artStage.querySelectorAll('.v125-scene-fade-layer').forEach(el => el.remove());

    const commitSwap = () => {
      if (myToken !== sceneTransitionToken || !artStage.isConnected) return;
      if (reducedMotionActive) {
        baseImg.src = nextUrl;
        baseImg.alt = nextLabel;
        return;
      }
      const nextImg = document.createElement('img');
      nextImg.className = 'v114-focus-art-bg v125-scene-fade-layer';
      nextImg.src = nextUrl;
      nextImg.alt = nextLabel;
      nextImg.decoding = 'async';
      artStage.insertBefore(nextImg, baseImg.nextSibling);

      // Force layout frame then fade in smoothly
      requestAnimationFrame(() => {
        if (myToken !== sceneTransitionToken) { nextImg.remove(); return; }
        nextImg.classList.add('is-visible');
      });

      sceneSwapTimer = setTimeout(() => {
        sceneSwapTimer = null;
        if (myToken !== sceneTransitionToken) { nextImg.remove(); return; }
        baseImg.src = nextUrl;
        baseImg.alt = nextLabel;
        nextImg.remove();
      }, 440);
    };

    const cached = preloadSceneUrl(nextUrl);
    if (cached && cached.complete && cached.naturalWidth > 0) {
      commitSwap();
    } else if (cached && typeof cached.decode === 'function') {
      cached.decode().then(commitSwap).catch(commitSwap);
    } else {
      commitSwap();
    }
    return true;
  }

  function enhanceMountedFocusStage() {
    const artStage = document.getElementById('v114FocusArtStage');
    if (!artStage || artStage.dataset.v125Enhanced) return;
    artStage.dataset.v125Enhanced = '1';

    const activeChip = document.querySelector('#v96FocusStage [data-fscene].v96-pill-active');
    const sceneId = activeChip ? activeChip.getAttribute('data-fscene') : 'desk';
    applyDominantBackdrop(artStage, sceneId);

    // Ensure adaptive contrast scrim layer exists inside Focus Art Stage
    if (!artStage.querySelector('.v125-adaptive-scrim')) {
      const scrim = document.createElement('div');
      scrim.className = 'v125-adaptive-scrim';
      scrim.setAttribute('aria-hidden', 'true');
      artStage.appendChild(scrim);
    }

    // Smooth initial fade-in once image is ready
    const img = artStage.querySelector('#v114FocusSceneImg');
    if (img && !reducedMotionActive) {
      if (img.complete && img.naturalWidth > 0) {
        img.classList.add('v125-img-ready');
      } else {
        img.addEventListener('load', () => img.classList.add('v125-img-ready'), { once: true });
      }
    }
  }

  // ==================== 2. REDUCED MOTION & BATTERY-SAVER GUARD ====================
  function detectReducedMotion() {
    if (typeof manualReducedOverride === 'boolean') return manualReducedOverride;
    let pref = false;
    try {
      if (typeof window.matchMedia === 'function') {
        pref = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      }
    } catch (_) {}
    const saveData = Boolean(navigator && navigator.connection && navigator.connection.saveData);
    return pref || saveData;
  }

  function applyReducedMotionState(shouldReduce) {
    reducedMotionActive = Boolean(shouldReduce);
    if (!document.body) return;
    document.body.classList.toggle('v125-reduced-motion', reducedMotionActive);

    // Pause or resume decorative header background MP4 loops
    const headerVideos = document.querySelectorAll('#v122HeaderCinema video, #v122HeaderCinemaLayer video, header video');
    headerVideos.forEach(vid => {
      try {
        if (reducedMotionActive) {
          vid.pause();
        } else if (vid.paused && !document.hidden) {
          vid.play().catch(() => {});
        }
      } catch (_) {}
    });

    // Clear particle canvases when reduced motion is enabled
    if (reducedMotionActive) {
      ['v114FocusCanvas', 'v118WeatherGlCanvas', 'v118Weather2dCanvas'].forEach(id => {
        const cv = document.getElementById(id);
        if (cv && cv.getContext) {
          try { cv.getContext('2d').clearRect(0, 0, cv.width, cv.height); } catch (_) {}
        }
      });
    }
    try {
      window.dispatchEvent(new CustomEvent('ielts-reduced-motion-change', { detail: { reduced: reducedMotionActive } }));
    } catch (_) {}
  }

  function setReducedMotion(val) {
    manualReducedOverride = typeof val === 'boolean' ? val : null;
    applyReducedMotionState(detectReducedMotion());
  }

  function initReducedMotionWatcher() {
    applyReducedMotionState(detectReducedMotion());
    try {
      if (typeof window.matchMedia === 'function') {
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        const onChange = () => applyReducedMotionState(detectReducedMotion());
        if (typeof mq.addEventListener === 'function') mq.addEventListener('change', onChange);
        else if (typeof mq.addListener === 'function') mq.addListener(onChange);
      }
    } catch (_) {}

    // Also re-apply whenever header video mounts asynchronously
    setTimeout(() => applyReducedMotionState(detectReducedMotion()), 700);
    setTimeout(() => applyReducedMotionState(detectReducedMotion()), 1800);
  }

  // ==================== 3. BOOT & MODAL OBSERVER ====================
  function boot() {
    initReducedMotionWatcher();
    warmFocusScenesOnIdle();
    enhanceMountedFocusStage();

    window.addEventListener('ielts-focus-modal-open', () => {
      enhanceMountedFocusStage();
      if (reducedMotionActive) {
        document.querySelectorAll('#v122HeaderCinema video, header video').forEach(v => {
          try { if (!v.paused) v.pause(); } catch (_) {}
        });
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }

  window.IeltsVisualPolishV125 = {
    version: 'v125.0',
    SCENE_DOMINANT_COLORS,
    transitionFocusScene,
    setReducedMotion,
    isReducedMotion: () => reducedMotionActive,
    preloadSceneUrl
  };
})();
