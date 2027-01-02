/* ==========================================================================
 * IELTS Mastery Studio v120.0 — Boss Arena Phương án C (Cinematic Fullscreen RPG AAA)
 *  - Fullscreen 16:9 Widescreen Battle Stage + Direct Hero vs. Boss Confrontation
 *  - WebGL2 / GLSL Combat Post-Processing (Shockwave, Chromatic Aberration, Phase-2 Aura)
 *  - 7 Bosses 2K (5 Core + 2 Brand-New: The Writing Leviathan & The Distractor Phantom)
 *  - 4 Full-Body Hero Fighters (Blade, Mage, Ranger, Champion) + Limit Break Ultimates
 *  - Honkai/Persona Weakness Shield Break (2x DMG Stun) & Boss Phase-2 Enraged Cut-ins
 *  - Academic Endless Tower (10 Floors, Band 5.5 -> 9.0) synced with Weather Engine v118.0
 *  - 2K Battle Victory Poster Exporter (16:9 Desktop & 9:16 Story Card)
 * ========================================================================== */
(function () {
  'use strict';

  const TOWER_KEY = 'ielts_boss_tower_v120';
  const HERO_KEY = 'ielts_boss_hero_v120';
  const RECORDS_KEY = 'ielts_boss_aaa_records_v120';

  const HEROES = {
    blade: {
      id: 'blade',
      name: 'Scholar Blade',
      title: 'Kiếm Sĩ C1',
      emoji: '⚔️',
      sprite: './assets/boss-art/hero_blade_battle.webp',
      cutin: './assets/boss-art/cutin_blade.webp',
      avatar: './assets/boss-art/avatar_blade.webp',
      accent: '#f43f5e',
      ultName: 'LIÊN TRẢM ĐỎ THẪM',
      ultDesc: 'Chém 3 đường kiếm thư pháp gây 78 sát thương + phá 2 giáp!',
      passive: '+20% Sát thương Crit khi trả lời dưới 3.5 giây',
      ultDmg: 78,
      ultShieldBreak: 2
    },
    mage: {
      id: 'mage',
      name: 'Scholar Archmage',
      title: 'Pháp Sư Học Thuật',
      emoji: '🔮',
      sprite: './assets/boss-art/hero_mage_battle.webp',
      cutin: './assets/boss-art/cutin_mage.webp',
      avatar: './assets/boss-art/avatar_mage.webp',
      accent: '#38bdf8',
      ultName: 'MƯA THIÊN THẠCH CỔ NGỮ',
      ultDesc: 'Triệu hồi bão sét cổ ngữ gây 82 sát thương xuyên giáp!',
      passive: '+15% Tốc độ tích thanh Nộ Limit Break mỗi câu đúng',
      ultDmg: 82,
      ultShieldBreak: 2
    },
    ranger: {
      id: 'ranger',
      name: 'Scholar Ranger',
      title: 'Xạ Thủ Paraphrase',
      emoji: '🏹',
      sprite: './assets/boss-art/hero_ranger_battle.webp',
      cutin: './assets/boss-art/cutin_ranger.webp',
      avatar: './assets/boss-art/avatar_ranger.webp',
      accent: '#10b981',
      ultName: 'MƯA TÊN NGỌC LỤC BẢO',
      ultDesc: 'Bắn loạt tên pha lê gây 74 sát thương + làm choáng Boss!',
      passive: '+2 giây thời gian suy nghĩ mỗi lượt câu hỏi',
      ultDmg: 74,
      ultShieldBreak: 3
    },
    champion: {
      id: 'champion',
      name: 'Band 9.0 Champion',
      title: 'Hiệp Sĩ Vàng 9.0',
      emoji: '👑',
      sprite: './assets/boss-art/hero_champion_battle.webp',
      cutin: './assets/boss-art/cutin_champion.webp',
      avatar: './assets/boss-art/avatar_champion.webp',
      accent: '#f59e0b',
      ultName: 'PHÁN QUYẾT BAND 9.0',
      ultDesc: 'Giáng cột sáng hoàng kim gây 90 sát thương + hồi 1 Khiên!',
      passive: 'Bắt đầu trận với +1 Khiên bảo vệ (4 Khiên tối đa)',
      ultDmg: 90,
      ultShieldBreak: 2
    }
  };

  const BOSSES = {
    writing: {
      id: 'writing',
      name: 'The Writing Leviathan',
      subtitle: 'Rồng Mực Núi Lửa · Task 2 Band 8.5',
      emoji: '🔥',
      isNew: true,
      weakness: 'Cohesion & Lập luận C1',
      arena: './assets/boss-art/arena_writing.webp',
      p1: './assets/boss-art/boss_writing_p1.webp',
      p2: './assets/boss-art/boss_writing_p2.webp',
      accent: '#f97316',
      p2Color: '#ef4444',
      weather: 'autumn',
      maxHp: 140,
      maxShield: 3,
      tauntP1: 'Lập luận lỏng lẻo sẽ bị thiêu rụi trong dòng mực dung nham!',
      tauntP2: 'PHASE 2: HỎA NGỤC TASK 2! Hãy chứng minh văn phong Band 8.5!'
    },
    listening: {
      id: 'listening',
      name: 'The Distractor Phantom',
      subtitle: 'Bóng Ma Bẫy Âm · Listening & Paraphrase',
      emoji: '👁️',
      isNew: true,
      weakness: 'Bẫy tự sửa lời & Paraphrase',
      arena: './assets/boss-art/arena_listening.webp',
      p1: './assets/boss-art/boss_listening_p1.webp',
      p2: './assets/boss-art/boss_listening_p2.webp',
      accent: '#38bdf8',
      p2Color: '#a855f7',
      weather: 'aurora',
      maxHp: 135,
      maxShield: 3,
      tauntP1: 'Ngươi nghe thấy câu trả lời... nhưng đó chỉ là mồi nhử!',
      tauntP2: 'PHASE 2: SÓNG ÂM HỖN LOẠN! Đừng để tai ngươi bị đánh lừa!'
    },
    grammar: {
      id: 'grammar',
      name: 'The Grammar Golem',
      subtitle: 'Người Khổng Lồ Cú Pháp · C1 Structures',
      emoji: '⚡',
      weakness: 'Đảo ngữ & Mệnh đề quan hệ',
      arena: './assets/boss-art/arena_grammar.webp',
      p1: './assets/boss-art/boss_grammar_p1.webp',
      p2: './assets/boss-art/boss_grammar_p2.webp',
      accent: '#6366f1',
      p2Color: '#ec4899',
      weather: 'rain',
      maxHp: 120,
      maxShield: 3,
      tauntP1: 'Một lỗi chia động từ nhỏ cũng đủ nghiền nát điểm GRA của ngươi!',
      tauntP2: 'PHASE 2: ĐẠI ĐỊA CHẤN NGỮ PHÁP! Nâng cấp câu lên C1 ngay!'
    },
    vocab: {
      id: 'vocab',
      name: 'The Lexical Hydra',
      subtitle: 'Mãng Xà Từ Vựng · Collocations 8.0',
      emoji: '🐍',
      weakness: 'Collocation chuẩn bản xứ',
      arena: './assets/boss-art/arena_vocab.webp',
      p1: './assets/boss-art/boss_vocab_p1.webp',
      p2: './assets/boss-art/boss_vocab_p2.webp',
      accent: '#10b981',
      p2Color: '#f59e0b',
      weather: 'sakura',
      maxHp: 120,
      maxShield: 3,
      tauntP1: 'Dùng từ lặp đi lặp lại sẽ khiến ngươi mắc kẹt ở Band 6.0!',
      tauntP2: 'PHASE 2: ĐỘC TỐ COLLOCATION! Chọn cụm từ học thuật sắc bén nhất!'
    },
    reading: {
      id: 'reading',
      name: 'The TFNG Chronos',
      subtitle: 'Thần Thời Gian Reading · Hedge & Inference',
      emoji: '⏳',
      weakness: 'True / False / Not Given',
      arena: './assets/boss-art/arena_reading.webp',
      p1: './assets/boss-art/boss_reading_p1.webp',
      p2: './assets/boss-art/boss_reading_p2.webp',
      accent: '#eab308',
      p2Color: '#dc2626',
      weather: 'sun',
      maxHp: 125,
      maxShield: 3,
      tauntP1: 'Thời gian 60 phút đang cạn dần — ngươi phân biệt nổi False và Not Given?',
      tauntP2: 'PHASE 2: NGƯNG ĐỌNG THỜI GIAN! Phá giải mọi bẫy từ định lượng!'
    },
    errors: {
      id: 'errors',
      name: 'The Shadow of Errors',
      subtitle: 'Bóng Ma Lỗi Cũ · Sổ Lỗi Sai',
      emoji: '👾',
      weakness: 'Sửa triệt để lỗi kinh điển',
      arena: './assets/boss-art/arena_errors.webp',
      p1: './assets/boss-art/boss_errors_p1.webp',
      p2: './assets/boss-art/boss_errors_p2.webp',
      accent: '#ec4899',
      p2Color: '#9333ea',
      weather: 'snow',
      maxHp: 115,
      maxShield: 3,
      tauntP1: 'Những lỗi sai cũ của ngươi đã tụ lại thành hình hài này!',
      tauntP2: 'PHASE 2: GƯƠNG PHẢN CHIẾU! Xóa sổ hoàn toàn thói quen sai!'
    },
    examiner: {
      id: 'examiner',
      name: 'Grand Examiner Band 9.0',
      subtitle: 'Trùm Cuối Hội Đồng Thi · 3-Phase Raid',
      emoji: '👑',
      weakness: 'Toàn diện 4 Kỹ năng C2',
      arena: './assets/boss-art/arena_examiner.webp',
      p1: './assets/boss-art/boss_examiner_p1.webp',
      p2: './assets/boss-art/boss_examiner_p3.webp',
      accent: '#f59e0b',
      p2Color: '#ef4444',
      weather: 'aurora',
      maxHp: 170,
      maxShield: 4,
      tauntP1: 'Chào mừng đến bàn chấm thi Band 9.0. Hãy cho ta thấy bản lĩnh thực sự.',
      tauntP2: 'PHASE 2: ÁP LỰC PHÒNG THI TỐI ĐA! Không khoan nhượng cho bất kỳ sai sót nào!'
    }
  };

  // Academic Endless Tower — 10 Floors (Band 5.5 -> 9.0) synced with Weather Engine v118.0
  const TOWER_FLOORS = [
    { floor: 1, band: 'Band 5.5', bossId: 'errors', hpScale: 0.85, weather: 'sun', rewardCoins: 25, title: 'Tầng 1: Cổng Khởi Nguyên' },
    { floor: 2, band: 'Band 6.0', bossId: 'grammar', hpScale: 0.92, weather: 'rain', rewardCoins: 30, title: 'Tầng 2: Tháp Cú Pháp' },
    { floor: 3, band: 'Band 6.5', bossId: 'vocab', hpScale: 1.0, weather: 'sakura', rewardCoins: 35, title: 'Tầng 3: Rừng Collocation' },
    { floor: 4, band: 'Band 6.5', bossId: 'reading', hpScale: 1.05, weather: 'autumn', rewardCoins: 40, title: 'Tầng 4: Mê Cung TFNG' },
    { floor: 5, band: 'Band 7.0', bossId: 'listening', hpScale: 1.1, weather: 'aurora', rewardCoins: 50, title: 'Tầng 5: Thánh Đường Bẫy Âm' },
    { floor: 6, band: 'Band 7.5', bossId: 'writing', hpScale: 1.15, weather: 'autumn', rewardCoins: 55, title: 'Tầng 6: Lò Rèn Task 2' },
    { floor: 7, band: 'Band 7.5', bossId: 'grammar', hpScale: 1.2, weather: 'snow', rewardCoins: 60, title: 'Tầng 7: Băng Giá Đảo Ngữ' },
    { floor: 8, band: 'Band 8.0', bossId: 'listening', hpScale: 1.25, weather: 'rain', rewardCoins: 70, title: 'Tầng 8: Bão Tố Paraphrase' },
    { floor: 9, band: 'Band 8.5', bossId: 'writing', hpScale: 1.32, weather: 'aurora', rewardCoins: 85, title: 'Tầng 9: Ngai Vàng Học Thuật' },
    { floor: 10, band: 'Band 9.0', bossId: 'examiner', hpScale: 1.4, weather: 'aurora', rewardCoins: 150, title: 'Tầng 10: Đỉnh Cao Giám Khảo 9.0' }
  ];

  // Curated High-Band Question Banks for the 2 Brand-New Bosses + Core Fallbacks
  const QUESTION_BANKS = {
    writing: [
      { prompt: 'Nâng cấp câu Task 2 Band 6.0 → 8.5: "Many people think technology makes life better, but some think it causes problems."', options: ['While technological advances undeniably enhance convenience, critics contend that they simultaneously engender social alienation.', 'Technology is very good for people life, however some people say it makes many bad problems.', 'In modern society, technology has good sides and bad sides that everyone knows.'], ans: 0, explain: 'Dùng cấu trúc nhượng bộ "While... undeniably..., critics contend that... engender..." đạt chuẩn Band 8.5.' },
      { prompt: 'Chọn câu mở đoạn (Topic Sentence) mạch lạc nhất cho đoạn thân bài về tác động của làm việc từ xa:', options: ['Beyond individual flexibility, remote working can significantly reduce corporate overheads and urban congestion.', 'Secondly, I want to talk about remote working which is very good for companies and traffic.', 'Remote working is popular because people do not like going to the office every morning.'], ans: 0, explain: '"Beyond + N, S + V" tạo cầu nối Cohesion tinh tế (linking back + introducing new idea).' },
      { prompt: 'Từ nối học thuật nào tránh lỗi lặp "Moreover / Besides" khi bổ sung luận điểm mạnh hơn?', options: ['Compounding this issue, ...', 'And another thing is that, ...', 'Plus, what is more is that, ...'], ans: 0, explain: '"Compounding this issue" (làm trầm trọng thêm vấn đề này) cực kỳ tự nhiên ở Band 8.0+ Task 2.' },
      { prompt: 'Cụm nào diễn đạt "giải quyết tận gốc vấn đề" chuẩn học thuật nhất?', options: ['address the root causes of the problem', 'solve the bottom of the problem completely', 'fix the problem from its deep tree roots'], ans: 0, explain: '"Address the root causes" là collocation chuẩn mực cho dạng bài Problem-Solution.' },
      { prompt: 'Sửa lỗi khẳng định tuyệt đối (Overgeneralisation): "Social media destroys all face-to-face communication."', options: ['Excessive reliance on social media can erode meaningful face-to-face interaction.', 'Social media definitely ruins 100% of all human talking forever.', 'Everyone stops talking in real life because of social media.'], ans: 0, explain: 'Dùng hedging ("Excessive reliance... can erode...") thể hiện tư duy phản biện chuẩn Band 8+.' },
      { prompt: 'Chọn cụm thay thế học thuật cho "give money to schools":', options: ['allocate greater funding to public education', 'put more money into school pockets', 'give big cash for educational places'], ans: 0, explain: '"Allocate funding to..." là động từ học thuật đắt giá cho chủ đề Government Spending.' },
      { prompt: 'Cấu trúc câu điều kiện đảo ngữ Band 8.5 cho giải pháp môi trường:', options: ['Were governments to subsidise renewable energy, carbon emissions would plummet.', 'If governments will subsidise renewable energy, emissions plummet.', 'Should governments subsidised renewable energy, emissions would drop.'], ans: 0, explain: 'Đảo ngữ điều kiện loại 2: "Were + S + to V, S + would + V".' },
      { prompt: 'Cách đưa ví dụ tinh tế (tránh khuôn mẫu "For example, according to a survey 90%..."):', options: ['A prime illustration of this is the rapid adoption of congestion pricing in London.', 'For example, a famous study from Harvard shows 95% of people agree.', 'For instance, my cousin in Hanoi also experiences this every day.'], ans: 0, explain: '"A prime illustration of this is..." kèm ví dụ thực tế cụ thể ghi điểm Task Response cực cao.' },
      { prompt: 'Chọn collocation chuẩn cho "thu hẹp khoảng cách giàu nghèo":', options: ['bridge the socioeconomic divide', 'close the rich and poor hole', 'make smaller the money distance'], ans: 0, explain: '"Bridge the socioeconomic divide" là cụm C2 cực kỳ ấn tượng trong Task 2.' },
      { prompt: 'Kết bài (Conclusion) nào tổng hợp quan điểm sắc nét mà KHÔNG đưa ý mới?', options: ['In conclusion, although automation disrupts traditional roles, proactive retraining ensures its long-term benefits outweigh the drawbacks.', 'In conclusion, automation is good and also we should protect animals from pollution.', 'To sum up, I have discussed both views above and both are very important.'], ans: 0, explain: 'Tóm gọn 2 vế đã phân tích + khẳng định lại lập trường bằng ngôn từ paraphrase.' }
    ],
    listening: [
      { prompt: '🎧 Bẫy tự sửa lời (Self-correction): "We originally booked the seminar for Tuesday the 14th, oh wait—the hall is under renovation, so we pushed it back 48 hours." Ngày họp là?', options: ['Thursday the 16th', 'Tuesday the 14th', 'Wednesday the 15th'], ans: 0, explain: '"Pushed it back 48 hours" từ Thứ Ba ngày 14 → Thứ Năm ngày 16.' },
      { prompt: '🎧 Bẫy phủ định ngầm: "The library used to waive late fees for postgraduates, though that policy was scrapped last semester." Hiện tại nghiên cứu sinh có được miễn phí phạt không?', options: ['Không (chính sách đã bị hủy bỏ)', 'Có (vẫn được miễn hoàn toàn)', 'Chỉ miễn vào cuối tuần'], ans: 0, explain: '"Used to... though scrapped" = trước đây có nhưng nay đã hủy bỏ.' },
      { prompt: '🎧 Paraphrase Section 3: Đề hỏi "What surprised Liam about the coral reef data?" Audio nói: "I expected bleaching to peak in shallow zones, yet the deepest transects showed virtually identical damage."', options: ['Mức độ hư hại ở vùng nước sâu tương đương vùng nông', 'Vùng nước nông không bị ảnh hưởng gì', 'Dữ liệu bị thiếu mất phần nước sâu'], ans: 0, explain: '"Expected X, yet Y showed virtually identical damage" là tín hiệu đáp án gây bất ngờ.' },
      { prompt: '🎧 Bẫy giá vé (Multiple numbers): "Standard entry is £18, concessions are £12, and if you book online with a student card you shave a further £3 off the concession rate." Sinh viên đặt online trả bao nhiêu?', options: ['£9', '£12', '£15'], ans: 0, explain: 'Concession £12 trừ thêm £3 ("shave £3 off the concession rate") = £9.' },
      { prompt: '🎧 Bẫy đồng thuận giả (Section 3): Maya: "Should we add a questionnaire?" Ben: "That sounds thorough, doesn\'t it? Only problem is ethics approval takes six weeks." Họ có dùng bảng hỏi không?', options: ['Không (vì xin duyệt đạo đức mất 6 tuần)', 'Có (cả hai đều đồng ý ngay)', 'Chưa rõ vì Maya không trả lời'], ans: 0, explain: '"Sounds thorough... Only problem is..." là tín hiệu bác bỏ lịch sự trong IELTS Listening.' },
      { prompt: '🎧 Map Labelling: "Walk past the fountain on your left, ignore the first path to the greenhouse, and the herbarium is immediately opposite the glass pavilion." Vị trí Herbarium ở đâu?', options: ['Đối diện trực tiếp Glass Pavilion', 'Ngay cạnh đài phun nước bên trái', 'Ở ngã rẽ đầu tiên dẫn vào nhà kính'], ans: 0, explain: 'Loại bỏ distractor ("walk past", "ignore the first path") và chốt mốc "immediately opposite".' },
      { prompt: '🎧 Section 4 Lecture Signpost: "While early archaeologists attributed the collapse solely to drought, recent pollen analysis points instead to over-cultivation." Nguyên nhân mới được chỉ ra là?', options: ['Canh tác quá mức (over-cultivation)', 'Hạn hán kéo dài (drought)', 'Chiến tranh bộ lạc'], ans: 0, explain: '"While early... recent analysis points instead to..." báo hiệu đáp án khoa học mới nhất.' },
      { prompt: '🎧 Bẫy thời lượng: "The guided tour lasts forty-five minutes, plus allow an extra quarter of an hour if you want to climb the bell tower." Tổng thời gian cả leo tháp chuông là?', options: ['60 phút (1 giờ)', '45 phút', '75 phút'], ans: 0, explain: '45 phút + "a quarter of an hour" (15 phút) = 60 phút.' },
      { prompt: '🎧 Paraphrase đáp án: Đề ghi "a shortage of qualified staff". Trong audio diễn giả sẽ dễ nói cụm nào nhất?', options: ['struggling to recruit adequately trained personnel', 'having too many experienced workers', 'a lack of modern office equipment'], ans: 0, explain: '"Shortage" = struggling to recruit; "qualified staff" = adequately trained personnel.' },
      { prompt: '🎧 Bẫy ngày đóng cửa: "The gallery opens daily except Mondays, though on bank holidays it stays open even if it falls on a Monday." Thứ Hai là ngày lễ thì bảo tàng có mở không?', options: ['Có mở cửa', 'Đóng cửa như mọi thứ Hai', 'Chỉ mở buổi sáng'], ans: 0, explain: 'Chú ý vế ngoại lệ kép: "except Mondays, though on bank holidays it stays open".' }
    ],
    grammar: [
      { prompt: 'Chọn câu Đảo ngữ (Inversion) chuẩn Band 8.5:', options: ['Not only did the policy curb emissions, but it also stimulated green jobs.', 'Not only the policy curbed emissions, but it also stimulated green jobs.', 'Not only did the policy curbed emissions, also stimulated green jobs.'], ans: 0, explain: 'Sau "Not only" đầu câu bắt buộc đảo trợ động từ + động từ nguyên mẫu: "did + S + V".' },
      { prompt: 'Mệnh đề phân từ (Participle Clause) nào KHÔNG mắc lỗi chủ ngữ treo (Dangling Modifier)?', options: ['Having analysed the longitudinal data, the researchers revised their hypothesis.', 'Having analysed the longitudinal data, the hypothesis was revised.', 'Analysing the longitudinal data, the results became obvious.'], ans: 0, explain: 'Chủ ngữ thực hiện hành động "Having analysed" phải là "the researchers".' },
      { prompt: 'Điền đại từ quan hệ đúng: "The conference attracted 400 delegates, the majority of ___ hailed from Asia."', options: ['whom', 'who', 'which'], ans: 0, explain: 'Sau giới từ ("of") chỉ người bắt buộc dùng "whom".' },
      { prompt: 'Cấu trúc giả định (Subjunctive) học thuật: "The committee recommended that the proposal ___ reviewed immediately."', options: ['be', 'is', 'was'], ans: 0, explain: 'Sau "recommend/insist/propose that + S + (should) + V nguyên mẫu" → "be".' },
      { prompt: 'Câu nào dùng "Despite" đúng ngữ pháp hoàn toàn?', options: ['Despite facing fierce opposition, the mayor enacted the transit reform.', 'Despite she faced fierce opposition, the mayor enacted the reform.', 'Despite of facing fierce opposition, the mayor enacted the reform.'], ans: 0, explain: '"Despite" đi với Danh từ / V-ing (KHÔNG có "of", KHÔNG đi với mệnh đề).' },
      { prompt: 'Chọn câu sử dụng "Little" đảo ngữ chính xác:', options: ['Little did commuters realise that the rail strike would last a fortnight.', 'Little commuters realised that the rail strike would last a fortnight.', 'Little did commuters realised that the strike lasted a fortnight.'], ans: 0, explain: '"Little" (phủ định) đứng đầu câu → đảo trợ động từ "did + S + V".' }
    ],
    vocab: [
      { prompt: 'Chọn Collocation chuẩn Band 8.0 cho "giảm nhẹ tác động tiêu cực":', options: ['mitigate the adverse impacts', 'make softer the bad impacts', 'lower down the negative hits'], ans: 0, explain: '"Mitigate adverse impacts" là cặp động-danh từ học thuật kinh điển.' },
      { prompt: 'Động từ nào đi chuẩn với "a breakthrough" (tạo ra đột phá)?', options: ['achieve / make a breakthrough', 'do a breakthrough', 'create a big breakthrough up'], ans: 0, explain: 'Collocation chuẩn: "achieve a breakthrough" hoặc "make a breakthrough".' },
      { prompt: 'Từ đồng nghĩa C1 chuẩn xác nhất cho "widespread / everywhere":', options: ['ubiquitous', 'ambiguous', 'superfluous'], ans: 0, explain: '"Ubiquitous" = có mặt ở khắp mọi nơi (ví dụ: ubiquitous smartphones).' },
      { prompt: 'Chọn cụm chuẩn cho "đóng vai trò then chốt":', options: ['play a pivotal role in', 'do a key role for', 'make a central role of'], ans: 0, explain: '"Play a pivotal/crucial role in + V-ing/N".' },
      { prompt: 'Cụm nào diễn đạt "gây áp lực nặng nề lên hệ thống y tế"?', options: ['place an immense strain on the healthcare system', 'put heavy push onto the hospital system', 'give big stress for healthcare'], ans: 0, explain: '"Place a strain on..." là collocation vàng cho IELTS Writing & Speaking.' },
      { prompt: 'Tránh bẫy ngữ nghĩa: "economic" khác "economical" ở điểm nào?', options: ['economic = thuộc về kinh tế; economical = tiết kiệm', 'economic = tiết kiệm; economical = thuộc về kinh tế', 'Hai từ hoàn toàn giống nhau'], ans: 0, explain: '"Economic growth" (tăng trưởng kinh tế) vs. "an economical car" (xe tiết kiệm xăng).' }
    ],
    reading: [
      { prompt: 'Bài đọc: "Researchers found no conclusive evidence that caffeine impairs memory." | Câu hỏi: "Studies proved that caffeine improves memory." → Đáp án?', options: ['NOT GIVEN', 'FALSE', 'TRUE'], ans: 0, explain: 'Bài chỉ nói "không có bằng chứng gây hại", hoàn toàn KHÔNG đề cập đến việc nó "cải thiện" trí nhớ → NOT GIVEN.' },
      { prompt: 'Bài đọc: "Only a fraction of the excavated pottery remained intact." | Câu hỏi: "Most of the unearthed ceramic pieces were unbroken." → Đáp án?', options: ['FALSE', 'NOT GIVEN', 'TRUE'], ans: 0, explain: '"Only a fraction" (chỉ một phần nhỏ) trái ngược trực tiếp với "Most" (phần lớn) → FALSE.' },
      { prompt: 'Bẫy từ tuyệt đối: Trong IELTS Reading, câu chứa "always / exclusively / solely" thường dễ là?', options: ['FALSE (nếu bài đọc chỉ dùng "often / primarily / largely")', 'TRUE (vì tác giả thích nhấn mạnh)', 'Luôn luôn là NOT GIVEN'], ans: 0, explain: 'Đối chiếu từ định lượng (qualifiers): "primarily" ≠ "exclusively" → FALSE.' },
      { prompt: 'Bài đọc: "Unlike its predecessor, the 2024 turbine operates silently even in gale-force winds." | Suy luận đúng:', options: ['Mẫu tuabin đời trước phát ra tiếng ồn khi hoạt động', 'Mẫu 2024 tạo ra nhiều điện gấp đôi đời trước', 'Gió bão làm hỏng mẫu tuabin 2024'], ans: 0, explain: '"Unlike its predecessor, ... operates silently" suy ra đời trước không vận hành im lặng.' },
      { prompt: 'Cụm "a double-edged sword" trong đoạn văn Reading mang hàm ý gì?', options: ['Vừa mang lại lợi ích vừa tiềm ẩn tác hại', 'Một vũ khí cổ đại thời Trung cổ', 'Một giải pháp hoàn hảo không có rủi ro'], ans: 0, explain: 'Con dao hai lưỡi = có cả mặt lợi và mặt hại.' }
    ],
    errors: [
      { prompt: 'Sửa lỗi kinh điển: "There are many informations about climate change on the internet."', options: ['There is a wealth of information about climate change on the internet.', 'There are many information about climate change on internet.', 'There is many informations about climate change on the internet.'], ans: 0, explain: '"Information" là danh từ KHÔNG đếm được → dùng động từ số ít "is", không thêm "s".' },
      { prompt: 'Sửa lỗi "Although... but": "Although the tuition is steep, but many students still apply."', options: ['Although the tuition is steep, many students still apply.', 'Although the tuition is steep, however many students apply.', 'Despite the tuition is steep, many students still apply.'], ans: 0, explain: 'Tuyệt đối KHÔNG dùng "Although" đi cùng "but" trong cùng một câu tiếng Anh.' },
      { prompt: 'Sửa lỗi giới từ: "We need to discuss about the impact of urbanisation."', options: ['We need to discuss the impact of urbanisation.', 'We need to discuss on the impact of urbanisation.', 'We need to discuss for the impact of urbanisation.'], ans: 0, explain: '"Discuss" là ngoại động từ, đi thẳng với tân ngữ (KHÔNG có "about").' },
      { prompt: 'Sửa lỗi "suggest": "I suggest you to practise speaking every day."', options: ['I suggest that you practise speaking every day.', 'I suggest you practising to speak every day.', 'I suggest to you practise speaking every day.'], ans: 0, explain: 'KHÔNG dùng "suggest sb to V"; dùng "suggest + V-ing" hoặc "suggest that + S + V".' },
      { prompt: 'Sửa lỗi số ít/số nhiều: "The number of electric vehicles have doubled since 2022."', options: ['The number of electric vehicles has doubled since 2022.', 'A number of electric vehicles has doubled since 2022.', 'The number of electric vehicle have doubled since 2022.'], ans: 0, explain: '"The number of + N số nhiều" đi với động từ SỐ ÍT ("has").' }
    ]
  };

  function loadTowerState() {
    try {
      const raw = typeof localStorage !== 'undefined' && localStorage.getItem(TOWER_KEY);
      if (raw) return Object.assign({ maxCleared: 0, bestBand: 'Band 5.5', totalWins: 0 }, JSON.parse(raw));
    } catch (_) {}
    return { maxCleared: 0, bestBand: 'Band 5.5', totalWins: 0 };
  }

  function saveTowerState(st) {
    try { if (typeof localStorage !== 'undefined') localStorage.setItem(TOWER_KEY, JSON.stringify(st)); } catch (_) {}
  }

  function loadHeroId() {
    try {
      const id = typeof localStorage !== 'undefined' && localStorage.getItem(HERO_KEY);
      if (id && HEROES[id]) return id;
    } catch (_) {}
    return 'blade';
  }

  function saveHeroId(id) {
    try { if (typeof localStorage !== 'undefined' && HEROES[id]) localStorage.setItem(HERO_KEY, id); } catch (_) {}
  }

  function escapeHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function safeToast(msg, type) {
    try { if (typeof window.showToast === 'function') window.showToast(msg, type || 'info'); } catch (_) {}
  }

  function shuffleArr(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function buildDeckForBoss(bossId) {
    let pool = [];
    if (bossId === 'examiner') {
      Object.keys(QUESTION_BANKS).forEach(k => { pool = pool.concat(QUESTION_BANKS[k]); });
    } else {
      pool = (QUESTION_BANKS[bossId] || QUESTION_BANKS.writing).slice();
    }
    return shuffleArr(pool).map(item => {
      const opts = shuffleArr(item.options.map((text, idx) => ({ text, isCorrect: idx === item.ans })));
      return { prompt: item.prompt, options: opts, explain: item.explain };
    });
  }

  // ==================== PROCEDURAL BATTLE AUDIO ENGINE ====================
  function playBattleSfx(kind) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = window.__ieltsSharedAudioCtx || (window.__ieltsSharedAudioCtx = new AC());
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (kind === 'crit' || kind === 'ult') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(kind === 'ult' ? 220 : 340, now);
        osc.frequency.exponentialRampToValueAtTime(kind === 'ult' ? 880 : 680, now + 0.14);
        osc.frequency.exponentialRampToValueAtTime(110, now + 0.36);
        gain.gain.setValueAtTime(0.16, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
        osc.start(now); osc.stop(now + 0.4);
      } else if (kind === 'break') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(920, now);
        osc.frequency.exponentialRampToValueAtTime(180, now + 0.28);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
        osc.start(now); osc.stop(now + 0.32);
      } else if (kind === 'hit') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(480, now);
        osc.frequency.exponentialRampToValueAtTime(220, now + 0.15);
        gain.gain.setValueAtTime(0.13, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        osc.start(now); osc.stop(now + 0.18);
      } else if (kind === 'hurt') {
        osc.type = 'square';
        osc.frequency.setValueAtTime(160, now);
        osc.frequency.exponentialRampToValueAtTime(65, now + 0.22);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        osc.start(now); osc.stop(now + 0.26);
      } else if (kind === 'victory') {
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
          const o = ctx.createOscillator();
          const g = ctx.createGain();
          o.type = 'triangle';
          o.frequency.setValueAtTime(freq, now + i * 0.09);
          g.gain.setValueAtTime(0.12, now + i * 0.09);
          g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.09 + 0.35);
          o.connect(g); g.connect(ctx.destination);
          o.start(now + i * 0.09); o.stop(now + i * 0.09 + 0.38);
        });
        return;
      }
    } catch (_) {}
  }

  // ==================== WEBGL2 GLSL COMBAT SHADER ENGINE ====================
  const VERT_SRC = `#version 300 es
    in vec2 aPos;
    out vec2 vUv;
    void main() {
      vUv = aPos * 0.5 + 0.5;
      gl_Position = vec4(aPos, 0.0, 1.0);
    }
  `;

  const FRAG_SRC = `#version 300 es
    precision highp float;
    in vec2 vUv;
    out vec4 fragColor;
    uniform float uTime;
    uniform float uShock;
    uniform vec2 uShockCenter;
    uniform float uEnraged;
    uniform float uDanger;
    uniform vec3 uAccent;

    void main() {
      vec2 uv = vUv;
      vec3 col = vec3(0.0);
      float alpha = 0.0;

      // 1. Expanding Shockwave Ring + Chromatic Split
      if (uShock > 0.01) {
        float dist = distance(uv, uShockCenter);
        float radius = (1.0 - uShock) * 0.85;
        float ring = smoothstep(0.075, 0.0, abs(dist - radius));
        float chroma = smoothstep(0.12, 0.0, abs(dist - radius - 0.025));
        col += uAccent * ring * 1.35 + vec3(1.0, 0.88, 0.55) * chroma * 0.7;
        alpha = max(alpha, (ring * 0.72 + chroma * 0.32) * uShock);
      }

      // 2. Phase-2 Enraged Volumetric Edge Aura
      if (uEnraged > 0.01) {
        float edge = smoothstep(0.28, 0.88, distance(uv, vec2(0.5, 0.48)));
        float pulse = 0.65 + 0.35 * sin(uTime * 4.5 + uv.y * 8.0);
        col += mix(uAccent, vec3(0.95, 0.18, 0.25), 0.55) * edge * pulse;
        alpha = max(alpha, edge * 0.36 * uEnraged * pulse);
      }

      // 3. Low-Timer / Boss Telegraph Heartbeat Danger Vignette
      if (uDanger > 0.01) {
        float vig = smoothstep(0.35, 0.92, distance(uv, vec2(0.5)));
        float beat = 0.55 + 0.45 * sin(uTime * 9.0);
        col += vec3(0.95, 0.12, 0.18) * vig * beat;
        alpha = max(alpha, vig * 0.45 * uDanger * beat);
      }

      fragColor = vec4(col, clamp(alpha, 0.0, 0.88));
    }
  `;

  function createCombatFxController(glCanvas, vfxCanvas, accentHex) {
    let gl = null, prog = null, uTime, uShock, uShockCenter, uEnraged, uDanger, uAccent;
    let alive = true, rafId = null;
    const state = { shock: 0, sx: 0.72, sy: 0.52, enraged: 0, danger: 0, particles: [], slashes: [] };

    function hexToRgb01(hex) {
      const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex || '#f97316');
      return m ? [parseInt(m[1], 16) / 255, parseInt(m[2], 16) / 255, parseInt(m[3], 16) / 255] : [0.98, 0.45, 0.09];
    }
    const accentRgb = hexToRgb01(accentHex);

    // Init WebGL2 Shader if available
    try {
      if (glCanvas && glCanvas.getContext) {
        gl = glCanvas.getContext('webgl2', { alpha: true, premultipliedAlpha: false, antialias: true });
        if (gl) {
          const compile = (type, src) => {
            const sh = gl.createShader(type);
            gl.shaderSource(sh, src);
            gl.compileShader(sh);
            return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
          };
          const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
          const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
          if (vs && fs) {
            prog = gl.createProgram();
            gl.attachShader(prog, vs); gl.attachShader(prog, fs);
            gl.linkProgram(prog);
            if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
              const buf = gl.createBuffer();
              gl.bindBuffer(gl.ARRAY_BUFFER, buf);
              gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
              const loc = gl.getAttribLocation(prog, 'aPos');
              gl.enableVertexAttribArray(loc);
              gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
              uTime = gl.getUniformLocation(prog, 'uTime');
              uShock = gl.getUniformLocation(prog, 'uShock');
              uShockCenter = gl.getUniformLocation(prog, 'uShockCenter');
              uEnraged = gl.getUniformLocation(prog, 'uEnraged');
              uDanger = gl.getUniformLocation(prog, 'uDanger');
              uAccent = gl.getUniformLocation(prog, 'uAccent');
            } else { prog = null; }
          }
        }
      }
    } catch (_) { gl = null; prog = null; }

    const ctx2d = vfxCanvas && vfxCanvas.getContext ? vfxCanvas.getContext('2d') : null;
    const t0 = performance.now ? performance.now() : Date.now();

    function resize() {
      const w = Math.max(320, window.innerWidth || 1280);
      const h = Math.max(320, window.innerHeight || 800);
      if (glCanvas && (glCanvas.width !== w || glCanvas.height !== h)) {
        glCanvas.width = w; glCanvas.height = h;
        if (gl) gl.viewport(0, 0, w, h);
      }
      if (vfxCanvas && (vfxCanvas.width !== w || vfxCanvas.height !== h)) {
        vfxCanvas.width = w; vfxCanvas.height = h;
      }
    }
    resize();

    function spawnBurst(nx, ny, color, count, speed) {
      const w = vfxCanvas ? vfxCanvas.width : 1280;
      const h = vfxCanvas ? vfxCanvas.height : 800;
      for (let i = 0; i < (count || 36); i++) {
        const ang = Math.random() * Math.PI * 2;
        const sp = (speed || 6) * (0.4 + Math.random() * 1.1);
        state.particles.push({
          x: nx * w, y: ny * h,
          vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 1.2,
          r: 2.2 + Math.random() * 4.5,
          life: 1, decay: 0.018 + Math.random() * 0.022,
          color: color || accentHex || '#fbbf24'
        });
      }
    }

    function spawnSlash(color, isUlt) {
      state.slashes.push({ life: 1, color: color || '#fef08a', isUlt: Boolean(isUlt), angle: -0.45 + (Math.random() - 0.5) * 0.5 });
      if (isUlt) {
        state.slashes.push({ life: 1, color: '#ffffff', isUlt: true, angle: 0.42 });
      }
    }

    let frame = 0;
    function tick() {
      if (!alive) return;
      if ((frame++ % 60) === 0) resize();
      const now = ((performance.now ? performance.now() : Date.now()) - t0) * 0.001;
      if (state.shock > 0) state.shock = Math.max(0, state.shock - 0.028);

      // WebGL2 render
      if (gl && prog) {
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.useProgram(prog);
        gl.uniform1f(uTime, now);
        gl.uniform1f(uShock, state.shock);
        gl.uniform2f(uShockCenter, state.sx, 1.0 - state.sy);
        gl.uniform1f(uEnraged, state.enraged);
        gl.uniform1f(uDanger, state.danger);
        gl.uniform3f(uAccent, accentRgb[0], accentRgb[1], accentRgb[2]);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }

      // 2D Combat VFX render
      if (ctx2d && vfxCanvas) {
        const w = vfxCanvas.width, h = vfxCanvas.height;
        ctx2d.clearRect(0, 0, w, h);

        // Ambient floating battle embers
        ctx2d.save();
        for (let i = 0; i < 16; i++) {
          const ex = ((i * 197 + now * 28 * (i % 3 + 1)) % w);
          const ey = h - ((i * 131 + now * 38 * (i % 2 + 1)) % (h * 0.72));
          ctx2d.globalAlpha = 0.25 + 0.25 * Math.sin(now * 3 + i);
          ctx2d.fillStyle = state.enraged > 0.5 ? '#fb7185' : (accentHex || '#fde047');
          ctx2d.beginPath();
          ctx2d.arc(ex, ey, 1.8 + (i % 3), 0, Math.PI * 2);
          ctx2d.fill();
        }
        ctx2d.restore();

        // Energy Slashes across Boss
        for (let i = state.slashes.length - 1; i >= 0; i--) {
          const sl = state.slashes[i];
          sl.life -= 0.055;
          if (sl.life <= 0) { state.slashes.splice(i, 1); continue; }
          ctx2d.save();
          ctx2d.translate(w * 0.73, h * 0.42);
          ctx2d.rotate(sl.angle);
          ctx2d.globalAlpha = sl.life;
          ctx2d.shadowColor = sl.color;
          ctx2d.shadowBlur = sl.isUlt ? 34 : 18;
          ctx2d.strokeStyle = sl.color;
          ctx2d.lineWidth = (sl.isUlt ? 16 : 9) * sl.life;
          ctx2d.lineCap = 'round';
          ctx2d.beginPath();
          const len = sl.isUlt ? 240 : 155;
          ctx2d.moveTo(-len * (1.2 - sl.life * 0.4), 0);
          ctx2d.lineTo(len * (1.2 - sl.life * 0.4), 0);
          ctx2d.stroke();
          ctx2d.restore();
        }

        // Particles
        for (let i = state.particles.length - 1; i >= 0; i--) {
          const p = state.particles[i];
          p.x += p.vx; p.y += p.vy; p.vy += 0.14;
          p.life -= p.decay;
          if (p.life <= 0) { state.particles.splice(i, 1); continue; }
          ctx2d.save();
          ctx2d.globalAlpha = p.life;
          ctx2d.fillStyle = p.color;
          ctx2d.shadowColor = p.color;
          ctx2d.shadowBlur = 10;
          ctx2d.beginPath();
          ctx2d.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2);
          ctx2d.fill();
          ctx2d.restore();
        }
      }

      if (typeof requestAnimationFrame === 'function') rafId = requestAnimationFrame(tick);
    }
    if (typeof requestAnimationFrame === 'function') rafId = requestAnimationFrame(tick);

    return {
      triggerShock(nx, ny, color, isUlt) {
        state.shock = 1.0;
        state.sx = nx; state.sy = ny;
        spawnBurst(nx, ny, color, isUlt ? 80 : 42, isUlt ? 11 : 7);
        spawnSlash(color, isUlt);
      },
      triggerDisintegrate() {
        state.shock = 1.0;
        state.sx = 0.73; state.sy = 0.44;
        spawnBurst(0.73, 0.44, '#fef08a', 120, 9);
        spawnBurst(0.73, 0.44, accentHex || '#f97316', 80, 6);
      },
      setEnraged(on) { state.enraged = on ? 1.0 : 0.0; },
      setDanger(on) { state.danger = on ? 1.0 : 0.0; },
      destroy() {
        alive = false;
        if (rafId && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(rafId);
      }
    };
  }

  // ==================== 2K BATTLE VICTORY POSTER EXPORTER ====================
  function loadImg(src) {
    return new Promise(res => {
      const im = new Image();
      im.crossOrigin = 'anonymous';
      im.onload = () => res(im);
      im.onerror = () => res(null);
      im.src = src;
    });
  }

  async function exportBattlePoster(summary, aspect) {
    if (typeof document === 'undefined') return;
    const isStory = aspect === '9:16';
    const W = isStory ? 1080 : 1920;
    const H = isStory ? 1920 : 1080;
    const boss = BOSSES[summary.bossId] || BOSSES.writing;
    const hero = HEROES[summary.heroId] || HEROES.blade;

    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    const ctx = c.getContext('2d');
    if (!ctx) return;

    safeToast(`📸 Đang kết xuất Poster Chiến Tích ${isStory ? 'Story 9:16' : '2K (1920×1080)'}...`, 'info');
    const bg = await loadImg(boss.arena);
    if (bg) {
      const sc = Math.max(W / bg.width, H / bg.height);
      ctx.drawImage(bg, (W - bg.width * sc) / 2, (H - bg.height * sc) / 2, bg.width * sc, bg.height * sc);
    } else {
      ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 0, W, H);
    }

    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, 'rgba(15,23,42,0.45)');
    grad.addColorStop(0.55, 'rgba(15,23,42,0.18)');
    grad.addColorStop(1, 'rgba(15,23,42,0.92)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    const heroImg = await loadImg(hero.sprite);
    const bossImg = await loadImg(boss.p2);
    if (bossImg) {
      ctx.save();
      ctx.globalAlpha = 0.82;
      const bw = isStory ? 620 : 640;
      ctx.drawImage(bossImg, isStory ? W * 0.42 : W * 0.56, isStory ? H * 0.16 : H * 0.12, bw, bw);
      ctx.restore();
    }
    if (heroImg) {
      ctx.save();
      ctx.shadowColor = hero.accent; ctx.shadowBlur = 36;
      const hw = isStory ? 640 : 620;
      ctx.drawImage(heroImg, isStory ? W * 0.02 : W * 0.08, isStory ? H * 0.34 : H * 0.22, hw, hw);
      ctx.restore();
    }

    // Victory Header & Stats
    ctx.save();
    ctx.fillStyle = '#fef08a';
    ctx.font = `900 ${isStory ? 66 : 74}px system-ui, -apple-system, sans-serif`;
    ctx.fillText('BOSS DEFEATED · RANK ' + (summary.rank || 'SSS'), 64, isStory ? 130 : 120);
    ctx.fillStyle = '#f8fafc';
    ctx.font = `700 ${isStory ? 34 : 36}px system-ui, -apple-system, sans-serif`;
    ctx.fillText(`${hero.name} vs. ${boss.name}`, 64, isStory ? 186 : 172);

    ctx.fillStyle = 'rgba(15,23,42,0.78)';
    ctx.fillRect(54, H - 230, W - 108, 165);
    ctx.strokeStyle = 'rgba(253,224,71,0.55)';
    ctx.lineWidth = 3;
    ctx.strokeRect(54, H - 230, W - 108, 165);

    ctx.fillStyle = '#fde047';
    ctx.font = '800 30px system-ui, -apple-system, sans-serif';
    ctx.fillText(`🔥 Max Combo: x${summary.maxCombo || 1}   ·   ⚔️ Tổng sát thương: ${summary.totalDmg || 140}   ·   ⚡ Phá giáp: ${summary.breaks || 1}`, 86, H - 154);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 24px system-ui, -apple-system, sans-serif';
    ctx.fillText(`IELTS Mastery Studio v120.0 · ${summary.towerLabel || boss.subtitle}`, 86, H - 102);
    ctx.restore();

    try {
      const a = document.createElement('a');
      a.href = c.toDataURL('image/png');
      a.download = `ielts-boss-victory-${boss.id}-${isStory ? 'story-9x16' : 'poster-2k'}.png`;
      document.body.appendChild(a); a.click(); a.remove();
      safeToast('✅ Đã tải xuống Poster Chiến Tích 2K!', 'success');
    } catch (_) {}
  }

  // ==================== FULLSCREEN BOSS LOBBY & TOWER SELECTOR ====================
  function openLobby(initialTab) {
    if (typeof document === 'undefined') return;
    const old = document.getElementById('v120BossOverlay');
    if (old) old.remove();

    let tab = initialTab || 'bosses'; // 'bosses' | 'tower'
    let selectedHero = loadHeroId();
    let selectedBoss = 'writing';

    const overlay = document.createElement('div');
    overlay.id = 'v120BossOverlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-label', 'IELTS Boss Arena AAA Fullscreen');

    const closeAll = () => {
      document.removeEventListener('keydown', onEsc);
      overlay.remove();
    };
    const onEsc = (e) => { if (e.key === 'Escape') closeAll(); };
    document.addEventListener('keydown', onEsc);

    function renderLobby() {
      const tower = loadTowerState();
      const bObj = BOSSES[selectedBoss] || BOSSES.writing;
      const hObj = HEROES[selectedHero] || HEROES.blade;

      overlay.innerHTML =
        `<div class="v120-lobby-bg" style="background-image:url('${bObj.arena}')"></div>` +
        '<div class="v120-lobby-scrim"></div>' +
        '<div class="v120-lobby-shell">' +
          '<div class="v120-lobby-header">' +
            '<div class="v120-lobby-title">' +
              '<span class="v120-badge-aaa">v120.0 · AAA FULLSCREEN RPG</span>' +
              '<h2>⚔️ Đấu Trường Boss 2K & Tháp Học Thuật</h2>' +
            '</div>' +
            '<div class="v120-lobby-nav">' +
              `<button type="button" class="v120-tab-btn${tab === 'bosses' ? ' is-active' : ''}" data-v120-tab="bosses">🐉 7 Boss 2K</button>` +
              `<button type="button" class="v120-tab-btn${tab === 'tower' ? ' is-active' : ''}" data-v120-tab="tower">🏰 Tháp 10 Tầng (${tower.maxCleared}/10)</button>` +
              '<button type="button" class="v120-close-btn" id="v120CloseLobbyBtn">✕ Thoát</button>' +
            '</div>' +
          '</div>' +
          '<div class="v120-hero-strip">' +
            '<span class="v120-strip-lbl">🛡️ Chọn Chiến Binh:</span>' +
            Object.values(HEROES).map(h =>
              `<button type="button" class="v120-hero-pill${selectedHero === h.id ? ' is-active' : ''}" data-v120-hero="${h.id}" style="--h-acc:${h.accent}">` +
                `<img src="${h.avatar}" alt="${escapeHtml(h.name)}" />` +
                `<span><strong>${escapeHtml(h.name)}</strong><small>${escapeHtml(h.ultName)}</small></span>` +
              '</button>'
            ).join('') +
          '</div>' +
          (tab === 'bosses' ? (
            '<div class="v120-lobby-grid">' +
              '<div class="v120-boss-list">' +
                Object.values(BOSSES).map(b =>
                  `<button type="button" class="v120-boss-card${selectedBoss === b.id ? ' is-active' : ''}" data-v120-boss="${b.id}" style="--b-acc:${b.accent}">` +
                    `<img class="v120-boss-thumb" src="${b.p1}" alt="${escapeHtml(b.name)}" />` +
                    '<div class="v120-boss-meta">' +
                      `<div class="v120-boss-name">${b.emoji} ${escapeHtml(b.name)}${b.isNew ? ' <span class="v120-new-tag">MỚI 2K</span>' : ''}</div>` +
                      `<div class="v120-boss-sub">${escapeHtml(b.subtitle)}</div>` +
                      `<div class="v120-boss-weak">🎯 Điểm yếu: ${escapeHtml(b.weakness)} · ❤️ ${b.maxHp} HP</div>` +
                    '</div>' +
                  '</button>'
                ).join('') +
              '</div>' +
              '<div class="v120-preview-stage">' +
                `<div class="v120-preview-hero"><img src="${hObj.sprite}" alt="${escapeHtml(hObj.name)}" /><span>${hObj.emoji} ${escapeHtml(hObj.name)}</span></div>` +
                '<div class="v120-vs-emblem">VS</div>' +
                `<div class="v120-preview-boss"><img src="${bObj.p1}" alt="${escapeHtml(bObj.name)}" /><span>${bObj.emoji} ${escapeHtml(bObj.name)}</span></div>` +
                `<div class="v120-preview-passive">✨ Nội tại: ${escapeHtml(hObj.passive)}</div>` +
                `<button type="button" id="v120StartBattleBtn" class="v120-start-btn">⚔️ VÀO TRẬN CHIẾN 2K TOÀN MÀN HÌNH</button>` +
              '</div>' +
            '</div>'
          ) : (
            '<div class="v120-tower-grid">' +
              TOWER_FLOORS.map(fl => {
                const tb = BOSSES[fl.bossId];
                const cleared = fl.floor <= tower.maxCleared;
                const unlocked = fl.floor <= tower.maxCleared + 1;
                return (
                  `<button type="button" class="v120-floor-card${cleared ? ' is-cleared' : (unlocked ? ' is-open' : ' is-locked')}" data-v120-floor="${fl.floor}" ${unlocked ? '' : 'disabled'}>` +
                    `<div class="v120-floor-top"><span class="v120-floor-band">${fl.band}</span><span>${cleared ? '✅ Đã phá đảo' : (unlocked ? '🔥 Sẵn sàng' : '🔒 Khóa')}</span></div>` +
                    `<div class="v120-floor-title">${escapeHtml(fl.title)}</div>` +
                    `<div class="v120-floor-boss">${tb.emoji} ${escapeHtml(tb.name)} · 🪙 +${fl.rewardCoins}</div>` +
                  '</button>'
                );
              }).join('') +
            '</div>'
          )) +
        '</div>';

      overlay.querySelector('#v120CloseLobbyBtn').addEventListener('click', closeAll);
      overlay.querySelectorAll('[data-v120-tab]').forEach(btn => {
        btn.addEventListener('click', () => { tab = btn.getAttribute('data-v120-tab'); renderLobby(); });
      });
      overlay.querySelectorAll('[data-v120-hero]').forEach(btn => {
        btn.addEventListener('click', () => {
          selectedHero = btn.getAttribute('data-v120-hero');
          saveHeroId(selectedHero);
          renderLobby();
        });
      });
      overlay.querySelectorAll('[data-v120-boss]').forEach(btn => {
        btn.addEventListener('click', () => { selectedBoss = btn.getAttribute('data-v120-boss'); renderLobby(); });
      });
      const startBtn = overlay.querySelector('#v120StartBattleBtn');
      if (startBtn) {
        startBtn.addEventListener('click', () => {
          document.removeEventListener('keydown', onEsc);
          overlay.remove();
          startFullscreenBattle({ bossId: selectedBoss, heroId: selectedHero, towerFloor: null });
        });
      }
      overlay.querySelectorAll('[data-v120-floor]').forEach(btn => {
        btn.addEventListener('click', () => {
          const flNum = Number(btn.getAttribute('data-v120-floor'));
          const flObj = TOWER_FLOORS.find(x => x.floor === flNum);
          if (!flObj) return;
          document.removeEventListener('keydown', onEsc);
          overlay.remove();
          startFullscreenBattle({ bossId: flObj.bossId, heroId: selectedHero, towerFloor: flObj });
        });
      });
    }

    document.body.appendChild(overlay);
    renderLobby();
  }

  // ==================== FULLSCREEN 16:9 CINEMATIC RPG BATTLE ====================
  function startFullscreenBattle(opts) {
    if (typeof document === 'undefined') return;
    const old = document.getElementById('v120BossOverlay');
    if (old) old.remove();

    const boss = BOSSES[(opts && opts.bossId) || 'writing'] || BOSSES.writing;
    const hero = HEROES[(opts && opts.heroId) || loadHeroId()] || HEROES.blade;
    const towerFloor = (opts && opts.towerFloor) || null;

    // Sync Atmosphere Weather Engine v118.0 if available
    try {
      const targetWeather = (towerFloor && towerFloor.weather) || boss.weather;
      if (targetWeather && window.IeltsAtmosphereV118 && typeof window.IeltsAtmosphereV118.setPreset === 'function') {
        window.IeltsAtmosphereV118.setPreset(targetWeather);
      }
    } catch (_) {}

    const maxHp = Math.round(boss.maxHp * (towerFloor ? towerFloor.hpScale : 1));
    let bossHp = maxHp;
    let bossShield = boss.maxShield;
    let bossStunned = false;
    let phase2Triggered = false;

    const maxPlayerShields = hero.id === 'champion' ? 4 : 3;
    let playerShields = maxPlayerShields;
    let ultGauge = 0; // 0 -> 100
    let combo = 0;
    let maxCombo = 0;
    let totalDmg = 0;
    let breaksCount = 0;
    let qIdx = 0;
    let locked = false;
    let finished = false;
    let deck = buildDeckForBoss(boss.id);

    const turnLimit = hero.id === 'ranger' ? 12 : 10;
    let timeLeft = turnLimit;
    let turnTimerId = null;

    const overlay = document.createElement('div');
    overlay.id = 'v120BossOverlay';
    overlay.className = 'is-battle';
    overlay.innerHTML =
      `<div class="v120-arena-bg" id="v120ArenaBg" style="background-image:url('${boss.arena}')"></div>` +
      '<div class="v120-arena-floor-vignette"></div>' +
      '<canvas id="v120GlCanvas" class="v120-fx-canvas" aria-hidden="true"></canvas>' +
      '<canvas id="v120VfxCanvas" class="v120-fx-canvas" aria-hidden="true"></canvas>' +
      // Top Cinematic HUD
      '<div class="v120-hud-top">' +
        '<div class="v120-hud-left">' +
          `<div class="v120-hero-badge"><img src="${hero.avatar}" alt="${escapeHtml(hero.name)}" /><div><strong>${escapeHtml(hero.name)}</strong><div id="v120PlayerShields" class="v120-shields"></div></div></div>` +
          `<div class="v120-combo-pill" id="v120ComboPill">🔥 COMBO x0</div>` +
          (towerFloor ? `<div class="v120-tower-pill">🏰 ${escapeHtml(towerFloor.title)} (${towerFloor.band})</div>` : '') +
        '</div>' +
        '<div class="v120-boss-hud">' +
          `<div class="v120-boss-hud-head"><span>${boss.emoji} ${escapeHtml(boss.name)}</span><span id="v120HpText">${bossHp} / ${maxHp} HP</span></div>` +
          '<div class="v120-hp-bar"><div class="v120-hp-trail" id="v120HpTrail" style="width:100%"></div><div class="v120-hp-fill" id="v120HpFill" style="width:100%"></div></div>' +
          '<div class="v120-shield-row">' +
            `<span class="v120-weak-lbl">🛡️ Giáp điểm yếu (${escapeHtml(boss.weakness)}):</span>` +
            '<div class="v120-shield-pips" id="v120BossShields"></div>' +
          '</div>' +
        '</div>' +
        '<div class="v120-hud-right">' +
          '<button type="button" class="v120-close-btn" id="v120BackLobbyBtn">← Sảnh</button>' +
          '<button type="button" class="v120-close-btn" id="v120ExitBattleBtn">✕ Thoát</button>' +
        '</div>' +
      '</div>' +
      // Center Stage: Direct Hero vs Boss Confrontation
      '<div class="v120-battle-stage" id="v120BattleStage">' +
        `<div class="v120-fighter v120-hero-fighter" id="v120HeroFighter">` +
          `<img src="${hero.sprite}" alt="${escapeHtml(hero.name)}" />` +
          '<div class="v120-ground-shadow"></div>' +
        '</div>' +
        `<div class="v120-fighter v120-boss-fighter" id="v120BossFighter">` +
          '<div class="v120-telegraph-ring" id="v120TelegraphRing"></div>' +
          `<img id="v120BossImg" src="${boss.p1}" alt="${escapeHtml(boss.name)}" />` +
          '<div class="v120-ground-shadow is-boss"></div>' +
          `<div class="v120-boss-taunt" id="v120BossTaunt">${escapeHtml(boss.tauntP1)}</div>` +
        '</div>' +
        '<div class="v120-dmg-layer" id="v120DmgLayer"></div>' +
      '</div>' +
      // Cut-in Fullscreen Banner (Phase 2 / Hero Ultimate / Shield Break)
      '<div class="v120-cutin-banner hidden" id="v120CutinBanner"></div>' +
      // Bottom Frosted-Glass IELTS Question Dock + Limit Break Button
      '<div class="v120-battle-dock" id="v120BattleDock">' +
        '<div class="v120-dock-bar">' +
          '<div class="v120-timer-wrap">⏱️ <strong id="v120TimerVal">' + turnLimit.toFixed(1) + 's</strong><div class="v120-timer-track"><div class="v120-timer-fill" id="v120TimerFill" style="width:100%"></div></div></div>' +
          `<button type="button" id="v120UltBtn" class="v120-ult-btn" disabled style="--h-acc:${hero.accent}">⚡ TUYỆT KỸ: ${escapeHtml(hero.ultName)} (<span id="v120UltPct">0</span>%)</button>` +
        '</div>' +
        '<div class="v120-q-prompt" id="v120QPrompt"></div>' +
        '<div class="v120-q-opts" id="v120QOpts"></div>' +
        '<div class="v120-q-fb" id="v120QFb"></div>' +
      '</div>';

    document.body.appendChild(overlay);

    const fx = createCombatFxController(
      overlay.querySelector('#v120GlCanvas'),
      overlay.querySelector('#v120VfxCanvas'),
      boss.accent
    );

    const cleanup = () => {
      finished = true;
      if (turnTimerId) { clearInterval(turnTimerId); turnTimerId = null; }
      fx.destroy();
      document.removeEventListener('keydown', onEsc);
      overlay.remove();
    };
    const onEsc = (e) => { if (e.key === 'Escape') cleanup(); };
    document.addEventListener('keydown', onEsc);

    overlay.querySelector('#v120ExitBattleBtn').addEventListener('click', cleanup);
    overlay.querySelector('#v120BackLobbyBtn').addEventListener('click', () => { cleanup(); openLobby(towerFloor ? 'tower' : 'bosses'); });

    function spawnDmgPopup(text, cls, side) {
      const layer = overlay.querySelector('#v120DmgLayer');
      if (!layer) return;
      const el = document.createElement('div');
      el.className = 'v120-dmg-pop ' + (cls || '');
      el.style.left = side === 'hero' ? '26%' : '71%';
      el.style.top = (28 + Math.random() * 14) + '%';
      el.textContent = text;
      layer.appendChild(el);
      setTimeout(() => { if (el.isConnected) el.remove(); }, 1150);
    }

    function showCutin(title, sub, imgSrc, accent, durationMs) {
      const b = overlay.querySelector('#v120CutinBanner');
      if (!b) return;
      b.style.setProperty('--c-acc', accent || '#f59e0b');
      b.innerHTML =
        (imgSrc ? `<img class="v120-cutin-img" src="${imgSrc}" alt="" />` : '') +
        `<div class="v120-cutin-text"><strong>${escapeHtml(title)}</strong><span>${escapeHtml(sub)}</span></div>`;
      b.classList.remove('hidden');
      setTimeout(() => { if (b.isConnected) b.classList.add('hidden'); }, durationMs || 1350);
    }

    function shakeCamera(heavy) {
      overlay.classList.remove('is-shake', 'is-shake-heavy');
      void overlay.offsetWidth;
      overlay.classList.add(heavy ? 'is-shake-heavy' : 'is-shake');
      setTimeout(() => overlay.classList.remove('is-shake', 'is-shake-heavy'), 460);
    }

    function updateHud() {
      const hpPct = Math.max(0, Math.round((bossHp / maxHp) * 100));
      const hpFill = overlay.querySelector('#v120HpFill');
      const hpTrail = overlay.querySelector('#v120HpTrail');
      const hpText = overlay.querySelector('#v120HpText');
      if (hpFill) hpFill.style.width = hpPct + '%';
      if (hpTrail) setTimeout(() => { if (hpTrail.isConnected) hpTrail.style.width = hpPct + '%'; }, 280);
      if (hpText) hpText.textContent = `${Math.max(0, bossHp)} / ${maxHp} HP`;

      const pSh = overlay.querySelector('#v120PlayerShields');
      if (pSh) pSh.innerHTML = '🛡️'.repeat(Math.max(0, playerShields)) + '🖤'.repeat(Math.max(0, maxPlayerShields - playerShields));

      const bSh = overlay.querySelector('#v120BossShields');
      if (bSh) {
        bSh.innerHTML = bossStunned
          ? '<span class="v120-broken-badge">⚡ ĐÃ PHÁ GIÁP · CHOÁNG (x2 SÁT THƯƠNG!)</span>'
          : Array.from({ length: boss.maxShield }, (_, i) =>
              `<span class="v120-shield-pip${i < bossShield ? ' is-up' : ''}"></span>`
            ).join('');
      }

      const cPill = overlay.querySelector('#v120ComboPill');
      if (cPill) cPill.textContent = `🔥 COMBO x${combo}`;

      const uPct = overlay.querySelector('#v120UltPct');
      const uBtn = overlay.querySelector('#v120UltBtn');
      if (uPct) uPct.textContent = String(Math.min(100, Math.round(ultGauge)));
      if (uBtn) {
        const ready = ultGauge >= 100 && !finished;
        uBtn.disabled = !ready;
        uBtn.classList.toggle('is-ready', ready);
      }
    }

    function dealDamageToBoss(dmg, optsHit) {
      const isBreakBonus = bossStunned;
      const finalDmg = Math.round(dmg * (isBreakBonus ? 2 : 1));
      bossHp = Math.max(0, bossHp - finalDmg);
      totalDmg += finalDmg;

      const heroEl = overlay.querySelector('#v120HeroFighter');
      const bossEl = overlay.querySelector('#v120BossFighter');
      if (heroEl) { heroEl.classList.remove('is-dash'); void heroEl.offsetWidth; heroEl.classList.add('is-dash'); }
      if (bossEl) { bossEl.classList.remove('is-hit'); void bossEl.offsetWidth; bossEl.classList.add('is-hit'); }

      fx.triggerShock(0.73, 0.44, (optsHit && optsHit.color) || hero.accent, Boolean(optsHit && optsHit.isUlt));
      shakeCamera(Boolean(optsHit && (optsHit.isCrit || optsHit.isUlt)));
      spawnDmgPopup(
        (optsHit && optsHit.isUlt ? '⚡ LIMIT BREAK! ' : (optsHit && optsHit.isCrit ? '💥 CRIT! ' : '')) + `-${finalDmg}`,
        (optsHit && (optsHit.isUlt || optsHit.isCrit)) ? 'is-crit' : '',
        'boss'
      );

      // Shield Break check
      if (!bossStunned && bossHp > 0) {
        bossShield = Math.max(0, bossShield - ((optsHit && optsHit.shieldDmg) || 1));
        if (bossShield === 0) {
          bossStunned = true;
          breaksCount++;
          playBattleSfx('break');
          spawnDmgPopup('⚡ SHIELD BREAK! (x2 DMG)', 'is-break', 'boss');
          showCutin('⚡ WEAKNESS SHIELD BREAK!', 'Boss bị choáng 1 lượt — Đòn tiếp theo x2 Sát thương!', '', '#38bdf8', 1150);
        }
      } else if (bossStunned) {
        // Recover shield after stunned hit
        bossStunned = false;
        bossShield = boss.maxShield;
      }

      // Phase-2 Enraged Cut-in at <= 50% HP
      if (!phase2Triggered && bossHp > 0 && bossHp <= maxHp * 0.5) {
        phase2Triggered = true;
        fx.setEnraged(true);
        overlay.classList.add('is-phase2');
        const bImg = overlay.querySelector('#v120BossImg');
        if (bImg) bImg.src = boss.p2;
        const tauntEl = overlay.querySelector('#v120BossTaunt');
        if (tauntEl) tauntEl.textContent = boss.tauntP2;
        showCutin(`🔥 PHASE 2: ${boss.name.toUpperCase()} CUỒNG NỘ!`, boss.tauntP2, boss.p2, boss.p2Color, 1650);
      }

      updateHud();

      if (bossHp <= 0) {
        endBattle(true);
      }
    }

    function hurtPlayer(reason) {
      combo = 0;
      playerShields = Math.max(0, playerShields - 1);
      playBattleSfx('hurt');
      fx.triggerShock(0.26, 0.52, '#ef4444', false);
      shakeCamera(true);
      spawnDmgPopup(reason || '💥 -1 KHIÊN', 'is-hurt', 'hero');
      const heroEl = overlay.querySelector('#v120HeroFighter');
      if (heroEl) { heroEl.classList.remove('is-hit'); void heroEl.offsetWidth; heroEl.classList.add('is-hit'); }
      updateHud();
      if (playerShields <= 0) endBattle(false);
    }

    function startTurnTimer() {
      if (turnTimerId) clearInterval(turnTimerId);
      timeLeft = turnLimit;
      const tVal = overlay.querySelector('#v120TimerVal');
      const tFill = overlay.querySelector('#v120TimerFill');
      const ring = overlay.querySelector('#v120TelegraphRing');
      fx.setDanger(false);
      if (ring) ring.classList.remove('is-charging');

      turnTimerId = setInterval(() => {
        if (finished || locked) return;
        timeLeft = Math.max(0, timeLeft - 0.1);
        if (tVal) tVal.textContent = timeLeft.toFixed(1) + 's';
        if (tFill) tFill.style.width = ((timeLeft / turnLimit) * 100) + '%';
        const danger = timeLeft <= 3.5;
        fx.setDanger(danger);
        if (ring) ring.classList.toggle('is-charging', danger);
        if (timeLeft <= 0) {
          clearInterval(turnTimerId); turnTimerId = null;
          locked = true;
          fx.setDanger(false);
          hurtPlayer('⏰ HẾT GIỜ! -1 KHIÊN');
          if (!finished) setTimeout(() => { qIdx++; renderQuestion(); }, 1100);
        }
      }, 100);
    }

    function renderQuestion() {
      if (finished) return;
      if (qIdx >= deck.length) { deck = buildDeckForBoss(boss.id); qIdx = 0; }
      locked = false;
      const q = deck[qIdx];
      const pEl = overlay.querySelector('#v120QPrompt');
      const oEl = overlay.querySelector('#v120QOpts');
      const fbEl = overlay.querySelector('#v120QFb');
      if (pEl) pEl.textContent = q.prompt;
      if (fbEl) { fbEl.textContent = ''; fbEl.className = 'v120-q-fb'; }
      if (oEl) {
        oEl.innerHTML = q.options.map((opt, idx) =>
          `<button type="button" class="v120-opt-btn" data-opt="${idx}"><span class="v120-opt-key">${['A', 'B', 'C'][idx] || idx + 1}</span><span>${escapeHtml(opt.text)}</span></button>`
        ).join('');
        oEl.querySelectorAll('[data-opt]').forEach(btn => {
          btn.addEventListener('click', () => {
            if (locked || finished) return;
            locked = true;
            if (turnTimerId) { clearInterval(turnTimerId); turnTimerId = null; }
            fx.setDanger(false);
            const idx = Number(btn.getAttribute('data-opt'));
            const ok = q.options[idx] && q.options[idx].isCorrect;
            oEl.querySelectorAll('[data-opt]').forEach((b, bi) => {
              if (q.options[bi].isCorrect) b.classList.add('is-correct');
              else if (bi === idx) b.classList.add('is-wrong');
            });

            if (ok) {
              combo++;
              if (combo > maxCombo) maxCombo = combo;
              const elapsed = turnLimit - timeLeft;
              const isCrit = elapsed <= 3.8;
              let dmg = 26 + combo * 4;
              if (isCrit) dmg = Math.round(dmg * (hero.id === 'blade' ? 1.55 : 1.35));
              const ultGain = (isCrit ? 48 : 34) * (hero.id === 'mage' ? 1.15 : 1);
              ultGauge = Math.min(100, ultGauge + ultGain);
              playBattleSfx(isCrit ? 'crit' : 'hit');
              if (fbEl) {
                fbEl.className = 'v120-q-fb is-ok';
                fbEl.innerHTML = `✅ ${isCrit ? 'CHÍ MẠNG SIÊU TỐC! ' : 'CHÍNH XÁC! '}${escapeHtml(q.explain)}`;
              }
              dealDamageToBoss(dmg, { isCrit, shieldDmg: isCrit ? 2 : 1, color: hero.accent });
            } else {
              if (fbEl) {
                fbEl.className = 'v120-q-fb is-err';
                fbEl.innerHTML = `💡 ${escapeHtml(q.explain)}`;
              }
              hurtPlayer('💥 BOSS PHẢN ĐÒN! -1 KHIÊN');
            }

            if (!finished) {
              setTimeout(() => { qIdx++; renderQuestion(); }, 1350);
            }
          });
        });
      }
      startTurnTimer();
    }

    // Hero Limit Break Button
    const ultBtn = overlay.querySelector('#v120UltBtn');
    if (ultBtn) {
      ultBtn.addEventListener('click', () => {
        if (finished || ultGauge < 100) return;
        ultGauge = 0;
        if (hero.id === 'champion') playerShields = Math.min(maxPlayerShields, playerShields + 1);
        playBattleSfx('ult');
        showCutin(`⚡ ${hero.ultName}!`, hero.ultDesc, hero.cutin, hero.accent, 1500);
        setTimeout(() => {
          if (!finished) dealDamageToBoss(hero.ultDmg, { isUlt: true, isCrit: true, shieldDmg: hero.ultShieldBreak, color: hero.accent });
        }, 320);
      });
    }

    function endBattle(won) {
      finished = true;
      if (turnTimerId) { clearInterval(turnTimerId); turnTimerId = null; }
      fx.setDanger(false);
      fx.setEnraged(false);

      const rank = won ? (maxCombo >= 4 && playerShields >= maxPlayerShields - 1 ? 'SSS' : (playerShields >= 2 ? 'S' : 'A')) : 'C';
      const rewardCoins = won ? ((towerFloor && towerFloor.rewardCoins) || 45) : 10;

      if (won) {
        playBattleSfx('victory');
        fx.triggerDisintegrate();
        const bEl = overlay.querySelector('#v120BossFighter');
        if (bEl) bEl.classList.add('is-defeated');

        // Persist Tower Floor + Matcha Coins + XP
        if (towerFloor) {
          const ts = loadTowerState();
          if (towerFloor.floor > ts.maxCleared) {
            ts.maxCleared = towerFloor.floor;
            ts.bestBand = towerFloor.band;
          }
          ts.totalWins = (ts.totalWins || 0) + 1;
          saveTowerState(ts);
        }
        try {
          if (window.IeltsDreamDeskV104) {
            const dd = window.IeltsDreamDeskV104.loadState();
            dd.coins = (dd.coins || 0) + rewardCoins;
            window.IeltsDreamDeskV104.saveState(dd);
          }
          if (window.appState) {
            window.appState.xp = (Number(window.appState.xp) || 0) + (won ? 60 : 15);
            if (typeof window.saveState === 'function') window.saveState();
            if (typeof window.updateHeaderAndKPIs === 'function') window.updateHeaderAndKPIs();
          }
        } catch (_) {}
      }

      const summary = {
        bossId: boss.id,
        heroId: hero.id,
        rank,
        maxCombo,
        totalDmg,
        breaks: breaksCount,
        towerLabel: towerFloor ? `${towerFloor.title} (${towerFloor.band})` : boss.subtitle
      };

      const dock = overlay.querySelector('#v120BattleDock');
      if (dock) {
        const nextFloor = towerFloor ? TOWER_FLOORS.find(x => x.floor === towerFloor.floor + 1) : null;
        dock.innerHTML =
          '<div class="v120-result-box">' +
            `<div class="v120-result-head">` +
              `<img class="v120-chest-img" src="${won ? './assets/boss-art/chest_open.webp' : './assets/boss-art/chest_closed.webp'}" alt="" />` +
              '<div>' +
                `<h3>${won ? `🏆 CHIẾN THẮNG! HẠ GỤC ${escapeHtml(boss.name.toUpperCase())} · RANK ${rank}` : `💔 BẠI TRẬN TRƯỚC ${escapeHtml(boss.name.toUpperCase())}`}</h3>` +
                `<p>🔥 Max Combo: <strong>x${maxCombo}</strong> · ⚔️ Tổng sát thương: <strong>${totalDmg}</strong> · ⚡ Phá giáp: <strong>${breaksCount}</strong> · 🪙 <strong>+${rewardCoins} Matcha Coins</strong></p>` +
              '</div>' +
            '</div>' +
            '<div class="v120-result-actions">' +
              (won && nextFloor ? `<button type="button" id="v120NextFloorBtn" class="v120-start-btn" style="padding:10px 18px;font-size:13px;">🏰 Lên Tầng ${nextFloor.floor} (${nextFloor.band})</button>` : '') +
              '<button type="button" id="v120ReplayBtn" class="v120-tab-btn is-active">🔄 Đấu lại</button>' +
              (won ? '<button type="button" id="v120Poster2kBtn" class="v120-tab-btn">📸 Poster 2K (16:9)</button>' : '') +
              (won ? '<button type="button" id="v120Poster916Btn" class="v120-tab-btn">📱 Story 9:16</button>' : '') +
              '<button type="button" id="v120ResLobbyBtn" class="v120-tab-btn">🐉 Về Sảnh Boss</button>' +
            '</div>' +
          '</div>';

        const nfBtn = dock.querySelector('#v120NextFloorBtn');
        if (nfBtn && nextFloor) nfBtn.addEventListener('click', () => { cleanup(); startFullscreenBattle({ bossId: nextFloor.bossId, heroId: hero.id, towerFloor: nextFloor }); });
        dock.querySelector('#v120ReplayBtn').addEventListener('click', () => { cleanup(); startFullscreenBattle({ bossId: boss.id, heroId: hero.id, towerFloor }); });
        const p2k = dock.querySelector('#v120Poster2kBtn');
        if (p2k) p2k.addEventListener('click', () => exportBattlePoster(summary, '16:9'));
        const p916 = dock.querySelector('#v120Poster916Btn');
        if (p916) p916.addEventListener('click', () => exportBattlePoster(summary, '9:16'));
        dock.querySelector('#v120ResLobbyBtn').addEventListener('click', () => { cleanup(); openLobby(towerFloor ? 'tower' : 'bosses'); });
      }
    }

    updateHud();
    renderQuestion();
  }

  window.IeltsBossAAA_V120 = {
    version: '120.0',
    HEROES,
    BOSSES,
    TOWER_FLOORS,
    QUESTION_BANKS,
    loadTowerState,
    saveTowerState,
    openLobby,
    startFullscreenBattle,
    exportBattlePoster
  };
})();
