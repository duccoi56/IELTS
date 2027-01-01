/**
 * IELTS Mastery Studio v96.0 — Roleplay AI Gen Z, Focus Room (Offline Ambient) & Study Buddy 1-1
 * Complements genz-engagement-v95.js for learners aged 20–25.
 */
(function initGenZRoleplayFocusV96() {
  'use strict';

  if (window.IeltsGenZRoleplayV96) return;

  const AI_PERSONAS = [
    {
      id: 'examiner',
      emoji: '🎯',
      name: 'Giám khảo IELTS',
      desc: 'Chấm sát 4 tiêu chí, chỉ rõ lỗi lặp từ & ngữ pháp',
      promptTone: 'Act as a strict but fair IELTS Speaking Examiner. Score Fluency, Lexical Resource, Grammar, and Pronunciation (0.5 bands) and rewrite 2 weak sentences into Band 7.5+.'
    },
    {
      id: 'chill',
      emoji: '☕',
      name: 'Bạn bản xứ Chill',
      desc: 'Gợi ý cách diễn đạt tự nhiên, idiomatic, giảm căng thẳng',
      promptTone: 'Act as a friendly native English peer having a coffee chat. Keep the tone encouraging, suggest 3 natural idiomatic upgrades, and avoid overly stiff textbook phrasing.'
    },
    {
      id: 'hr',
      emoji: '💼',
      name: 'HR Phỏng vấn Quốc tế',
      desc: 'Gắn IELTS Speaking trực tiếp với phỏng vấn xin việc & CV',
      promptTone: 'Act as an international tech/corporate HR interviewer evaluating a 22-year-old candidate. Give concise feedback on clarity, confidence, STAR structure, and professional vocabulary.'
    }
  ];

  const GENZ_SPEAKING_TOPICS = [
    {
      id: 'gz-ai-career',
      title: 'AI & Sự nghiệp tương lai',
      badge: '🤖 Tech & Work',
      part1: 'Do you use AI tools in your daily study or work? How have they changed your routine?',
      part2: 'Describe a digital skill or AI tool you learned recently that boosted your productivity.',
      part3: 'Will automation create more high-value jobs or widen the gap for fresh graduates?',
      before55: 'I use AI every day because it is very fast and helps me do my homework and work easier. Sometimes I worry it will take my job in the future.',
      after75: 'I integrate AI tools into my daily workflow to automate repetitive tasks like summarizing research. Rather than fearing displacement, I focus on cultivating judgment and creative problem-solving that algorithms cannot replicate.',
      upgrades: [
        { phrase: 'integrate ... into my daily workflow', meaning: 'tích hợp ... vào quy trình làm việc hằng ngày' },
        { phrase: 'automate repetitive tasks', meaning: 'tự động hóa các tác vụ lặp đi lặp lại' },
        { phrase: 'cultivate creative problem-solving', meaning: 'rèn giũa tư duy giải quyết vấn đề sáng tạo' }
      ]
    },
    {
      id: 'gz-remote-burnout',
      title: 'Remote Work & Burnout',
      badge: '💻 Lifestyle',
      part1: 'Do you prefer working from a café, an office, or your bedroom? Why?',
      part2: 'Describe a time when you felt overwhelmed by deadlines and how you recovered.',
      part3: 'Should companies legally enforce the "right to disconnect" after working hours?',
      before55: 'Working from home is good because I do not have to sit in traffic. However, I sometimes feel very tired because I work at night too.',
      after75: 'Remote work eliminates my daily commute and gives me autonomy over my schedule. That said, it can blur the boundary between personal and professional life, which easily leads to burnout without strict routines.',
      upgrades: [
        { phrase: 'blur the boundary between', meaning: 'làm mờ ranh giới giữa' },
        { phrase: 'give me autonomy over my schedule', meaning: 'cho tôi quyền tự chủ với lịch trình' },
        { phrase: 'right to disconnect', meaning: 'quyền ngắt kết nối ngoài giờ làm' }
      ]
    },
    {
      id: 'gz-finance',
      title: 'Tài chính cá nhân tuổi 20',
      badge: '💸 Money',
      part1: 'How do you usually track your monthly spending? Do you use any budgeting apps?',
      part2: 'Describe a smart financial decision or side hustle you started in your twenties.',
      part3: 'Why do many young adults struggle to save money despite earning more than previous generations?',
      before55: 'I try to save money every month, but coffee and online shopping are very tempting so I often spend too much.',
      after75: 'I follow a simple budgeting rule to set aside an emergency fund as soon as I get paid. Still, impulse buying triggered by flash sales remains my biggest financial pitfall.',
      upgrades: [
        { phrase: 'set aside an emergency fund', meaning: 'trích lập quỹ dự phòng khẩn cấp' },
        { phrase: 'impulse buying', meaning: 'mua sắm bốc đồng theo cảm xúc' },
        { phrase: 'financial pitfall', meaning: 'cạm bẫy tài chính' }
      ]
    },
    {
      id: 'gz-solo-travel',
      title: 'Cà phê & Du lịch tự túc',
      badge: '✈️ Experience',
      part1: 'Why do young people in your city love spending hours studying or working in cafés?',
      part2: 'Describe a spontaneous trip or solo getaway that refreshed your mindset.',
      part3: 'Does social media make travel more about taking photos than experiencing local culture?',
      before55: 'I like going to cafés with nice views to work because it is not boring like staying at home. Traveling alone is also fun.',
      after75: 'Working from specialty cafés offers a subtle background buzz that keeps me focused without feeling isolated. Similarly, solo travel pushes me out of my comfort zone and builds genuine self-reliance.',
      upgrades: [
        { phrase: 'a subtle background buzz', meaning: 'tiếng ồn nền nhẹ tạo cảm giác tập trung' },
        { phrase: 'push me out of my comfort zone', meaning: 'đẩy tôi ra khỏi vùng an toàn' },
        { phrase: 'build genuine self-reliance', meaning: 'xây dựng tính tự lập thực sự' }
      ]
    },
    {
      id: 'gz-social-detox',
      title: 'Mạng xã hội & Digital Detox',
      badge: '📱 Wellbeing',
      part1: 'Which social media platform takes up most of your screen time, and why?',
      part2: 'Describe a time you took a break from social media and what changed.',
      part3: 'How can universities and employers help young adults combat constant comparison online?',
      before55: 'I scroll short videos for two hours before sleeping and I feel bad because other people look more successful than me.',
      after75: 'Doomscrolling short-form videos late at night used to wreck my sleep quality and fuel unnecessary FOMO. Setting strict app timers helped me reclaim my attention span and mental clarity.',
      upgrades: [
        { phrase: 'fuel unnecessary FOMO', meaning: 'làm tăng nỗi sợ bỏ lỡ không cần thiết' },
        { phrase: 'reclaim my attention span', meaning: 'lấy lại khả năng tập trung sâu' },
        { phrase: 'mental clarity', meaning: 'sự minh mẫn về tinh thần' }
      ]
    }
  ];

  // ==================== SAFE HELPERS ====================
  function getV95() {
    return window.IeltsGenZEngagementV95 || null;
  }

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

  function safeSave() {
    try {
      if (typeof window.saveState === 'function') window.saveState();
      else {
        const st = getState();
        if (st) localStorage.setItem('ielts_mastery_state_v2', JSON.stringify(st));
      }
    } catch (_) {}
  }

  function safeToast(msg, type) {
    try {
      if (typeof window.showToast === 'function') {
        window.showToast(msg, type || 'info');
        return;
      }
    } catch (_) {}
    console.log('[v96]', msg);
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function openV96Modal(title, html, onMount, onCleanup) {
    const v95 = getV95();
    if (v95 && typeof v95.openModal === 'function') {
      v95.openModal(title, html, onMount, onCleanup);
    }
  }

  // ==================== 1. SAVE UPGRADE PHRASE TO SRS ====================
  function savePhraseToSrs(phrase, meaning, topicTitle, st) {
    const state = st || getState();
    if (!state || !phrase) return { ok: false };
    const cleanId = 'gz_' + String(phrase).toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '').slice(0, 40);
    if (!state.vocabSrs || typeof state.vocabSrs !== 'object') state.vocabSrs = {};
    const already = Boolean(state.vocabSrs[cleanId]);
    state.vocabSrs[cleanId] = {
      interval: 1,
      ease: 2.5,
      reps: already ? (state.vocabSrs[cleanId].reps || 1) : 1,
      nextReviewAt: Date.now() + 24 * 3600 * 1000,
      lastRatedAt: Date.now(),
      word: phrase,
      meaning: meaning || '',
      source: `Speaking Gen Z · ${topicTitle || 'Roleplay'}`
    };
    if (!Array.isArray(state.v96SavedPhrases)) state.v96SavedPhrases = [];
    if (!state.v96SavedPhrases.some(p => p.id === cleanId)) {
      state.v96SavedPhrases.push({ id: cleanId, phrase, meaning, topic: topicTitle || '' });
    }
    safeSave();
    if (typeof window.updateHeaderAndKPIs === 'function') {
      try { window.updateHeaderAndKPIs(); } catch (_) {}
    }
    return { ok: true, id: cleanId, already };
  }

  function buildRoleplayPrompt(personaId, topicId, userAnswer) {
    const persona = AI_PERSONAS.find(p => p.id === personaId) || AI_PERSONAS[0];
    const topic = GENZ_SPEAKING_TOPICS.find(t => t.id === topicId) || GENZ_SPEAKING_TOPICS[0];
    return [
      persona.promptTone,
      `Topic: ${topic.title}`,
      `Question: ${topic.part1}`,
      `Learner Answer: "${String(userAnswer || '').trim()}"`,
      'Respond in Vietnamese + English examples. Keep feedback concise, practical, and actionable for a 20-25yo learner.'
    ].join('\n');
  }

  function speakText(text) {
    try {
      if (window.IeltsTtsRouterV92 && typeof window.IeltsTtsRouterV92.speak === 'function') {
        window.IeltsTtsRouterV92.speak(text);
        return;
      }
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'en-GB';
        u.rate = 0.96;
        window.speechSynthesis.speak(u);
      }
    } catch (_) {}
  }

  function openRoleplayModal(initialTopicId) {
    let activePersona = 'chill';
    let activeTopicId = initialTopicId || GENZ_SPEAKING_TOPICS[0].id;

    openV96Modal('🎭 AI Speaking Roleplay · Chủ đề 20–25 tuổi', '<div id="v96RoleplayStage"></div>', (body) => {
      const stage = body.querySelector('#v96RoleplayStage');

      function render() {
        const topic = GENZ_SPEAKING_TOPICS.find(t => t.id === activeTopicId) || GENZ_SPEAKING_TOPICS[0];
        const persona = AI_PERSONAS.find(p => p.id === activePersona) || AI_PERSONAS[0];

        stage.innerHTML =
          '<div class="v96-section-label">1. Chọn tính cách Giám khảo / Partner</div>' +
          '<div class="v96-persona-row">' +
            AI_PERSONAS.map(p =>
              `<button type="button" class="v96-persona-btn ${p.id === activePersona ? 'is-active' : ''}" data-persona="${p.id}">` +
                `<div>${p.emoji} <strong>${escapeHtml(p.name)}</strong></div>` +
                `<div class="v96-tiny">${escapeHtml(p.desc)}</div>` +
              '</button>'
            ).join('') +
          '</div>' +
          '<div class="v96-section-label v95-mt-3">2. Chọn chủ đề thực chiến (20–25t)</div>' +
          '<div class="v96-topic-pills">' +
            GENZ_SPEAKING_TOPICS.map(t =>
              `<button type="button" class="v95-pill-btn ${t.id === activeTopicId ? 'v96-pill-active' : ''}" data-topic="${t.id}">${escapeHtml(t.badge)} ${escapeHtml(t.title)}</button>`
            ).join('') +
          '</div>' +
          '<div class="v96-q-box">' +
            `<div><strong>Part 1:</strong> ${escapeHtml(topic.part1)}</div>` +
            `<div class="v96-q-sub"><strong>Part 2 Cue:</strong> ${escapeHtml(topic.part2)}</div>` +
            `<div class="v96-q-sub"><strong>Part 3:</strong> ${escapeHtml(topic.part3)}</div>` +
          '</div>' +
          '<div class="v96-ba-grid">' +
            '<div class="v96-ba-card is-before">' +
              '<div class="v96-ba-head">Band 5.5 (Cách nói phổ thông)</div>' +
              `<p>${escapeHtml(topic.before55)}</p>` +
            '</div>' +
            '<div class="v96-ba-card is-after">' +
              '<div class="v96-ba-head"><span>Band 7.5+ (Nâng cấp tự nhiên)</span><button type="button" id="v96SpeakAfterBtn" class="v95-pill-btn">🔊 Nghe</button></div>' +
              `<p>${escapeHtml(topic.after75)}</p>` +
            '</div>' +
          '</div>' +
          '<div class="v96-section-label v95-mt-3">Cụm từ ăn điểm · Lưu 1 chạm vào SRS</div>' +
          '<div class="v96-upgrades-list">' +
            topic.upgrades.map((u, i) =>
              '<div class="v96-upgrade-item">' +
                `<div><strong>${escapeHtml(u.phrase)}</strong><div class="v96-tiny">${escapeHtml(u.meaning)}</div></div>` +
                `<button type="button" class="v95-btn-secondary v95-btn-sm" data-save-u="${i}">+ Lưu SRS</button>` +
              '</div>'
            ).join('') +
          '</div>' +
          '<div class="v96-section-label v95-mt-3">Tự viết câu trả lời nhanh & Chấm theo vai ' + persona.emoji + ' ' + escapeHtml(persona.name) + '</div>' +
          '<textarea id="v96UserAnswer" rows="2" class="v96-textarea" placeholder="Gõ 2–3 câu trả lời tiếng Anh của bạn tại đây..."></textarea>' +
          '<div class="v96-roleplay-actions">' +
            '<button type="button" id="v96CopyPromptBtn" class="v95-btn-primary v95-btn-sm">📋 Copy Prompt chấm AI</button>' +
            '<button type="button" id="v96FinishRoleplayBtn" class="v95-btn-secondary v95-btn-sm">✅ Hoàn thành lượt luyện (+15 XP)</button>' +
          '</div>';

        stage.querySelectorAll('[data-persona]').forEach(btn => {
          btn.addEventListener('click', () => {
            activePersona = btn.getAttribute('data-persona');
            render();
          });
        });
        stage.querySelectorAll('[data-topic]').forEach(btn => {
          btn.addEventListener('click', () => {
            activeTopicId = btn.getAttribute('data-topic');
            render();
          });
        });
        const spkBtn = stage.querySelector('#v96SpeakAfterBtn');
        if (spkBtn) spkBtn.addEventListener('click', () => speakText(topic.after75));

        stage.querySelectorAll('[data-save-u]').forEach(btn => {
          btn.addEventListener('click', () => {
            const u = topic.upgrades[parseInt(btn.getAttribute('data-save-u'), 10)];
            if (!u) return;
            const res = savePhraseToSrs(u.phrase, u.meaning, topic.title);
            if (res.ok) {
              btn.textContent = '✅ Đã lưu SRS';
              btn.disabled = true;
              safeToast(`Đã lưu "${u.phrase}" vào hàng đợi ôn tập SRS!`, 'success');
            }
          });
        });

        stage.querySelector('#v96CopyPromptBtn').addEventListener('click', () => {
          const ans = (stage.querySelector('#v96UserAnswer').value || '').trim() || topic.before55;
          const promptText = buildRoleplayPrompt(activePersona, activeTopicId, ans);
          try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(promptText);
              safeToast(`📋 Đã copy Prompt chấm bài theo vai ${persona.name}!`, 'success');
              return;
            }
          } catch (_) {}
          safeToast('Đã tạo Prompt chấm bài (hãy dán vào trợ lý AI của bạn).', 'info');
        });

        stage.querySelector('#v96FinishRoleplayBtn').addEventListener('click', () => {
          const v95 = getV95();
          if (v95 && typeof v95.touchStreakAndAwardXp === 'function') {
            v95.touchStreakAndAwardXp(15, `🎭 Luyện Speaking Roleplay (${topic.title})`);
          }
        });
      }

      render();
    });
  }

  // ==================== 2. FOCUS ROOM (POMODORO + 100% OFFLINE AMBIENT AUDIO) ====================
  const focusState = {
    modeMins: 25,
    remainingSec: 25 * 60,
    running: false,
    timerId: null,
    soundKind: 'off', // 'off' | 'rain' | 'brown' | 'lofi'
    volume: 0.25,
    audioCtx: null,
    gainNode: null,
    activeNodes: []
  };

  function stopAmbientAudio() {
    focusState.activeNodes.forEach(n => {
      try { if (typeof n.stop === 'function') n.stop(); } catch (_) {}
      try { if (typeof n.disconnect === 'function') n.disconnect(); } catch (_) {}
    });
    focusState.activeNodes = [];
    focusState.soundKind = 'off';
  }

  function startAmbientAudio(kind) {
    stopAmbientAudio();
    if (kind === 'off') return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!focusState.audioCtx) focusState.audioCtx = new Ctx();
      const ctx = focusState.audioCtx;
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});

      const gain = ctx.createGain();
      gain.gain.value = focusState.volume;
      gain.connect(ctx.destination);
      focusState.gainNode = gain;
      focusState.soundKind = kind;

      if (kind === 'rain' || kind === 'brown') {
        const bufSize = ctx.sampleRate * 2;
        const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
        const data = buf.getChannelData(0);
        let lastOut = 0;
        for (let i = 0; i < bufSize; i++) {
          const white = Math.random() * 2 - 1;
          if (kind === 'brown') {
            data[i] = (lastOut + 0.02 * white) / 1.02;
            lastOut = data[i];
            data[i] *= 3.2;
          } else {
            // Soft pink-ish rain texture
            data[i] = (lastOut * 0.86) + (white * 0.14);
            lastOut = data[i];
          }
        }
        const src = ctx.createBufferSource();
        src.buffer = buf;
        src.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = kind === 'rain' ? 'bandpass' : 'lowpass';
        filter.frequency.value = kind === 'rain' ? 950 : 320;
        src.connect(filter);
        filter.connect(gain);
        src.start();
        focusState.activeNodes.push(src, filter, gain);
      } else if (kind === 'lofi') {
        // Warm Fmaj7 ambient pad chord (F3, A3, C4, E4)
        const freqs = [174.61, 220.0, 261.63, 329.63];
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 520;
        filter.connect(gain);
        freqs.forEach(f => {
          const osc = ctx.createOscillator();
          osc.type = 'triangle';
          osc.frequency.value = f;
          const subGain = ctx.createGain();
          subGain.gain.value = 0.18;
          osc.connect(subGain);
          subGain.connect(filter);
          osc.start();
          focusState.activeNodes.push(osc, subGain);
        });
        focusState.activeNodes.push(filter, gain);
      }
    } catch (_) {}
  }

  function formatMmSs(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function updateFocusFloatingBadge() {
    if (typeof document === 'undefined') return;
    let pill = document.getElementById('v96FocusFloatPill');
    if (!focusState.running && focusState.soundKind === 'off') {
      if (pill) pill.remove();
      return;
    }
    if (!pill) {
      pill = document.createElement('button');
      pill.type = 'button';
      pill.id = 'v96FocusFloatPill';
      pill.className = 'v96-focus-float';
      pill.addEventListener('click', openFocusRoomModal);
      document.body.appendChild(pill);
    }
    const snd = focusState.soundKind !== 'off' ? ' 🎧' : '';
    pill.textContent = `⏱ ${formatMmSs(focusState.remainingSec)}${snd}`;
  }

  function syncOpenClockDisplay() {
    if (typeof document === 'undefined') return;
    const clk = document.getElementById('v96ClockDisplay');
    if (clk) clk.textContent = formatMmSs(focusState.remainingSec);
  }

  function toggleFocusTimer() {
    if (focusState.running) {
      focusState.running = false;
      if (focusState.timerId) {
        clearInterval(focusState.timerId);
        focusState.timerId = null;
      }
      updateFocusFloatingBadge();
      syncOpenClockDisplay();
      return;
    }
    if (focusState.remainingSec <= 0) focusState.remainingSec = focusState.modeMins * 60;
    focusState.running = true;
    focusState.timerId = setInterval(() => {
      focusState.remainingSec--;
      updateFocusFloatingBadge();
      syncOpenClockDisplay();
      if (focusState.remainingSec <= 0) {
        focusState.running = false;
        clearInterval(focusState.timerId);
        focusState.timerId = null;
        stopAmbientAudio();
        updateFocusFloatingBadge();
        syncOpenClockDisplay();
        const v95 = getV95();
        if (v95 && typeof v95.touchStreakAndAwardXp === 'function') {
          v95.touchStreakAndAwardXp(25, `🎧 Hoàn thành phiên Focus ${focusState.modeMins} phút`);
        }
      }
    }, 1000);
    updateFocusFloatingBadge();
    syncOpenClockDisplay();
  }

  function openFocusRoomModal() {
    openV96Modal('🎧 Focus Room · Pomodoro & Âm thanh Tập trung', '<div id="v96FocusStage"></div>', (body) => {
      const stage = body.querySelector('#v96FocusStage');

      function render() {
        stage.innerHTML =
          '<div class="v96-focus-clock-box">' +
            `<div class="v96-focus-time" id="v96ClockDisplay">${formatMmSs(focusState.remainingSec)}</div>` +
            '<div class="v96-focus-modes">' +
              [15, 25, 45].map(m =>
                `<button type="button" class="v95-pill-btn ${focusState.modeMins === m ? 'v96-pill-active' : ''}" data-fmode="${m}">${m} phút</button>`
              ).join('') +
            '</div>' +
            '<div class="v96-focus-controls">' +
              `<button type="button" id="v96FocusStartBtn" class="v95-btn-primary">${focusState.running ? '⏸ Tạm dừng' : '▶ Bắt đầu Focus'}</button>` +
              '<button type="button" id="v96FocusResetBtn" class="v95-btn-secondary">↺ Đặt lại</button>' +
            '</div>' +
          '</div>' +
          '<div class="v96-section-label v95-mt-3">Âm thanh nền 100% Offline (Không tốn data)</div>' +
          '<div class="v96-sound-grid">' +
            [
              { id: 'off', label: '🔇 Tắt tiếng' },
              { id: 'rain', label: '🌧 Tiếng mưa nhẹ' },
              { id: 'brown', label: '🌊 Brown Noise' },
              { id: 'lofi', label: '🎹 Lo-fi Pad' }
            ].map(s =>
              `<button type="button" class="v95-pill-btn ${focusState.soundKind === s.id ? 'v96-pill-active' : ''}" data-fsound="${s.id}">${s.label}</button>`
            ).join('') +
          '</div>' +
          '<div class="v96-vol-row">' +
            '<span class="v96-tiny">Âm lượng:</span>' +
            `<input type="range" id="v96VolSlider" min="0.05" max="0.6" step="0.05" value="${focusState.volume}" />` +
          '</div>' +
          '<p class="v95-muted v95-mt-3">💡 Mẹo: Bạn có thể đóng cửa sổ này để chuyển sang làm Reading/Writing — đồng hồ và nhạc vẫn chạy nền, xong phiên tự động cộng <strong>+25 XP</strong>.</p>';

        stage.querySelectorAll('[data-fmode]').forEach(btn => {
          btn.addEventListener('click', () => {
            if (focusState.running) toggleFocusTimer();
            focusState.modeMins = parseInt(btn.getAttribute('data-fmode'), 10) || 25;
            focusState.remainingSec = focusState.modeMins * 60;
            render();
          });
        });

        stage.querySelector('#v96FocusStartBtn').addEventListener('click', () => {
          toggleFocusTimer();
          render();
        });

        stage.querySelector('#v96FocusResetBtn').addEventListener('click', () => {
          if (focusState.running) toggleFocusTimer();
          focusState.remainingSec = focusState.modeMins * 60;
          render();
        });

        stage.querySelectorAll('[data-fsound]').forEach(btn => {
          btn.addEventListener('click', () => {
            startAmbientAudio(btn.getAttribute('data-fsound'));
            updateFocusFloatingBadge();
            render();
          });
        });

        const slider = stage.querySelector('#v96VolSlider');
        if (slider) {
          slider.addEventListener('input', () => {
            focusState.volume = parseFloat(slider.value) || 0.25;
            if (focusState.gainNode) focusState.gainNode.gain.value = focusState.volume;
          });
        }
      }

      render();
    });
  }

  // ==================== 3. STUDY BUDDY 1-1 (CẶP ĐÔI GIỮ CHUỖI) ====================
  function ensureBuddyState(st) {
    const state = st || getState();
    if (!state) return null;
    if (!state.v96Buddy || typeof state.v96Buddy !== 'object') {
      const code = 'IM-' + Math.random().toString(36).slice(2, 6).toUpperCase();
      state.v96Buddy = {
        myCode: code,
        partnerCode: '',
        partnerName: '',
        duoStreak: 0,
        lastCheckinDate: ''
      };
    }
    return state.v96Buddy;
  }

  function linkStudyBuddy(partnerCode, partnerName, st) {
    const buddy = ensureBuddyState(st);
    const cleanCode = String(partnerCode || '').trim().toUpperCase();
    if (!buddy || cleanCode.length < 4) return { ok: false, reason: 'invalid_code' };
    if (cleanCode === buddy.myCode) return { ok: false, reason: 'self_code' };
    buddy.partnerCode = cleanCode;
    buddy.partnerName = String(partnerName || 'Bạn học IELTS').trim().slice(0, 32);
    if (!buddy.duoStreak) buddy.duoStreak = 1;
    safeSave();
    return { ok: true, buddy };
  }

  function checkinStudyBuddy(st) {
    const buddy = ensureBuddyState(st);
    if (!buddy) return { ok: false };
    const today = getLocalDateStr();
    if (buddy.lastCheckinDate === today) return { ok: true, already: true, duoStreak: buddy.duoStreak };
    buddy.lastCheckinDate = today;
    buddy.duoStreak = (buddy.duoStreak || 0) + 1;
    safeSave();
    return { ok: true, already: false, duoStreak: buddy.duoStreak };
  }

  function openBuddyModal() {
    openV96Modal('🤝 Study Buddy 1-1 · Cặp đôi giữ chuỗi', '<div id="v96BuddyStage"></div>', (body) => {
      const stage = body.querySelector('#v96BuddyStage');

      function render() {
        const buddy = ensureBuddyState();
        const today = getLocalDateStr();
        const checkedToday = buddy && buddy.lastCheckinDate === today;

        stage.innerHTML =
          '<div class="v96-buddy-card">' +
            '<div class="v96-tiny">MÃ MỜI CỦA BẠN</div>' +
            `<div class="v96-buddy-code">${escapeHtml(buddy ? buddy.myCode : 'IM-2027')}</div>` +
            '<button type="button" id="v96CopyBuddyCodeBtn" class="v95-btn-secondary v95-btn-sm">📋 Copy lời mời gửi bạn học</button>' +
          '</div>' +
          (buddy && buddy.partnerCode
            ? '<div class="v96-buddy-linked">' +
                `<div><strong>🔥 Cặp đôi cùng ${escapeHtml(buddy.partnerName)}</strong> (${escapeHtml(buddy.partnerCode)})</div>` +
                `<div class="v95-muted">Chuỗi cặp đôi: <strong>${buddy.duoStreak} ngày</strong> · ${checkedToday ? '✅ Bạn đã điểm danh hôm nay' : '⏳ Chưa điểm danh hôm nay'}</div>` +
                '<div class="v96-roleplay-actions v95-mt-3">' +
                  `<button type="button" id="v96BuddyCheckinBtn" class="v95-btn-primary v95-btn-sm" ${checkedToday ? 'disabled' : ''}>${checkedToday ? '✅ Đã điểm danh' : '⚡ Điểm danh cặp đôi (+10 XP)'}</button>` +
                  '<button type="button" id="v96BuddyUnlinkBtn" class="v95-btn-ghost v95-btn-sm">Đổi bạn học</button>' +
                '</div>' +
              '</div>'
            : '<div class="v96-buddy-form">' +
                '<div class="v96-section-label">Ghép đôi với 1 người bạn để nhắc nhau học mỗi ngày</div>' +
                '<input type="text" id="v96PartnerNameInput" class="v96-input" placeholder="Tên bạn học (VD: Minh Anh)" />' +
                '<input type="text" id="v96PartnerCodeInput" class="v96-input" placeholder="Nhập mã của bạn ấy (VD: IM-7K2P)" />' +
                '<button type="button" id="v96LinkBuddyBtn" class="v95-btn-primary v95-btn-sm">🤝 Ghép đôi giữ chuỗi</button>' +
              '</div>'
          );

        stage.querySelector('#v96CopyBuddyCodeBtn').addEventListener('click', () => {
          const msg = `Học IELTS cùng mình trên IELTS Mastery Studio nhé! Nhập mã Study Buddy của mình: ${buddy.myCode} để giữ chuỗi mỗi ngày 🔥`;
          try {
            if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(msg);
          } catch (_) {}
          safeToast('📋 Đã copy lời mời Study Buddy — dán gửi qua Zalo/Messenger/IG!', 'success');
        });

        const linkBtn = stage.querySelector('#v96LinkBuddyBtn');
        if (linkBtn) {
          linkBtn.addEventListener('click', () => {
            const pName = stage.querySelector('#v96PartnerNameInput').value;
            const pCode = stage.querySelector('#v96PartnerCodeInput').value;
            const res = linkStudyBuddy(pCode, pName);
            if (res.ok) {
              safeToast(`🤝 Đã ghép đôi giữ chuỗi cùng ${res.buddy.partnerName}!`, 'success');
              render();
            } else if (res.reason === 'self_code') {
              safeToast('Không thể nhập mã của chính bạn — hãy nhập mã của bạn học nhé!', 'warning');
            } else {
              safeToast('Mã mời cần ít nhất 4 ký tự (VD: IM-7K2P).', 'warning');
            }
          });
        }

        const checkinBtn = stage.querySelector('#v96BuddyCheckinBtn');
        if (checkinBtn) {
          checkinBtn.addEventListener('click', () => {
            const res = checkinStudyBuddy();
            if (res.ok && !res.already) {
              const v95 = getV95();
              if (v95 && typeof v95.touchStreakAndAwardXp === 'function') {
                v95.touchStreakAndAwardXp(10, `🤝 Điểm danh Study Buddy (Chuỗi ${res.duoStreak} ngày)`);
              }
              render();
            }
          });
        }

        const unlinkBtn = stage.querySelector('#v96BuddyUnlinkBtn');
        if (unlinkBtn) {
          unlinkBtn.addEventListener('click', () => {
            if (buddy) {
              buddy.partnerCode = '';
              buddy.partnerName = '';
              safeSave();
              render();
            }
          });
        }
      }

      render();
    });
  }

  // ==================== MOUNTING INTO HUB & SPEAKING TAB ====================
  function mountIntoHubAndSpeaking() {
    if (typeof document === 'undefined') return;

    // 1. Add 3 compact buttons to #v95GenZHub pills row
    const pills = document.querySelector('#v95GenZHub .v95-hub-pills');
    if (pills && !document.getElementById('v96OpenFocusBtn')) {
      const mkBtn = (id, label, title, fn) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.id = id;
        b.className = 'v95-pill-btn';
        b.title = title;
        b.textContent = label;
        b.addEventListener('click', fn);
        return b;
      };
      pills.appendChild(mkBtn('v96OpenRoleplayBtn', '🎭 Roleplay', 'AI Speaking Roleplay & Chủ đề 20–25t', () => openRoleplayModal()));
      pills.appendChild(mkBtn('v96OpenFocusBtn', '🎧 Focus', 'Focus Room Pomodoro & Âm thanh nền offline', openFocusRoomModal));
      pills.appendChild(mkBtn('v96OpenBuddyBtn', '🤝 Buddy', 'Study Buddy 1-1 giữ chuỗi', openBuddyModal));
    }

    // 2. Mount compact Gen Z Roleplay Banner inside #tab-speaking
    const spkRow = document.getElementById('speakingActionRowV799');
    if (spkRow && spkRow.parentNode && !document.getElementById('v96SpeakingBanner')) {
      const banner = document.createElement('div');
      banner.id = 'v96SpeakingBanner';
      banner.className = 'v96-spk-banner';
      banner.innerHTML =
        '<div>' +
          '<div class="v96-spk-title">🎭 AI Speaking Roleplay · 5 Chủ đề thực chiến 20–25 tuổi</div>' +
          '<div class="v96-tiny">Chọn vai Giám khảo / Bạn bản xứ / HR · Xem đối chiếu Band 5.5 → 7.5+ & lưu cụm thẳng vào SRS</div>' +
        '</div>' +
        '<button type="button" id="v96SpkLaunchBtn" class="v95-btn-primary v95-btn-sm">Mở Roleplay →</button>';
      spkRow.parentNode.insertBefore(banner, spkRow.nextSibling);
      banner.querySelector('#v96SpkLaunchBtn').addEventListener('click', () => openRoleplayModal());
    }
  }

  function boot() {
    mountIntoHubAndSpeaking();
    setTimeout(mountIntoHubAndSpeaking, 600);
    // Re-attach if v95 hub re-renders
    if (typeof MutationObserver !== 'undefined' && document.getElementById('tab-dashboard')) {
      const obs = new MutationObserver(() => mountIntoHubAndSpeaking());
      obs.observe(document.getElementById('tab-dashboard'), { childList: true, subtree: true });
    }
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
    else boot();
  }

  window.IeltsGenZRoleplayV96 = {
    version: '96.0',
    AI_PERSONAS,
    GENZ_SPEAKING_TOPICS,
    savePhraseToSrs,
    buildRoleplayPrompt,
    linkStudyBuddy,
    checkinStudyBuddy,
    formatMmSs,
    openRoleplayModal,
    openFocusRoomModal,
    openBuddyModal,
    mountIntoHubAndSpeaking
  };
})();
