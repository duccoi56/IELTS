/**
 * IELTS Mastery Studio v99.0 — Visual Craft, Bug-Free Audio Readiness & PWA Update Center
 *   1. Real-time Vocab Pronunciation Sync (listens to ielts-tts-state from tts-router-v92.js — ZERO duplicate speech!)
 *   2. Smart Flashcard Prefetch + Glowing "Phát âm sẵn sàng" Pill & 3-Bar Equalizer Waveform
 *   3. Flagship "Kiểm tra cập nhật" Card inside top-right Settings (#headerUtilityMenu) + Gear alert dot
 *   4. Always-visible Header Quick Arcade Pill + Settings 8-Feature Launch Grid
 */
(function initV98PolishAudioUpdate() {
  'use strict';

  if (window.IeltsPolishV98) return;

  const APP_VERSION = 'v112.1';
  const LAST_CHECK_LS = 'ielts_v98_last_update_check';

  let _audioState = 'ready'; // 'loading' | 'ready' | 'playing'
  let _failsafeTimer = null;
  let _lastPrefetchedWord = '';
  let _updateState = { status: 'latest', remoteBuild: '', checkedAt: '', waitingWorker: null };

  function safeToast(msg, type) {
    try {
      if (typeof window.showToast === 'function') { window.showToast(msg, type || 'info'); return; }
    } catch (_) {}
    console.log('[v99]', msg);
  }

  function closeHeaderUtilityMenu() {
    if (typeof document === 'undefined') return;
    const menu = document.getElementById('headerUtilityMenu');
    const btn = document.getElementById('headerMoreMenuBtn');
    if (menu) menu.classList.add('hidden');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }

  function getActiveLangAccent() {
    if (typeof document === 'undefined') return 'en-GB';
    const sel = document.getElementById('vocabAccentSelect');
    return (sel && sel.value) || 'en-GB';
  }

  // ==================== 1. BUG-FREE VOCAB PRONUNCIATION READINESS ====================
  function clearFailsafe() {
    if (_failsafeTimer) {
      clearTimeout(_failsafeTimer);
      _failsafeTimer = null;
    }
  }

  function setVocabAudioUiState(state, detailText) {
    _audioState = state;
    if (typeof document === 'undefined') return;
    const pill = document.getElementById('v98VocabAudioPill');
    if (!pill) return;

    pill.className = `v98-audio-pill is-${state}`;
    if (state === 'loading') {
      pill.innerHTML =
        '<span class="v98-spinner" aria-hidden="true"></span>' +
        `<span>${detailText || 'Đang chuẩn bị giọng HD...'}</span>`;
    } else if (state === 'playing') {
      pill.innerHTML =
        '<span class="v98-eq-bars" aria-hidden="true"><i></i><i></i><i></i></span>' +
        `<span>${detailText || 'Đang phát âm...'}</span>`;
    } else {
      pill.innerHTML =
        '<span class="v98-ready-dot" aria-hidden="true"></span>' +
        `<span>${detailText || 'Phát âm sẵn sàng'}</span>`;
    }
  }

  function warmUpWordPronunciation(rawWord) {
    const word = String(rawWord || '').trim();
    if (!word || word === _lastPrefetchedWord) return;
    _lastPrefetchedWord = word;

    const router = window.IeltsTtsRouterV92;
    const accent = getActiveLangAccent();

    try {
      if (typeof window !== 'undefined' && window.speechSynthesis && window.speechSynthesis.getVoices) {
        window.speechSynthesis.getVoices();
      }
    } catch (_) {}

    if (router && typeof router.prefetch === 'function') {
      setVocabAudioUiState('loading', 'Đang nạp giọng UK/US...');
      const altAccent = accent === 'en-US' ? 'en-GB' : 'en-US';
      Promise.resolve(router.prefetch({ text: word, lang: accent }))
        .then(() => {
          if (_audioState !== 'playing') setVocabAudioUiState('ready', 'Phát âm sẵn sàng · 0ms');
          // Silently warm alternate accent (UK <-> US) + next 3 vocab cards in background
          const scheduleIdle = typeof window.requestIdleCallback === 'function'
            ? (fn) => window.requestIdleCallback(fn, { timeout: 1200 })
            : (fn) => setTimeout(fn, 350);
          scheduleIdle(() => {
            router.prefetch({ text: word, lang: altAccent }).catch(() => {});
            try {
              const q = window.vocabSessionQueue;
              const pos = Number(window.vocabQueuePos);
              const data = window.VOCAB_DATA;
              if (Array.isArray(q) && Array.isArray(data) && Number.isFinite(pos)) {
                for (let step = 1; step <= 3; step++) {
                  const nid = q[pos + step];
                  const nItem = nid ? data.find(v => v && v.id === nid) : null;
                  if (nItem && nItem.word) {
                    router.prefetch({ text: nItem.word, lang: accent }).catch(() => {});
                    router.prefetch({ text: nItem.word, lang: altAccent }).catch(() => {});
                  }
                }
              }
            } catch (_) {}
          });
        })
        .catch(() => {
          if (_audioState !== 'playing') setVocabAudioUiState('ready', 'Phát âm sẵn sàng');
        });
    } else {
      setVocabAudioUiState('ready', 'Phát âm sẵn sàng');
    }
  }

  function onRealTtsStateEvent(ev) {
    const detail = (ev && ev.detail) || {};
    const st = detail.state || 'ready';
    const engineTag = detail.engine && detail.engine !== 'system' ? 'HD' : '';
    clearFailsafe();

    if (st === 'loading') {
      setVocabAudioUiState('loading', 'Đang chuẩn bị giọng...');
      _failsafeTimer = setTimeout(() => setVocabAudioUiState('ready', 'Phát âm sẵn sàng'), 8000);
    } else if (st === 'playing') {
      setVocabAudioUiState('playing', engineTag ? `Đang phát (${engineTag})...` : 'Đang phát âm...');
      _failsafeTimer = setTimeout(() => setVocabAudioUiState('ready', 'Phát âm sẵn sàng · 0ms'), 12000);
    } else {
      setVocabAudioUiState('ready', 'Phát âm sẵn sàng · 0ms');
    }
  }

  function mountVocabAudioReadiness() {
    if (typeof document === 'undefined') return;
    const speakBtn = document.getElementById('speakWordBtn');
    if (!speakBtn || !speakBtn.parentNode) return;

    if (!document.getElementById('v98VocabAudioPill')) {
      const pill = document.createElement('span');
      pill.id = 'v98VocabAudioPill';
      pill.className = 'v98-audio-pill is-ready';
      pill.setAttribute('aria-live', 'polite');
      speakBtn.parentNode.insertBefore(pill, speakBtn.nextSibling);
      setVocabAudioUiState('ready', 'Phát âm sẵn sàng');
    }

    // Visual-only tactile press feedback (NEVER calls speechSynthesis.speak a second time!)
    ['speakWordBtn', 'v95BackSpeakBtn', 'speakBand8Btn'].forEach(btnId => {
      const b = document.getElementById(btnId);
      if (!b || b.getAttribute('data-v98-audio-hook') === '1') return;
      b.setAttribute('data-v98-audio-hook', '1');
      b.addEventListener('click', () => {
        if (!window.IeltsTtsRouterV92) {
          clearFailsafe();
          setVocabAudioUiState('playing', 'Đang phát âm...');
          _failsafeTimer = setTimeout(() => setVocabAudioUiState('ready', 'Phát âm sẵn sàng'), 1800);
        }
      });
    });

    const cardWordEl = document.getElementById('cardWord');
    if (cardWordEl && cardWordEl.getAttribute('data-v98-word-obs') !== '1') {
      cardWordEl.setAttribute('data-v98-word-obs', '1');
      if (cardWordEl.textContent) warmUpWordPronunciation(cardWordEl.textContent);
      if (typeof MutationObserver !== 'undefined') {
        const obs = new MutationObserver(() => {
          if (cardWordEl.textContent) warmUpWordPronunciation(cardWordEl.textContent);
        });
        obs.observe(cardWordEl, { childList: true, characterData: true, subtree: true });
      }
    }
    const accentSel = document.getElementById('vocabAccentSelect');
    if (accentSel && accentSel.getAttribute('data-v99-accent-obs') !== '1') {
      accentSel.setAttribute('data-v99-accent-obs', '1');
      accentSel.addEventListener('change', () => {
        _lastPrefetchedWord = '';
        if (cardWordEl && cardWordEl.textContent) warmUpWordPronunciation(cardWordEl.textContent);
      });
    }

  }

  // ==================== 2. PWA UPDATE CHECKER INSIDE SETTINGS GEAR POPOVER ====================
  function parseBuildVersion(swText) {
    const m = String(swText || '').match(/const\s+BUILD_VERSION\s*=\s*['"]([^'"]+)['"]/);
    return m ? m[1] : '';
  }

  function formatNowTime() {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }

  function setGearAlertDot(show) {
    if (typeof document === 'undefined') return;
    const gearBtn = document.getElementById('headerMoreMenuBtn');
    if (!gearBtn) return;
    let dot = document.getElementById('v98GearUpdateDot');
    if (show) {
      if (!dot) {
        gearBtn.style.position = 'relative';
        dot = document.createElement('span');
        dot.id = 'v98GearUpdateDot';
        dot.className = 'v98-gear-dot';
        gearBtn.appendChild(dot);
      }
    } else if (dot) {
      dot.remove();
    }
  }

  function renderUpdateCard() {
    if (typeof document === 'undefined') return;
    const card = document.getElementById('v98UpdateCard');
    if (!card) return;

    const st = _updateState;
    let savedCheck = st.checkedAt;
    if (!savedCheck) {
      try { savedCheck = localStorage.getItem(LAST_CHECK_LS) || ''; } catch (_) {}
    }

    const statusBadge = st.status === 'checking'
      ? '<span class="v98-upd-badge is-checking"><span class="v98-spinner"></span> Đang kiểm tra</span>'
      : st.status === 'available'
        ? '<span class="v98-upd-badge is-avail">● Có bản mới</span>'
        : '<span class="v98-upd-badge is-latest">● Mới nhất</span>';

    const subLine = st.status === 'available'
      ? `Phát hiện bản ${st.remoteBuild || 'mới'} — bấm cập nhật để nhận giao diện & tính năng mới.`
      : savedCheck
        ? `Đã kiểm tra lúc ${savedCheck} · Giữ nguyên 100% tiến độ.`
        : 'Tự động giữ nguyên XP, Streak & SRS khi cập nhật.';

    card.innerHTML =
      '<div class="v98-upd-top">' +
        '<div class="v98-upd-ver-wrap">' +
          '<span class="v99-ver-emblem">✦</span>' +
          `<div class="v98-upd-ver">IELTS Studio <strong>${APP_VERSION}</strong></div>` +
        '</div>' +
        statusBadge +
      '</div>' +
      `<div class="v98-upd-sub">${subLine}</div>` +
      '<div class="v98-upd-actions">' +
        (st.status === 'available'
          ? '<button type="button" id="v98ApplyUpdateBtn" class="v98-upd-btn is-primary">🚀 Cập nhật & Tải lại ngay</button>'
          : `<button type="button" id="v98CheckUpdateBtn" class="v98-upd-btn" ${st.status === 'checking' ? 'disabled' : ''}>🔄 Kiểm tra cập nhật</button>`
        ) +
        '<button type="button" id="v98ForceRefreshBtn" class="v98-upd-link" title="Làm mới bộ nhớ đệm nếu giao diện chưa hiện bản mới">Làm mới bộ nhớ đệm (giữ dữ liệu)</button>' +
      '</div>';

    const chkBtn = card.querySelector('#v98CheckUpdateBtn');
    if (chkBtn) chkBtn.addEventListener('click', () => checkForAppUpdate(true));
    const applyBtn = card.querySelector('#v98ApplyUpdateBtn');
    if (applyBtn) applyBtn.addEventListener('click', applyAppUpdateNow);
    const forceBtn = card.querySelector('#v98ForceRefreshBtn');
    if (forceBtn) forceBtn.addEventListener('click', applyAppUpdateNow);
  }

  async function checkForAppUpdate(manual) {
    _updateState.status = 'checking';
    renderUpdateCard();

    let foundNew = false;
    let remoteBuild = '';
    let waitingWorker = null;

    try {
      if (typeof navigator !== 'undefined' && navigator.serviceWorker) {
        const reg = await navigator.serviceWorker.getRegistration();
        if (reg) {
          try { await reg.update(); } catch (_) {}
          if (reg.waiting) {
            foundNew = true;
            waitingWorker = reg.waiting;
          }
        }
      }
    } catch (_) {}

    try {
      if (typeof fetch === 'function') {
        const resp = await fetch(`./sw.js?v99_chk=${Date.now()}`, { cache: 'no-store' });
        if (resp && resp.ok) {
          const text = await resp.text();
          remoteBuild = parseBuildVersion(text);
          if (remoteBuild && !remoteBuild.startsWith(APP_VERSION)) {
            foundNew = true;
          }
        }
      }
    } catch (_) {}

    const nowStr = formatNowTime();
    try { localStorage.setItem(LAST_CHECK_LS, nowStr); } catch (_) {}

    _updateState = {
      status: foundNew ? 'available' : 'latest',
      remoteBuild,
      checkedAt: nowStr,
      waitingWorker
    };
    setGearAlertDot(foundNew);
    renderUpdateCard();

    if (manual) {
      if (foundNew) safeToast(`✨ Đã có bản cập nhật mới (${remoteBuild || 'PWA'})! Bấm "Cập nhật & Tải lại ngay".`, 'success');
      else safeToast(`✅ Bạn đang dùng bản mới nhất (${APP_VERSION})!`, 'info');
    }
    return _updateState;
  }

  async function applyAppUpdateNow() {
    safeToast('🔄 Đang làm mới bộ nhớ đệm & giữ nguyên 100% tiến độ học...', 'info');
    try {
      if (_updateState.waitingWorker) {
        _updateState.waitingWorker.postMessage({ type: 'SKIP_WAITING' });
      }
      if (typeof navigator !== 'undefined' && navigator.serviceWorker) {
        const reg = await navigator.serviceWorker.getRegistration();
        if (reg && reg.waiting) reg.waiting.postMessage({ type: 'SKIP_WAITING' });
      }
      if (typeof caches !== 'undefined' && caches.keys) {
        const keys = await caches.keys();
        await Promise.all(keys.map(k => caches.delete(k)));
      }
    } catch (_) {}
    setTimeout(() => {
      try { window.location.reload(); } catch (_) {}
    }, 350);
  }

  // ==================== 3. ALWAYS-VISIBLE ARCADE & THEME SHORTCUTS ====================
  function openFeature(key) {
    closeHeaderUtilityMenu();
    const v95 = window.IeltsGenZEngagementV95;
    const v96 = window.IeltsGenZRoleplayV96;
    if (key === 'sprint' && v95) v95.openDailySprintModal();
    else if (key === 'speedrun' && v95) v95.openSpeedrunModal('mixed');
    else if (key === 'boss' && v95) v95.openBossFightModal();
    else if (key === 'theme' && v95) v95.openThemePickerModal();
    else if (key === 'story' && v95) v95.openShareStoryModal();
    else if (key === 'freeze' && v95) v95.openStreakFreezeModal();
    else if (key === 'roleplay' && v96) v96.openRoleplayModal();
    else if (key === 'focus' && v96) v96.openFocusRoomModal();
    else if (key === 'buddy' && v96) v96.openBuddyModal();
  }

  function mountHeaderAndSettingsUpgrades() {
    if (typeof document === 'undefined') return;

    const gearBtn = document.getElementById('headerMoreMenuBtn');
    if (gearBtn && gearBtn.parentNode && !document.getElementById('v98HeaderArcadeBtn')) {
      const arcBtn = document.createElement('button');
      arcBtn.type = 'button';
      arcBtn.id = 'v98HeaderArcadeBtn';
      arcBtn.className = 'v98-header-arcade-btn';
      arcBtn.title = 'Mở nhanh Daily Sprint, Speedrun, Theme & Focus Room';
      arcBtn.innerHTML = '<span>⚡</span><span class="v98-arcade-lbl">Arcade</span>';
      arcBtn.addEventListener('click', () => openFeature('sprint'));
      gearBtn.parentNode.insertBefore(arcBtn, gearBtn);
    }

    const menu = document.getElementById('headerUtilityMenu');
    if (!menu) return;

    if (!document.getElementById('v98SettingsQuickGrid')) {
      const quickWrap = document.createElement('div');
      quickWrap.id = 'v98SettingsQuickGrid';
      quickWrap.className = 'v98-settings-quick';
      quickWrap.innerHTML =
        '<div class="v98-settings-sec-title">⚡ Trò chơi · Giao diện · Tập trung</div>' +
        '<div class="v98-quick-grid">' +
          '<button type="button" class="v98-qchip" data-v98-go="sprint">⚡ Sprint 3p</button>' +
          '<button type="button" class="v98-qchip" data-v98-go="speedrun">🔥 Speedrun</button>' +
          '<button type="button" class="v98-qchip" data-v98-go="boss">👾 Boss Lỗi</button>' +
          '<button type="button" class="v98-qchip" data-v98-go="theme">🎨 Theme</button>' +
          '<button type="button" class="v98-qchip" data-v98-go="roleplay">🎭 Roleplay</button>' +
          '<button type="button" class="v98-qchip" data-v98-go="focus">🎧 Focus</button>' +
          '<button type="button" class="v98-qchip" data-v98-go="story">📸 Story 9:16</button>' +
          '<button type="button" class="v98-qchip" data-v98-go="buddy">🤝 Buddy</button>' +
        '</div>';
      quickWrap.querySelectorAll('[data-v98-go]').forEach(btn => {
        btn.addEventListener('click', () => openFeature(btn.getAttribute('data-v98-go')));
      });
      menu.appendChild(quickWrap);
    }

    if (!document.getElementById('v98UpdateCard')) {
      const updCard = document.createElement('div');
      updCard.id = 'v98UpdateCard';
      updCard.className = 'v98-update-card';
      menu.appendChild(updCard);
      renderUpdateCard();
    }
  }

  function boot() {
    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
      window.addEventListener('ielts-tts-state', onRealTtsStateEvent);
    }
    mountHeaderAndSettingsUpgrades();
    mountVocabAudioReadiness();
    setTimeout(() => {
      mountHeaderAndSettingsUpgrades();
      mountVocabAudioReadiness();
    }, 650);
    setTimeout(() => { checkForAppUpdate(false); }, 2500);
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
    else boot();
  }

  window.IeltsPolishV98 = {
    version: APP_VERSION,
    parseBuildVersion,
    setVocabAudioUiState,
    warmUpWordPronunciation,
    onRealTtsStateEvent,
    checkForAppUpdate,
    applyAppUpdateNow,
    openFeature,
    mountHeaderAndSettingsUpgrades,
    mountVocabAudioReadiness
  };
})();
