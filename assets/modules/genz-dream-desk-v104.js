/* ==========================================================================
 * IELTS Mastery Studio v119.0 — Dream Desk Phương án C (Cozy Life-Sim + Thú cưng 2K)
 *  - 6 Flagship 2K Room Themes (Kyoto Matcha, Paris Morning, Seoul Minimal,
 *    Oxford Autumn, Tokyo Rainy Loft, Swiss Alpine Cabin)
 *  - 12 High-Art Transparent RGBA WebP Desk Sprites + Free Drag & Drop Placement
 *  - Interactive 2K Pet Companion (Mèo Matcha / Corgi Oxford) with 4 Mood States
 *  - Streak-Growing Plant (3 High-Art Evolving Stages synced with live Streak)
 *  - Day / Sunset / Night Lighting Cycle + v118.0 Weather Engine Auto-Sync
 *  - Fullscreen Zen Study Wallpaper Mode + 2K Desktop (16:9) & Story (9:16) Export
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
      fxMode: 'matcha',
      weatherSync: 'sakura'
    },
    {
      id: 'tokyo',
      name: 'Tokyo Rainy Loft',
      emoji: '🌙',
      cost: 0,
      skyTop: '#1e1b4b',
      skyBot: '#312e81',
      wall: '#1e293b',
      desk: '#475569',
      deskEdge: '#334155',
      accent: '#38bdf8',
      windowTint: '#818cf8',
      artImg: './assets/art/desk/desk_tokyo_rain.webp',
      fxMode: 'rain',
      weatherSync: 'rain'
    },
    {
      id: 'alpine',
      name: 'Swiss Alpine Cabin',
      emoji: '🏔️',
      cost: 0,
      skyTop: '#e0f2fe',
      skyBot: '#fef3c7',
      wall: '#f5ebe0',
      desk: '#8d5b4c',
      deskEdge: '#6c4235',
      accent: '#0284c7',
      windowTint: '#bae6fd',
      artImg: './assets/art/desk/desk_alpine_cabin.webp',
      fxMode: 'snow',
      weatherSync: 'snow'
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
      fxMode: 'sakura',
      weatherSync: 'sun'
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
      fxMode: 'rain',
      weatherSync: 'aurora'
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
      fxMode: 'autumn_rain',
      weatherSync: 'autumn'
    }
  ];

  const DESK_ITEMS = [
    { id: 'matcha', name: 'Matcha Đá Latte', emoji: '🍵', cost: 0, img: './assets/art/desk/item_matcha.webp', x: 26, y: 74, size: 13, effect: 'steam', desc: 'Ly matcha kem béo chuẩn quán quen' },
    { id: 'lamp', name: 'Đèn Gốm Ấm', emoji: '🛋️', cost: 0, img: './assets/art/desk/item_lamp.webp', x: 82, y: 58, size: 17, effect: 'glow', desc: 'Chạm để bật/tắt quầng sáng vàng ấm' },
    { id: 'books', name: 'Chồng Sách IELTS', emoji: '📚', cost: 25, img: './assets/art/desk/item_books.webp', x: 16, y: 66, size: 16, effect: 'sparkle', desc: 'Bộ Cambridge & Từ vựng C1 kinh điển' },
    { id: 'espresso', name: 'Espresso Crema', emoji: '☕', cost: 30, img: './assets/art/desk/item_espresso.webp', x: 38, y: 78, size: 12, effect: 'steam', desc: 'Tách cà phê nóng cho buổi luyện Reading' },
    { id: 'planner', name: 'Sổ Planner & Bút', emoji: '📔', cost: 35, img: './assets/art/desk/item_notebook.webp', x: 52, y: 80, size: 16, effect: 'sparkle', desc: 'Theo dõi lịch ôn Band 7.5+ mỗi ngày' },
    { id: 'clock', name: 'Đồng Hồ Cổ Điển', emoji: '🕰️', cost: 40, img: './assets/art/desk/item_clock.webp', x: 64, y: 62, size: 12, effect: 'pulse', desc: 'Nhắc nhịp Pomodoro 25 phút chuẩn xác' },
    { id: 'candle', name: 'Nến Trà Trắng', emoji: '🕯️', cost: 45, img: './assets/art/desk/item_candle.webp', x: 70, y: 74, size: 11, effect: 'flicker', desc: 'Hương thơm thư giãn giảm áp lực thi' },
    { id: 'vinyl', name: 'Máy Đĩa Than Lo-fi', emoji: '💿', cost: 50, img: './assets/art/desk/item_vinyl.webp', x: 24, y: 54, size: 16, effect: 'spin', desc: 'Chạm để xoay đĩa nhạc tập trung cực sâu' },
    { id: 'headphones', name: 'Tai Nghe Focus', emoji: '🎧', cost: 55, img: './assets/art/desk/item_headphones.webp', x: 46, y: 66, size: 14, effect: 'pulse', desc: 'Tai nghe chống ồn luyện Listening 9.0' },
    { id: 'snowglobe', name: 'Quả Cầu Tuyết', emoji: '🔮', cost: 65, img: './assets/art/desk/item_snowglobe.webp', x: 60, y: 70, size: 13, effect: 'sparkle', desc: 'Lắc nhẹ tuyết rơi lấp lánh trên bàn học' },
    { id: 'galaxy', name: 'Đèn Cầu Thiên Hà', emoji: '🌌', cost: 80, img: './assets/art/desk/item_galaxy_lamp.webp', x: 76, y: 68, size: 14, effect: 'glow', desc: 'Ánh sao ngân hà dịu mắt cho buổi học đêm' },
    { id: 'trophy', name: 'Cúp Band 8.5+', emoji: '🏆', cost: 90, img: './assets/art/desk/item_trophy.webp', x: 88, y: 72, size: 14, effect: 'sparkle', desc: 'Biểu tượng chinh phục Band điểm mơ ước' }
  ];

  const PET_COMPANIONS = [
    { id: 'cat', name: 'Mèo Matcha', emoji: '🐱', img: './assets/art/desk/pet_matcha_cat.webp', x: 74, y: 80, quotes: ['Meow~ Tập trung 25 phút nữa nhé! 🍵', 'Prrr... Bạn học chăm quá đi mất ❤️', 'Band 7.5+ đang vẫy gọi bạn đó! ✨', 'Nghỉ uống nước một chút rồi chiến tiếp nha!'] },
    { id: 'corgi', name: 'Corgi Oxford', emoji: '🐶', img: './assets/art/desk/pet_oxford_corgi.webp', x: 74, y: 80, quotes: ['Gâu gâu! Đọc kỹ từ khóa IELTS nhé! 📖', 'Corgi tin bạn sẽ vượt mục tiêu Band! 🏆', 'Cùng làm thêm 5 câu Matcha nào! ✨', 'Vẫy đuôi cổ vũ bạn nè! 🐾'] },
    { id: 'none', name: 'Ẩn thú cưng', emoji: '🚫', img: '', x: 74, y: 80, quotes: [] }
  ];

  const STREAK_PLANT_STAGES = [
    { stage: 1, minStreak: 0, name: 'Mầm Non Sương Sớm', emoji: '🌱', img: './assets/art/desk/plant_stage_1.webp', desc: 'Streak 0–2 ngày · Giữ chuỗi 3 ngày để nở lá Monstera!' },
    { stage: 2, minStreak: 3, name: 'Monstera Xanh Mướt', emoji: '🪴', img: './assets/art/desk/plant_stage_2.webp', desc: 'Streak 3–6 ngày · Giữ chuỗi 7 ngày để nở Bonsai Anh Đào!' },
    { stage: 3, minStreak: 7, name: 'Bonsai Anh Đào Phát Sáng', emoji: '🌸', img: './assets/art/desk/plant_stage_3.webp', desc: 'Streak 7+ ngày · Đỉnh cao kỷ luật IELTS!' }
  ];

  const LIGHTING_MODES = [
    { id: 'day', label: '☀️ Sáng' },
    { id: 'sunset', label: '🌇 Hoàng hôn' },
    { id: 'night', label: '🌙 Đêm' }
  ];

  // ==================== v127.0 DEEP STUDIO: AUDIO SYNC, PET AFFINITY & ACCESSORIES ====================
  const THEME_AUDIO_PRESET = {
    kyoto: 'deep_reading',
    tokyo: 'tokyo_rain',
    alpine: 'writing_hearth',
    paris: 'tokyo_rain',
    seoul: 'deep_reading',
    oxford: 'oxford_night'
  };

  const PET_ACCESSORIES = [
    { id: 'none', name: 'Mặc định', emoji: '✨', minLevel: 1 },
    { id: 'ribbon', name: 'Nơ Đỏ', emoji: '🎀', minLevel: 1 },
    { id: 'gradcap', name: 'Mũ Cử Nhân', emoji: '🎓', minLevel: 2 },
    { id: 'shades', name: 'Kính Râm Cool', emoji: '🕶️', minLevel: 3 },
    { id: 'crown', name: 'Vương Miện 9.0', emoji: '👑', minLevel: 4 }
  ];

  const PET_LEVELS = [
    { level: 1, minXp: 0, title: 'Làm quen' },
    { level: 2, minXp: 35, title: 'Bạn cùng bàn' },
    { level: 3, minXp: 90, title: 'Tri kỷ IELTS' },
    { level: 4, minXp: 170, title: 'Học bá 8.0' },
    { level: 5, minXp: 280, title: 'Huyền thoại 9.0' }
  ];

  function getPetLevelInfo(xp) {
    const val = Math.max(0, Number(xp) || 0);
    let cur = PET_LEVELS[0];
    let next = PET_LEVELS[1];
    for (let i = 0; i < PET_LEVELS.length; i++) {
      if (val >= PET_LEVELS[i].minXp) {
        cur = PET_LEVELS[i];
        next = PET_LEVELS[i + 1] || null;
      }
    }
    const pct = next
      ? Math.max(6, Math.min(100, Math.round(((val - cur.minXp) / Math.max(1, next.minXp - cur.minXp)) * 100)))
      : 100;
    return { level: cur.level, title: cur.title, xp: val, nextXp: next ? next.minXp : cur.minXp, pct };
  }

  function getActivePetAccessory(st) {
    const info = getPetLevelInfo(st && st.petXp);
    const chosen = (st && st.petAccessory) || 'none';
    const obj = PET_ACCESSORIES.find(a => a.id === chosen && info.level >= a.minLevel);
    return obj || PET_ACCESSORIES[0];
  }

  function syncRoomAudioPreset(themeId, silent) {
    const presetId = THEME_AUDIO_PRESET[themeId] || 'tokyo_rain';
    if (window.IeltsFocusStudioV123 && typeof window.IeltsFocusStudioV123.applyPreset === 'function') {
      try {
        window.IeltsFocusStudioV123.applyPreset(presetId);
        if (!silent) {
          const th = getThemeObj(themeId);
          safeToast(`🎵 Đã đồng bộ âm thanh phòng ${th.emoji} ${th.name}!`, 'success');
        }
        return true;
      } catch (_) {}
    }
    if (!silent) safeToast('Mở 🎧 Focus Audio Studio để nghe nhạc nền phòng!', 'info');
    return false;
  }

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
      coins: 65,
      theme: 'kyoto',
      unlockedThemes: ['kyoto', 'tokyo', 'alpine'],
      ownedItems: ['matcha', 'lamp', 'books'],
      placedItems: ['matcha', 'lamp', 'books'],
      itemPositions: {},
      pet: 'cat',
      petPos: { x: 74, y: 80 },
      plantVisible: true,
      plantPreviewStage: 0, // 0 = auto from streak, 1..3 = manual preview
      plantPos: { x: 14, y: 74 },
      lighting: 'day',
      lampOn: true,
      vinylOn: false,
      focusBackdrop: true,
      roundsCompleted: 0,
      lastPetBonusAt: 0,
      // v127.0 Deep Studio fields
      petXp: 0,
      petAccessory: 'ribbon',
      lastFeedAt: 0,
      autoAudioSync: false,
      stickyNote: 'Mục tiêu hôm nay: 1 bài Reading + 20 cụm C1!',
      showStickyOnDesk: true,
      dailyGoals: [
        { id: 'g1', text: 'Ôn 15 thẻ Từ vựng SRS', done: false },
        { id: 'g2', text: 'Luyện 1 phiên Pomodoro 25 phút', done: false },
        { id: 'g3', text: 'Làm 5 câu Matcha Studio C1', done: false }
      ],
      savedSlots: [null, null, null]
    };
    try {
      if (typeof localStorage === 'undefined') return def;
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return def;
      const parsed = JSON.parse(raw);
      const unlocked = Array.isArray(parsed.unlockedThemes) && parsed.unlockedThemes.length
        ? Array.from(new Set(parsed.unlockedThemes.concat(['kyoto', 'tokyo', 'alpine'])))
        : ['kyoto', 'tokyo', 'alpine'];
      const owned = Array.isArray(parsed.ownedItems) && parsed.ownedItems.length
        ? Array.from(new Set(parsed.ownedItems.concat(['matcha', 'lamp'])))
        : ['matcha', 'lamp', 'books'];
      const placed = Array.isArray(parsed.placedItems)
        ? parsed.placedItems.filter(id => DESK_ITEMS.some(x => x.id === id))
        : ['matcha', 'lamp', 'books'];
      return Object.assign({}, def, parsed, {
        unlockedThemes: unlocked,
        ownedItems: owned,
        placedItems: placed,
        itemPositions: (parsed.itemPositions && typeof parsed.itemPositions === 'object') ? parsed.itemPositions : {},
        dailyGoals: Array.isArray(parsed.dailyGoals) ? parsed.dailyGoals : def.dailyGoals,
        savedSlots: Array.isArray(parsed.savedSlots) && parsed.savedSlots.length === 3 ? parsed.savedSlots : [null, null, null]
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

  function getPetObj(id) {
    return PET_COMPANIONS.find(p => p.id === id) || PET_COMPANIONS[0];
  }

  function getLiveStreak() {
    try {
      if (window.appState && typeof window.appState.streak === 'number') return window.appState.streak;
    } catch (_) {}
    return 1;
  }

  function getStreakPlantObj(st) {
    if (st && st.plantPreviewStage >= 1 && st.plantPreviewStage <= 3) {
      return STREAK_PLANT_STAGES[st.plantPreviewStage - 1];
    }
    const streak = getLiveStreak();
    if (streak >= 7) return STREAK_PLANT_STAGES[2];
    if (streak >= 3) return STREAK_PLANT_STAGES[1];
    return STREAK_PLANT_STAGES[0];
  }

  function getItemPos(st, item) {
    const custom = st && st.itemPositions && st.itemPositions[item.id];
    if (custom && typeof custom.x === 'number' && typeof custom.y === 'number') {
      return { x: custom.x, y: custom.y };
    }
    return { x: item.x, y: item.y };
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
    lamp: '🛋️ Đã bật/tắt ánh đèn gốm vàng ấm trên bàn học!',
    books: '📚 Chồng sách Cambridge IELTS sẵn sàng cho buổi luyện đề!',
    espresso: '☕ Hương Espresso Crema đậm đà đánh thức sự tỉnh táo!',
    planner: '📔 Sổ Planner đã đánh dấu mục tiêu Band 7.5+ hôm nay!',
    clock: '🕰️ Đồng hồ cổ điển tích tắc đều nhịp — tập trung tuyệt đối!',
    candle: '🕯️ Nến Trà Trắng tỏa hương dịu nhẹ giúp đầu óc thư thái.',
    vinyl: '💿 Đĩa than Lo-fi quay đều — không gian học tập chuẩn chill!',
    headphones: '🎧 Tai nghe Focus chống ồn — sẵn sàng luyện Listening 9.0!',
    snowglobe: '🔮 Quả cầu tuyết lấp lánh rơi nhẹ đầy cảm hứng!',
    galaxy: '🌌 Đèn cầu Thiên Hà chiếu ánh sao dịu mắt!',
    trophy: '🏆 Cúp Band 8.5+ tỏa sáng nhắc nhở mục tiêu phía trước!'
  };

  function getDeskArtPath(themeId) {
    const th = getThemeObj(themeId);
    return (th && th.artImg) || './assets/art/desk/desk_matcha.webp';
  }

  function renderDeskHighArtHtml(state, isMini, opts) {
    const st = state || loadState();
    const th = getThemeObj(st.theme);
    const options = opts || {};
    const lighting = st.lighting || 'day';
    const petObj = getPetObj(st.pet);
    const plantObj = getStreakPlantObj(st);
    const petPos = st.petPos || { x: 74, y: 80 };
    const plantPos = st.plantPos || { x: 14, y: 74 };

    const placedObjs = (st.placedItems || []).map(id => DESK_ITEMS.find(x => x.id === id)).filter(Boolean);
    const lampItem = placedObjs.find(x => x.id === 'lamp' || x.id === 'galaxy');
    const lampPos = lampItem ? getItemPos(st, lampItem) : { x: 82, y: 58 };
    const hasLampGlow = Boolean(st.lampOn && (placedObjs.some(x => x.id === 'lamp' || x.id === 'candle' || x.id === 'galaxy')));

    const spritesHtml = isMini ? '' : (
      '<div class="v119-sprites-layer">' +
        placedObjs.map(it => {
          const pos = getItemPos(st, it);
          const litCls = (st.lampOn && (it.id === 'lamp' || it.id === 'candle' || it.id === 'galaxy')) ? ' is-lit' : '';
          const studioAudioLive = window.IeltsFocusStudioV123 && typeof window.IeltsFocusStudioV123.isPlaying === 'function' && window.IeltsFocusStudioV123.isPlaying();
          const spinCls = ((st.vinylOn || studioAudioLive) && it.id === 'vinyl') ? ' is-spinning' : '';
          return (
            `<div class="v119-desk-sprite${litCls}${spinCls}" data-sprite-kind="item" data-sprite-id="${it.id}" ` +
              `style="left:${pos.x}%;top:${pos.y}%;--sp-size:${it.size || 14}%;" title="${escapeHtml(it.name)} (Kéo để di chuyển · Chạm để tương tác)">` +
              `<img src="${it.img}" alt="${escapeHtml(it.name)}" draggable="false" />` +
              `<span class="v119-sprite-tag">${it.emoji} ${escapeHtml(it.name)}</span>` +
            '</div>'
          );
        }).join('') +
        (st.plantVisible !== false ? (
          `<div class="v119-desk-sprite v119-plant-sprite" data-sprite-kind="plant" data-sprite-id="streak_plant" data-stage="${plantObj.stage}" ` +
            `style="left:${plantPos.x}%;top:${plantPos.y}%;" title="${escapeHtml(plantObj.name)} — ${escapeHtml(plantObj.desc)}">` +
            `<img src="${plantObj.img}" alt="${escapeHtml(plantObj.name)}" draggable="false" />` +
            `<span class="v119-sprite-tag">${plantObj.emoji} Cấp ${plantObj.stage}: ${escapeHtml(plantObj.name)}</span>` +
          '</div>'
        ) : '') +
        (petObj && petObj.id !== 'none' ? (
          (() => {
            const petLvl = getPetLevelInfo(st.petXp);
            const petAcc = getActivePetAccessory(st);
            const pomoLive = window.IeltsPomodoroProV124 && window.IeltsPomodoroProV124.getState ? window.IeltsPomodoroProV124.getState() : null;
            const liveMood = options.petMood || (pomoLive && pomoLive.running ? 'study' : 'idle');
            return (
              `<div class="v119-desk-sprite v119-pet-sprite" data-sprite-kind="pet" data-sprite-id="${petObj.id}" data-mood="${liveMood}" ` +
                `style="left:${petPos.x}%;top:${petPos.y}%;" title="${escapeHtml(petObj.name)} Lv.${petLvl.level} (Chạm để vuốt ve · Kéo để đặt lại)">` +
                (petAcc && petAcc.id !== 'none' ? `<span class="v127-pet-acc" aria-hidden="true">${petAcc.emoji}</span>` : '') +
                `<img src="${petObj.img}" alt="${escapeHtml(petObj.name)}" draggable="false" />` +
                `<span class="v119-sprite-tag">${petObj.emoji} ${escapeHtml(petObj.name)} · Lv.${petLvl.level}</span>` +
              '</div>'
            );
          })()
        ) : '') +
      '</div>'
    );

    const topBarHtml = isMini ? `<div class="v114-desk-art-badge">${th.emoji} ${escapeHtml(th.name)} · 2K</div>` : (
      '<div class="v119-stage-top-bar">' +
        `<div class="v114-desk-art-badge" style="position:static;">${th.emoji} ${escapeHtml(th.name)} · 2K</div>` +
        '<div class="v119-stage-pill-group" role="group" aria-label="Ánh sáng phòng">' +
          LIGHTING_MODES.map(lm =>
            `<button type="button" class="v119-mini-pill${lighting === lm.id ? ' is-active' : ''}" data-dd-light="${lm.id}">${lm.label}</button>`
          ).join('') +
        '</div>' +
      '</div>' +
      ((st.showStickyOnDesk !== false && st.stickyNote)
        ? `<div class="v127-desk-sticky" title="Bấm vào Sổ Planner hoặc tab Sổ tay để chỉnh sửa"><span class="v127-sticky-pin">📌</span><span>${escapeHtml(st.stickyNote)}</span></div>`
        : '') +
      (() => {
        const ps = window.IeltsPomodoroProV124 && window.IeltsPomodoroProV124.getState ? window.IeltsPomodoroProV124.getState() : null;
        if (!ps) return '';
        const mm = String(Math.floor((ps.remainingSec || 0) / 60)).padStart(2, '0');
        const ss = String((ps.remainingSec || 0) % 60).padStart(2, '0');
        return `<button type="button" class="v127-stage-pomo-pill${ps.running ? ' is-running' : ''}" data-dd-live-pomo="1" title="Bấm để Chạy / Tạm dừng Pomodoro Pro">${ps.running ? '⏸' : '⏱'} ${mm}:${ss}</button>`;
      })() +
      '<div class="v119-drag-hint">✋ Kéo thả tự do · Chạm Đồng hồ / Đĩa than / Sổ tay / Sách để dùng thật</div>'
    );

    return (
      `<div class="v114-desk-art-stage v119-desk-stage ${isMini ? 'is-mini' : ''} ${hasLampGlow ? 'has-lamp-on' : ''}" ` +
        `data-fx-mode="${th.fxMode || 'matcha'}" data-lighting="${lighting}" ` +
        `style="--lamp-x:${lampPos.x}%;--lamp-y:${lampPos.y}%;">` +
        `<img class="v114-desk-art-bg" src="${th.artImg || './assets/art/desk/desk_matcha.webp'}" alt="${escapeHtml(th.name)}" loading="eager" decoding="async" />` +
        '<div class="v119-lighting-wash" aria-hidden="true"></div>' +
        '<div class="v119-lamp-cone" aria-hidden="true"></div>' +
        '<canvas class="v114-living-canvas" aria-hidden="true"></canvas>' +
        '<div class="v114-desk-art-vignette" aria-hidden="true"></div>' +
        spritesHtml +
        topBarHtml +
      '</div>'
    );
  }

  function attachLivingDeskFx(stageEl, fxMode, onStateChange) {
    if (!stageEl || typeof window === 'undefined') return () => {};
    const canvas = stageEl.querySelector('.v114-living-canvas');
    let alive = true;
    let rafId = null;

    // 1. Subtle pointer/touch parallax on 2K backdrop
    const applyTilt = (cx, cy) => {
      const r = stageEl.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const nx = Math.max(-0.5, Math.min(0.5, (cx - r.left) / r.width - 0.5));
      const ny = Math.max(-0.5, Math.min(0.5, (cy - r.top) / r.height - 0.5));
      stageEl.style.setProperty('--dpx', (nx * 14).toFixed(1) + 'px');
      stageEl.style.setProperty('--dpy', (ny * 9).toFixed(1) + 'px');
    };
    const onPtr = (e) => applyTilt(e.clientX, e.clientY);
    const onTch = (e) => { const t = e.touches && e.touches[0]; if (t) applyTilt(t.clientX, t.clientY); };
    const onReset = () => { stageEl.style.setProperty('--dpx', '0px'); stageEl.style.setProperty('--dpy', '0px'); };
    stageEl.addEventListener('pointermove', onPtr);
    stageEl.addEventListener('pointerleave', onReset);
    stageEl.addEventListener('touchmove', onTch, { passive: true });
    stageEl.addEventListener('touchend', onReset, { passive: true });

    // 2. Pointer Drag & Drop + Interactive Click on Sprites (Items, Pet, Plant)
    let activeDrag = null;
    const onSpriteDown = (e) => {
      const sp = e.target && e.target.closest ? e.target.closest('.v119-desk-sprite') : null;
      if (!sp || !stageEl.contains(sp)) return;
      e.preventDefault();
      e.stopPropagation();
      const rect = stageEl.getBoundingClientRect();
      activeDrag = {
        el: sp,
        kind: sp.getAttribute('data-sprite-kind'),
        id: sp.getAttribute('data-sprite-id'),
        startX: e.clientX,
        startY: e.clientY,
        moved: false,
        rect
      };
      sp.classList.add('is-dragging');
      try { if (sp.setPointerCapture) sp.setPointerCapture(e.pointerId); } catch (_) {}
    };

    const onSpriteMove = (e) => {
      if (!activeDrag) return;
      const dx = e.clientX - activeDrag.startX;
      const dy = e.clientY - activeDrag.startY;
      if (Math.hypot(dx, dy) > 5) activeDrag.moved = true;
      if (!activeDrag.moved) return;
      const r = activeDrag.rect;
      const pctX = Math.max(6, Math.min(94, ((e.clientX - r.left) / r.width) * 100));
      const pctY = Math.max(24, Math.min(90, ((e.clientY - r.top) / r.height) * 100));
      activeDrag.el.style.left = pctX.toFixed(1) + '%';
      activeDrag.el.style.top = pctY.toFixed(1) + '%';
      activeDrag.lastX = Number(pctX.toFixed(1));
      activeDrag.lastY = Number(pctY.toFixed(1));
      if (activeDrag.id === 'lamp' || activeDrag.id === 'galaxy') {
        stageEl.style.setProperty('--lamp-x', activeDrag.lastX + '%');
        stageEl.style.setProperty('--lamp-y', activeDrag.lastY + '%');
      }
    };

    const showPetBubble = (petEl, text) => {
      const old = petEl.querySelector('.v119-pet-bubble');
      if (old) old.remove();
      const b = document.createElement('div');
      b.className = 'v119-pet-bubble';
      b.textContent = text;
      petEl.appendChild(b);
      setTimeout(() => { if (b.isConnected) b.remove(); }, 2800);
    };

    const onSpriteUp = () => {
      if (!activeDrag) return;
      const d = activeDrag;
      activeDrag = null;
      d.el.classList.remove('is-dragging');
      const st = loadState();

      if (d.moved && typeof d.lastX === 'number' && typeof d.lastY === 'number') {
        if (d.kind === 'item') {
          st.itemPositions = st.itemPositions || {};
          st.itemPositions[d.id] = { x: d.lastX, y: d.lastY };
        } else if (d.kind === 'pet') {
          st.petPos = { x: d.lastX, y: d.lastY };
        } else if (d.kind === 'plant') {
          st.plantPos = { x: d.lastX, y: d.lastY };
        }
        saveState(st);
        return;
      }

      // Short tap -> Interactive micro-reaction!
      d.el.classList.remove('is-pop');
      void d.el.offsetWidth;
      d.el.classList.add('is-pop');

      if (d.kind === 'pet') {
        const pet = getPetObj(d.id);
        d.el.setAttribute('data-mood', 'happy');
        const q = pet.quotes[Math.floor(Math.random() * pet.quotes.length)] || '❤️';
        showPetBubble(d.el, q);
        const now = Date.now();
        const prevLvl = getPetLevelInfo(st.petXp).level;
        if (!st.lastPetBonusAt || (now - st.lastPetBonusAt) > 60000) {
          st.coins = (st.coins || 0) + 2;
          st.petXp = (st.petXp || 0) + 5;
          st.lastPetBonusAt = now;
          saveState(st);
          const nextLvl = getPetLevelInfo(st.petXp).level;
          const lvlMsg = nextLvl > prevLvl ? ` 🎉 LÊN CẤP Lv.${nextLvl}!` : '';
          safeToast(`${pet.emoji} ${pet.name} vui lắm! (+2 🪙 · +5 Thân thiết${lvlMsg})`, 'success');
          if (typeof onStateChange === 'function') onStateChange('pet');
        }
        setTimeout(() => { if (d.el.isConnected) d.el.setAttribute('data-mood', 'idle'); }, 1500);
      } else if (d.kind === 'plant') {
        const plant = getStreakPlantObj(st);
        const streak = getLiveStreak();
        safeToast(`${plant.emoji} ${plant.name} (Streak hiện tại: ${streak} ngày) — ${plant.desc}`, 'info');
      } else if (d.kind === 'item') {
        if (d.id === 'lamp' || d.id === 'galaxy' || d.id === 'candle') {
          st.lampOn = !st.lampOn;
          saveState(st);
          stageEl.classList.toggle('has-lamp-on', st.lampOn);
          stageEl.querySelectorAll('[data-sprite-id="lamp"], [data-sprite-id="galaxy"], [data-sprite-id="candle"]').forEach(el => {
            el.classList.toggle('is-lit', st.lampOn);
          });
          safeToast(st.lampOn ? '💡 Đã bật ánh đèn ấm cho bàn học!' : '🌙 Đã tắt đèn bàn — dịu mắt hơn!', 'info');
        } else if (d.id === 'vinyl' || d.id === 'headphones') {
          if (window.IeltsFocusStudioV123 && typeof window.IeltsFocusStudioV123.toggleQuickPlayPause === 'function') {
            window.IeltsFocusStudioV123.toggleQuickPlayPause();
            const nowPlaying = window.IeltsFocusStudioV123.isPlaying();
            st.vinylOn = nowPlaying;
            saveState(st);
            stageEl.querySelectorAll('[data-sprite-id="vinyl"]').forEach(el => el.classList.toggle('is-spinning', nowPlaying));
            safeToast(nowPlaying ? '💿 Đang phát nhạc nền Focus Audio Studio!' : '⏸ Đã tạm dừng nhạc nền Focus.', 'success');
          } else {
            st.vinylOn = !st.vinylOn;
            saveState(st);
            d.el.classList.toggle('is-spinning', st.vinylOn);
            safeToast(DESK_PROP_REACTIONS[d.id] || '💿 Nhịp Lo-fi tập trung!', 'info');
          }
        } else if (d.id === 'clock') {
          if (window.IeltsPomodoroProV124 && typeof window.IeltsPomodoroProV124.toggle === 'function') {
            window.IeltsPomodoroProV124.toggle();
            const ps = window.IeltsPomodoroProV124.getState();
            safeToast(ps.running ? '⏱ Đã bật đồng hồ Pomodoro Pro!' : '⏸ Đã tạm dừng Pomodoro Pro.', 'success');
            if (typeof onStateChange === 'function') onStateChange('pomo');
          } else {
            safeToast(DESK_PROP_REACTIONS[d.id] || '🕰️ Đã sẵn sàng phiên 25 phút!', 'info');
          }
        } else if (d.id === 'planner') {
          if (typeof onStateChange === 'function') {
            onStateChange('open-notes');
          } else {
            safeToast(`📌 Ghi chú bàn: ${st.stickyNote || 'Chưa có ghi chú'}`, 'info');
          }
        } else if (d.id === 'books') {
          const sample = CHALLENGES[Math.floor(Math.random() * CHALLENGES.length)];
          safeToast(sample ? `📚 Band 8 Spark: ${sample.explain}` : (DESK_PROP_REACTIONS.books || '📚 Sẵn sàng ôn IELTS!'), 'info');
        } else {
          safeToast(DESK_PROP_REACTIONS[d.id] || '✨ Góc học tập thêm sống động!', 'info');
        }
      }
    };

    stageEl.addEventListener('pointerdown', onSpriteDown);
    window.addEventListener('pointermove', onSpriteMove);
    window.addEventListener('pointerup', onSpriteUp);

    // 3. Ambient Particle Canvas (rain, snow, sakura, matcha dust)
    if (canvas && canvas.getContext) {
      const ctx = canvas.getContext('2d');
      const resize = () => {
        const r = stageEl.getBoundingClientRect();
        const w = Math.max(240, Math.round(r.width || 560));
        const h = Math.max(135, Math.round(r.height || 315));
        if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      };
      resize();
      const mode = fxMode || stageEl.getAttribute('data-fx-mode') || 'matcha';
      const count = (mode === 'rain' || mode === 'autumn_rain') ? 54 : (mode === 'snow' ? 42 : (mode === 'sakura' ? 24 : 26));
      const parts = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: mode === 'sakura' ? (0.4 + Math.random() * 0.7) : (mode === 'snow' ? ((Math.random() - 0.5) * 0.6) : (mode.includes('rain') ? -1.1 : (Math.random() - 0.5) * 0.35)),
        vy: mode.includes('rain') ? (6.2 + Math.random() * 4.8) : (mode === 'snow' ? (0.7 + Math.random() * 1.1) : (mode === 'sakura' ? (0.6 + Math.random() * 0.8) : (-0.25 - Math.random() * 0.4))),
        r: mode === 'sakura' ? (3 + Math.random() * 3.5) : (mode === 'snow' ? (1.6 + Math.random() * 2.8) : (1.2 + Math.random() * 2.2)),
        a: 0.32 + Math.random() * 0.52,
        rot: Math.random() * Math.PI * 2,
        len: 13 + Math.random() * 15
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
          if (p.x > w + 14) { p.x = -10; }
          if (p.x < -14) { p.x = w + 10; }

          ctx.save();
          ctx.globalAlpha = p.a;
          if (mode === 'rain' || mode === 'autumn_rain') {
            ctx.strokeStyle = mode === 'autumn_rain' ? 'rgba(253, 224, 171, 0.58)' : 'rgba(186, 230, 253, 0.62)';
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p.x + p.vx * 2.2, p.y + p.len);
            ctx.stroke();
          } else if (mode === 'snow') {
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();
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
      stageEl.removeEventListener('pointerdown', onSpriteDown);
      window.removeEventListener('pointermove', onSpriteMove);
      window.removeEventListener('pointerup', onSpriteUp);
    };
  }

  function loadImgAsync(src) {
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  async function exportDeskWallpaper(aspect) {
    if (typeof document === 'undefined') return;
    const isStory = aspect === '9:16';
    const W = isStory ? 1080 : 1920;
    const H = isStory ? 1920 : 1080;
    const st = loadState();
    const th = getThemeObj(st.theme);
    const petObj = getPetObj(st.pet);
    const plantObj = getStreakPlantObj(st);

    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    safeToast(`📸 Đang kết xuất ảnh ${isStory ? 'Story 9:16' : 'Wallpaper 2K (1920×1080)'}...`, 'info');
    const bgImg = await loadImgAsync(th.artImg);
    if (bgImg) {
      const scale = Math.max(W / bgImg.width, H / bgImg.height);
      const dw = bgImg.width * scale;
      const dh = bgImg.height * scale;
      ctx.save();
      if (st.lighting === 'sunset') ctx.filter = 'brightness(0.95) saturate(1.22) sepia(0.2)';
      else if (st.lighting === 'night') ctx.filter = 'brightness(0.58) contrast(1.12)';
      ctx.drawImage(bgImg, (W - dw) / 2, (H - dh) / 2, dw, dh);
      ctx.restore();
    } else {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, W, H);
    }

    // Draw placed sprites + plant + pet at their exact positions
    const drawList = [];
    (st.placedItems || []).forEach(id => {
      const it = DESK_ITEMS.find(x => x.id === id);
      if (it) {
        const p = getItemPos(st, it);
        drawList.push({ src: it.img, x: p.x, y: p.y, frac: (it.size || 14) / 100 });
      }
    });
    if (st.plantVisible !== false) {
      const pp = st.plantPos || { x: 14, y: 74 };
      drawList.push({ src: plantObj.img, x: pp.x, y: pp.y, frac: 0.17 });
    }
    if (petObj && petObj.id !== 'none') {
      const cp = st.petPos || { x: 74, y: 80 };
      drawList.push({ src: petObj.img, x: cp.x, y: cp.y, frac: 0.19 });
    }

    for (const entry of drawList) {
      const im = await loadImgAsync(entry.src);
      if (!im) continue;
      const targetW = Math.round((isStory ? W * 1.15 : W) * entry.frac);
      const targetH = Math.round((im.height / im.width) * targetW);
      const cx = (entry.x / 100) * W;
      const cy = (entry.y / 100) * H;
      ctx.save();
      ctx.shadowColor = 'rgba(15, 23, 42, 0.45)';
      ctx.shadowBlur = 24;
      ctx.shadowOffsetY = 12;
      ctx.drawImage(im, cx - targetW / 2, cy - targetH / 2, targetW, targetH);
      ctx.restore();
    }

    // Watermark badge
    ctx.save();
    ctx.fillStyle = 'rgba(15, 23, 42, 0.62)';
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(42, H - 96, 480, 56, 28);
    else ctx.rect(42, H - 96, 480, 56);
    ctx.fill();
    ctx.fillStyle = '#f8fafc';
    ctx.font = '700 22px system-ui, -apple-system, sans-serif';
    ctx.fillText(`IELTS Mastery Studio · ${th.name} 2K`, 68, H - 60);
    ctx.restore();

    const filename = `ielts-dream-desk-${th.id}-${isStory ? 'story-9x16' : 'wallpaper-2k'}.png`;
    const modalTitle = isStory ? `📱 Dream Desk Story 9:16 · ${th.name}` : `📸 Dream Desk Wallpaper 2K · ${th.name}`;
    try {
      const blob = await new Promise(resolve => {
        try {
          if (typeof canvas.toBlob === 'function') { canvas.toBlob(b => resolve(b || null), 'image/png'); return; }
        } catch (_) {}
        resolve(null);
      });
      let fallbackUrl = null;
      if (!blob) { try { fallbackUrl = canvas.toDataURL('image/png'); } catch (_) {} }
      if (window.IeltsBossAAA_V120 && typeof window.IeltsBossAAA_V120.openPosterPreviewModal === 'function') {
        const preview = window.IeltsBossAAA_V120.openPosterPreviewModal(modalTitle, filename, `Góc học IELTS Dream Desk (${th.name})!`);
        preview.setReady(blob, fallbackUrl);
        return;
      }
      const dlUrl = blob ? URL.createObjectURL(blob) : fallbackUrl;
      if (!dlUrl) throw new Error('No image URL');
      const a = document.createElement('a');
      a.href = dlUrl;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      safeToast(`✅ Đã tải xuống ${isStory ? 'Story 9:16' : 'Wallpaper 2K'}!`, 'success');
    } catch (_) {
      safeToast('Không thể xuất ảnh trên trình duyệt này.', 'warning');
    }
  }

  function openZenWallpaperMode() {
    if (typeof document === 'undefined') return;
    const existing = document.getElementById('v119ZenOverlay');
    if (existing) existing.remove();

    const hasPomoPro = Boolean(window.IeltsPomodoroProV124 && typeof window.IeltsPomodoroProV124.getState === 'function');
    let secondsLeft = hasPomoPro ? window.IeltsPomodoroProV124.getState().remainingSec : (25 * 60);
    let running = hasPomoPro ? window.IeltsPomodoroProV124.getState().running : false;
    let timerId = null;
    let detachZenFx = null;

    const overlay = document.createElement('div');
    overlay.id = 'v119ZenOverlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-label', 'Dream Desk Fullscreen Zen Mode');
    document.documentElement.classList.add('v124-zen-lock');

    const formatClock = (s) => {
      const m = Math.floor(Math.max(0, s) / 60);
      const r = Math.max(0, s) % 60;
      return String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
    };

    const syncZenClock = () => {
      if (hasPomoPro) {
        const ps = window.IeltsPomodoroProV124.getState();
        secondsLeft = ps.remainingSec;
        running = ps.running;
      }
      const clockEl = overlay.querySelector('#v119ZenClock');
      const toggleBtn = overlay.querySelector('#v119ZenToggleBtn');
      const musicBtn = overlay.querySelector('#v127ZenMusicBtn');
      if (clockEl) clockEl.textContent = formatClock(secondsLeft);
      if (toggleBtn) toggleBtn.textContent = running ? '⏸ Tạm dừng' : '▶ Pomodoro';
      if (musicBtn && window.IeltsFocusStudioV123 && typeof window.IeltsFocusStudioV123.isPlaying === 'function') {
        const playing = window.IeltsFocusStudioV123.isPlaying();
        musicBtn.textContent = playing ? '🎧 Đang phát' : '🎧 Bật nhạc';
      }
    };

    const cleanup = () => {
      if (timerId) { clearInterval(timerId); timerId = null; }
      if (typeof detachZenFx === 'function') { try { detachZenFx(); } catch (_) {} detachZenFx = null; }
      document.removeEventListener('keydown', onEsc);
      document.documentElement.classList.remove('v124-zen-lock');
      overlay.remove();
    };
    const onEsc = (e) => { if (e.key === 'Escape') cleanup(); };
    document.addEventListener('keydown', onEsc);
    if (hasPomoPro) {
      timerId = setInterval(syncZenClock, 500);
    }

    const renderZen = () => {
      if (typeof detachZenFx === 'function') { try { detachZenFx(); } catch (_) {} detachZenFx = null; }
      const st = loadState();
      const th = getThemeObj(st.theme);
      const isMusicOn = window.IeltsFocusStudioV123 && typeof window.IeltsFocusStudioV123.isPlaying === 'function' && window.IeltsFocusStudioV123.isPlaying();
      overlay.innerHTML =
        renderDeskHighArtHtml(st, false, { petMood: running ? 'study' : 'idle' }) +
        '<div class="v119-zen-hud-bottom">' +
          `<span class="v119-zen-timer" id="v119ZenClock">${formatClock(secondsLeft)}</span>` +
          `<button type="button" class="v119-zen-btn is-primary" id="v119ZenToggleBtn">${running ? '⏸ Tạm dừng' : '▶ Pomodoro'}</button>` +
          '<button type="button" class="v119-zen-btn" id="v119ZenResetBtn">↺ Đặt lại</button>' +
          `<button type="button" class="v119-zen-btn" id="v127ZenMusicBtn">${isMusicOn ? '🎧 Đang phát' : '🎧 Bật nhạc'}</button>` +
          '<button type="button" class="v119-zen-btn" id="v119ZenWeatherBtn">✨ Thời tiết 2K</button>' +
          '<button type="button" class="v119-zen-btn" id="v119ZenExport2kBtn">📸 Wallpaper 2K</button>' +
          '<button type="button" class="v119-zen-btn is-danger" id="v119ZenCloseBtn">✕ Thoát</button>' +
        '</div>';

      const stage = overlay.querySelector('.v119-desk-stage');
      if (stage) detachZenFx = attachLivingDeskFx(stage, th.fxMode);

      overlay.querySelectorAll('[data-dd-light]').forEach(btn => {
        btn.addEventListener('click', () => {
          const cur = loadState();
          cur.lighting = btn.getAttribute('data-dd-light') || 'day';
          saveState(cur);
          renderZen();
        });
      });

      const toggleBtn = overlay.querySelector('#v119ZenToggleBtn');
      const clockEl = overlay.querySelector('#v119ZenClock');
      if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
          if (hasPomoPro && typeof window.IeltsPomodoroProV124.toggle === 'function') {
            window.IeltsPomodoroProV124.toggle();
            syncZenClock();
            const petEl = overlay.querySelector('.v119-pet-sprite');
            if (petEl) petEl.setAttribute('data-mood', running ? 'study' : 'idle');
            return;
          }
          running = !running;
          if (running) {
            toggleBtn.textContent = '⏸ Tạm dừng';
            const petEl = overlay.querySelector('.v119-pet-sprite');
            if (petEl) petEl.setAttribute('data-mood', 'study');
            timerId = setInterval(() => {
              secondsLeft = Math.max(0, secondsLeft - 1);
              if (clockEl) clockEl.textContent = formatClock(secondsLeft);
              if (secondsLeft <= 0) {
                clearInterval(timerId); timerId = null; running = false;
                const cur = loadState();
                cur.coins = (cur.coins || 0) + 30;
                cur.petXp = (cur.petXp || 0) + 25;
                saveState(cur);
                safeToast('🎉 Hoàn thành 25 phút Zen Pomodoro! (+30 🪙 · +25 Thân thiết)', 'success');
                if (toggleBtn) toggleBtn.textContent = '▶ Pomodoro';
              }
            }, 1000);
          } else {
            toggleBtn.textContent = '▶ Pomodoro';
            if (timerId) { clearInterval(timerId); timerId = null; }
          }
        });
      }
      const resetBtn = overlay.querySelector('#v119ZenResetBtn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          if (hasPomoPro && typeof window.IeltsPomodoroProV124.reset === 'function') {
            window.IeltsPomodoroProV124.reset();
            syncZenClock();
            return;
          }
          if (timerId) { clearInterval(timerId); timerId = null; }
          running = false; secondsLeft = 25 * 60;
          if (clockEl) clockEl.textContent = formatClock(secondsLeft);
          if (toggleBtn) toggleBtn.textContent = '▶ Pomodoro';
        });
      }
      const musicBtn = overlay.querySelector('#v127ZenMusicBtn');
      if (musicBtn) {
        musicBtn.addEventListener('click', () => {
          if (window.IeltsFocusStudioV123 && typeof window.IeltsFocusStudioV123.toggleQuickPlayPause === 'function') {
            window.IeltsFocusStudioV123.toggleQuickPlayPause();
            syncZenClock();
          } else {
            syncRoomAudioPreset(th.id, false);
          }
        });
      }
      const weatherBtn = overlay.querySelector('#v119ZenWeatherBtn');
      if (weatherBtn) {
        weatherBtn.addEventListener('click', () => {
          if (window.IeltsAtmosphereV118 && typeof window.IeltsAtmosphereV118.openPicker === 'function') {
            window.IeltsAtmosphereV118.openPicker();
          }
        });
      }
      const expBtn = overlay.querySelector('#v119ZenExport2kBtn');
      if (expBtn) expBtn.addEventListener('click', () => exportDeskWallpaper('16:9'));
      const closeBtn = overlay.querySelector('#v119ZenCloseBtn');
      if (closeBtn) closeBtn.addEventListener('click', cleanup);
    };

    document.body.appendChild(overlay);
    renderZen();
  }

  function openDreamDeskModal() {
    if (typeof document === 'undefined') return;
    if (!window.IeltsGenZEngagementV95 || typeof window.IeltsGenZEngagementV95.openModal !== 'function') return;

    let activeTab = 'studio'; // 'studio' | 'play'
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
      const plantObj = getStreakPlantObj(st);

      let tabContent = '';
      if (activeTab === 'studio') {
        tabContent =
          `<div class="v104-desk-stage v114-desk-stage-hd">${renderDeskHighArtHtml(st, false)}</div>` +
          '<div class="v119-studio-actions-row">' +
            '<button type="button" id="v119OpenZenBtn" class="v95-btn-primary">🖥️ Fullscreen Zen Mode</button>' +
            '<button type="button" id="v127SyncAudioBtn" class="v95-pill-btn">🎵 Nhạc phòng</button>' +
            '<button type="button" id="v119SyncWeatherBtn" class="v95-pill-btn">✨ Thời tiết 2K</button>' +
            '<button type="button" id="v127AutoArrangeBtn" class="v95-pill-btn">🪄 Xếp gọn đẹp</button>' +
            '<button type="button" id="v119Export2kBtn" class="v95-pill-btn">📸 Wallpaper 2K</button>' +
            '<button type="button" id="v119ExportStoryBtn" class="v95-pill-btn">📱 Story 9:16</button>' +
            '<button type="button" id="v119ResetPosBtn" class="v95-pill-btn">↺ Đặt lại</button>' +
            `<button type="button" id="v104ToggleFocusBg" class="v95-pill-btn ${st.focusBackdrop ? 'v96-pill-active' : ''}">${st.focusBackdrop ? '✅ Nền Focus' : '🎧 Nền Focus'}</button>` +
          '</div>' +
          (() => {
            const slots = Array.isArray(st.savedSlots) ? st.savedSlots : [null, null, null];
            return (
              '<div class="v127-presets-bar">' +
                '<span class="v127-presets-lbl">💾 Bộ bố cục phòng:</span>' +
                '<div class="v127-slot-group">' +
                  slots.map((sl, idx) => {
                    const label = sl ? `${getThemeObj(sl.theme).emoji} Góc ${idx + 1}` : `＋ Lưu góc ${idx + 1}`;
                    return (
                      '<div class="v127-slot-pill">' +
                        `<button type="button" class="v127-slot-load${sl ? ' has-data' : ''}" data-dd-slot-load="${idx}" title="${sl ? 'Tải bố cục đã lưu' : 'Lưu bố cục hiện tại vào ô này'}">${label}</button>` +
                        (sl ? `<button type="button" class="v127-slot-save" data-dd-slot-save="${idx}" title="Ghi đè bố cục hiện tại">💾</button>` : '') +
                      '</div>'
                    );
                  }).join('') +
                '</div>' +
                `<label class="v127-auto-audio-lbl"><input type="checkbox" id="v127AutoAudioChk" ${st.autoAudioSync ? 'checked' : ''} /><span>Tự đổi nhạc theo phòng</span></label>` +
              '</div>'
            );
          })() +
          '<div class="v119-companion-row">' +
            (() => {
              const pLvl = getPetLevelInfo(st.petXp);
              const curAcc = getActivePetAccessory(st);
              return (
                '<div class="v119-companion-card">' +
                  `<div class="v119-companion-title"><span>🐾 Thú cưng · Lv.${pLvl.level} ${escapeHtml(pLvl.title)}</span><button type="button" id="v127FeedPetBtn" class="v127-feed-btn" title="Cho ăn bánh Matcha (+20 Thân thiết)">🍖 Cho ăn (5🪙)</button></div>` +
                  `<div class="v127-pet-xp-wrap"><div class="v127-pet-xp-bar"><div class="v127-pet-xp-fill" style="width:${pLvl.pct}%"></div></div><small>${pLvl.xp}/${pLvl.nextXp} XP</small></div>` +
                  '<div class="v119-chip-row">' +
                    PET_COMPANIONS.map(p =>
                      `<button type="button" class="v95-pill-btn ${st.pet === p.id ? 'v96-pill-active' : ''}" data-dd-pet="${p.id}">${p.emoji} ${escapeHtml(p.name)}</button>`
                    ).join('') +
                  '</div>' +
                  '<div class="v127-acc-row">' +
                    PET_ACCESSORIES.map(a => {
                      const unlocked = pLvl.level >= a.minLevel;
                      const active = curAcc.id === a.id;
                      return `<button type="button" class="v127-acc-chip${active ? ' is-active' : ''}${unlocked ? '' : ' is-locked'}" data-dd-pet-acc="${a.id}" title="${unlocked ? a.name : 'Mở khóa ở Lv.' + a.minLevel}">${a.emoji} ${a.name}${unlocked ? '' : ' 🔒Lv.' + a.minLevel}</button>`;
                    }).join('') +
                  '</div>' +
                '</div>'
              );
            })() +
            '<div class="v119-companion-card">' +
              `<div class="v119-companion-title"><span>${plantObj.emoji} Cây Streak: ${escapeHtml(plantObj.name)}</span><small style="opacity:0.75;">Streak ${getLiveStreak()}d</small></div>` +
              '<div class="v119-chip-row">' +
                `<button type="button" class="v95-pill-btn ${!st.plantPreviewStage ? 'v96-pill-active' : ''}" data-dd-plant-stage="0">⚡ Auto</button>` +
                STREAK_PLANT_STAGES.map(ps =>
                  `<button type="button" class="v95-pill-btn ${st.plantPreviewStage === ps.stage ? 'v96-pill-active' : ''}" data-dd-plant-stage="${ps.stage}">${ps.emoji} Cấp ${ps.stage}</button>`
                ).join('') +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="v104-studio-sec-title">🎨 6 Phòng Học 2K Flagship</div>' +
          '<div class="v104-theme-chips">' +
            STUDIO_THEMES.map(t => {
              const owned = st.unlockedThemes.includes(t.id);
              const act = st.theme === t.id;
              return `<button type="button" class="v95-pill-btn ${act ? 'v96-pill-active' : ''}" data-dd-theme="${t.id}">${t.emoji} ${t.name}${owned ? '' : ' · 🪙' + t.cost}</button>`;
            }).join('') +
          '</div>' +
          '<div class="v104-studio-sec-title">🪴 12 Đồ Decor High-Art (Chạm để đặt / cất · Kéo tự do trên bàn)</div>' +
          '<div class="v104-item-grid">' +
            DESK_ITEMS.map(it => {
              const owned = st.ownedItems.includes(it.id);
              const placed = st.placedItems.includes(it.id);
              return (
                `<button type="button" class="v104-item-card ${owned ? (placed ? 'is-placed' : 'is-owned') : 'is-locked'}" data-dd-item="${it.id}">` +
                  `<img class="v119-item-thumb" src="${it.img}" alt="${escapeHtml(it.name)}" loading="lazy" />` +
                  `<span class="v104-item-info"><strong>${escapeHtml(it.name)}</strong><small>${owned ? (placed ? 'Đang bày trên bàn' : 'Đã mua · Chạm để bày') : '🪙 ' + it.cost + ' Coins'}</small></span>` +
                '</button>'
              );
            }).join('') +
          '</div>';
      } else if (activeTab === 'notes') {
        const goals = Array.isArray(st.dailyGoals) ? st.dailyGoals : [];
        const doneCount = goals.filter(g => g && g.done).length;
        const errLogs = (window.appState && Array.isArray(window.appState.errorLog))
          ? window.appState.errorLog.filter(e => e && !e.resolved).slice(0, 4)
          : [];
        tabContent =
          `<div class="v104-desk-stage v114-desk-stage-hd">${renderDeskHighArtHtml(st, false)}</div>` +
          '<div class="v127-notes-grid">' +
            '<div class="v127-note-card">' +
              '<div class="v127-note-head"><span>📌 Ghi chú ghim trên bàn 2K</span>' +
                `<label class="v127-auto-audio-lbl"><input type="checkbox" id="v127ShowStickyChk" ${st.showStickyOnDesk !== false ? 'checked' : ''} /><span>Hiện trên bàn</span></label>` +
              '</div>' +
              `<textarea id="v127StickyInput" class="v127-sticky-textarea" rows="2" maxlength="110" placeholder="VD: Hoàn thành Cam 20 Passage 2 + 20 cụm C1...">${escapeHtml(st.stickyNote || '')}</textarea>` +
              '<div class="v127-note-foot"><small>Tự động lưu & hiển thị trong cả Fullscreen Zen Mode</small><button type="button" id="v127SaveStickyBtn" class="v95-pill-btn v96-pill-active">💾 Lưu ghi chú</button></div>' +
            '</div>' +
            '<div class="v127-note-card">' +
              `<div class="v127-note-head"><span>✅ Checklist học hôm nay (${doneCount}/${goals.length})</span><button type="button" id="v127ClearDoneGoalsBtn" class="v95-pill-btn">🧹 Dọn mục xong</button></div>` +
              '<div class="v127-goal-list">' +
                (goals.length
                  ? goals.map(g =>
                      `<div class="v127-goal-item${g.done ? ' is-done' : ''}">` +
                        `<label class="v127-goal-chk-wrap"><input type="checkbox" data-dd-goal-toggle="${escapeHtml(g.id)}" ${g.done ? 'checked' : ''} /><span>${escapeHtml(g.text)}</span></label>` +
                        `<button type="button" class="v127-goal-del" data-dd-goal-del="${escapeHtml(g.id)}" aria-label="Xoá">✕</button>` +
                      '</div>'
                    ).join('')
                  : '<div class="v127-empty-hint">Chưa có mục tiêu nào — thêm mục tiêu ngắn để nhận +5 Coins khi hoàn thành!</div>') +
              '</div>' +
              '<div class="v127-goal-add-row">' +
                '<input type="text" id="v127NewGoalInput" class="v127-goal-input" maxlength="75" placeholder="Thêm việc cần học (VD: Shadowing Part 2)..." />' +
                '<button type="button" id="v127AddGoalBtn" class="v95-pill-btn v96-pill-active">＋ Thêm</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="v127-err-strip">' +
            '<div class="v127-note-head"><span>🔎 Ôn nhanh từ Sổ lỗi sai của bạn</span><small>Chạm Sách trên bàn để xem thêm mẹo Band 8</small></div>' +
            (errLogs.length
              ? '<div class="v127-err-chips">' + errLogs.map(e => `<div class="v127-err-chip"><strong>${escapeHtml(e.skill || 'IELTS')}</strong>: ${escapeHtml((e.note || e.question || e.item || 'Lỗi cần ôn lại').slice(0, 72))}</div>`).join('') + '</div>'
              : '<div class="v127-empty-hint">🎉 Sổ lỗi sai đang sạch bong! Bạn có thể sang tab 🍵 Thử thách 5 câu để kiếm thêm Matcha Coins.</div>') +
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
            `<button type="button" class="v95-pill-btn ${activeTab === 'notes' ? 'v96-pill-active' : ''}" data-dd-tab="notes">📝 Sổ tay</button>` +
            `<button type="button" class="v95-pill-btn ${activeTab === 'play' ? 'v96-pill-active' : ''}" data-dd-tab="play">🍵 5 câu (+🪙)</button>` +
          '</div>' +
          `<div class="v104-coin-pill">🪙 <strong id="v119CoinVal">${st.coins}</strong> Matcha Coins</div>` +
        '</div>' +
        tabContent;

      stopDeskFx();
      const artStageEl = body.querySelector('.v114-desk-art-stage');
      if (artStageEl) {
        detachDeskFx = attachLivingDeskFx(artStageEl, th.fxMode, (changed) => {
          if (changed === 'coins' || changed === 'pet' || changed === 'pomo') {
            render(body);
          } else if (changed === 'open-notes') {
            activeTab = 'notes';
            render(body);
          }
        });
      }

      body.querySelectorAll('[data-dd-light]').forEach(btn => {
        btn.addEventListener('click', () => {
          const cur = loadState();
          cur.lighting = btn.getAttribute('data-dd-light') || 'day';
          saveState(cur);
          render(body);
        });
      });

      body.querySelectorAll('[data-dd-pet]').forEach(btn => {
        btn.addEventListener('click', () => {
          const cur = loadState();
          cur.pet = btn.getAttribute('data-dd-pet') || 'cat';
          saveState(cur);
          render(body);
        });
      });

      body.querySelectorAll('[data-dd-plant-stage]').forEach(btn => {
        btn.addEventListener('click', () => {
          const cur = loadState();
          cur.plantPreviewStage = Number(btn.getAttribute('data-dd-plant-stage')) || 0;
          saveState(cur);
          render(body);
        });
      });

      const zenBtn = body.querySelector('#v119OpenZenBtn');
      if (zenBtn) zenBtn.addEventListener('click', openZenWallpaperMode);

      const syncWBtn = body.querySelector('#v119SyncWeatherBtn');
      if (syncWBtn) {
        syncWBtn.addEventListener('click', () => {
          if (window.IeltsAtmosphereV118 && typeof window.IeltsAtmosphereV118.setPreset === 'function') {
            const target = th.weatherSync || 'sakura';
            window.IeltsAtmosphereV118.setPreset(target);
            safeToast(`✨ Đã đồng bộ Thời tiết 2K (${target}) với phòng ${th.name}!`, 'success');
          } else {
            safeToast('Mở nút ✨ Thời tiết trên thanh công cụ để chọn hiệu ứng!', 'info');
          }
        });
      }

      const exp2k = body.querySelector('#v119Export2kBtn');
      if (exp2k) exp2k.addEventListener('click', () => exportDeskWallpaper('16:9'));
      const expStory = body.querySelector('#v119ExportStoryBtn');
      if (expStory) expStory.addEventListener('click', () => exportDeskWallpaper('9:16'));

      const resetPosBtn = body.querySelector('#v119ResetPosBtn');
      if (resetPosBtn) {
        resetPosBtn.addEventListener('click', () => {
          const cur = loadState();
          cur.itemPositions = {};
          cur.petPos = { x: 74, y: 80 };
          cur.plantPos = { x: 14, y: 74 };
          saveState(cur);
          safeToast('↺ Đã đặt lại vị trí gọn gàng cho toàn bộ đồ vật!', 'info');
          render(body);
        });
      }

      // v127.0 Live Pomodoro pill on 2K stage
      const stagePomoBtn = body.querySelector('[data-dd-live-pomo]');
      if (stagePomoBtn) {
        stagePomoBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (window.IeltsPomodoroProV124 && typeof window.IeltsPomodoroProV124.toggle === 'function') {
            window.IeltsPomodoroProV124.toggle();
            render(body);
          }
        });
      }

      // v127.0 Sync Room Audio + Auto Audio Sync toggle
      const syncAudioBtn = body.querySelector('#v127SyncAudioBtn');
      if (syncAudioBtn) syncAudioBtn.addEventListener('click', () => syncRoomAudioPreset(th.id, false));
      const autoAudioChk = body.querySelector('#v127AutoAudioChk');
      if (autoAudioChk) {
        autoAudioChk.addEventListener('change', (e) => {
          const cur = loadState();
          cur.autoAudioSync = Boolean(e.target.checked);
          saveState(cur);
          if (cur.autoAudioSync) syncRoomAudioPreset(cur.theme, false);
        });
      }

      // v127.0 Auto-Arrange placed items in a balanced aesthetic arc
      const autoArrBtn = body.querySelector('#v127AutoArrangeBtn');
      if (autoArrBtn) {
        autoArrBtn.addEventListener('click', () => {
          const cur = loadState();
          const placed = cur.placedItems || [];
          const n = placed.length;
          cur.itemPositions = {};
          placed.forEach((id, i) => {
            const frac = n <= 1 ? 0.5 : i / (n - 1);
            const x = Math.round(18 + frac * 64);
            const y = Math.round(76 - Math.sin(frac * Math.PI) * 14);
            cur.itemPositions[id] = { x, y };
          });
          cur.plantPos = { x: 12, y: 72 };
          cur.petPos = { x: 84, y: 80 };
          saveState(cur);
          safeToast('🪄 Đã tự động xếp gọn bàn học cân đối!', 'success');
          render(body);
        });
      }

      // v127.0 3-Slot Layout Presets (Save / Load)
      const saveToSlot = (slotIdx) => {
        const cur = loadState();
        const slots = Array.isArray(cur.savedSlots) ? cur.savedSlots.slice(0, 3) : [null, null, null];
        while (slots.length < 3) slots.push(null);
        slots[slotIdx] = {
          theme: cur.theme,
          lighting: cur.lighting,
          placedItems: (cur.placedItems || []).slice(),
          itemPositions: Object.assign({}, cur.itemPositions || {}),
          pet: cur.pet,
          petPos: Object.assign({}, cur.petPos || { x: 74, y: 80 }),
          plantPos: Object.assign({}, cur.plantPos || { x: 14, y: 74 }),
          stickyNote: cur.stickyNote || ''
        };
        cur.savedSlots = slots;
        saveState(cur);
        safeToast(`💾 Đã lưu bố cục hiện tại vào Góc ${slotIdx + 1}!`, 'success');
        render(body);
      };
      body.querySelectorAll('[data-dd-slot-save]').forEach(btn => {
        btn.addEventListener('click', () => saveToSlot(Number(btn.getAttribute('data-dd-slot-save'))));
      });
      body.querySelectorAll('[data-dd-slot-load]').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.getAttribute('data-dd-slot-load'));
          const cur = loadState();
          const sl = cur.savedSlots && cur.savedSlots[idx];
          if (!sl) { saveToSlot(idx); return; }
          cur.theme = sl.theme || cur.theme;
          cur.lighting = sl.lighting || cur.lighting;
          cur.placedItems = Array.isArray(sl.placedItems) ? sl.placedItems.filter(id => cur.ownedItems.includes(id)) : cur.placedItems;
          cur.itemPositions = Object.assign({}, sl.itemPositions || {});
          cur.pet = sl.pet || cur.pet;
          cur.petPos = sl.petPos || cur.petPos;
          cur.plantPos = sl.plantPos || cur.plantPos;
          if (typeof sl.stickyNote === 'string') cur.stickyNote = sl.stickyNote;
          saveState(cur);
          if (cur.autoAudioSync) syncRoomAudioPreset(cur.theme, true);
          safeToast(`✨ Đã chuyển sang bố cục Góc ${idx + 1}!`, 'success');
          render(body);
        });
      });

      // v127.0 Feed Pet (+20 Affinity XP for 5 Coins) & Accessory Selector
      const feedBtn = body.querySelector('#v127FeedPetBtn');
      if (feedBtn) {
        feedBtn.addEventListener('click', () => {
          const cur = loadState();
          if ((cur.coins || 0) < 5) {
            safeToast('Cần 5 Matcha Coins để mua bánh thưởng cho thú cưng!', 'warning');
            return;
          }
          const prevLvl = getPetLevelInfo(cur.petXp).level;
          cur.coins -= 5;
          cur.petXp = (cur.petXp || 0) + 20;
          cur.lastFeedAt = Date.now();
          saveState(cur);
          const nextLvl = getPetLevelInfo(cur.petXp).level;
          const pet = getPetObj(cur.pet);
          safeToast(`${pet.emoji} ${pet.name} măm ngon lành! (+20 Thân thiết${nextLvl > prevLvl ? ' · 🎉 Lên Lv.' + nextLvl + '!' : ''})`, 'success');
          render(body);
        });
      }
      body.querySelectorAll('[data-dd-pet-acc]').forEach(btn => {
        btn.addEventListener('click', () => {
          const aid = btn.getAttribute('data-dd-pet-acc');
          const acc = PET_ACCESSORIES.find(a => a.id === aid);
          const cur = loadState();
          const lvl = getPetLevelInfo(cur.petXp).level;
          if (!acc) return;
          if (lvl < acc.minLevel) {
            safeToast(`Cần Thú cưng đạt Lv.${acc.minLevel} để mở khóa ${acc.emoji} ${acc.name}!`, 'warning');
            return;
          }
          cur.petAccessory = acc.id;
          saveState(cur);
          render(body);
        });
      });

      // v127.0 Sticky Note & Daily Study Checklist handlers
      const saveStickyBtn = body.querySelector('#v127SaveStickyBtn');
      const stickyInp = body.querySelector('#v127StickyInput');
      const showStickyChk = body.querySelector('#v127ShowStickyChk');
      if (saveStickyBtn && stickyInp) {
        saveStickyBtn.addEventListener('click', () => {
          const cur = loadState();
          cur.stickyNote = String(stickyInp.value || '').trim().slice(0, 110);
          saveState(cur);
          safeToast('📌 Đã ghim ghi chú lên bàn học 2K!', 'success');
          render(body);
        });
      }
      if (showStickyChk) {
        showStickyChk.addEventListener('change', (e) => {
          const cur = loadState();
          cur.showStickyOnDesk = Boolean(e.target.checked);
          saveState(cur);
          render(body);
        });
      }
      const addGoal = () => {
        const inp = body.querySelector('#v127NewGoalInput');
        if (!inp) return;
        const txt = String(inp.value || '').trim().slice(0, 75);
        if (!txt) return;
        const cur = loadState();
        cur.dailyGoals = Array.isArray(cur.dailyGoals) ? cur.dailyGoals : [];
        cur.dailyGoals.push({ id: 'g_' + Date.now(), text: txt, done: false });
        saveState(cur);
        render(body);
      };
      const addGoalBtn = body.querySelector('#v127AddGoalBtn');
      const newGoalInp = body.querySelector('#v127NewGoalInput');
      if (addGoalBtn) addGoalBtn.addEventListener('click', addGoal);
      if (newGoalInp) newGoalInp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); addGoal(); } });
      body.querySelectorAll('[data-dd-goal-toggle]').forEach(chk => {
        chk.addEventListener('change', () => {
          const gid = chk.getAttribute('data-dd-goal-toggle');
          const cur = loadState();
          const item = (cur.dailyGoals || []).find(g => g.id === gid);
          if (item) {
            const wasDone = item.done;
            item.done = Boolean(chk.checked);
            if (!wasDone && item.done) {
              cur.coins = (cur.coins || 0) + 5;
              cur.petXp = (cur.petXp || 0) + 5;
              safeToast('✅ Hoàn thành mục tiêu! (+5 🪙 · +5 Thân thiết)', 'success');
            }
            saveState(cur);
            render(body);
          }
        });
      });
      body.querySelectorAll('[data-dd-goal-del]').forEach(btn => {
        btn.addEventListener('click', () => {
          const gid = btn.getAttribute('data-dd-goal-del');
          const cur = loadState();
          cur.dailyGoals = (cur.dailyGoals || []).filter(g => g.id !== gid);
          saveState(cur);
          render(body);
        });
      });
      const clearDoneBtn = body.querySelector('#v127ClearDoneGoalsBtn');
      if (clearDoneBtn) {
        clearDoneBtn.addEventListener('click', () => {
          const cur = loadState();
          cur.dailyGoals = (cur.dailyGoals || []).filter(g => !g.done);
          saveState(cur);
          render(body);
        });
      }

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
            if (st.autoAudioSync) syncRoomAudioPreset(tid, true);
            render(body);
          } else if (st.coins >= tObj.cost) {
            st.coins -= tObj.cost;
            st.unlockedThemes.push(tid);
            st.theme = tid;
            saveState(st);
            if (st.autoAudioSync) syncRoomAudioPreset(tid, true);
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
              cur.petXp = (cur.petXp || 0) + 15;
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

    window.IeltsGenZEngagementV95.openModal('🪴 Dream Desk Studio 2K · Life-Sim', '', render, () => {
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
    version: '119.0',
    getDeskArtPath,
    renderDeskHighArtHtml,
    attachLivingDeskFx,
    openZenWallpaperMode,
    exportDeskWallpaper,
    STUDIO_THEMES,
    DESK_ITEMS,
    PET_COMPANIONS,
    PET_ACCESSORIES,
    PET_LEVELS,
    THEME_AUDIO_PRESET,
    getPetLevelInfo,
    syncRoomAudioPreset,
    STREAK_PLANT_STAGES,
    LIGHTING_MODES,
    CHALLENGES,
    loadState,
    saveState,
    renderDeskSvg,
    renderMiniBackdropSvg,
    buildRoundDeck,
    openDreamDeskModal
  };
})();
