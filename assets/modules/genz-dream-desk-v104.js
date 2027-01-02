/* ==========================================================================
 * IELTS Mastery Studio v104.0 — Dream Desk & Matcha Studio
 *  - Cozy Aesthetic Study-Sim × IELTS Micro-Challenge for Women 20–25
 *  - 4 Aesthetic Studio Themes (Kyoto Matcha, Paris Morning, Seoul Minimal, Oxford Autumn)
 *  - 10 Collectible Animated SVG Desk Items + Toggle Placement
 *  - 30 Curated IELTS Micro-Challenges (Career & CV C1, Lifestyle & Self-Care, Travel)
 *  - Focus Room Live Backdrop Integration + 9:16 Story Card Export
 * ========================================================================== */
(function () {
  'use strict';

  const STORAGE_KEY = 'ielts_dream_desk_v104';

  const STUDIO_THEMES = [
    {
      id: 'kyoto',
      name: 'Kyoto Matcha',
      emoji: '🍵',
      cost: 0,
      skyTop: '#d1fae5',
      skyBot: '#fef3c7',
      wall: '#faf7f0',
      desk: '#d6b48c',
      deskEdge: '#b89166',
      accent: '#15803d',
      windowTint: '#a7f3d0',
      artImg: './assets/art/desk/desk_matcha.webp',
      fxMode: 'matcha'
    },
    {
      id: 'paris',
      name: 'Paris Morning',
      emoji: '🥐',
      cost: 60,
      skyTop: '#fce7f3',
      skyBot: '#ffedd5',
      wall: '#fff8f6',
      desk: '#f1e4db',
      deskEdge: '#d9c2b2',
      accent: '#be185d',
      windowTint: '#fbcfe8',
      artImg: './assets/art/desk/desk_sakura.webp',
      fxMode: 'sakura'
    },
    {
      id: 'seoul',
      name: 'Seoul Minimal',
      emoji: '🤍',
      cost: 80,
      skyTop: '#e0f2fe',
      skyBot: '#f8fafc',
      wall: '#f8fafc',
      desk: '#e2e8f0',
      deskEdge: '#cbd5e1',
      accent: '#0369a1',
      windowTint: '#bae6fd',
      artImg: './assets/art/desk/desk_midnight.webp',
      fxMode: 'rain'
    },
    {
      id: 'oxford',
      name: 'Oxford Autumn',
      emoji: '🍂',
      cost: 100,
      skyTop: '#fed7aa',
      skyBot: '#fde68a',
      wall: '#f5efe6',
      desk: '#9a6b49',
      deskEdge: '#784e30',
      accent: '#9f1239',
      windowTint: '#fdba74',
      artImg: './assets/art/desk/desk_oxford.webp',
      fxMode: 'autumn_rain'
    }
  ];

  const DESK_ITEMS = [
    { id: 'matcha', name: 'Matcha Đá Latte', emoji: '🍵', cost: 0, desc: 'Ly matcha kem béo chuẩn quán quen' },
    { id: 'plant', name: 'Cây Monstera', emoji: '🪴', cost: 30, desc: 'Góc xanh dịu mắt khi ôn Reading' },
    { id: 'planner', name: 'Sổ Planner & Bút', emoji: '📔', cost: 35, desc: 'Theo dõi lịch ôn Band 7.5+ mỗi ngày' },
    { id: 'lamp', name: 'Đèn Gốm Ấm', emoji: '🛋️', cost: 40, desc: 'Ánh sáng vàng ấm cho buổi tối chill' },
    { id: 'candle', name: 'Nến Trà Trắng', emoji: '🕯️', cost: 45, desc: 'Hương thơm thư giãn giảm áp lực thi' },
    { id: 'frame', name: 'Khung Band 7.5+', emoji: '🖼️', cost: 50, desc: 'Bảng mục tiêu truyền động lực mỗi sáng' },
    { id: 'bouquet', name: 'Hoa Tulip Pastel', emoji: '🌷', cost: 55, desc: 'Bình hoa tươi rạng rỡ trên bàn học' },
    { id: 'cat', name: 'Mèo Mướp Ngủ', emoji: '🐱', cost: 60, desc: 'Bạn đồng hành cuộn tròn nghe Lo-fi' },
    { id: 'vinyl', name: 'Máy Đĩa Than', emoji: '💿', cost: 70, desc: 'Quay đĩa nhạc tập trung cực sâu' },
    { id: 'ticket', name: 'Hộ chiếu & Vé bay', emoji: '✈️', cost: 90, desc: 'Biểu tượng săn học bổng & du lịch tự túc' }
  ];

  const CHALLENGES = [
    // Career & CV C1 (10)
    {
      track: 'career',
      badge: '💼 Career & CV C1',
      prompt: 'Nâng cấp câu viết CV: "I helped my team finish the project on time."',
      options: [
        'I collaborated across functions to deliver the project ahead of schedule.',
        'I was very helpful to my team so the project ended in good time.',
        'I did help my team finishing the project very timely.'
      ],
      ans: 0,
      explain: '"Collaborated across functions to deliver ... ahead of schedule" là cụm động từ mạnh chuẩn C1 cho CV & Speaking Work.'
    },
    {
      track: 'career',
      badge: '💼 Career & CV C1',
      prompt: 'Chọn cách nói tự nhiên khi phỏng vấn xin việc (Band 7.5+):',
      options: [
        'I am keen to take on greater responsibility and broaden my skill set.',
        'I very like to take big responsibility and make my skills wider.',
        'I want to catch more responsibility for my job skills.'
      ],
      ans: 0,
      explain: 'Cụm "take on greater responsibility" & "broaden my skill set" cực kỳ tự nhiên và chuẩn IELTS Speaking Part 1–3.'
    },
    {
      track: 'career',
      badge: '💼 Career & CV C1',
      prompt: 'Email chuyên nghiệp khi xin dời lịch họp khéo léo:',
      options: [
        'Would it be possible to reschedule our meeting to Thursday afternoon?',
        'Can we move our meeting because I am too busy tomorrow?',
        'I want to change the meeting time into Thursday afternoon.'
      ],
      ans: 0,
      explain: '"Would it be possible to reschedule..." thể hiện sắc thái lịch sự, chuyên nghiệp chuẩn môi trường quốc tế.'
    },
    {
      track: 'career',
      badge: '💼 Career & CV C1',
      prompt: 'Chọn collocation chuẩn IELTS cho "thăng tiến sự nghiệp":',
      options: [
        'accelerate career progression',
        'push career up fast',
        'grow career higher'
      ],
      ans: 0,
      explain: '"Accelerate career progression" (đẩy nhanh lộ trình thăng tiến) ghi điểm Lexical Resource vượt trội.'
    },
    {
      track: 'career',
      badge: '💼 Career & CV C1',
      prompt: 'Nói về làm việc từ xa (Remote work) ở mức Band 8.0:',
      options: [
        'Hybrid working offers greater autonomy while preserving team cohesion.',
        'Working at home gives free time and also keeps the team close.',
        'Remote work makes people free and not lonely with colleagues.'
      ],
      ans: 0,
      explain: '"Greater autonomy" (quyền tự chủ cao hơn) + "preserving team cohesion" (giữ gắn kết nhóm) là cặp ý đối lập chuẩn C1.'
    },
    {
      track: 'career',
      badge: '💼 Career & CV C1',
      prompt: 'Cụm chuẩn để diễn đạt "độc lập tài chính ở tuổi 25":',
      options: [
        'achieve financial independence in my mid-twenties',
        'get money freedom when I am middle twenty',
        'make independent finance at 25 years'
      ],
      ans: 0,
      explain: '"Achieve financial independence" + "in my mid-twenties" chuẩn xác cả về collocation lẫn cách nói độ tuổi.'
    },
    {
      track: 'career',
      badge: '💼 Career & CV C1',
      prompt: 'Chọn câu không mắc lỗi ngữ pháp về mục tiêu học bổng:',
      options: [
        'Securing a postgraduate scholarship would enable me to specialise in data analytics.',
        'Secure a postgraduate scholarship will make me specialising in data analytics.',
        'Although securing a scholarship, it would enable me to specialise in data.'
      ],
      ans: 0,
      explain: 'Danh động từ làm chủ ngữ ("Securing...") + "enable sb to V" giúp câu mạch lạc và trang trọng.'
    },
    {
      track: 'career',
      badge: '💼 Career & CV C1',
      prompt: 'Diễn đạt "vượt qua hội chứng kẻ mạo danh (imposter syndrome)" tự nhiên:',
      options: [
        'Building a portfolio of measurable results helped me overcome self-doubt.',
        'Making a portfolio of results helped me win against doubting myself.',
        'Having results made my self-doubt go away very fast.'
      ],
      ans: 0,
      explain: '"Measurable results" + "overcome self-doubt" là cách diễn đạt sắc nét trong Speaking Part 2/3.'
    },
    {
      track: 'career',
      badge: '💼 Career & CV C1',
      prompt: 'Từ đồng nghĩa Band 7.5+ cho "very stressful deadline":',
      options: [
        'a tight, high-stakes deadline',
        'a strong and scary deadline',
        'a heavy pressure deadline'
      ],
      ans: 0,
      explain: '"A tight deadline" và "high-stakes" (tính chất quan trọng cao) là collocation bản xứ chuẩn mực.'
    },
    {
      track: 'career',
      badge: '💼 Career & CV C1',
      prompt: 'Chọn cụm chuẩn về kỹ năng giao tiếp nơi công sở:',
      options: [
        'articulate ideas concisely and persuasively',
        'speak ideas short and convincing',
        'tell ideas clearly with persuasion'
      ],
      ans: 0,
      explain: 'Động từ "articulate" (diễn đạt rành mạch) đi với "concisely and persuasively" là điểm sáng Band 8.0.'
    },

    // Lifestyle & Self-Care (10)
    {
      track: 'lifestyle',
      badge: '🌿 Lifestyle & Self-Care',
      prompt: 'Diễn đạt "cân bằng công việc và cuộc sống" tự nhiên như người bản xứ:',
      options: [
        'strike a healthy work-life balance',
        'make a good balance between work and life',
        'keep equal work and living'
      ],
      ans: 0,
      explain: 'Collocation vàng trong IELTS: "strike a (healthy) balance" chứ không dùng "make a balance".'
    },
    {
      track: 'lifestyle',
      badge: '🌿 Lifestyle & Self-Care',
      prompt: 'Nói về thói quen đi quán cà phê học bài cuối tuần (Speaking Part 1):',
      options: [
        'I love unwinding at a cosy neighbourhood café with an iced matcha.',
        'I love to relax myself at a comfortable coffee shop near house.',
        'I am liking to chill in a warm café with matcha drink.'
      ],
      ans: 0,
      explain: '"Unwind at a cosy neighbourhood café" tự nhiên, giàu hình ảnh và tránh lỗi lặp "relax myself".'
    },
    {
      track: 'lifestyle',
      badge: '🌿 Lifestyle & Self-Care',
      prompt: 'Cụm từ Band 7.5+ cho "giảm thời gian lướt mạng xã hội trước khi ngủ":',
      options: [
        'curb late-night screen time to improve sleep quality',
        'cut down phone looking at night for better sleeping',
        'stop watching screen late to make sleep good'
      ],
      ans: 0,
      explain: '"Curb" (kiềm chế/cắt giảm) + "screen time" + "sleep quality" cực gọn và học thuật.'
    },
    {
      track: 'lifestyle',
      badge: '🌿 Lifestyle & Self-Care',
      prompt: 'Chọn câu diễn đạt đúng về "sống tối giản (minimalism)":',
      options: [
        'Adopting a minimalist lifestyle has noticeably reduced my daily mental clutter.',
        'Using minimalist life has made my brain mess smaller.',
        'Being minimal lifestyle reduced my mind mess every day.'
      ],
      ans: 0,
      explain: '"Adopt a minimalist lifestyle" & "mental clutter" (sự rối rắm trong tâm trí) ghi điểm Speaking cực cao.'
    },
    {
      track: 'lifestyle',
      badge: '🌿 Lifestyle & Self-Care',
      prompt: 'Nói về tập Pilates / chạy bộ buổi sáng để nạp năng lượng:',
      options: [
        'Morning workouts boost my mood and keep me energised throughout the day.',
        'Doing morning sport raises my feeling and makes me energetic all day.',
        'Morning exercise gives me good mood and full energy.'
      ],
      ans: 0,
      explain: '"Boost my mood" + "keep me energised" tự nhiên và chính xác về dạng tính từ phân từ.'
    },
    {
      track: 'lifestyle',
      badge: '🌿 Lifestyle & Self-Care',
      prompt: 'Chọn cách nói tự nhiên về "viết nhật ký biết ơn (journaling)":',
      options: [
        'Journaling gives me a quiet space to reflect on my priorities.',
        'Writing diary gives me silent room to think about important things.',
        'Journaling makes me have quiet space for reflecting my priority.'
      ],
      ans: 0,
      explain: '"Reflect on my priorities" (chiêm nghiệm điều ưu tiên) rất tự nhiên cho chủ đề Health & Habits.'
    },
    {
      track: 'lifestyle',
      badge: '🌿 Lifestyle & Self-Care',
      prompt: 'Bẫy phát âm hay gặp: Từ "suite" (phòng cao cấp) đọc giống từ nào?',
      options: [
        'sweet (/swiːt/)',
        'suit (/suːt/)',
        'sweat (/swet/)'
      ],
      ans: 0,
      explain: '"Suite" phát âm là /swiːt/ (giống "sweet"), còn "suit" (bộ vest) là /suːt/.'
    },
    {
      track: 'lifestyle',
      badge: '🌿 Lifestyle & Self-Care',
      prompt: 'Chọn collocation chuẩn cho "tiêu dùng bền vững":',
      options: [
        'make mindful, eco-conscious purchasing decisions',
        'do careful green buying choices',
        'buy eco-friendly things with good mind'
      ],
      ans: 0,
      explain: '"Make mindful/eco-conscious purchasing decisions" cực kỳ đắt giá cho chủ đề Environment & Shopping.'
    },
    {
      track: 'lifestyle',
      badge: '🌿 Lifestyle & Self-Care',
      prompt: 'Diễn đạt "thiết lập ranh giới lành mạnh" bằng tiếng Anh Band 8.0:',
      options: [
        'setting clear personal boundaries prevents emotional burnout',
        'making strong personal lines stops feeling tired',
        'putting personal borders helps avoid burnout'
      ],
      ans: 0,
      explain: '"Set personal boundaries" + "prevent emotional burnout" là cụm từ bản xứ cực chuẩn.'
    },
    {
      track: 'lifestyle',
      badge: '🌿 Lifestyle & Self-Care',
      prompt: 'Chọn câu dùng thì Hiện tại hoàn thành chuẩn xác về thói quen đọc sách:',
      options: [
        'I have been reading non-fiction for twenty minutes every night since January.',
        'I am reading non-fiction for twenty minutes every night since January.',
        'I read non-fiction for twenty minutes every night since January.'
      ],
      ans: 0,
      explain: 'Hành động bắt đầu trong quá khứ và kéo dài đến hiện tại ("since January") dùng Present Perfect Continuous.'
    },

    // Travel & Global Confidence (10)
    {
      track: 'travel',
      badge: '✈️ Travel & Global',
      prompt: 'Nói về du lịch tự túc một mình (Solo travel) ở Band 8.0:',
      options: [
        'Travelling solo pushed me out of my comfort zone and fostered real independence.',
        'Going travel alone pushed me out of safe area and made me independent.',
        'Solo travel gave me out of comfort zone and independence.'
      ],
      ans: 0,
      explain: '"Push sb out of their comfort zone" + "foster independence" là bộ đôi idiom + collocation rất ghi điểm.'
    },
    {
      track: 'travel',
      badge: '✈️ Travel & Global',
      prompt: 'Chọn cụm chuẩn cho "khám phá những góc ít khách du lịch":',
      options: [
        'explore hidden gems off the beaten track',
        'find secret places outside the tourist road',
        'visit quiet spots far from main street'
      ],
      ans: 0,
      explain: '"Hidden gems" & "off the beaten track" là 2 cụm idiomatic cực kỳ tự nhiên trong IELTS Speaking Travel.'
    },
    {
      track: 'travel',
      badge: '✈️ Travel & Global',
      prompt: 'Diễn đạt "hòa mình vào văn hóa địa phương" chuẩn Band 7.5+:',
      options: [
        'immerse myself in the local culture and cuisine',
        'put myself deeply into local culture and food',
        'join inside the local culture very deeply'
      ],
      ans: 0,
      explain: '"Immerse oneself in..." (đắm mình vào) luôn gây ấn tượng mạnh về vốn từ tự nhiên.'
    },
    {
      track: 'travel',
      badge: '✈️ Travel & Global',
      prompt: 'Bẫy phát âm du lịch: Trọng âm của từ "itinerary" (lịch trình) rơi vào âm tiết nào?',
      options: [
        'Âm tiết thứ 2: i-TI-ner-ar-y (/aɪˈtɪn.ə.rər.i/)',
        'Âm tiết thứ 1: I-ti-ner-ar-y',
        'Âm tiết thứ 3: i-ti-NE-rar-y'
      ],
      ans: 0,
      explain: '"Itinerary" nhấn trọng âm ở âm tiết thứ 2: /aɪˈtɪn.ə.rər.i/.'
    },
    {
      track: 'travel',
      badge: '✈️ Travel & Global',
      prompt: 'Nói về cảnh hoàng hôn đẹp nghẹt thở trong Speaking Part 2:',
      options: [
        'The coastline offered breathtaking panoramic views at sunset.',
        'The sea side gave very amazing wide looking at sunset.',
        'The beach had so beautiful views when sun went down.'
      ],
      ans: 0,
      explain: '"Breathtaking panoramic views" (tầm nhìn toàn cảnh ngoạn mục) nâng mô tả địa điểm lên thẳng Band 8.0.'
    },
    {
      track: 'travel',
      badge: '✈️ Travel & Global',
      prompt: 'Chọn cách nói lịch sự khi hỏi đổi chỗ ngồi trên máy bay:',
      options: [
        'Excuse me, would you mind switching seats so I can sit by the window?',
        'Excuse me, can you change your seat to let me sit at window?',
        'Sorry, please move your seat because I like window.'
      ],
      ans: 0,
      explain: '"Would you mind + V-ing" là cấu trúc yêu cầu lịch sự chuẩn mực nhất trong giao tiếp quốc tế.'
    },
    {
      track: 'travel',
      badge: '✈️ Travel & Global',
      prompt: 'Cụm từ Band 7.5+ cho "mở mang tầm mắt / góc nhìn mới":',
      options: [
        'broaden my horizons and challenge my assumptions',
        'open my eyes bigger and change my thinking',
        'widen my view and make new mind'
      ],
      ans: 0,
      explain: '"Broaden my horizons" + "challenge my assumptions" dùng được cho cả Travel, Education và Reading.'
    },
    {
      track: 'travel',
      badge: '✈️ Travel & Global',
      prompt: 'Chọn câu đúng về "lên ngân sách cho chuyến đi nước ngoài":',
      options: [
        'Setting aside a dedicated travel fund allows me to travel debt-free.',
        'Putting money aside for travel makes me travel without any owe.',
        'Saving travel fund lets me to go abroad with no debt.'
      ],
      ans: 0,
      explain: '"Set aside a dedicated fund" + "allow sb to V" + "debt-free" cực chuẩn và không mắc lỗi "let sb to V".'
    },
    {
      track: 'travel',
      badge: '✈️ Travel & Global',
      prompt: 'Bẫy từ vựng: "accommodation" trong IELTS là danh từ đếm được hay không đếm được?',
      options: [
        'Không đếm được (dùng "affordable accommodation", KHÔNG thêm "s")',
        'Đếm được (dùng "an accommodation" / "accommodations")',
        'Vừa đếm được vừa thêm "a" thoải mái'
      ],
      ans: 0,
      explain: 'Trong tiếng Anh Anh / IELTS, "accommodation" là danh từ KHÔNG đếm được — tuyệt đối không viết "an accommodation".'
    },
    {
      track: 'travel',
      badge: '✈️ Travel & Global',
      prompt: 'Nói về sự tự tin giao tiếp tiếng Anh khi đi nước ngoài:',
      options: [
        'Conversing with locals every day built my fluency and spontaneity.',
        'Talking with local people daily made my speaking fast and free.',
        'Speaking to locals built my fluent and spontaneous.'
      ],
      ans: 0,
      explain: '"Converse with locals" + danh từ song song "fluency and spontaneity" (độ trôi chảy và tự nhiên) đạt chuẩn Band 8.0.'
    }
  ];

  function loadState() {
    const def = {
      coins: 45,
      theme: 'kyoto',
      unlockedThemes: ['kyoto'],
      ownedItems: ['matcha'],
      placedItems: ['matcha'],
      focusBackdrop: true,
      roundsCompleted: 0
    };
    try {
      if (typeof localStorage === 'undefined') return def;
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return def;
      const parsed = JSON.parse(raw);
      return Object.assign({}, def, parsed, {
        unlockedThemes: Array.isArray(parsed.unlockedThemes) && parsed.unlockedThemes.length ? parsed.unlockedThemes : ['kyoto'],
        ownedItems: Array.isArray(parsed.ownedItems) && parsed.ownedItems.length ? parsed.ownedItems : ['matcha'],
        placedItems: Array.isArray(parsed.placedItems) ? parsed.placedItems : ['matcha']
      });
    } catch (_) {
      return def;
    }
  }

  function saveState(st) {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(st));
      }
    } catch (_) {}
  }

  function escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function safeToast(msg, type) {
    try {
      if (typeof window.showToast === 'function') { window.showToast(msg, type || 'info'); return; }
    } catch (_) {}
  }

  function getThemeObj(id) {
    return STUDIO_THEMES.find(t => t.id === id) || STUDIO_THEMES[0];
  }

  function renderDeskSvg(state, compact) {
    const st = state || loadState();
    const th = getThemeObj(st.theme);
    const has = (id) => Array.isArray(st.placedItems) && st.placedItems.includes(id);

    return (
      `<svg viewBox="0 0 420 220" class="v104-desk-svg ${compact ? 'is-compact' : ''}" role="img" aria-label="Dream Desk Studio">` +
        '<defs>' +
          `<linearGradient id="v104Sky_${th.id}" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="${th.skyTop}"/><stop offset="100%" stop-color="${th.skyBot}"/></linearGradient>` +
          `<linearGradient id="v104LampGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#fef08a" stop-opacity="0.55"/><stop offset="100%" stop-color="#fef08a" stop-opacity="0"/></linearGradient>` +
        '</defs>' +
        // Wall background
        `<rect x="0" y="0" width="420" height="156" fill="${th.wall}"/>` +
        // Aesthetic arched / rectangular window
        `<rect x="132" y="16" width="156" height="104" rx="12" fill="url(#v104Sky_${th.id})" stroke="#ffffff" stroke-width="5"/>` +
        // Soft clouds & sun/moon in window
        '<circle cx="252" cy="44" r="14" fill="#fff7ed" opacity="0.9"/>' +
        '<ellipse cx="176" cy="54" rx="22" ry="8" fill="#ffffff" opacity="0.72"/>' +
        '<ellipse cx="222" cy="70" rx="18" ry="6" fill="#ffffff" opacity="0.62"/>' +
        // Distant city/tree silhouette in window
        `<path d="M135,118 L135,96 L154,96 L154,84 L176,84 L176,100 L204,100 L204,88 L230,88 L230,98 L262,98 L262,86 L285,86 L285,118 Z" fill="${th.accent}" opacity="0.16"/>` +
        // Window mullions
        '<line x1="210" y1="16" x2="210" y2="120" stroke="#ffffff" stroke-width="3.5"/>' +
        '<line x1="132" y1="68" x2="288" y2="68" stroke="#ffffff" stroke-width="3.5"/>' +
        // Wall Goal Frame (item: frame)
        (has('frame')
          ? '<g class="v104-desk-item">' +
              '<rect x="34" y="28" width="70" height="52" rx="6" fill="#ffffff" stroke="#d4a373" stroke-width="3"/>' +
              '<text x="69" y="50" text-anchor="middle" font-size="9" font-weight="700" fill="#78716c">TARGET</text>' +
              `<text x="69" y="67" text-anchor="middle" font-size="14" font-weight="800" fill="${th.accent}">Band 7.5+</text>` +
            '</g>'
          : '') +
        // Desk surface
        `<rect x="0" y="148" width="420" height="56" fill="${th.desk}"/>` +
        `<rect x="0" y="204" width="420" height="16" fill="${th.deskEdge}"/>` +
        // Laptop / Study centerpiece (always present)
        '<g>' +
          '<rect x="164" y="114" width="92" height="58" rx="6" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>' +
          '<rect x="170" y="120" width="80" height="44" rx="3" fill="#f8fafc"/>' +
          `<rect x="176" y="127" width="42" height="5" rx="2" fill="${th.accent}" opacity="0.7"/>` +
          '<rect x="176" y="136" width="64" height="4" rx="2" fill="#cbd5e1"/>' +
          '<rect x="176" y="144" width="52" height="4" rx="2" fill="#cbd5e1"/>' +
          '<rect x="176" y="152" width="36" height="4" rx="2" fill="#e2e8f0"/>' +
          '<polygon points="154,172 266,172 276,182 144,182" fill="#cbd5e1"/>' +
        '</g>' +
        // Item: Monstera Plant (far left)
        (has('plant')
          ? '<g class="v104-desk-item">' +
              '<path d="M40,152 Q22,126 36,112 Q52,126 48,152 Z" fill="#15803d"/>' +
              '<path d="M52,152 Q52,118 70,114 Q72,134 56,152 Z" fill="#16a34a"/>' +
              '<path d="M46,152 Q36,116 52,102 Q62,122 50,152 Z" fill="#22c55e"/>' +
              '<polygon points="34,152 62,152 57,178 39,178" fill="#e7e5e4" stroke="#a8a29e" stroke-width="1.5"/>' +
            '</g>'
          : '') +
        // Item: Ceramic Warm Lamp (right wall side)
        (has('lamp')
          ? '<g class="v104-desk-item">' +
              '<circle cx="356" cy="126" r="36" fill="#fef08a" opacity="0.34"/>' +
              '<polygon points="340,114 372,114 378,136 334,136" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>' +
              '<rect x="353" y="136" width="6" height="18" fill="#b45309"/>' +
              '<ellipse cx="356" cy="162" rx="14" ry="12" fill="#f5e6d3" stroke="#d6b48c" stroke-width="1.5"/>' +
            '</g>'
          : '') +
        // Item: Iced Matcha Latte (left of laptop)
        (has('matcha')
          ? '<g class="v104-desk-item">' +
              '<rect x="108" y="144" width="24" height="32" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>' +
              '<rect x="110" y="156" width="20" height="18" rx="3" fill="#4ade80"/>' +
              '<rect x="110" y="149" width="20" height="8" rx="2" fill="#fefce8"/>' +
              '<line x1="124" y1="132" x2="120" y2="162" stroke="#15803d" stroke-width="2.2" stroke-linecap="round"/>' +
            '</g>'
          : '') +
        // Item: Pastel Tulip Bouquet
        (has('bouquet')
          ? '<g class="v104-desk-item">' +
              '<line x1="306" y1="154" x2="300" y2="126" stroke="#16a34a" stroke-width="2"/>' +
              '<line x1="312" y1="154" x2="314" y2="122" stroke="#15803d" stroke-width="2"/>' +
              '<line x1="318" y1="154" x2="326" y2="128" stroke="#16a34a" stroke-width="2"/>' +
              '<circle cx="300" cy="123" r="6" fill="#f472b6"/>' +
              '<circle cx="314" cy="119" r="6.5" fill="#fb7185"/>' +
              '<circle cx="326" cy="125" r="5.5" fill="#fbcfe8"/>' +
              '<rect x="302" y="148" width="20" height="26" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>' +
            '</g>'
          : '') +
        // Item: Scented Candle
        (has('candle')
          ? '<g class="v104-desk-item">' +
              '<ellipse cx="286" cy="150" rx="4" ry="7" fill="#fbbf24" class="v104-candle-flame"/>' +
              '<rect x="277" y="158" width="18" height="20" rx="4" fill="#fffbeb" stroke="#e5e7eb" stroke-width="1.5"/>' +
            '</g>'
          : '') +
        // Item: Planner & Highlighter
        (has('planner')
          ? '<g class="v104-desk-item">' +
              '<rect x="74" y="176" width="54" height="22" rx="3" fill="#fff1f2" stroke="#fda4af" stroke-width="1.5"/>' +
              '<line x1="101" y1="176" x2="101" y2="198" stroke="#fda4af" stroke-width="1.5"/>' +
              '<rect x="80" y="182" width="15" height="3" rx="1" fill="#fb7185"/>' +
              '<rect x="106" y="182" width="16" height="3" rx="1" fill="#94a3b8"/>' +
              '<rect x="106" y="188" width="12" height="3" rx="1" fill="#cbd5e1"/>' +
            '</g>'
          : '') +
        // Item: Sleeping Cat (front right of desk)
        (has('cat')
          ? '<g class="v104-desk-item v104-cat-breathe">' +
              '<ellipse cx="348" cy="188" rx="26" ry="13" fill="#f59e0b"/>' +
              '<circle cx="332" cy="182" r="11" fill="#fbbf24"/>' +
              '<polygon points="324,175 327,166 333,174" fill="#f59e0b"/>' +
              '<polygon points="334,174 339,166 342,176" fill="#f59e0b"/>' +
              '<path d="M327,183 Q330,186 333,183 M335,183 Q338,186 341,183" fill="none" stroke="#451a03" stroke-width="1.5" stroke-linecap="round"/>' +
              '<path d="M372,186 Q386,182 382,194" fill="none" stroke="#d97706" stroke-width="4" stroke-linecap="round"/>' +
            '</g>'
          : '') +
        // Item: Vinyl Record Player (top right wall shelf)
        (has('vinyl')
          ? '<g class="v104-desk-item">' +
              '<rect x="306" y="54" width="84" height="6" rx="3" fill="#b89166"/>' +
              '<rect x="316" y="34" width="44" height="20" rx="4" fill="#334155"/>' +
              '<circle cx="334" cy="44" r="7" fill="#0f172a" stroke="#94a3b8" stroke-width="1"/>' +
              `<circle cx="334" cy="44" r="2.5" fill="${th.accent}"/>` +
              '<line x1="352" y1="38" x2="342" y2="45" stroke="#e2e8f0" stroke-width="1.5"/>' +
            '</g>'
          : '') +
        // Item: Passport & Boarding Pass (front center-right)
        (has('ticket')
          ? '<g class="v104-desk-item">' +
              '<rect x="278" y="180" width="24" height="16" rx="3" fill="#1e3a8a" stroke="#93c5fd" stroke-width="1"/>' +
              '<rect x="292" y="184" width="24" height="13" rx="2" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>' +
              `<rect x="295" y="188" width="14" height="3" rx="1" fill="${th.accent}"/>` +
            '</g>'
          : '') +
      '</svg>'
    );
  }

  function buildRoundDeck(trackFilter) {
    const pool = trackFilter && trackFilter !== 'all'
      ? CHALLENGES.filter(c => c.track === trackFilter)
      : CHALLENGES.slice();
    const copy = pool.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i]; copy[i] = copy[j]; copy[j] = tmp;
    }
    return copy.slice(0, 5).map(item => {
      const indexed = item.options.map((text, idx) => ({ text, isCorrect: idx === item.ans }));
      for (let i = indexed.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const t = indexed[i]; indexed[i] = indexed[j]; indexed[j] = t;
      }
      return {
        track: item.track,
        badge: item.badge,
        prompt: item.prompt,
        options: indexed,
        explain: item.explain
      };
    });
  }


  const DESK_PROP_REACTIONS = {
    matcha: '🍵 Hương matcha ấm dịu lan tỏa — +10% năng lượng tập trung!',
    plant: '🪴 Lá Monstera rung nhẹ trong nắng sớm thật thư thái.',
    planner: '📔 Sổ Planner đã đánh dấu mục tiêu Band 7.5+ hôm nay!',
    lamp: '🛋️ Ánh đèn gốm vàng ấm bật sáng góc học tập.',
    candle: '🕯️ Nến Trà Trắng tỏa hương nhẹ giúp đầu óc tỉnh táo.',
    frame: '🖼️ Khung Band 7.5+ nhắc bạn giữ vững phong độ mỗi ngày!',
    bouquet: '🌷 Cánh hoa Tulip khẽ đung đưa bên cửa sổ.',
    cat: '🐱 Mèo Mướp kêu "prrr..." cực chill khi bạn chạm vào!',
    vinyl: '💿 Đĩa than quay đều — không gian chuẩn Lo-fi Study!',
    ticket: '✈️ Hộ chiếu & vé bay sẵn sàng cho ước mơ du học!'
  };

  function getDeskArtPath(themeId) {
    const th = getThemeObj(themeId);
    return (th && th.artImg) || './assets/art/desk/desk_matcha.webp';
  }

  function renderDeskHighArtHtml(st, isMini) {
    const th = getThemeObj(st.theme);
    const placedObjs = (st.placedItems || []).map(id => DESK_ITEMS.find(x => x.id === id)).filter(Boolean);
    const propsHtml = isMini ? '' : (
      '<div class="v114-desk-props-bar">' +
        placedObjs.map(it =>
          `<button type="button" class="v114-desk-prop-chip" data-prop-tap="${it.id}" title="${escapeHtml(it.name)}">` +
            `<span class="v114-prop-emo">${it.emoji}</span><span class="v114-prop-lbl">${escapeHtml(it.name)}</span>` +
          '</button>'
        ).join('') +
      '</div>'
    );
    return (
      `<div class="v114-desk-art-stage ${isMini ? 'is-mini' : ''}" data-fx-mode="${th.fxMode || 'matcha'}">` +
        `<img class="v114-desk-art-bg" src="${th.artImg || './assets/art/desk/desk_matcha.webp'}" alt="${escapeHtml(th.name)}" loading="eager" decoding="async" />` +
        '<canvas class="v114-living-canvas" aria-hidden="true"></canvas>' +
        '<div class="v114-desk-art-vignette" aria-hidden="true"></div>' +
        `<div class="v114-desk-art-badge">${th.emoji} ${escapeHtml(th.name)} · 2K Studio</div>` +
        propsHtml +
      '</div>'
    );
  }

  function attachLivingDeskFx(stageEl, fxMode) {
    if (!stageEl || typeof window === 'undefined') return () => {};
    const canvas = stageEl.querySelector('.v114-living-canvas');
    let alive = true;
    let rafId = null;

    // Subtle pointer/touch parallax on 2K backdrop
    const applyTilt = (cx, cy) => {
      const r = stageEl.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const nx = Math.max(-0.5, Math.min(0.5, (cx - r.left) / r.width - 0.5));
      const ny = Math.max(-0.5, Math.min(0.5, (cy - r.top) / r.height - 0.5));
      stageEl.style.setProperty('--dpx', (nx * 12).toFixed(1) + 'px');
      stageEl.style.setProperty('--dpy', (ny * 8).toFixed(1) + 'px');
    };
    const onPtr = (e) => applyTilt(e.clientX, e.clientY);
    const onTch = (e) => { const t = e.touches && e.touches[0]; if (t) applyTilt(t.clientX, t.clientY); };
    const onReset = () => { stageEl.style.setProperty('--dpx', '0px'); stageEl.style.setProperty('--dpy', '0px'); };
    stageEl.addEventListener('pointermove', onPtr);
    stageEl.addEventListener('pointerleave', onReset);
    stageEl.addEventListener('touchmove', onTch, { passive: true });
    stageEl.addEventListener('touchend', onReset, { passive: true });

    if (canvas && canvas.getContext) {
      const ctx = canvas.getContext('2d');
      const resize = () => {
        const r = stageEl.getBoundingClientRect();
        const w = Math.max(240, Math.round(r.width || 560));
        const h = Math.max(135, Math.round(r.height || 260));
        if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      };
      resize();
      const mode = fxMode || stageEl.getAttribute('data-fx-mode') || 'matcha';
      const count = (mode === 'rain' || mode === 'autumn_rain') ? 46 : (mode === 'sakura' ? 24 : 26);
      const parts = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: mode === 'sakura' ? (0.4 + Math.random() * 0.7) : (mode.includes('rain') ? -0.9 : (Math.random() - 0.5) * 0.35),
        vy: mode.includes('rain') ? (5.5 + Math.random() * 4.5) : (mode === 'sakura' ? (0.6 + Math.random() * 0.8) : (-0.25 - Math.random() * 0.4)),
        r: mode === 'sakura' ? (3 + Math.random() * 3.5) : (1.2 + Math.random() * 2.2),
        a: 0.28 + Math.random() * 0.5,
        rot: Math.random() * Math.PI * 2,
        len: 12 + Math.random() * 14
      }));
      let f = 0;
      const tick = () => {
        if (!alive) return;
        if (typeof canvas.isConnected === 'boolean' && !canvas.isConnected) { alive = false; return; }
        if ((f++ % 45) === 0) resize();
        const w = canvas.width, h = canvas.height;
        ctx.clearRect(0, 0, w, h);
        for (let i = 0; i < parts.length; i++) {
          const p = parts[i];
          p.x += p.vx;
          p.y += p.vy;
          p.rot += 0.025;
          if (p.y > h + 14) { p.y = -12; p.x = Math.random() * w; }
          if (p.y < -14) { p.y = h + 10; p.x = Math.random() * w; }
          if (p.x > w + 14) p.x = -10;
          if (p.x < -14) p.x = w + 10;

          ctx.save();
          ctx.globalAlpha = p.a;
          if (mode === 'rain' || mode === 'autumn_rain') {
            ctx.strokeStyle = mode === 'autumn_rain' ? 'rgba(253, 224, 171, 0.55)' : 'rgba(186, 230, 253, 0.58)';
            ctx.lineWidth = 1.25;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p.x + p.vx * 2.2, p.y + p.len);
            ctx.stroke();
          } else if (mode === 'sakura') {
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.fillStyle = '#fbcfe8';
            ctx.beginPath();
            ctx.ellipse(0, 0, p.r * 1.4, p.r * 0.7, 0, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = '#fef3c7';
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
        if (typeof requestAnimationFrame === 'function') rafId = requestAnimationFrame(tick);
      };
      if (typeof requestAnimationFrame === 'function') rafId = requestAnimationFrame(tick);
    }

    return () => {
      alive = false;
      if (rafId && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(rafId);
      stageEl.removeEventListener('pointermove', onPtr);
      stageEl.removeEventListener('pointerleave', onReset);
      stageEl.removeEventListener('touchmove', onTch);
      stageEl.removeEventListener('touchend', onReset);
    };
  }

  function openDreamDeskModal() {
    if (typeof document === 'undefined') return;
    if (!window.IeltsGenZEngagementV95 || typeof window.IeltsGenZEngagementV95.openModal !== 'function') return;

    let activeTab = 'studio'; // 'studio' | 'play' | 'shop'
    let playTrack = 'all';
    let deck = [];
    let qIdx = 0;
    let score = 0;
    let locked = false;
    let modalClosed = false;
    let nextQTimer = null;
    let detachDeskFx = null;
    function clearNextQTimer() {
      if (nextQTimer) { clearTimeout(nextQTimer); nextQTimer = null; }
    }
    function stopDeskFx() {
      if (typeof detachDeskFx === 'function') { try { detachDeskFx(); } catch (_) {} detachDeskFx = null; }
    }

    function render(body) {
      const st = loadState();
      const th = getThemeObj(st.theme);

      let tabContent = '';
      if (activeTab === 'studio') {
        tabContent =
          `<div class="v104-desk-stage v114-desk-stage-hd">${renderDeskHighArtHtml(st, false)}</div>` +
          '<div class="v104-studio-bar">' +
            `<button type="button" id="v104StartMatchaPlay" class="v95-btn-primary">🍵 Chơi 5 câu kiếm Matcha Coins (tới +100)</button>` +
            `<button type="button" id="v104ToggleFocusBg" class="v95-pill-btn ${st.focusBackdrop ? 'v96-pill-active' : ''}">${st.focusBackdrop ? '✅ Đang làm nền Focus Room' : '🎧 Đặt làm nền Focus Room'}</button>` +
          '</div>' +
          '<div class="v104-studio-sec-title">🎨 Phong cách Studio</div>' +
          '<div class="v104-theme-chips">' +
            STUDIO_THEMES.map(t => {
              const owned = st.unlockedThemes.includes(t.id);
              const act = st.theme === t.id;
              return `<button type="button" class="v95-pill-btn ${act ? 'v96-pill-active' : ''}" data-dd-theme="${t.id}">${t.emoji} ${t.name}${owned ? '' : ' · 🪙' + t.cost}</button>`;
            }).join('') +
          '</div>' +
          '<div class="v104-studio-sec-title">🪴 Đồ trang trí của bạn (Chạm để đặt / cất)</div>' +
          '<div class="v104-item-grid">' +
            DESK_ITEMS.map(it => {
              const owned = st.ownedItems.includes(it.id);
              const placed = st.placedItems.includes(it.id);
              return (
                `<button type="button" class="v104-item-card ${owned ? (placed ? 'is-placed' : 'is-owned') : 'is-locked'}" data-dd-item="${it.id}">` +
                  `<span class="v104-item-emo">${it.emoji}</span>` +
                  `<span class="v104-item-info"><strong>${escapeHtml(it.name)}</strong><small>${owned ? (placed ? 'Đang bày trên bàn' : 'Đã mua · Chạm để bày') : '🪙 ' + it.cost + ' Coins'}</small></span>` +
                '</button>'
              );
            }).join('') +
          '</div>';
      } else if (activeTab === 'play') {
        if (!deck.length) deck = buildRoundDeck(playTrack);
        if (qIdx >= deck.length) {
          const bonus = score === deck.length ? 25 : 0;
          const earned = score * 15 + bonus;
          tabContent =
            `<div class="v104-desk-stage v114-desk-stage-hd">${renderDeskHighArtHtml(st, true)}</div>` +
            '<div class="v104-play-done">' +
              `<div class="v104-done-emo">${score >= 4 ? '✨🍵✨' : '🌿'}</div>` +
              `<h4>Hoàn thành lượt! Đúng ${score}/${deck.length} câu</h4>` +
              `<p>Bạn nhận được <strong>+${earned} Matcha Coins</strong>${bonus ? ' (kèm +25 thưởng tuyệt đối!)' : ''}.</p>` +
              '<div class="v104-done-actions">' +
                '<button type="button" id="v104PlayAgainBtn" class="v95-btn-primary">🔄 Chơi 5 câu mới</button>' +
                '<button type="button" id="v104GoDecorBtn" class="v95-btn-secondary">🪴 Về trang trí bàn học</button>' +
              '</div>' +
            '</div>';
        } else {
          const q = deck[qIdx];
          tabContent =
            '<div class="v104-track-row">' +
              [
                { id: 'all', lbl: '✨ Mix 3 chủ đề' },
                { id: 'career', lbl: '💼 Career & CV' },
                { id: 'lifestyle', lbl: '🌿 Self-Care' },
                { id: 'travel', lbl: '✈️ Travel' }
              ].map(tr => `<button type="button" class="v95-pill-btn ${playTrack === tr.id ? 'v96-pill-active' : ''}" data-dd-track="${tr.id}">${tr.lbl}</button>`).join('') +
            '</div>' +
            '<div class="v104-play-card">' +
              `<div class="v104-play-meta"><span>${q.badge}</span><span>Câu ${qIdx + 1}/${deck.length} · Đúng ${score}</span></div>` +
              `<div class="v104-play-prompt">${escapeHtml(q.prompt)}</div>` +
              '<div class="v104-play-opts">' +
                q.options.map((o, i) => `<button type="button" class="v104-play-opt" data-dd-opt="${i}">${escapeHtml(o.text)}</button>`).join('') +
              '</div>' +
              '<div id="v104PlayFb" class="v101-feedback"></div>' +
            '</div>';
        }
      }

      body.innerHTML =
        '<div class="v104-dd-head">' +
          '<div class="v104-dd-tabs">' +
            `<button type="button" class="v95-pill-btn ${activeTab === 'studio' ? 'v96-pill-active' : ''}" data-dd-tab="studio">🪴 Góc bàn (${st.placedItems.length}/${DESK_ITEMS.length})</button>` +
            `<button type="button" class="v95-pill-btn ${activeTab === 'play' ? 'v96-pill-active' : ''}" data-dd-tab="play">🍵 Thử thách 5 câu</button>` +
          '</div>' +
          `<div class="v104-coin-pill">🪙 <strong>${st.coins}</strong> Matcha Coins</div>` +
        '</div>' +
        tabContent;

      stopDeskFx();
      const artStageEl = body.querySelector('.v114-desk-art-stage');
      if (artStageEl) detachDeskFx = attachLivingDeskFx(artStageEl, th.fxMode);
      body.querySelectorAll('[data-prop-tap]').forEach(chip => {
        chip.addEventListener('click', () => {
          const pid = chip.getAttribute('data-prop-tap');
          chip.classList.remove('is-pop');
          void chip.offsetWidth;
          chip.classList.add('is-pop');
          safeToast(DESK_PROP_REACTIONS[pid] || '✨ Góc học tập thêm sống động!', 'info');
        });
      });

      body.querySelectorAll('[data-dd-tab]').forEach(btn => {
        btn.addEventListener('click', () => {
          clearNextQTimer();
          locked = false;
          activeTab = btn.getAttribute('data-dd-tab');
          if (activeTab === 'play' && (!deck.length || qIdx >= deck.length)) {
            deck = buildRoundDeck(playTrack); qIdx = 0; score = 0; locked = false;
          }
          render(body);
        });
      });

      const startBtn = body.querySelector('#v104StartMatchaPlay');
      if (startBtn) {
        startBtn.addEventListener('click', () => {
          activeTab = 'play';
          deck = buildRoundDeck(playTrack); qIdx = 0; score = 0; locked = false;
          render(body);
        });
      }

      const bgBtn = body.querySelector('#v104ToggleFocusBg');
      if (bgBtn) {
        bgBtn.addEventListener('click', () => {
          st.focusBackdrop = !st.focusBackdrop;
          saveState(st);
          safeToast(st.focusBackdrop ? '🎧 Đã đặt Dream Desk làm nền động trong Focus Room!' : 'Đã tắt nền Dream Desk trong Focus Room.', 'success');
          render(body);
        });
      }

      body.querySelectorAll('[data-dd-theme]').forEach(btn => {
        btn.addEventListener('click', () => {
          const tid = btn.getAttribute('data-dd-theme');
          const tObj = getThemeObj(tid);
          if (st.unlockedThemes.includes(tid)) {
            st.theme = tid;
            saveState(st);
            render(body);
          } else if (st.coins >= tObj.cost) {
            st.coins -= tObj.cost;
            st.unlockedThemes.push(tid);
            st.theme = tid;
            saveState(st);
            safeToast(`✨ Đã mở khóa phong cách ${tObj.emoji} ${tObj.name}!`, 'success');
            render(body);
          } else {
            safeToast(`Cần ${tObj.cost} Matcha Coins để mở khóa ${tObj.name} (Hiện có ${st.coins}).`, 'warning');
          }
        });
      });

      body.querySelectorAll('[data-dd-item]').forEach(btn => {
        btn.addEventListener('click', () => {
          const iid = btn.getAttribute('data-dd-item');
          const item = DESK_ITEMS.find(x => x.id === iid);
          if (!item) return;
          if (st.ownedItems.includes(iid)) {
            if (st.placedItems.includes(iid)) st.placedItems = st.placedItems.filter(x => x !== iid);
            else st.placedItems.push(iid);
            saveState(st);
            render(body);
          } else if (st.coins >= item.cost) {
            st.coins -= item.cost;
            st.ownedItems.push(iid);
            if (!st.placedItems.includes(iid)) st.placedItems.push(iid);
            saveState(st);
            safeToast(`🪴 Đã mua và bày ${item.emoji} ${item.name} lên bàn học!`, 'success');
            render(body);
          } else {
            safeToast(`Cần ${item.cost} Matcha Coins để mua ${item.name} — chơi 5 câu để nhận thêm nhé!`, 'warning');
          }
        });
      });

      body.querySelectorAll('[data-dd-track]').forEach(btn => {
        btn.addEventListener('click', () => {
          clearNextQTimer();
          playTrack = btn.getAttribute('data-dd-track') || 'all';
          deck = buildRoundDeck(playTrack); qIdx = 0; score = 0; locked = false;
          render(body);
        });
      });

      body.querySelectorAll('[data-dd-opt]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (locked) return;
          locked = true;
          const idx = Number(btn.getAttribute('data-dd-opt'));
          const q = deck[qIdx];
          const ok = q && q.options[idx] && q.options[idx].isCorrect;
          if (ok) score++;
          body.querySelectorAll('[data-dd-opt]').forEach((b, bi) => {
            if (q.options[bi].isCorrect) b.classList.add('is-correct');
            else if (bi === idx) b.classList.add('is-wrong');
          });
          const fb = body.querySelector('#v104PlayFb');
          if (fb) {
            fb.className = 'v101-feedback ' + (ok ? 'is-ok' : 'is-err');
            fb.innerHTML = `<strong>${ok ? '✅ Chuẩn Band 7.5+! (+15 🪙)' : '💡 Gợi ý nâng cấp:'}</strong> ${escapeHtml(q.explain)}`;
          }
          clearNextQTimer();
          nextQTimer = setTimeout(() => {
            nextQTimer = null;
            if (modalClosed) return;
            qIdx++;
            locked = false;
            if (qIdx >= deck.length) {
              const cur = loadState();
              const bonus = score === deck.length ? 25 : 0;
              cur.coins += score * 15 + bonus;
              cur.roundsCompleted = (cur.roundsCompleted || 0) + 1;
              saveState(cur);
              try {
                if (window.appState) {
                  window.appState.xp = (Number(window.appState.xp) || 0) + score * 6;
                  if (typeof window.saveState === 'function') window.saveState();
                  if (typeof window.updateHeaderAndKPIs === 'function') window.updateHeaderAndKPIs();
                }
              } catch (_) {}
            }
            render(body);
          }, 1250);
        });
      });

      const againBtn = body.querySelector('#v104PlayAgainBtn');
      if (againBtn) {
        againBtn.addEventListener('click', () => {
          deck = buildRoundDeck(playTrack); qIdx = 0; score = 0; locked = false;
          render(body);
        });
      }
      const decorBtn = body.querySelector('#v104GoDecorBtn');
      if (decorBtn) {
        decorBtn.addEventListener('click', () => {
          activeTab = 'studio';
          render(body);
        });
      }
    }

    window.IeltsGenZEngagementV95.openModal('🪴 Dream Desk & Matcha Studio · 2K', '', render, () => {
      modalClosed = true;
      clearNextQTimer();
      stopDeskFx();
    });
  }

  function renderMiniBackdropSvg() {
    const st = loadState();
    if (!st.focusBackdrop) return '';
    return `<div class="v104-focus-desk-backdrop">${renderDeskSvg(st, true)}</div>`;
  }

  window.IeltsDreamDeskV104 = {
    version: '114.0',
    getDeskArtPath,
    renderDeskHighArtHtml,
    attachLivingDeskFx,
    STUDIO_THEMES,
    DESK_ITEMS,
    CHALLENGES,
    loadState,
    saveState,
    renderDeskSvg,
    renderMiniBackdropSvg,
    buildRoundDeck,
    openDreamDeskModal
  };
})();
