/* ==========================================================================
 * IELTS Mastery Studio v104.0 — Deep Visual Boss Arena Engine
 *  - 4 Distinct Animated SVG Bosses (Golem Ngữ pháp, Ảo ảnh Từ vựng,
 *    Cú Bẫy Reading, Bóng ma Sổ lỗi) with Phase 2 Enraged Mode (HP ≤ 40%)
 *  - Combat Juice: Floating Damage (-25 HP / CRIT -40 HP!), Hit Flash & Recoil,
 *    Player 3-Shield Hearts, Combo Fire Meter, Boss Taunt Speech Bubble
 *  - Collectible Boss Badges (Bronze -> Silver -> Gold -> Band 8 Crown)
 * ========================================================================== */
(function () {
  'use strict';

  const BADGE_STORAGE_KEY = 'ielts_boss_badges_v104';

  const BOSS_PROFILES = {
    grammar: {
      id: 'grammar',
      name: 'Golem Lỗi Sai',
      subtitle: 'Hộ vệ Ngữ pháp C1',
      accent: '#7c3aed',
      accent2: '#4f46e5',
      glow: 'rgba(124, 58, 237, 0.32)',
      taunts: [
        'Run-on sentence? Too easy for me! — Chú ý dấu phẩy và mệnh đề quan hệ.',
        'Tense mismatch detected! — Kiểm tra phối thì quá khứ hoàn thành nhé.',
        'Phase 2! Show me real Band 8.0 inversion!'
      ],
      hitLines: ['Cracks spreading!', 'Solid C1 structure!', 'Critical grammar strike!']
    },
    vocab: {
      id: 'vocab',
      name: 'Ảo ảnh Collocation',
      subtitle: 'Sát thủ Bẫy Từ vựng',
      accent: '#059669',
      accent2: '#0d9488',
      glow: 'rgba(16, 185, 129, 0.32)',
      taunts: [
        'Caught in a word-for-word translation trap! — Tránh dịch từng từ từ tiếng Việt.',
        'Close, but native speakers never pair those words!',
        'Phase 2! My crystal illusions are doubling!'
      ],
      hitLines: ['Illusion shattered!', 'Spot-on academic collocation!', 'Pure Band 8.0 lexis!']
    },
    reading: {
      id: 'reading',
      name: 'Cú Bẫy Distractor',
      subtitle: 'Chúa tể TFNG & Hedging',
      accent: '#d97706',
      accent2: '#ea580c',
      glow: 'rgba(245, 158, 11, 0.32)',
      taunts: [
        'You skipped the hedging word "rarely"! — Đọc kỹ từ giảm nhẹ trước khi chốt.',
        'NOT GIVEN vs FALSE — don’t assume outside facts!',
        'Phase 2! Every keyword is now paraphrased!'
      ],
      hitLines: ['Trap disarmed!', 'Sharp paraphrase vision!', 'Distractor pierced!']
    },
    errors: {
      id: 'errors',
      name: 'Bóng ma Sổ lỗi',
      subtitle: 'Ký ức Lỗi Cũ Tái Phạm',
      accent: '#e11d48',
      accent2: '#be123c',
      glow: 'rgba(225, 29, 72, 0.34)',
      taunts: [
        'Remember me? You missed this exact trap before!',
        'Old habits die hard — pause and inspect the clue!',
        'Phase 2! Banish your old errors forever!'
      ],
      hitLines: ['Error banished!', 'Memory upgraded!', 'No more repeat mistakes!']
    }
  };

  function getProfile(key) {
    return BOSS_PROFILES[key] || BOSS_PROFILES.grammar;
  }

  function loadBadges() {
    try {
      if (typeof localStorage === 'undefined') return {};
      const raw = localStorage.getItem(BADGE_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  function saveBadgeWin(bossKey, shieldsLeft, maxCombo) {
    const badges = loadBadges();
    const prev = badges[bossKey] || { wins: 0, tier: 'none', bestCombo: 0 };
    const wins = (Number(prev.wins) || 0) + 1;
    let tier = 'bronze';
    if (wins >= 5 || (shieldsLeft === 3 && maxCombo >= 5)) tier = 'crown';
    else if (wins >= 3 || shieldsLeft === 3) tier = 'gold';
    else if (wins >= 2 || shieldsLeft >= 2) tier = 'silver';
    const order = { none: 0, bronze: 1, silver: 2, gold: 3, crown: 4 };
    const finalTier = order[tier] >= order[prev.tier || 'none'] ? tier : prev.tier;
    badges[bossKey] = {
      wins,
      tier: finalTier,
      bestCombo: Math.max(Number(prev.bestCombo) || 0, Number(maxCombo) || 0),
      lastWin: new Date().toISOString().slice(0, 10)
    };
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(BADGE_STORAGE_KEY, JSON.stringify(badges));
      }
    } catch (_) {}
    return badges[bossKey];
  }

  function getTierLabel(tier) {
    if (tier === 'crown') return '👑 Band 8 Crown';
    if (tier === 'gold') return '🥇 Huy hiệu Vàng';
    if (tier === 'silver') return '🥈 Huy hiệu Bạc';
    if (tier === 'bronze') return '🥉 Huy hiệu Đồng';
    return 'Chưa mở khóa';
  }

  function getBossSvg(bossKey, hpPct) {
    const p2 = hpPct <= 40;
    const damaged = hpPct <= 70;
    if (bossKey === 'grammar') {
      const eye = p2 ? '#fb7185' : '#a78bfa';
      const rune = p2 ? '#f97316' : '#c4b5fd';
      return (
        `<svg viewBox="0 0 180 140" class="v104-boss-svg ${p2 ? 'is-phase2' : ''}" aria-hidden="true">` +
          '<defs>' +
            `<radialGradient id="v104GolemAura" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="${p2 ? '#f43f5e' : '#8b5cf6'}" stop-opacity="0.45"/><stop offset="100%" stop-color="#000" stop-opacity="0"/></radialGradient>` +
            '<linearGradient id="v104GolemStone" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#4c1d95"/><stop offset="55%" stop-color="#312e81"/><stop offset="100%" stop-color="#1e1b4b"/></linearGradient>' +
          '</defs>' +
          '<ellipse cx="90" cy="76" rx="68" ry="52" fill="url(#v104GolemAura)"/>' +
          '<ellipse cx="90" cy="126" rx="44" ry="8" fill="rgba(15,23,42,0.22)"/>' +
          '<g class="v104-boss-float">' +
            // Shoulders / floating stone pauldrons
            '<polygon points="34,54 54,42 58,76 30,78" fill="#3730a3" stroke="#818cf8" stroke-width="1.5"/>' +
            '<polygon points="146,54 126,42 122,76 150,78" fill="#3730a3" stroke="#818cf8" stroke-width="1.5"/>' +
            // Core torso
            '<polygon points="56,34 124,34 134,82 114,114 66,114 46,82" fill="url(#v104GolemStone)" stroke="#a78bfa" stroke-width="2"/>' +
            // Crown horns
            '<polygon points="62,34 72,14 82,34" fill="#6d28d9"/><polygon points="98,34 108,14 118,34" fill="#6d28d9"/>' +
            // Glowing visor eyes
            `<polygon points="66,58 84,63 66,68" fill="${eye}"/><polygon points="114,58 96,63 114,68" fill="${eye}"/>` +
            // Chest grammar rune (A→C1)
            `<path d="M78,86 L90,72 L102,86 M82,94 L98,94" fill="none" stroke="${rune}" stroke-width="3" stroke-linecap="round"/>` +
            // Armor cracks that appear as HP drops
            (damaged ? `<path d="M58,46 L72,56 L64,74 M120,44 L108,60 L118,80" fill="none" stroke="${p2 ? '#fb7185' : '#e0e7ff'}" stroke-width="2" stroke-linecap="round"/>` : '') +
            (p2 ? '<circle cx="90" cy="86" r="18" fill="none" stroke="#fb7185" stroke-width="2" stroke-dasharray="5 4"/>' : '') +
          '</g>' +
        '</svg>'
      );
    }
    if (bossKey === 'vocab') {
      const core = p2 ? '#f43f5e' : '#34d399';
      return (
        `<svg viewBox="0 0 180 140" class="v104-boss-svg ${p2 ? 'is-phase2' : ''}" aria-hidden="true">` +
          '<defs>' +
            `<radialGradient id="v104VocabAura" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="${p2 ? '#f43f5e' : '#10b981'}" stop-opacity="0.45"/><stop offset="100%" stop-color="#000" stop-opacity="0"/></radialGradient>` +
            '<linearGradient id="v104Crystal" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#14b8a6"/><stop offset="50%" stop-color="#047857"/><stop offset="100%" stop-color="#064e3b"/></linearGradient>' +
          '</defs>' +
          '<ellipse cx="90" cy="72" rx="68" ry="50" fill="url(#v104VocabAura)"/>' +
          '<ellipse cx="90" cy="126" rx="40" ry="7" fill="rgba(15,23,42,0.2)"/>' +
          '<g class="v104-boss-float">' +
            // Orbiting crystal shards
            '<polygon points="28,62 40,48 44,68 32,76" fill="#2dd4bf" opacity="0.85"/>' +
            '<polygon points="152,62 140,48 136,68 148,76" fill="#2dd4bf" opacity="0.85"/>' +
            // Main prism diamond
            '<polygon points="90,14 132,64 90,118 48,64" fill="url(#v104Crystal)" stroke="#6ee7b7" stroke-width="2"/>' +
            '<polygon points="90,14 112,64 90,118 68,64" fill="rgba(255,255,255,0.12)"/>' +
            // Eyes
            `<circle cx="76" cy="60" r="6" fill="${core}"/><circle cx="104" cy="60" r="6" fill="${core}"/>` +
            '<circle cx="76" cy="60" r="2.2" fill="#fff"/><circle cx="104" cy="60" r="2.2" fill="#fff"/>' +
            // Mystic smile / rune
            `<path d="M78,80 Q90,90 102,80" fill="none" stroke="${core}" stroke-width="2.6" stroke-linecap="round"/>` +
            (damaged ? '<path d="M90,26 L84,48 L96,68" fill="none" stroke="#fef08a" stroke-width="1.8"/>' : '') +
          '</g>' +
        '</svg>'
      );
    }
    if (bossKey === 'reading') {
      const eye = p2 ? '#ef4444' : '#fbbf24';
      return (
        `<svg viewBox="0 0 180 140" class="v104-boss-svg ${p2 ? 'is-phase2' : ''}" aria-hidden="true">` +
          '<defs>' +
            `<radialGradient id="v104OwlAura" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="${p2 ? '#ef4444' : '#f59e0b'}" stop-opacity="0.42"/><stop offset="100%" stop-color="#000" stop-opacity="0"/></radialGradient>` +
            '<linearGradient id="v104OwlBody" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#92400e"/><stop offset="100%" stop-color="#451a03"/></linearGradient>' +
          '</defs>' +
          '<ellipse cx="90" cy="74" rx="68" ry="50" fill="url(#v104OwlAura)"/>' +
          '<ellipse cx="90" cy="126" rx="42" ry="7" fill="rgba(15,23,42,0.2)"/>' +
          '<g class="v104-boss-float">' +
            // Wings
            '<path d="M52,64 Q22,52 30,92 Q44,98 56,88 Z" fill="#b45309" stroke="#fcd34d" stroke-width="1.5"/>' +
            '<path d="M128,64 Q158,52 150,92 Q136,98 124,88 Z" fill="#b45309" stroke="#fcd34d" stroke-width="1.5"/>' +
            // Owl body & ear tufts
            '<path d="M56,36 L68,18 L80,34 L100,34 L112,18 L124,36 Q134,76 116,112 Q90,122 64,112 Q46,76 56,36 Z" fill="url(#v104OwlBody)" stroke="#f59e0b" stroke-width="2"/>' +
            // Scanning glasses / eyes
            `<circle cx="74" cy="58" r="13" fill="#1c1917" stroke="${eye}" stroke-width="2.5"/>` +
            `<circle cx="106" cy="58" r="13" fill="#1c1917" stroke="${eye}" stroke-width="2.5"/>` +
            `<circle cx="74" cy="58" r="6" fill="${eye}"/><circle cx="106" cy="58" r="6" fill="${eye}"/>` +
            '<polygon points="84,72 96,72 90,82" fill="#f59e0b"/>' +
            // Arcane shield ring
            (p2 ? '<ellipse cx="90" cy="70" rx="58" ry="44" fill="none" stroke="#ef4444" stroke-width="2" stroke-dasharray="7 5"/>' : '') +
          '</g>' +
        '</svg>'
      );
    }
    // errors — Spectral Flame Spirit
    const flame = p2 ? '#facc15' : '#fb7185';
    return (
      `<svg viewBox="0 0 180 140" class="v104-boss-svg ${p2 ? 'is-phase2' : ''}" aria-hidden="true">` +
        '<defs>' +
          '<radialGradient id="v104ErrAura" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#e11d48" stop-opacity="0.48"/><stop offset="100%" stop-color="#000" stop-opacity="0"/></radialGradient>' +
          '<linearGradient id="v104Flame" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#fb7185"/><stop offset="55%" stop-color="#be123c"/><stop offset="100%" stop-color="#4c0519"/></linearGradient>' +
        '</defs>' +
        '<ellipse cx="90" cy="74" rx="68" ry="50" fill="url(#v104ErrAura)"/>' +
        '<ellipse cx="90" cy="126" rx="40" ry="7" fill="rgba(15,23,42,0.22)"/>' +
        '<g class="v104-boss-float">' +
          '<path d="M90,14 C112,38 134,54 128,88 C124,108 108,118 90,118 C72,118 56,108 52,88 C46,54 68,38 90,14 Z" fill="url(#v104Flame)" stroke="#fda4af" stroke-width="2"/>' +
          `<polygon points="70,64 85,72 72,76" fill="${flame}"/><polygon points="110,64 95,72 108,76" fill="${flame}"/>` +
          '<path d="M74,90 Q90,82 106,90" fill="none" stroke="#ffe4e6" stroke-width="2.5" stroke-linecap="round"/>' +
          (p2 ? '<path d="M46,56 L58,64 M134,56 L122,64 M90,6 L90,16" stroke="#facc15" stroke-width="2.5" stroke-linecap="round"/>' : '') +
        '</g>' +
      '</svg>'
    );
  }

  function renderArenaHtml(opts) {
    const bossKey = opts.bossKey || 'grammar';
    const hp = Math.max(0, Math.min(100, Number(opts.hp != null ? opts.hp : 100)));
    const shields = Math.max(0, Math.min(3, Number(opts.shields != null ? opts.shields : 3)));
    const combo = Math.max(0, Number(opts.combo || 0));
    const taunt = opts.taunt || '';
    const prof = getProfile(bossKey);
    const p2 = hp <= 40 && hp > 0;
    const shieldStr = '🛡️'.repeat(shields) + '🤍'.repeat(Math.max(0, 3 - shields));

    return (
      `<div class="v104-boss-arena ${p2 ? 'is-phase2' : ''}" id="v104BossArenaStage" style="--boss-accent:${prof.accent};--boss-accent2:${prof.accent2};--boss-glow:${prof.glow}">` +
        '<div class="v104-arena-top">' +
          `<div class="v104-boss-id"><strong>${prof.name}</strong><small>${prof.subtitle}${p2 ? ' · 🔥 PHASE 2' : ''}</small></div>` +
          '<div class="v104-player-hud">' +
            `<span class="v104-hud-chip" title="Khiên bảo vệ">${shieldStr}</span>` +
            `<span class="v104-hud-chip ${combo >= 3 ? 'is-crit' : ''}" title="Chuỗi combo">${combo >= 3 ? '⚡ CRIT' : '🔥'} x${combo}</span>` +
          '</div>' +
        '</div>' +
        '<div class="v104-boss-stage-center">' +
          `<div class="v104-boss-figure" id="v104BossFigure">${getBossSvg(bossKey, hp)}</div>` +
          '<div class="v104-dmg-layer" id="v104DmgLayer"></div>' +
        '</div>' +
        '<div class="v104-hp-wrap">' +
          `<div class="v104-hp-bar"><div class="v104-hp-fill" style="width:${hp}%"></div></div>` +
          `<span class="v104-hp-txt">HP ${hp}/100</span>` +
        '</div>' +
        (taunt ? `<div class="v104-boss-taunt">💬 ${taunt}</div>` : '') +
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
      setTimeout(() => { try { pop.remove(); } catch (_) {} }, 950);
    }
  }

  window.IeltsBossVisualsV104 = {
    version: '104.0',
    BOSS_PROFILES,
    getProfile,
    getBossSvg,
    renderArenaHtml,
    triggerCombatFx,
    loadBadges,
    saveBadgeWin,
    getTierLabel
  };
})();
