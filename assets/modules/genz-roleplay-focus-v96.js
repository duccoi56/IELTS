/**
 * IELTS Mastery Studio v97.0 — Roleplay AI (12 Topics · 3-Tier Band · Shadowing · Direct AI/Offline Grading),
 * Multi-Layer Offline Lo-fi Focus Mixer (SVG Progress Ring + Chord Progression + Zen Chime) & Study Buddy 1-1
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
      promptTone: 'Act as a strict but fair IELTS Speaking Examiner. Return JSON {"band":"6.5","strengths":["..."],"upgrades":["..."],"tip":"..."} evaluating Fluency, Lexical Resource, Grammar, and Pronunciation.'
    },
    {
      id: 'chill',
      emoji: '☕',
      name: 'Bạn bản xứ Chill',
      desc: 'Gợi ý cách diễn đạt tự nhiên, idiomatic, giảm căng thẳng',
      promptTone: 'Act as a friendly native English peer having a coffee chat. Return JSON {"band":"6.5","strengths":["..."],"upgrades":["..."],"tip":"..."} with natural idiomatic upgrades.'
    },
    {
      id: 'hr',
      emoji: '💼',
      name: 'HR Phỏng vấn Quốc tế',
      desc: 'Gắn IELTS Speaking trực tiếp với phỏng vấn xin việc & CV',
      promptTone: 'Act as an international corporate HR interviewer evaluating a 22-year-old candidate. Return JSON {"band":"6.5","strengths":["..."],"upgrades":["..."],"tip":"..."} focusing on clarity, confidence, and STAR structure.'
    }
  ];


  const ROLEPLAY_ART = {
    examiner: {
      bg: './assets/art/roleplay/bg_examiner.webp',
      portrait: './assets/art/roleplay/portrait_examiner.webp',
      roomLabel: 'Phòng thi IELTS · British Council',
      greeting: 'Good morning. Take a deep breath — speak naturally and develop your ideas clearly.'
    },
    chill: {
      bg: './assets/art/roleplay/bg_chill.webp',
      portrait: './assets/art/roleplay/portrait_chill.webp',
      roomLabel: 'Quán Café London · Coffee Chat',
      greeting: 'Hey! Grab a coffee and tell me what you think — no pressure at all!'
    },
    hr: {
      bg: './assets/art/roleplay/bg_hr.webp',
      portrait: './assets/art/roleplay/portrait_hr.webp',
      roomLabel: 'Phòng Phỏng vấn Quốc tế · Global HR',
      greeting: 'Welcome! Walk me through your perspective with clear structure and concrete examples.'
    }
  };

  const FOCUS_SCENES = {
    rain:    { img: './assets/art/focus/focus_rain.webp',    label: '🌧 Quán Café Mưa' },
    brown:   { img: './assets/art/focus/focus_brown.webp',   label: '🔥 Lò Sưởi Gỗ' },
    lofi:    { img: './assets/art/focus/focus_lofi.webp',    label: '🎹 Phòng Đĩa Than' },
    library: { img: './assets/art/focus/focus_library.webp', label: '🏛️ Thư Viện Đêm' },
    wind:    { img: './assets/art/focus/focus_wind.webp',    label: '🌲 Rừng Thông Sương' }
  };

  const GENZ_SPEAKING_TOPICS = [
    {
      id: 'gz-ai-career',
      title: 'AI & Sự nghiệp tương lai',
      badge: '🤖 Tech',
      part1: 'Do you use AI tools in your daily study or work? How have they changed your routine?',
      part2: 'Describe a digital skill or AI tool you learned recently that boosted your productivity.',
      part3: 'Will automation create more high-value jobs or widen the gap for fresh graduates?',
      band55: 'I use AI every day because it is very fast and helps me do my homework and work easier. Sometimes I worry it will take my job in the future.',
      band65: 'I rely on AI tools daily to speed up research and organize my notes. Although automation makes me slightly nervous about entry-level roles, I think learning how to use it well is a big advantage.',
      band80: 'I integrate AI tools into my daily workflow to automate repetitive tasks like summarizing research. Rather than fearing displacement, I focus on cultivating judgment and creative problem-solving that algorithms cannot replicate.',
      upgrades: [
        { phrase: 'integrate ... into my daily workflow', meaning: 'tích hợp ... vào quy trình làm việc hằng ngày' },
        { phrase: 'automate repetitive tasks', meaning: 'tự động hóa các tác vụ lặp đi lặp lại' },
        { phrase: 'cultivate creative problem-solving', meaning: 'rèn giũa tư duy giải quyết vấn đề sáng tạo' }
      ]
    },
    {
      id: 'gz-remote-burnout',
      title: 'Remote Work & Burnout',
      badge: '💻 Work',
      part1: 'Do you prefer working from a café, an office, or your bedroom? Why?',
      part2: 'Describe a time when you felt overwhelmed by deadlines and how you recovered.',
      part3: 'Should companies legally enforce the "right to disconnect" after working hours?',
      band55: 'Working from home is good because I do not have to sit in traffic. However, I sometimes feel very tired because I work at night too.',
      band65: 'Remote work saves me a lot of commuting time and lets me manage my day more flexibly. On the other hand, it is easy to overwork at night when your desk is right next to your bed.',
      band80: 'Remote work eliminates my daily commute and gives me autonomy over my schedule. That said, it can blur the boundary between personal and professional life, which easily leads to burnout without strict routines.',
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
      band55: 'I try to save money every month, but coffee and online shopping are very tempting so I often spend too much.',
      band65: 'I track my expenses with a simple app and try to put aside a fixed amount each month. Still, flash sales on shopping apps often tempt me into buying things I do not really need.',
      band80: 'I follow a simple budgeting rule to set aside an emergency fund as soon as I get paid. Still, impulse buying triggered by flash sales remains my biggest financial pitfall.',
      upgrades: [
        { phrase: 'set aside an emergency fund', meaning: 'trích lập quỹ dự phòng khẩn cấp' },
        { phrase: 'impulse buying', meaning: 'mua sắm bốc đồng theo cảm xúc' },
        { phrase: 'financial pitfall', meaning: 'cạm bẫy tài chính' }
      ]
    },
    {
      id: 'gz-solo-travel',
      title: 'Cà phê & Du lịch tự túc',
      badge: '✈️ Travel',
      part1: 'Why do young people in your city love spending hours studying or working in cafés?',
      part2: 'Describe a spontaneous trip or solo getaway that refreshed your mindset.',
      part3: 'Does social media make travel more about taking photos than experiencing local culture?',
      band55: 'I like going to cafés with nice views to work because it is not boring like staying at home. Traveling alone is also fun.',
      band65: 'Studying in a cozy café keeps me motivated because everyone around me is also focused. Likewise, traveling solo gives me complete freedom to explore at my own pace.',
      band80: 'Working from specialty cafés offers a subtle background buzz that keeps me focused without feeling isolated. Similarly, solo travel pushes me out of my comfort zone and builds genuine self-reliance.',
      upgrades: [
        { phrase: 'a subtle background buzz', meaning: 'tiếng ồn nền nhẹ tạo cảm giác tập trung' },
        { phrase: 'push me out of my comfort zone', meaning: 'đẩy tôi ra khỏi vùng an toàn' },
        { phrase: 'build genuine self-reliance', meaning: 'xây dựng tính tự lập thực sự' }
      ]
    },
    {
      id: 'gz-social-detox',
      title: 'Mạng xã hội & Digital Detox',
      badge: '📱 Detox',
      part1: 'Which social media platform takes up most of your screen time, and why?',
      part2: 'Describe a time you took a break from social media and what changed.',
      part3: 'How can universities and employers help young adults combat constant comparison online?',
      band55: 'I scroll short videos for two hours before sleeping and I feel bad because other people look more successful than me.',
      band65: 'Short-form video apps easily eat up two hours before bed and make me compare myself to others. Once I set daily screen-time limits, I slept better and felt less anxious.',
      band80: 'Doomscrolling short-form videos late at night used to wreck my sleep quality and fuel unnecessary FOMO. Setting strict app timers helped me reclaim my attention span and mental clarity.',
      upgrades: [
        { phrase: 'fuel unnecessary FOMO', meaning: 'làm tăng nỗi sợ bỏ lỡ không cần thiết' },
        { phrase: 'reclaim my attention span', meaning: 'lấy lại khả năng tập trung sâu' },
        { phrase: 'mental clarity', meaning: 'sự minh mẫn về tinh thần' }
      ]
    },
    {
      id: 'gz-job-hopping',
      title: 'Nhảy việc & Quiet Quitting',
      badge: '🚀 Career',
      part1: 'What matters more to you in a first job: a high salary or a supportive mentor?',
      part2: 'Describe a career goal you have set for the next three years.',
      part3: 'Why are young workers more willing to change jobs frequently than their parents were?',
      band55: 'I think young people change jobs because they want higher pay and do not like toxic bosses. A good mentor is also important.',
      band65: 'In my early twenties, I prioritize learning from a strong mentor over an immediate high salary. Many peers switch jobs every couple of years simply because promotions inside one company are too slow.',
      band80: 'Early in my career, steep learning curves and mentorship outweigh short-term pay bumps. Younger professionals switch roles more readily because they value purposeful growth over outdated notions of blind loyalty.',
      upgrades: [
        { phrase: 'steep learning curves', meaning: 'tốc độ học hỏi và trưởng thành nhanh' },
        { phrase: 'outweigh short-term pay bumps', meaning: 'quan trọng hơn mức tăng lương ngắn hạn' },
        { phrase: 'blind loyalty', meaning: 'sự trung thành mù quáng' }
      ]
    },
    {
      id: 'gz-eco-living',
      title: 'Sống xanh & Tiêu dùng bền vững',
      badge: '🌿 Eco',
      part1: 'What small eco-friendly habits do you practice in your daily life?',
      part2: 'Describe a sustainable brand or green initiative that impressed you.',
      part3: 'Should consumers or large corporations bear greater responsibility for reducing plastic waste?',
      band55: 'I bring my own bottle and cloth bag when I buy coffee or go shopping so I use less plastic every day.',
      band65: 'I carry a reusable tumbler for coffee and choose second-hand clothes occasionally to cut down on waste. However, sustainable products are still a bit pricey for students.',
      band80: 'I try to minimize single-use plastics by carrying a reusable tumbler and opting for thrifted fashion. Still, meaningful environmental impact requires corporate accountability rather than shifting the entire burden onto individual consumers.',
      upgrades: [
        { phrase: 'minimize single-use plastics', meaning: 'giảm thiểu nhựa dùng một lần' },
        { phrase: 'corporate accountability', meaning: 'trách nhiệm giải trình của doanh nghiệp' },
        { phrase: 'shift the burden onto', meaning: 'đẩy gánh nặng sang cho' }
      ]
    },
    {
      id: 'gz-renting-city',
      title: 'Thuê nhà & Tự lập ở thành phố',
      badge: '🏙️ Living',
      part1: 'Do you live with your family or rent a place with roommates? What is the best part?',
      part2: 'Describe the ideal apartment or living space you would like to have in the future.',
      part3: 'How does rising urban rent affect young adults’ decisions about marriage and career?',
      band55: 'Renting a room in the city is expensive, so I share with a friend. Living alone teaches me how to cook and pay bills.',
      band65: 'Splitting rent with a roommate makes city life much more affordable while still giving me independence. Managing utility bills and groceries myself has definitely made me more mature.',
      band80: 'Sharing a flat with roommates offsets skyrocketing urban rent while still offering personal autonomy. Navigating household budgets and daily chores has been a practical crash course in adulthood.',
      upgrades: [
        { phrase: 'offset skyrocketing urban rent', meaning: 'giảm bớt áp lực tiền thuê nhà đô thị tăng vọt' },
        { phrase: 'personal autonomy', meaning: 'sự tự chủ cá nhân' },
        { phrase: 'a practical crash course in', meaning: 'khóa học cấp tốc thực tế về' }
      ]
    },
    {
      id: 'gz-online-moocs',
      title: 'Học Online vs Đại học truyền thống',
      badge: '🎓 Study',
      part1: 'Have you ever completed an online course outside university? What motivated you?',
      part2: 'Describe a skill you taught yourself using YouTube or online platforms.',
      part3: 'Will formal university degrees lose their value as micro-credentials become more popular?',
      band55: 'Online courses are cheap and flexible, so I can watch videos at night. University is still useful because companies ask for a degree.',
      band65: 'Self-paced online courses let me pick up practical skills like Excel or coding much faster than university lectures. Even so, a formal degree still opens doors during initial resume screening.',
      band80: 'Online platforms democratize access to cutting-edge skills that university syllabi are often slow to update. Yet traditional degrees retain value for structured critical thinking and peer networking.',
      upgrades: [
        { phrase: 'democratize access to', meaning: 'phổ cập cơ hội tiếp cận tới' },
        { phrase: 'cutting-edge skills', meaning: 'kỹ năng tiên tiến, cập nhật nhất' },
        { phrase: 'peer networking', meaning: 'xây dựng mạng lưới quan hệ đồng trang lứa' }
      ]
    },
    {
      id: 'gz-podcasts',
      title: 'Podcast & Tối ưu thời gian',
      badge: '🎙️ Audio',
      part1: 'Do you listen to podcasts or audiobooks while commuting or doing chores?',
      part2: 'Describe a podcast episode or creator that gave you a fresh perspective.',
      part3: 'Is constant multitasking with audio content helpful, or do people need quiet boredom?',
      band55: 'I listen to English podcasts on the bus every morning. It helps my listening skill and makes the trip less boring.',
      band65: 'Listening to podcasts during my commute turns dead time into productive learning without straining my eyes. Still, I sometimes turn everything off just to let my mind rest.',
      band80: 'Podcasts transform mundane commutes into effortless micro-learning sessions without adding to my screen fatigue. That said, scheduling deliberate moments of silence is vital for deep reflection.',
      upgrades: [
        { phrase: 'transform mundane commutes into', meaning: 'biến những chuyến đi hằng ngày nhàm chán thành' },
        { phrase: 'screen fatigue', meaning: 'sự mệt mỏi vì nhìn màn hình quá lâu' },
        { phrase: 'deliberate moments of silence', meaning: 'những khoảng lặng có chủ đích' }
      ]
    },
    {
      id: 'gz-fitness-run',
      title: 'Gym, Chạy bộ & Sức khỏe',
      badge: '🏃 Health',
      part1: 'How do you stay active when you have a packed study or work schedule?',
      part2: 'Describe a fitness habit or sport you picked up recently and how it affected your mood.',
      part3: 'Why have running clubs and gym communities become so popular among young adults?',
      band55: 'I go jogging three times a week in the park because sitting at a computer all day makes my back hurt and makes me stressed.',
      band65: 'Running in the evening helps me shake off stress after staring at a laptop all day. Joining a local running group also keeps me consistent because it feels social rather than a chore.',
      band80: 'Regular evening runs act as a reliable mental reset after hours of sedentary screen work. Community running clubs thrive among young adults because they blend physical wellbeing with low-pressure socializing.',
      upgrades: [
        { phrase: 'a reliable mental reset', meaning: 'cách tái tạo tinh thần hiệu quả' },
        { phrase: 'sedentary screen work', meaning: 'công việc ngồi nhiều trước màn hình' },
        { phrase: 'low-pressure socializing', meaning: 'giao lưu xã hội thoải mái, không áp lực' }
      ]
    },
    {
      id: 'gz-networking',
      title: 'Kỹ năng mềm & Networking',
      badge: '🤝 Soft Skills',
      part1: 'Do you find it easy or stressful to start conversations with strangers at events?',
      part2: 'Describe a person you met through work or university who inspired you.',
      part3: 'Are genuine professional relationships harder to build in a digital-first workplace?',
      band55: 'I am a bit shy when meeting new people, so I prefer talking one-on-one. Good communication helps a lot in getting jobs.',
      band65: 'Large networking events used to intimidate me, so I now focus on asking curious questions in smaller groups. Building genuine rapport is far more effective than just handing out contacts.',
      band80: 'Rather than treating networking as transactional small talk, I approach it with genuine curiosity about others’ work. Authentic rapport built over time opens far more doors than superficial LinkedIn connections.',
      upgrades: [
        { phrase: 'transactional small talk', meaning: 'chuyện xã giao mang tính vụ lợi' },
        { phrase: 'build authentic rapport', meaning: 'xây dựng sự kết nối chân thành' },
        { phrase: 'superficial connections', meaning: 'các mối quan hệ hời hợt trên bề mặt' }
      ]
    }
  ];

  // Backward-compatible aliases (before55/after75) so existing tests & integrations keep working seamlessly
  GENZ_SPEAKING_TOPICS.forEach(t => {
    t.before55 = t.band55;
    t.after75 = t.band80;
  });

  // ==================== SAFE HELPERS ====================
  function getV95() { return window.IeltsGenZEngagementV95 || null; }
  function getState() { return (window.appState && typeof window.appState === 'object') ? window.appState : null; }

  function getLocalDateStr(d) {
    const dt = d ? new Date(d) : new Date();
    return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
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
      if (typeof window.showToast === 'function') { window.showToast(msg, type || 'info'); return; }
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

  function openV96Modal(title, html, onMount, onCleanup) {
    const v95 = getV95();
    if (v95 && typeof v95.openModal === 'function') v95.openModal(title, html, onMount, onCleanup);
  }

  // ==================== 1. ROLEPLAY AI, OFFLINE EVALUATOR & SHADOWING ====================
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

  function evaluateSpeakingOffline(answerText, topicId, personaId) {
    const clean = String(answerText || '').trim();
    const words = clean.split(/\s+/).filter(Boolean);
    const wordCount = words.length;
    const uniqueWords = new Set(words.map(w => w.toLowerCase().replace(/[^a-z']/g, '')).filter(Boolean));
    const ttr = wordCount > 0 ? uniqueWords.size / wordCount : 0;
    const markers = ['however', 'although', 'that said', 'rather than', 'still', 'because', 'moreover', 'similarly', 'whereas', 'for instance', 'in fact'];
    const lower = clean.toLowerCase();
    const markerHits = markers.filter(m => lower.includes(m));
    const topic = GENZ_SPEAKING_TOPICS.find(t => t.id === topicId) || GENZ_SPEAKING_TOPICS[0];
    const upgradeHits = topic.upgrades.filter(u => {
      const kw = u.phrase.toLowerCase().replace('...', '').trim().split(' ').slice(0, 2).join(' ');
      return kw && lower.includes(kw);
    });

    let score = 5.0;
    if (wordCount >= 18) score += 0.5;
    if (wordCount >= 32) score += 0.5;
    if (ttr >= 0.72 && wordCount >= 15) score += 0.5;
    if (markerHits.length >= 1) score += 0.5;
    if (upgradeHits.length >= 1) score += 0.5;
    score = Math.min(8.0, Math.round(score * 2) / 2);

    const persona = AI_PERSONAS.find(p => p.id === personaId) || AI_PERSONAS[0];
    const strengths = [];
    if (wordCount >= 22) strengths.push(`Độ dài tốt (${wordCount} từ), đủ triển khai ý + lý do.`);
    if (markerHits.length) strengths.push(`Có từ nối mạch lạc (${markerHits.slice(0, 3).join(', ')}).`);
    if (upgradeHits.length) strengths.push(`Đã áp dụng cụm ăn điểm: "${upgradeHits[0].phrase}".`);
    if (!strengths.length) strengths.push('Câu trả lời đi thẳng vào trọng tâm câu hỏi.');

    const upgrades = [];
    if (wordCount < 20) upgrades.push('Mở rộng thêm 1 câu giải thích nguyên nhân hoặc ví dụ thực tế của bạn (mục tiêu 25–45 từ).');
    if (!markerHits.length) upgrades.push('Thêm 1 từ nối tự nhiên như "That said," / "Rather than..." để tăng điểm Coherence.');
    if (!upgradeHits.length && topic.upgrades[0]) upgrades.push(`Thử chèn cụm "${topic.upgrades[0].phrase}" (${topic.upgrades[0].meaning}).`);

    return {
      mode: 'offline',
      band: score.toFixed(1),
      wordCount,
      strengths,
      upgrades,
      tip: `${persona.emoji} [${persona.name}]: Hãy đọc to lại bản Band 8.0 bên trên 2 lần ở tốc độ 0.85x rồi thu âm nói nhại để ghi nhớ nhịp điệu!`
    };
  }

  function speakText(text, accent, rate) {
    try {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = accent || 'en-GB';
        u.rate = Number(rate) || 1.0;
        window.speechSynthesis.speak(u);
        return;
      }
      if (window.IeltsTtsRouterV92 && typeof window.IeltsTtsRouterV92.speak === 'function') {
        window.IeltsTtsRouterV92.speak(text);
      }
    } catch (_) {}
  }

  function openRoleplayModal(initialTopicId) {
    let activePersona = 'chill';
    let activeStageFilter = 'all';
    let showCounterTip = false;
    let activeTopicId = initialTopicId || GENZ_SPEAKING_TOPICS[0].id;
    let activeBandTab = 'band80';
    let activeAccent = 'en-GB';
    let activeRate = 1.0;
    let shadowRecorder = null;
    let shadowStream = null;
    let shadowAudioUrl = '';
    let isShadowRec = false;
    let vnMood = 'idle'; // 'idle' | 'recording' | 'impressed' | 'steady'
    let vnQuote = '';
    let waveRafId = null;
    let waveSource = null;
    let waveAnalyser = null;

    function stopWaveVisualizer() {
      if (waveRafId && typeof cancelAnimationFrame === 'function') { cancelAnimationFrame(waveRafId); waveRafId = null; }
      try { if (waveSource) waveSource.disconnect(); } catch (_) {}
      try { if (waveAnalyser) waveAnalyser.disconnect(); } catch (_) {}
      waveSource = null;
      waveAnalyser = null;
    }

    function startWaveVisualizer(stream, canvasEl) {
      stopWaveVisualizer();
      if (!stream || !canvasEl || !canvasEl.getContext) return;
      try {
        const ctxA = getAudioCtx();
        if (!ctxA) return;
        waveSource = ctxA.createMediaStreamSource(stream);
        waveAnalyser = ctxA.createAnalyser();
        waveAnalyser.fftSize = 64;
        waveSource.connect(waveAnalyser);
        const dataArr = new Uint8Array(waveAnalyser.frequencyBinCount);
        const g = canvasEl.getContext('2d');
        const draw = () => {
          if (!isShadowRec || !canvasEl.isConnected) { stopWaveVisualizer(); return; }
          waveAnalyser.getByteFrequencyData(dataArr);
          const w = canvasEl.width, h = canvasEl.height;
          g.clearRect(0, 0, w, h);
          const bars = 24;
          const bw = Math.max(3, (w / bars) - 3);
          for (let i = 0; i < bars; i++) {
            const v = (dataArr[i % dataArr.length] || 0) / 255;
            const bh = Math.max(4, v * (h - 6));
            g.fillStyle = v > 0.55 ? '#f59e0b' : '#38bdf8';
            g.fillRect(i * (bw + 3) + 2, (h - bh) / 2, bw, bh);
          }
          if (typeof requestAnimationFrame === 'function') waveRafId = requestAnimationFrame(draw);
        };
        if (typeof requestAnimationFrame === 'function') waveRafId = requestAnimationFrame(draw);
      } catch (_) {}
    }

    function stopShadowHardware() {
      stopWaveVisualizer();
      try { if (shadowRecorder && shadowRecorder.state !== 'inactive') shadowRecorder.stop(); } catch (_) {}
      try { if (shadowStream) shadowStream.getTracks().forEach(t => t.stop()); } catch (_) {}
      shadowRecorder = null;
      shadowStream = null;
      isShadowRec = false;
      if (vnMood === 'recording') vnMood = 'idle';
    }

    openV96Modal('🎭 AI Speaking Roleplay · Visual Novel 2K', '<div id="v96RoleplayStage"></div>', (body) => {
      const stage = body.querySelector('#v96RoleplayStage');

      function render() {
        const topic = GENZ_SPEAKING_TOPICS.find(t => t.id === activeTopicId) || GENZ_SPEAKING_TOPICS[0];
        const persona = AI_PERSONAS.find(p => p.id === activePersona) || AI_PERSONAS[0];
        const pArt = ROLEPLAY_ART[persona.id] || ROLEPLAY_ART.examiner;
        const modelText = topic[activeBandTab] || topic.band80;
        const activeQuote = vnQuote || pArt.greeting;

        stage.innerHTML =
          `<div id="v114RoleplayVnStage" class="v114-vn-stage is-mood-${vnMood}">` +
            `<img class="v114-vn-bg" src="${pArt.bg}" alt="${escapeHtml(pArt.roomLabel)}" loading="eager" decoding="async" />` +
            '<div class="v114-vn-scrim" aria-hidden="true"></div>' +
            `<div class="v114-vn-room-tag">${escapeHtml(pArt.roomLabel)}</div>` +
            '<div class="v114-vn-content">' +
              `<div class="v114-vn-portrait-wrap is-mood-${vnMood}">` +
                `<img class="v114-vn-portrait" src="${pArt.portrait}" alt="${escapeHtml(persona.name)}" loading="eager" decoding="async" />` +
              '</div>' +
              '<div class="v114-vn-dialogue">' +
                `<div class="v114-vn-speaker">${persona.emoji} ${escapeHtml(persona.name)}</div>` +
                `<div class="v114-vn-quote" id="v114VnQuote">"${escapeHtml(activeQuote)}"</div>` +
                (isShadowRec ? '<canvas id="v114ShadowWave" class="v114-shadow-wave" width="260" height="32"></canvas>' : '') +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="v96-section-label">1. Chọn vai Giám khảo / Partner</div>' +
          '<div class="v96-persona-row">' +
            AI_PERSONAS.map(p =>
              `<button type="button" class="v96-persona-btn ${p.id === activePersona ? 'is-active' : ''}" data-persona="${p.id}">` +
                `<div>${p.emoji} <strong>${escapeHtml(p.name)}</strong></div>` +
                `<div class="v96-tiny">${escapeHtml(p.desc)}</div>` +
              '</button>'
            ).join('') +
          '</div>' +
          `<div class="v96-section-label v95-mt-3">2. Chọn chủ đề (${GENZ_SPEAKING_TOPICS.length} chủ đề phân tầng Chặng 0 → Part 3)</div>` +
          '<div class="v101-cat-pills">' +
            [
              { id: 'all', label: `Tất cả (${GENZ_SPEAKING_TOPICS.length})` },
              { id: 'starter', label: '🌱 Chặng 0 (<5.5)' },
              { id: 'bridge', label: '🔥 Gen Z (5.5–7.0)' },
              { id: 'advanced', label: '🎯 Phản biện Part 3 (7.5+)' }
            ].map(sf =>
              `<button type="button" class="v100-stage-chip ${activeStageFilter === sf.id ? 'is-active' : ''}" data-rp-stage="${sf.id}">${sf.label}</button>`
            ).join('') +
          '</div>' +
          '<div class="v96-topic-pills">' +
            GENZ_SPEAKING_TOPICS.filter(t => activeStageFilter === 'all' || (t.stage || 'bridge') === activeStageFilter).map(t =>
              `<button type="button" class="v95-pill-btn ${t.id === activeTopicId ? 'v96-pill-active' : ''}" data-topic="${t.id}">${escapeHtml(t.badge)} ${escapeHtml(t.title)}</button>`
            ).join('') +
          '</div>' +
          '<div class="v96-q-box">' +
            `<div><strong>Part 1:</strong> ${escapeHtml(topic.part1)}</div>` +
            `<div class="v96-q-sub"><strong>Part 2 Cue:</strong> ${escapeHtml(topic.part2)}</div>` +
            `<div class="v96-q-sub"><strong>Part 3:</strong> ${escapeHtml(topic.part3)}</div>` +
            (topic.followUpChallenge
              ? '<div class="v102-challenge-box">' +
                  `<div class="v102-ch-q">⚡ ${escapeHtml(topic.followUpChallenge)}</div>` +
                  `<button type="button" id="v102ToggleCounterBtn" class="v102-ch-btn">${showCounterTip ? '🙈 Ẩn chiến thuật' : '💡 Xem chiến thuật phản biện Band 8+'}</button>` +
                  (showCounterTip ? `<div class="v102-ch-tip">${escapeHtml(topic.counterStrategy || '')}</div>` : '') +
                '</div>'
              : '') +
          '</div>' +
          '<div class="v97-band-bar">' +
            '<div class="v97-band-tabs">' +
              [
                { id: 'band55', label: 'Band 5.5' },
                { id: 'band65', label: 'Band 6.5' },
                { id: 'band80', label: 'Band 8.0 ⭐' }
              ].map(b =>
                `<button type="button" class="v95-pill-btn ${activeBandTab === b.id ? 'v96-pill-active' : ''}" data-btab="${b.id}">${b.label}</button>`
              ).join('') +
            '</div>' +
            '<div class="v97-audio-ctrl">' +
              '<select id="v97AccentSel" class="v97-mini-select">' +
                `<option value="en-GB" ${activeAccent === 'en-GB' ? 'selected' : ''}>🇬🇧 UK</option>` +
                `<option value="en-US" ${activeAccent === 'en-US' ? 'selected' : ''}>🇺🇸 US</option>` +
                `<option value="en-AU" ${activeAccent === 'en-AU' ? 'selected' : ''}>🇦🇺 AU</option>` +
              '</select>' +
              `<button type="button" id="v97RateBtn" class="v95-pill-btn">${activeRate === 0.85 ? '🐢 0.85x' : '⚡ 1.0x'}</button>` +
              '<button type="button" id="v96SpeakAfterBtn" class="v95-pill-btn">🔊 Nghe</button>' +
              `<button type="button" id="v97ShadowRecBtn" class="v95-pill-btn ${isShadowRec ? 'v97-rec-live' : ''}">${isShadowRec ? '⏹ Dừng thu' : '🎙 Shadowing'}</button>` +
            '</div>' +
          '</div>' +
          `<div class="v96-ba-card ${activeBandTab === 'band55' ? 'is-before' : 'is-after'}">` +
            `<p>${escapeHtml(modelText)}</p>` +
          '</div>' +
          (shadowAudioUrl ? `<div class="v97-shadow-player"><span class="v96-tiny">Bản thu Shadowing của bạn:</span><audio controls src="${shadowAudioUrl}" style="height:30px;width:100%"></audio></div>` : '') +
          '<div class="v96-section-label v95-mt-3">Cụm từ ăn điểm · Lưu 1 chạm vào SRS</div>' +
          '<div class="v96-upgrades-list">' +
            topic.upgrades.map((u, i) =>
              '<div class="v96-upgrade-item">' +
                `<div><strong>${escapeHtml(u.phrase)}</strong><div class="v96-tiny">${escapeHtml(u.meaning)}</div></div>` +
                `<button type="button" class="v95-btn-secondary v95-btn-sm" data-save-u="${i}">+ Lưu SRS</button>` +
              '</div>'
            ).join('') +
          '</div>' +
          `<div class="v96-section-label v95-mt-3">Luyện trả lời & Chấm theo vai ${persona.emoji} ${escapeHtml(persona.name)}</div>` +
          '<textarea id="v96UserAnswer" rows="2" class="v96-textarea" placeholder="Gõ 2–4 câu trả lời tiếng Anh của bạn tại đây..."></textarea>' +
          '<div class="v96-roleplay-actions">' +
            '<button type="button" id="v97GradeNowBtn" class="v95-btn-primary v95-btn-sm">🤖 Chấm bài ngay</button>' +
            '<button type="button" id="v96CopyPromptBtn" class="v95-btn-secondary v95-btn-sm">📋 Copy Prompt</button>' +
            '<button type="button" id="v96FinishRoleplayBtn" class="v95-btn-secondary v95-btn-sm">✅ Xong lượt (+15 XP)</button>' +
          '</div>' +
          '<div id="v97GradeResult"></div>';

        if (isShadowRec && shadowStream) {
          const wCv = stage.querySelector('#v114ShadowWave');
          if (wCv) startWaveVisualizer(shadowStream, wCv);
        }
        stage.querySelectorAll('[data-persona]').forEach(btn => {
          btn.addEventListener('click', () => { activePersona = btn.getAttribute('data-persona'); vnQuote = ''; vnMood = 'idle'; render(); });
        });
        stage.querySelectorAll('[data-rp-stage]').forEach(btn => {
          btn.addEventListener('click', () => {
            activeStageFilter = btn.getAttribute('data-rp-stage');
            const list = GENZ_SPEAKING_TOPICS.filter(t => activeStageFilter === 'all' || (t.stage || 'bridge') === activeStageFilter);
            if (list.length && !list.some(t => t.id === activeTopicId)) activeTopicId = list[0].id;
            showCounterTip = false;
            render();
          });
        });
        const counterBtn = stage.querySelector('#v102ToggleCounterBtn');
        if (counterBtn) {
          counterBtn.addEventListener('click', () => { showCounterTip = !showCounterTip; render(); });
        }
        stage.querySelectorAll('[data-topic]').forEach(btn => {
          btn.addEventListener('click', () => { activeTopicId = btn.getAttribute('data-topic'); showCounterTip = false; render(); });
        });
        stage.querySelectorAll('[data-btab]').forEach(btn => {
          btn.addEventListener('click', () => { activeBandTab = btn.getAttribute('data-btab'); render(); });
        });
        const accSel = stage.querySelector('#v97AccentSel');
        if (accSel) accSel.addEventListener('change', () => { activeAccent = accSel.value; });
        const rateBtn = stage.querySelector('#v97RateBtn');
        if (rateBtn) rateBtn.addEventListener('click', () => { activeRate = activeRate === 1.0 ? 0.85 : 1.0; render(); });
        const spkBtn = stage.querySelector('#v96SpeakAfterBtn');
        if (spkBtn) spkBtn.addEventListener('click', () => speakText(modelText, activeAccent, activeRate));

        const shadowBtn = stage.querySelector('#v97ShadowRecBtn');
        if (shadowBtn) {
          shadowBtn.addEventListener('click', async () => {
            if (isShadowRec) {
              stopShadowHardware();
              render();
              return;
            }
            try {
              if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
                safeToast('Trình duyệt không hỗ trợ ghi âm trực tiếp.', 'warning');
                return;
              }
              shadowStream = await navigator.mediaDevices.getUserMedia({ audio: true });
              const chunks = [];
              shadowRecorder = new MediaRecorder(shadowStream);
              shadowRecorder.ondataavailable = (ev) => { if (ev.data && ev.data.size > 0) chunks.push(ev.data); };
              shadowRecorder.onstop = () => {
                if (chunks.length) {
                  if (shadowAudioUrl) { try { URL.revokeObjectURL(shadowAudioUrl); } catch (_) {} }
                  const recMime = (shadowRecorder && shadowRecorder.mimeType) || (chunks[0] && chunks[0].type) || 'audio/mp4';
                  shadowAudioUrl = URL.createObjectURL(new Blob(chunks, { type: recMime }));
                }
                stopShadowHardware();
                render();
              };
              shadowRecorder.start();
              isShadowRec = true;
              vnMood = 'recording';
              vnQuote = 'I am listening closely to your pronunciation and intonation...';
              render();
            } catch (_) {
              safeToast('Không thể truy cập micro — hãy cấp quyền micro cho trình duyệt.', 'warning');
            }
          });
        }

        stage.querySelectorAll('[data-save-u]').forEach(btn => {
          btn.addEventListener('click', () => {
            const u = topic.upgrades[parseInt(btn.getAttribute('data-save-u'), 10)];
            if (!u) return;
            const res = savePhraseToSrs(u.phrase, u.meaning, topic.title);
            if (res.ok) {
              btn.textContent = '✅ Đã lưu SRS';
              btn.disabled = true;
              safeToast(`Đã lưu "${u.phrase}" vào hàng đợi SRS!`, 'success');
            }
          });
        });

        stage.querySelector('#v97GradeNowBtn').addEventListener('click', async () => {
          const ans = (stage.querySelector('#v96UserAnswer').value || '').trim();
          const resBox = stage.querySelector('#v97GradeResult');
          if (!ans) {
            safeToast('Hãy nhập ít nhất 1–2 câu tiếng Anh trước khi chấm nhé!', 'warning');
            return;
          }
          resBox.innerHTML = '<div class="v95-feedback">⏳ Đang phân tích câu trả lời theo vai ' + escapeHtml(persona.name) + '...</div>';

          let evalData = null;
          if (typeof window.callConfiguredAIJson === 'function') {
            try {
              const out = await window.callConfiguredAIJson(buildRoleplayPrompt(activePersona, activeTopicId, ans));
              if (out && out.parsed && out.parsed.band) {
                evalData = { ...out.parsed, mode: 'ai' };
              }
            } catch (_) {}
          }
          if (!evalData) {
            evalData = evaluateSpeakingOffline(ans, activeTopicId, activePersona);
          }

          const numBand = parseFloat(evalData.band) || 6.0;
          vnMood = numBand >= 7.5 ? 'impressed' : 'steady';
          vnQuote = numBand >= 7.5
            ? `Impressive Band ${evalData.band}! Strong lexical range and natural cohesion.`
            : `Solid Band ${evalData.band} foundation. Try weaving in the C1 upgrades below!`;
          const vnEl = stage.querySelector('#v114RoleplayVnStage');
          const vnWrap = stage.querySelector('.v114-vn-portrait-wrap');
          const vnQ = stage.querySelector('#v114VnQuote');
          if (vnEl) vnEl.className = `v114-vn-stage is-mood-${vnMood}`;
          if (vnWrap) vnWrap.className = `v114-vn-portrait-wrap is-mood-${vnMood}`;
          if (vnQ) vnQ.textContent = `"${vnQuote}"`;

          resBox.innerHTML =
            '<div class="v95-feedback is-ok">' +
              `<div class="v95-feedback-head">${evalData.mode === 'ai' ? '✨ Chấm AI trực tiếp' : '⚡ Phân tích nhanh Offline'} · Ước lượng Band <strong>${escapeHtml(evalData.band)}</strong></div>` +
              `<div class="v95-feedback-body"><strong>Điểm mạnh:</strong> ${(evalData.strengths || []).map(escapeHtml).join(' • ')}</div>` +
              `<div class="v95-feedback-body v95-mt-3"><strong>Gợi ý nâng Band:</strong> ${(evalData.upgrades || []).map(escapeHtml).join(' • ')}</div>` +
              `<div class="v96-tiny v95-mt-3">${escapeHtml(evalData.tip || '')}</div>` +
            '</div>';
        });

        stage.querySelector('#v96CopyPromptBtn').addEventListener('click', () => {
          const ans = (stage.querySelector('#v96UserAnswer').value || '').trim() || topic.band55;
          const promptText = buildRoleplayPrompt(activePersona, activeTopicId, ans);
          try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(promptText);
              safeToast(`📋 Đã copy Prompt chấm bài theo vai ${persona.name}!`, 'success');
              return;
            }
          } catch (_) {}
          safeToast('Đã tạo Prompt chấm bài.', 'info');
        });

        const finRpBtn = stage.querySelector('#v96FinishRoleplayBtn');
        if (!window.__v96AwardedRoleplayTopics) window.__v96AwardedRoleplayTopics = new Set();
        const rpAwardKey = `${new Date().toISOString().slice(0, 10)}:${topic.id}`;
        if (window.__v96AwardedRoleplayTopics.has(rpAwardKey)) {
          finRpBtn.textContent = '✅ Đã nhận +15 XP chủ đề này hôm nay';
          finRpBtn.disabled = true;
        }
        finRpBtn.addEventListener('click', () => {
          if (window.__v96AwardedRoleplayTopics.has(rpAwardKey)) return;
          window.__v96AwardedRoleplayTopics.add(rpAwardKey);
          finRpBtn.textContent = '✅ Đã nhận +15 XP chủ đề này hôm nay';
          finRpBtn.disabled = true;
          const v95 = getV95();
          if (v95 && typeof v95.touchStreakAndAwardXp === 'function') {
            v95.touchStreakAndAwardXp(15, `🎭 Luyện Speaking Roleplay (${topic.title})`);
          }
        });
      }

      render();
    }, () => {
      stopShadowHardware();
      if (shadowAudioUrl) { try { URL.revokeObjectURL(shadowAudioUrl); } catch (_) {} }
    });
  }

  // ==================== 2. FOCUS ROOM v2 (MULTI-LAYER AMBIENT MIXER + CHORD PROGRESSION + SVG RING) ====================
  // v102.0: Tag original 12 Gen Z topics as 'bridge' & merge 6 Starter + 8 Part 3 Debate topics (26 total)
  GENZ_SPEAKING_TOPICS.forEach(t => { if (t && !t.stage) t.stage = 'bridge'; });
  if (window.IeltsSpeakingPackV102 && Array.isArray(window.IeltsSpeakingPackV102.EXTRA_TOPICS)) {
    const seenT = new Set(GENZ_SPEAKING_TOPICS.map(t => t && t.id));
    window.IeltsSpeakingPackV102.EXTRA_TOPICS.forEach(t => {
      if (t && !seenT.has(t.id)) {
        GENZ_SPEAKING_TOPICS.push(Object.assign({}, t));
        seenT.add(t.id);
      }
    });
  }

  const LOFI_CHORDS = [
    [174.61, 220.0, 261.63, 329.63], // Fmaj7
    [164.81, 196.0, 246.94, 293.66], // Em7
    [146.83, 174.61, 220.0, 261.63], // Dm7
    [130.81, 164.81, 196.0, 246.94]  // Cmaj7
  ];

  const focusState = {
    modeMins: 25,
    remainingSec: 25 * 60,
    running: false,
    timerId: null,
    audioCtx: null,
    layers: {
      rain:    { vol: 0, gain: null, nodes: [] },
      brown:   { vol: 0, gain: null, nodes: [] },
      lofi:    { vol: 0, gain: null, nodes: [], chordTimer: null, chordIdx: 0 },
      library: { vol: 0, gain: null, nodes: [] },
      wind:    { vol: 0, gain: null, nodes: [] }
    }
  };

  function getAudioCtx() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!focusState.audioCtx) focusState.audioCtx = window.__IeltsSharedAudioCtx || (window.__IeltsSharedAudioCtx = new Ctx());
    if (focusState.audioCtx.state === 'suspended') focusState.audioCtx.resume().catch(() => {});
    return focusState.audioCtx;
  }

  function stopLayer(key) {
    const layer = focusState.layers[key];
    if (!layer) return;
    if (layer.chordTimer) { clearInterval(layer.chordTimer); layer.chordTimer = null; }
    layer.nodes.forEach(n => {
      try { if (typeof n.stop === 'function') n.stop(); } catch (_) {}
      try { if (typeof n.disconnect === 'function') n.disconnect(); } catch (_) {}
    });
    layer.nodes = [];
    layer.gain = null;
  }

  function stopAllAmbient() {
    Object.keys(focusState.layers).forEach(k => {
      focusState.layers[k].vol = 0;
      stopLayer(k);
    });
  }

  function setLayerVolume(key, volFloat) {
    if (window.IeltsFocusStudioV123 && typeof window.IeltsFocusStudioV123.setLayerVolume === 'function') {
      stopAllAmbient();
      window.IeltsFocusStudioV123.setLayerVolume(key, volFloat);
      return;
    }
    const layer = focusState.layers[key];
    if (!layer) return;
    const v = Math.max(0, Math.min(1, Number(volFloat) || 0));
    layer.vol = v;
    if (v <= 0.01) {
      stopLayer(key);
      updateFocusFloatingBadge();
      return;
    }
    if (layer.gain) {
      layer.gain.gain.value = v * 0.45;
      updateFocusFloatingBadge();
      return;
    }
    try {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const masterGain = ctx.createGain();
      masterGain.gain.value = v * 0.45;
      masterGain.connect(ctx.destination);
      layer.gain = masterGain;

      if (key === 'library' || key === 'wind') {
        const bufSize = ctx.sampleRate * 3;
        const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
        const data = buf.getChannelData(0);
        let b0 = 0, b1 = 0, b2 = 0;
        for (let i = 0; i < bufSize; i++) {
          const w = Math.random() * 2 - 1;
          b0 = 0.997 * b0 + w * 0.029;
          b1 = 0.985 * b1 + w * 0.032;
          b2 = 0.950 * b2 + w * 0.048;
          data[i] = (b0 + b1 + b2 + w * 0.015) * (key === 'library' ? 0.45 : 0.75);
        }
        const src = ctx.createBufferSource();
        src.buffer = buf;
        src.loop = true;
        const filter = ctx.createBiquadFilter();
        if (key === 'library') {
          filter.type = 'lowpass';
          filter.frequency.value = 420;
          src.connect(filter);
          filter.connect(masterGain);
          src.start();
          layer.nodes.push(src, filter, masterGain);
        } else {
          filter.type = 'bandpass';
          filter.frequency.value = 520;
          filter.Q.value = 1.6;
          const lfo = ctx.createOscillator();
          const lfoGain = ctx.createGain();
          lfo.frequency.value = 0.14;
          lfoGain.gain.value = 210;
          lfo.connect(lfoGain);
          lfoGain.connect(filter.frequency);
          src.connect(filter);
          filter.connect(masterGain);
          src.start();
          lfo.start();
          layer.nodes.push(src, filter, lfo, lfoGain, masterGain);
        }
      } else if (key === 'rain' || key === 'brown') {
        const bufSize = ctx.sampleRate * 2;
        const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
        const data = buf.getChannelData(0);
        let lastOut = 0;
        for (let i = 0; i < bufSize; i++) {
          const white = Math.random() * 2 - 1;
          if (key === 'brown') {
            data[i] = (lastOut + 0.02 * white) / 1.02;
            lastOut = data[i];
            data[i] *= 3.0;
          } else {
            data[i] = (lastOut * 0.86) + (white * 0.14);
            lastOut = data[i];
          }
        }
        const src = ctx.createBufferSource();
        src.buffer = buf;
        src.loop = true;
        const filter = ctx.createBiquadFilter();
        filter.type = key === 'rain' ? 'bandpass' : 'lowpass';
        filter.frequency.value = key === 'rain' ? 950 : 300;
        src.connect(filter);
        filter.connect(masterGain);
        src.start();
        layer.nodes.push(src, filter, masterGain);
      } else if (key === 'lofi') {
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 540;
        filter.connect(masterGain);

        const oscs = LOFI_CHORDS[0].map(freq => {
          const osc = ctx.createOscillator();
          osc.type = 'triangle';
          osc.frequency.value = freq;
          const sg = ctx.createGain();
          sg.gain.value = 0.18;
          osc.connect(sg);
          sg.connect(filter);
          osc.start();
          layer.nodes.push(osc, sg);
          return osc;
        });

        // Subtle vinyl crackle layer
        const cBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
        const cData = cBuf.getChannelData(0);
        for (let i = 0; i < cData.length; i++) {
          cData[i] = Math.random() < 0.0008 ? (Math.random() * 2 - 1) * 0.55 : 0;
        }
        const crackle = ctx.createBufferSource();
        crackle.buffer = cBuf;
        crackle.loop = true;
        const cGain = ctx.createGain();
        cGain.gain.value = 0.18;
        crackle.connect(cGain);
        cGain.connect(masterGain);
        crackle.start();
        layer.nodes.push(crackle, cGain, filter, masterGain);

        // Auto chord progression every 6 seconds
        layer.chordIdx = 0;
        layer.chordTimer = setInterval(() => {
          layer.chordIdx = (layer.chordIdx + 1) % LOFI_CHORDS.length;
          const nextChord = LOFI_CHORDS[layer.chordIdx];
          const now = ctx.currentTime;
          oscs.forEach((osc, i) => {
            try { osc.frequency.exponentialRampToValueAtTime(nextChord[i], now + 0.6); } catch (_) {}
          });
        }, 6000);
      }
    } catch (_) {}
    updateFocusFloatingBadge();
  }

  function playZenChime() {
    try {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      [528, 792].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        g.gain.setValueAtTime(i === 0 ? 0.12 : 0.05, now);
        g.gain.exponentialRampToValueAtTime(0.0008, now + 2.2);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 2.3);
      });
    } catch (_) {}
  }

  function hasAnyAmbientOn() {
    return Object.keys(focusState.layers).some(k => focusState.layers[k].vol > 0.01);
  }

  function formatMmSs(sec) {
    const s = Math.max(0, Math.floor(sec));
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }

  function updateFocusFloatingBadge() {
    if (typeof document === 'undefined') return;
    let pill = document.getElementById('v96FocusFloatPill');
    if (!focusState.running && !hasAnyAmbientOn()) {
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
    pill.textContent = `⏱ ${formatMmSs(focusState.remainingSec)}${hasAnyAmbientOn() ? ' 🎧' : ''}`;
  }

  function syncOpenClockDisplay() {
    if (typeof document === 'undefined') return;
    const clk = document.getElementById('v96ClockDisplay');
    if (clk) clk.textContent = formatMmSs(focusState.remainingSec);
    const ring = document.getElementById('v97FocusRingArc');
    if (ring) {
      const total = Math.max(1, focusState.modeMins * 60);
      const circ = 2 * Math.PI * 58;
      const pct = Math.max(0, Math.min(1, focusState.remainingSec / total));
      ring.style.strokeDashoffset = String((circ * (1 - pct)).toFixed(1));
    }
  }

  function toggleFocusTimer() {
    if (focusState.running) {
      focusState.running = false;
      if (focusState.timerId) { clearInterval(focusState.timerId); focusState.timerId = null; }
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
        stopAllAmbient();
        playZenChime();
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

  let lastFocusSceneInfo = { id: 'rain', img: FOCUS_SCENES.rain.img, label: FOCUS_SCENES.rain.label };
  function getActiveFocusScene() {
    return Object.assign({}, lastFocusSceneInfo);
  }

  function getDominantFocusScene() {
    let bestKey = 'rain', bestVol = 0;
    Object.keys(FOCUS_SCENES).forEach(k => {
      const v = (focusState.layers[k] && focusState.layers[k].vol) || 0;
      if (v > bestVol) { bestVol = v; bestKey = k; }
    });
    return bestKey;
  }

  function openFocusRoomModal() {
    let manualScene = null;
    let focusFxRaf = null;
    let focusFxAlive = false;

    let onReducedMotionEv = null;
    function stopFocusFx() {
      focusFxAlive = false;
      if (focusFxRaf && typeof cancelAnimationFrame === 'function') { cancelAnimationFrame(focusFxRaf); focusFxRaf = null; }
      if (onReducedMotionEv) { window.removeEventListener('ielts-reduced-motion-change', onReducedMotionEv); onReducedMotionEv = null; }
    }

    function startFocusFx(stageEl) {
      stopFocusFx();
      const canvas = stageEl && stageEl.querySelector('#v114FocusCanvas');
      if (!canvas || !canvas.getContext) return;
      focusFxAlive = true;
      const ctx = canvas.getContext('2d');
      const resize = () => {
        const r = stageEl.getBoundingClientRect();
        const w = Math.max(240, Math.round(r.width || 540));
        const h = Math.max(130, Math.round(r.height || 220));
        if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      };
      resize();
      const drops = Array.from({ length: 70 }, () => ({
        x: Math.random() * canvas.width, y: Math.random() * canvas.height,
        len: 10 + Math.random() * 14, spd: 5 + Math.random() * 5, a: 0.25 + Math.random() * 0.45
      }));
      const motes = Array.from({ length: 34 }, () => ({
        x: Math.random() * canvas.width, y: Math.random() * canvas.height,
        r: 1.2 + Math.random() * 2.4, vx: (Math.random() - 0.5) * 0.5, vy: -0.25 - Math.random() * 0.55,
        a: 0.22 + Math.random() * 0.5
      }));
      let f = 0;
      const tick = () => {
        if (!focusFxAlive) return;
        if (document.body && document.body.classList.contains('v125-reduced-motion')) { ctx.clearRect(0, 0, canvas.width, canvas.height); focusFxRaf = null; return; }
        if (typeof canvas.isConnected === 'boolean' && !canvas.isConnected) { stopFocusFx(); return; }
        if ((f++ % 45) === 0) resize();
        const w = canvas.width, h = canvas.height;
        ctx.clearRect(0, 0, w, h);

        const v123Vols = (window.IeltsFocusStudioV123 && typeof window.IeltsFocusStudioV123.getLayerVolumes === 'function')
          ? window.IeltsFocusStudioV123.getLayerVolumes()
          : null;
        const anyAudioOn = v123Vols
          ? Object.values(v123Vols).some(v => v > 0.005)
          : hasAnyAmbientOn();
        const rainV = v123Vols ? (v123Vols.rain || 0) : ((focusState.layers.rain && focusState.layers.rain.vol) || 0);
        const windV = v123Vols ? (v123Vols.wind || 0) : ((focusState.layers.wind && focusState.layers.wind.vol) || 0);
        const brownV = v123Vols ? Math.max(v123Vols.brown || 0, v123Vols.fireplace || 0) : ((focusState.layers.brown && focusState.layers.brown.vol) || 0);
        const warmV = v123Vols
          ? Math.max(brownV, v123Vols.lofi || 0, v123Vols.library || 0, v123Vols.fireplace || 0)
          : Math.max(brownV, (focusState.layers.lofi && focusState.layers.lofi.vol) || 0, (focusState.layers.library && focusState.layers.library.vol) || 0);

        const rainCount = Math.round(drops.length * Math.max(rainV, (!anyAudioOn && manualScene === 'rain') ? 0.35 : 0));
        if (rainCount > 0) {
          ctx.strokeStyle = 'rgba(186, 230, 253, 0.58)';
          ctx.lineWidth = 1.2;
          for (let i = 0; i < rainCount; i++) {
            const d = drops[i];
            d.y += d.spd; d.x -= 0.8 + windV * 1.8;
            if (d.y > h + 14) { d.y = -12; d.x = Math.random() * (w + 40); }
            if (d.x < -14) d.x = w + 10;
            ctx.globalAlpha = d.a;
            ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(d.x - 2.2, d.y + d.len); ctx.stroke();
          }
        }

        const moteCount = Math.round(motes.length * Math.max(0.35, warmV, windV));
        for (let i = 0; i < moteCount; i++) {
          const m = motes[i];
          m.x += m.vx + windV * 1.6;
          m.y += m.vy - brownV * 0.6;
          if (m.y < -10) { m.y = h + 8; m.x = Math.random() * w; }
          if (m.x > w + 10) m.x = -8;
          if (m.x < -10) m.x = w + 8;
          ctx.globalAlpha = m.a;
          ctx.fillStyle = brownV > 0.25 ? '#fb923c' : (windV > 0.3 ? '#e0f2fe' : '#fef08a');
          ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalAlpha = 1;
        if (typeof requestAnimationFrame === 'function') focusFxRaf = requestAnimationFrame(tick);
      };
      onReducedMotionEv = (ev) => {
        if (!focusFxAlive || !canvas.isConnected) return;
        const reduced = ev && ev.detail ? Boolean(ev.detail.reduced) : false;
        if (!reduced && !focusFxRaf && typeof requestAnimationFrame === 'function') {
          focusFxRaf = requestAnimationFrame(tick);
        }
      };
      window.addEventListener('ielts-reduced-motion-change', onReducedMotionEv);
      if (typeof requestAnimationFrame === 'function') focusFxRaf = requestAnimationFrame(tick);
    }

    let onPresetSceneEv = null;
    openV96Modal('🎧 Focus Room · 2K Live Scenes & Audio Studio', '<div id="v96FocusStage" data-mobile-tab="pomo"></div>', (body) => {
      const stage = body.querySelector('#v96FocusStage');
      const modalCard = body.closest('.v95-modal-card, .v96-modal-card');
      if (modalCard) modalCard.classList.add('v125-focus-room-modal');

      function resolveSceneInfo() {
        const deskApi = window.IeltsDreamDeskV104;
        const deskSt = deskApi && typeof deskApi.loadState === 'function' ? deskApi.loadState() : null;
        const v123Active = window.IeltsFocusStudioV123 && typeof window.IeltsFocusStudioV123.isPlaying === 'function' && window.IeltsFocusStudioV123.isPlaying();
        const wantDesk = manualScene === 'desk' || (!manualScene && !hasAnyAmbientOn() && !v123Active && deskSt && deskSt.focusBackdrop !== false);
        let info;
        if (wantDesk && deskApi && typeof deskApi.getDeskArtPath === 'function') {
          info = { id: 'desk', img: deskApi.getDeskArtPath(deskSt.theme), label: '🪴 Dream Desk 2K' };
        } else {
          const key = (manualScene && FOCUS_SCENES[manualScene]) ? manualScene : getDominantFocusScene();
          const sc = FOCUS_SCENES[key] || FOCUS_SCENES.rain;
          info = { id: key, img: sc.img, label: sc.label };
        }
        lastFocusSceneInfo = info;
        return info;
      }

      onPresetSceneEv = (ev) => {
        const sceneKey = ev && ev.detail ? ev.detail.scene : null;
        if (!sceneKey || !FOCUS_SCENES[sceneKey] || manualScene === 'desk') return;
        manualScene = sceneKey;
        const info = resolveSceneInfo();
        if (window.IeltsVisualPolishV125 && typeof window.IeltsVisualPolishV125.transitionFocusScene === 'function') {
          window.IeltsVisualPolishV125.transitionFocusScene(stage, info);
        }
      };
      window.addEventListener('ielts-focus-preset-scene', onPresetSceneEv);

      function render() {
        const total = Math.max(1, focusState.modeMins * 60);
        const circ = 2 * Math.PI * 58;
        const offset = (circ * (1 - Math.max(0, Math.min(1, focusState.remainingSec / total)))).toFixed(1);
        const scene = resolveSceneInfo();

        const liveSceneHtml =
          '<div id="v114FocusArtStage" class="v114-focus-art-stage">' +
            `<img id="v114FocusSceneImg" class="v114-focus-art-bg" src="${scene.img}" alt="${escapeHtml(scene.label)}" loading="eager" decoding="async" />` +
            '<canvas id="v114FocusCanvas" class="v114-living-canvas" aria-hidden="true"></canvas>' +
            '<div class="v114-desk-art-vignette" aria-hidden="true"></div>' +
            `<div class="v114-desk-art-badge" id="v114FocusSceneBadge">${escapeHtml(scene.label)} · 2K Live</div>` +
            '<button type="button" id="v104FocusEditDeskBtn" class="v104-focus-desk-edit">🪴 Góc bàn</button>' +
          '</div>' +
          '<div class="v114-scene-chips">' +
            Object.keys(FOCUS_SCENES).map(k =>
              `<button type="button" class="v95-pill-btn ${scene.id === k ? 'v96-pill-active' : ''}" data-fscene="${k}">${FOCUS_SCENES[k].label}</button>`
            ).join('') +
            `<button type="button" class="v95-pill-btn ${scene.id === 'desk' ? 'v96-pill-active' : ''}" data-fscene="desk">🪴 Dream Desk</button>` +
          '</div>';

        stage.innerHTML =
          '<div class="v125-mobile-tabs" role="tablist" aria-label="Chuyển nhanh khu vực Focus Room">' +
            '<button type="button" class="v125-mob-tab is-active" data-v125-mobtab="pomo" role="tab">⏱ Pomodoro</button>' +
            '<button type="button" class="v125-mob-tab" data-v125-mobtab="tracks" role="tab">🎵 Nhạc &amp; Preset</button>' +
            '<button type="button" class="v125-mob-tab" data-v125-mobtab="mixer" role="tab">🎛️ Mixer 7 lớp</button>' +
          '</div>' +
          '<div class="v125-focus-grid">' +
            '<div class="v125-focus-col-left">' +
              liveSceneHtml +
              '<div class="v96-focus-clock-box">' +
                '<div class="v97-ring-wrap">' +
                  `<svg class="v97-ring-svg" viewBox="0 0 132 132" width="144" height="144">` +
                    '<circle class="v97-ring-bg" cx="66" cy="66" r="58" />' +
                    `<circle id="v97FocusRingArc" class="v97-ring-arc" cx="66" cy="66" r="58" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${offset}" />` +
                  '</svg>' +
                  `<div class="v97-ring-time" id="v96ClockDisplay">${formatMmSs(focusState.remainingSec)}</div>` +
                '</div>' +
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
            '</div>' +
            '<div class="v125-focus-col-right">' +
              '<div class="v96-section-label v95-mt-3">Mixer Âm thanh 5 Lớp · 100% Offline (Kéo để phối cùng lúc)</div>' +
              '<div class="v97-mixer-list">' +
                [
                  { key: 'rain', label: '🌧 Tiếng mưa nhẹ' },
                  { key: 'brown', label: '🌊 Brown Noise tập trung' },
                  { key: 'lofi', label: '🎹 Lo-fi Hòa âm + Đĩa than' },
                  { key: 'library', label: '🏛️ Thư viện đêm yên tĩnh' },
                  { key: 'wind', label: '🌲 Gió rừng thông thư giãn' }
                ].map(row => {
                  const pct = Math.round((focusState.layers[row.key].vol || 0) * 100);
                  return (
                    '<div class="v97-mixer-row">' +
                      `<span class="v97-mixer-label">${row.label}</span>` +
                      `<input type="range" class="v97-mixer-slider" data-mix="${row.key}" min="0" max="100" step="5" value="${pct}" />` +
                      `<span class="v97-mixer-val" data-mixval="${row.key}">${pct}%</span>` +
                    '</div>'
                  );
                }).join('') +
              '</div>' +
              '<div class="v96-roleplay-actions v95-mt-3">' +
                '<button type="button" id="v97PresetCafeBtn" class="v95-btn-secondary v95-btn-sm">☕ Quán Cà Phê Mưa</button>' +
                '<button type="button" id="v102PresetLibBtn" class="v95-btn-secondary v95-btn-sm">🏛️ Thư Viện Đêm</button>' +
                '<button type="button" id="v97MuteAllBtn" class="v95-btn-ghost v95-btn-sm">🔇 Tắt hết nhạc</button>' +
              '</div>' +
            '</div>' +
          '</div>';

        stage.querySelectorAll('[data-v125-mobtab]').forEach(tabBtn => {
          tabBtn.addEventListener('click', () => {
            const target = tabBtn.getAttribute('data-v125-mobtab') || 'pomo';
            stage.setAttribute('data-mobile-tab', target);
            stage.querySelectorAll('[data-v125-mobtab]').forEach(b => b.classList.toggle('is-active', b === tabBtn));
            if ((target === 'tracks' || target === 'mixer') && window.IeltsFocusStudioV123 && typeof window.IeltsFocusStudioV123.setStudioTab === 'function') {
              window.IeltsFocusStudioV123.setStudioTab(target);
            }
          });
        });

        stage.querySelectorAll('[data-fmode]').forEach(btn => {
          btn.addEventListener('click', () => {
            if (focusState.running) toggleFocusTimer();
            focusState.modeMins = parseInt(btn.getAttribute('data-fmode'), 10) || 25;
            focusState.remainingSec = focusState.modeMins * 60;
            render();
          });
        });

        const editDeskBtn = stage.querySelector('#v104FocusEditDeskBtn');
        if (editDeskBtn && window.IeltsDreamDeskV104 && window.IeltsDreamDeskV104.openDreamDeskModal) {
          editDeskBtn.addEventListener('click', () => window.IeltsDreamDeskV104.openDreamDeskModal());
        }
        stage.querySelector('#v96FocusStartBtn').addEventListener('click', () => { toggleFocusTimer(); render(); });
        stage.querySelector('#v96FocusResetBtn').addEventListener('click', () => {
          if (focusState.running) toggleFocusTimer();
          focusState.remainingSec = focusState.modeMins * 60;
          render();
        });

        const artBox = stage.querySelector('#v114FocusArtStage');
        if (artBox) startFocusFx(artBox);

        stage.querySelectorAll('[data-fscene]').forEach(btn => {
          btn.addEventListener('click', () => {
            manualScene = btn.getAttribute('data-fscene');
            if (window.IeltsVisualPolishV125 && typeof window.IeltsVisualPolishV125.transitionFocusScene === 'function') {
              if (window.IeltsVisualPolishV125.transitionFocusScene(stage, resolveSceneInfo())) return;
            }
            render();
            try { window.dispatchEvent(new CustomEvent('ielts-focus-modal-open', { detail: { stage } })); } catch (_) {}
          });
        });

        stage.querySelectorAll('[data-mix]').forEach(slider => {
          slider.addEventListener('input', () => {
            const k = slider.getAttribute('data-mix');
            const pct = parseInt(slider.value, 10) || 0;
            setLayerVolume(k, pct / 100);
            const valEl = stage.querySelector(`[data-mixval="${k}"]`);
            if (valEl) valEl.textContent = `${pct}%`;
            if (!manualScene || manualScene !== 'desk') {
              manualScene = null;
              const sc = resolveSceneInfo();
              const imgEl = stage.querySelector('#v114FocusSceneImg');
              const bdEl = stage.querySelector('#v114FocusSceneBadge');
              if (imgEl && imgEl.getAttribute('src') !== sc.img) imgEl.setAttribute('src', sc.img);
              if (bdEl) bdEl.textContent = `${sc.label} · 2K Live`;
            }
          });
        });

        stage.querySelector('#v97PresetCafeBtn').addEventListener('click', () => {
          stopAllAmbient();
          setLayerVolume('rain', 0.55);
          setLayerVolume('lofi', 0.45);
          setLayerVolume('brown', 0.15);
          render();
        });
        const libBtn = stage.querySelector('#v102PresetLibBtn');
        if (libBtn) {
          libBtn.addEventListener('click', () => {
            stopAllAmbient();
            setLayerVolume('library', 0.6);
            setLayerVolume('wind', 0.35);
            setLayerVolume('rain', 0.15);
            render();
          });
        }
        stage.querySelector('#v97MuteAllBtn').addEventListener('click', () => {
          stopAllAmbient();
          updateFocusFloatingBadge();
          render();
        });
      }

      render();
      try { window.dispatchEvent(new CustomEvent('ielts-focus-modal-open', { detail: { stage } })); } catch (_) {}
    }, () => {
      stopFocusFx();
      if (onPresetSceneEv) { window.removeEventListener('ielts-focus-preset-scene', onPresetSceneEv); onPresetSceneEv = null; }
      try { window.dispatchEvent(new CustomEvent('ielts-focus-modal-close')); } catch (_) {}
    });
  }

  // ==================== 3. STUDY BUDDY 1-1 ====================
  function ensureBuddyState(st) {
    const state = st || getState();
    if (!state) return null;
    if (!state.v96Buddy || typeof state.v96Buddy !== 'object') {
      const code = 'IM-' + Math.random().toString(36).slice(2, 6).toUpperCase();
      state.v96Buddy = { myCode: code, partnerCode: '', partnerName: '', duoStreak: 0, lastCheckinDate: '' };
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
          try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(msg); } catch (_) {}
          safeToast('📋 Đã copy lời mời Study Buddy — dán gửi qua Zalo/Messenger/IG!', 'success');
        });

        const linkBtn = stage.querySelector('#v96LinkBuddyBtn');
        if (linkBtn) {
          linkBtn.addEventListener('click', () => {
            const pName = stage.querySelector('#v96PartnerNameInput').value;
            const pCode = stage.querySelector('#v96PartnerCodeInput').value;
            const res = linkStudyBuddy(pCode, pName);
            if (res.ok) { safeToast(`🤝 Đã ghép đôi giữ chuỗi cùng ${res.buddy.partnerName}!`, 'success'); render(); }
            else if (res.reason === 'self_code') safeToast('Không thể nhập mã của chính bạn — hãy nhập mã của bạn học nhé!', 'warning');
            else safeToast('Mã mời cần ít nhất 4 ký tự (VD: IM-7K2P).', 'warning');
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
            if (buddy) { buddy.partnerCode = ''; buddy.partnerName = ''; safeSave(); render(); }
          });
        }
      }

      render();
    });
  }

  // ==================== MOUNTING INTO HUB & SPEAKING TAB ====================
  function mountIntoHubAndSpeaking() {
    if (typeof document === 'undefined') return;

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
      const deskAnchor = document.getElementById('v104OpenDreamDeskBtn');
      const roleplayBtn = mkBtn('v96OpenRoleplayBtn', '🎭 Roleplay', 'AI Speaking Roleplay · 26 Chủ đề Chặng 0 → Part 3', () => openRoleplayModal());
      const focusBtn = mkBtn('v96OpenFocusBtn', '🎧 Focus', 'Focus Room Lo-fi Mixer & SVG Pomodoro', openFocusRoomModal);
      if (deskAnchor && deskAnchor.parentNode === pills) {
        pills.insertBefore(roleplayBtn, deskAnchor);
        pills.insertBefore(focusBtn, deskAnchor);
      } else {
        pills.appendChild(roleplayBtn);
        pills.appendChild(focusBtn);
      }
      const moreDrawer = document.getElementById('v104MoreDrawer');
      const buddyBtn = mkBtn('v96OpenBuddyBtn', '🤝 Buddy', 'Study Buddy 1-1 giữ chuỗi', () => {
        if (moreDrawer) moreDrawer.classList.add('hidden');
        openBuddyModal();
      });
      if (moreDrawer) {
        buddyBtn.className = 'v104-more-item';
        moreDrawer.appendChild(buddyBtn);
      } else {
        pills.appendChild(buddyBtn);
      }
    }

    const spkRow = document.getElementById('speakingActionRowV799');
    if (spkRow && spkRow.parentNode && !document.getElementById('v96SpeakingBanner')) {
      const banner = document.createElement('div');
      banner.id = 'v96SpeakingBanner';
      banner.className = 'v96-spk-banner';
      banner.innerHTML =
        '<div>' +
          '<div class="v96-spk-title">🎭 AI Speaking Roleplay · 26 Chủ đề Chặng 0 → Part 3 (3 bậc Band 5.5 → 6.5 → 8.0)</div>' +
          '<div class="v96-tiny">Chấm AI/Offline theo 3 vai · Shadowing UK/US/AU & thu âm đối chiếu · Lưu cụm thẳng vào SRS</div>' +
        '</div>' +
        '<button type="button" id="v96SpkLaunchBtn" class="v95-btn-primary v95-btn-sm">Mở Roleplay →</button>';
      spkRow.parentNode.insertBefore(banner, spkRow.nextSibling);
      banner.querySelector('#v96SpkLaunchBtn').addEventListener('click', () => openRoleplayModal());
    }
  }

  function boot() {
    mountIntoHubAndSpeaking();
    setTimeout(mountIntoHubAndSpeaking, 600);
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
    version: '114.0',
    ROLEPLAY_ART,
    FOCUS_SCENES,
    getActiveFocusScene,
    AI_PERSONAS,
    GENZ_SPEAKING_TOPICS,
    LOFI_CHORDS,
    savePhraseToSrs,
    buildRoleplayPrompt,
    evaluateSpeakingOffline,
    linkStudyBuddy,
    checkinStudyBuddy,
    setLayerVolume,
    stopAllAmbient,
    focusState,
    getFocusLayerKeys: () => Object.keys(focusState.layers),
    formatMmSs,
    openRoleplayModal,
    openFocusRoomModal,
    openBuddyModal,
    mountIntoHubAndSpeaking
  };
})();
