/**
 * IELTS Mastery Studio v102.0 — Đợt 3: Mở Rộng Chiều Sâu Speaking Roleplay
 *  - +6 chủ đề Chặng 0 (<5.5): Part 1 Sinh tồn siêu gọn 2–3 câu dễ thuộc
 *  - +8 chủ đề Chặng 3 (7.5–8.5+): Phản biện Part 3 có Câu hỏi xoáy ngược (followUpChallenge) & Chiến thuật giữ lập luận
 *  - Tổng cùng 12 chủ đề Gen Z gốc = 26 chủ đề Speaking Roleplay (78 cụm Before → After)
 */
(function initContentSpeakingV102() {
  'use strict';

  if (window.IeltsSpeakingPackV102) return;

  const EXTRA_TOPICS = [
    // ==================== 6 CHỦ ĐỀ CHẶNG 0 (<5.5 — PART 1 SINH TỒN) ====================
    {
      id: 'st-hometown',
      stage: 'starter',
      title: 'Quê quán & Nơi sinh sống',
      badge: '🌱 Chặng 0 · Home',
      part1: 'Where is your hometown, and what do you like most about living there?',
      part2: 'Describe a neighborhood or area in your hometown that you enjoy visiting.',
      part3: 'Why do many young people move from small provinces to major cities?',
      band55: 'My hometown is a small city in Vietnam. It is very quiet and has good food. I like living there because my family is there.',
      band65: 'I come from a peaceful provincial town in northern Vietnam. What I enjoy most about it is the relaxed pace of life and affordable street food, though I currently stay in the city for university.',
      band80: 'I hail from a tranquil provincial town known for its tight-knit community and vibrant morning markets. While the slower tempo makes it an ideal place to unwind, I relocated to the capital to access broader career prospects.',
      upgrades: [
        { before: 'come from a small city', after: 'hail from a tranquil provincial town', meaning: 'đến từ một thị xã yên bình' },
        { before: 'life is very slow', after: 'a relaxed pace of life', meaning: 'nhịp sống thư thái' },
        { before: 'friendly neighbors', after: 'a tight-knit community', meaning: 'cộng đồng gắn kết' }
      ]
    },
    {
      id: 'st-major-work',
      stage: 'starter',
      title: 'Ngành học & Công việc hằng ngày',
      badge: '🌱 Chặng 0 · Study',
      part1: 'Do you work or are you a student? Why did you choose your major or job?',
      part2: 'Describe a subject or skill from your study or work that you find genuinely useful.',
      part3: 'Should universities focus more on practical skills than academic theory?',
      band55: 'I am a third-year student studying economics. I chose it because it is easy to find a job after I finish university.',
      band65: 'I am currently a final-year university student majoring in economics. I picked this field because it combines analytical thinking with solid career opportunities across banking and tech.',
      band80: 'I am wrapping up my undergraduate degree in economics. I was drawn to the discipline because it sharpens quantitative reasoning while opening versatile career pathways in both finance and data analytics.',
      upgrades: [
        { before: 'study economics', after: 'major in economics', meaning: 'học chuyên ngành kinh tế' },
        { before: 'easy to find a job', after: 'solid career opportunities', meaning: 'cơ hội nghề nghiệp vững chắc' },
        { before: 'finish university', after: 'wrap up my undergraduate degree', meaning: 'hoàn tất bậc đại học' }
      ]
    },
    {
      id: 'st-weekend',
      stage: 'starter',
      title: 'Thói quen cuối tuần',
      badge: '🌱 Chặng 0 · Routine',
      part1: 'How do you usually spend your weekends? Do you prefer staying in or going out?',
      part2: 'Describe a relaxing weekend you had recently that helped you recharge.',
      part3: 'Do you think people today have less genuine rest on weekends than in the past?',
      band55: 'On weekends I usually sleep late and watch YouTube. Sometimes I go to a coffee shop with my friends to talk.',
      band65: 'I usually split my weekends between catching up on sleep and hanging out at a quiet café with close friends. It helps me recharge before Monday starts.',
      band80: 'I tend to strike a balance between solitary downtime and low-key socializing—catching up on sleep on Saturday morning, then unwinding over coffee with close friends to reset mentally for the week ahead.',
      upgrades: [
        { before: 'sleep late', after: 'catch up on sleep', meaning: 'ngủ bù cuối tuần' },
        { before: 'feel fresh again', after: 'recharge / reset mentally', meaning: 'nạp lại năng lượng tinh thần' },
        { before: 'meet friends', after: 'low-key socializing with close friends', meaning: 'gặp gỡ bạn thân nhẹ nhàng' }
      ]
    },
    {
      id: 'st-food-drink',
      stage: 'starter',
      title: 'Đồ ăn & Thói quen ăn uống',
      badge: '🌱 Chặng 0 · Food',
      part1: 'What kind of food do you eat most often? Do you like cooking at home?',
      part2: 'Describe a simple homemade dish or street food you enjoy eating regularly.',
      part3: 'Why has food delivery become so popular among students and young workers?',
      band55: 'I eat rice and vegetables every day. I like cooking at home because it is cheap and cleaner than eating outside.',
      band65: 'Most weekdays I cook simple meals like stir-fried vegetables and grilled chicken. Preparing food at home saves a lot of money and lets me control how healthy my diet is.',
      band80: 'On busy weekdays I gravitate toward quick, nutrient-dense home-cooked meals. Cooking from scratch not only stretches my monthly budget but also helps me avoid excess sodium and ultra-processed ingredients.',
      upgrades: [
        { before: 'cook at home', after: 'cook from scratch', meaning: 'tự nấu từ nguyên liệu tươi' },
        { before: 'save money', after: 'stretch my monthly budget', meaning: 'tối ưu ngân sách hàng tháng' },
        { before: 'healthy food', after: 'nutrient-dense meals', meaning: 'bữa ăn giàu dinh dưỡng' }
      ]
    },
    {
      id: 'st-weather',
      stage: 'starter',
      title: 'Thời tiết & Mùa yêu thích',
      badge: '🌱 Chặng 0 · Weather',
      part1: 'What kind of weather do you like best? Does the weather affect your mood?',
      part2: 'Describe a time when unexpected weather changed your outdoor plans.',
      part3: 'How are extreme weather events affecting daily life in big cities?',
      band55: 'I like autumn because it is cool and not too hot. When it rains heavily, I feel tired and do not want to go out.',
      band65: 'I definitely prefer cool autumn days with a light breeze. Heavy summer rain often makes commuting stressful and puts a damper on my energy levels.',
      band80: 'Crisp autumn mornings with mild sunshine are easily my favorite. Conversely, relentless summer downpours snarl city traffic and noticeably sap my productivity throughout the day.',
      upgrades: [
        { before: 'cool autumn', after: 'crisp autumn mornings', meaning: 'buổi sáng thu se lạnh trong lành' },
        { before: 'make me less happy', after: 'put a damper on my energy', meaning: 'làm tụt hứng / giảm năng lượng' },
        { before: 'heavy rain', after: 'relentless downpours', meaning: 'những cơn mưa xối xả kéo dài' }
      ]
    },
    {
      id: 'st-ielts-goal',
      stage: 'starter',
      title: 'Mục tiêu học Tiếng Anh & IELTS',
      badge: '🌱 Chặng 0 · Goal',
      part1: 'Why are you learning English right now, and which skill do you find hardest?',
      part2: 'Describe a study method or app that has helped you improve your English.',
      part3: 'Will real-time AI translators ever make learning foreign languages unnecessary?',
      band55: 'I learn English to get IELTS 6.5 for graduation and a better job. Speaking is the hardest because I am shy and forget words.',
      band65: 'I am preparing for IELTS mainly to meet my university graduation requirement and apply to international companies. Speaking is my biggest hurdle because I sometimes hesitate when searching for the right phrase.',
      band80: 'I am targeting a high IELTS score to unlock global career mobility and graduate scholarships. Speaking remains my primary bottleneck—not from lack of vocabulary, but from translating ideas in real time under pressure.',
      upgrades: [
        { before: 'the hardest part', after: 'my biggest hurdle / bottleneck', meaning: 'rào cản lớn nhất của tôi' },
        { before: 'stop and think', after: 'hesitate when searching for the right phrase', meaning: 'ngập ngừng khi tìm cụm từ đúng' },
        { before: 'better job abroad', after: 'unlock global career mobility', meaning: 'mở khóa cơ hội nghề nghiệp toàn cầu' }
      ]
    },

    // ==================== 8 CHỦ ĐỀ CHẶNG 3 (7.5–8.5+ — PHẢN BIỆN PART 3 CÓ XOÁY NGƯỢC) ====================
    {
      id: 'p3-ai-workforce',
      stage: 'advanced',
      title: 'AI thay thế nhân sự & Thuế tự động hóa',
      badge: '🎯 Part 3 · AI',
      part1: 'Which routine tasks in your industry are already handled by AI?',
      part2: 'Describe a job role you believe will change dramatically within the next five years.',
      part3: 'Should governments tax companies that replace human employees with AI systems?',
      followUpChallenge: 'Giám khảo xoáy ngược: "Nếu đánh thuế AI, chẳng phải doanh nghiệp trong nước sẽ tụt hậu so với đối thủ nước ngoài không bị đánh thuế sao?"',
      counterStrategy: 'Thừa nhận rủi ro cạnh tranh (concession: "That is a legitimate competitiveness concern"), sau đó đề xuất cơ chế hoàn thuế nếu doanh nghiệp tái đào tạo nhân sự (retraining tax credits) thay vì đánh thuế cứng.',
      band55: 'Yes, I think governments should tax AI companies so poor workers can get money. Otherwise many people will lose jobs.',
      band65: 'A modest automation levy could fund retraining programs for displaced workers, though governments must be careful not to discourage technological innovation.',
      band80: 'Rather than imposing a punitive flat tax on AI—which risks driving innovation offshore—policymakers could pair targeted levies on windfall automation profits with generous tax credits for firms that actively reskill displaced staff.',
      upgrades: [
        { before: 'tax AI companies', after: 'pair targeted levies with reskilling tax credits', meaning: 'kết hợp thuế có mục tiêu với ưu đãi tái đào tạo' },
        { before: 'workers who lose jobs', after: 'displaced workers / staff', meaning: 'người lao động bị thay thế' },
        { before: 'companies move abroad', after: 'risk driving innovation offshore', meaning: 'nguy cơ đẩy đổi mới ra nước ngoài' }
      ]
    },
    {
      id: 'p3-housing-policy',
      stage: 'advanced',
      title: 'Khủng hoảng nhà ở & Kiểm soát giá thuê',
      badge: '🎯 Part 3 · Housing',
      part1: 'Is renting an apartment affordable for young graduates in your city?',
      part2: 'Describe an urban neighborhood that has changed rapidly due to new development.',
      part3: 'Should cities cap residential rents, or focus on building denser public housing?',
      followUpChallenge: 'Giám khảo xoáy ngược: "Nếu trần giá thuê khiến chủ nhà ngừng bảo trì căn hộ hoặc rút nhà khỏi thị trường cho thuê, người trẻ có thực sự được lợi không?"',
      counterStrategy: 'Phân biệt ngắn hạn vs dài hạn: trần giá cứng gây khan hiếm nguồn cung, nên giải pháp bền vững là "soft rent stabilization" đi kèm mở rộng mật độ nhà ở gần ga tàu điện.',
      band55: 'Cities should limit rent prices because young people cannot pay. If rent is cheaper, everyone can live near work.',
      band65: 'Strict rent caps offer quick relief for tenants, but economists warn they can reduce new housing construction. Expanding affordable public housing near transit hubs is more sustainable.',
      band80: 'Hard rent freezes often backfire by discouraging private maintenance and shrinking rental supply. A more durable strategy pairs soft stabilization rules with transit-oriented zoning reform to expand housing supply near metro corridors.',
      upgrades: [
        { before: 'have opposite bad effect', after: 'backfire by shrinking rental supply', meaning: 'phản tác dụng khi thu hẹp nguồn cung thuê' },
        { before: 'build houses near stations', after: 'transit-oriented zoning reform', meaning: 'quy hoạch mật độ cao gắn với giao thông công cộng' },
        { before: 'long-lasting solution', after: 'a more durable strategy', meaning: 'chiến lược bền vững hơn' }
      ]
    },
    {
      id: 'p3-aging-society',
      stage: 'advanced',
      title: 'Già hóa dân số & Tuổi nghỉ hưu',
      badge: '🎯 Part 3 · Society',
      part1: 'Do older adults in your country usually live with their children or independently?',
      part2: 'Describe an older person who remains remarkably active in their community.',
      part3: 'Is raising the mandatory retirement age the fairest way to sustain pension systems?',
      followUpChallenge: 'Giám khảo xoáy ngược: "Tăng tuổi nghỉ hưu có công bằng với công nhân lao động chân tay vốn đã suy giảm sức khỏe ở tuổi 55–60 không?"',
      counterStrategy: 'Bác bỏ giải pháp đồng loạt ("one-size-fits-all"): đề xuất tuổi hưu linh hoạt theo nhóm ngành nặng nhọc vs trí óc + khuyến khích bán thời gian cho người lớn tuổi.',
      band55: 'Raising retirement age is good because people live longer now. They can keep working and pay taxes for the government.',
      band65: 'Raising the retirement age helps reduce pension pressure, yet it is unfair to manual laborers whose bodies wear out earlier than office workers.',
      band80: 'A uniform increase in retirement age overlooks stark disparities in physical wear and tear between manual trades and desk-based roles. Phased, flexible retirement paired with ergonomic retraining is far more equitable.',
      upgrades: [
        { before: 'same rule for everyone', after: 'a uniform / one-size-fits-all increase', meaning: 'mức tăng cào bằng thiếu linh hoạt' },
        { before: 'hard physical work hurts body', after: 'stark disparities in physical wear and tear', meaning: 'chênh lệch lớn về hao mòn thể chất' },
        { before: 'retire slowly', after: 'phased, flexible retirement', meaning: 'nghỉ hưu linh hoạt theo lộ trình' }
      ]
    },
    {
      id: 'p3-gig-economy',
      stage: 'advanced',
      title: 'Kinh tế Gig & Bảo vệ lao động tự do',
      badge: '🎯 Part 3 · Gig',
      part1: 'Have you or your friends ever tried freelance or app-based delivery work?',
      part2: 'Describe a flexible job that appeals to university students or fresh graduates.',
      part3: 'Should ride-hailing and delivery platforms be forced to classify drivers as full-time staff?',
      followUpChallenge: 'HR / Giám khảo xoáy ngược: "Nếu ép nền tảng đóng toàn bộ phúc lợi như nhân viên chính thức, giá dịch vụ tăng vọt và tài xế mất quyền tự do chọn giờ làm thì sao?"',
      counterStrategy: 'Đưa ra mô hình "hạng lao động thứ ba" (portable benefits): giữ nguyên sự linh hoạt giờ giấc nhưng trích % nhỏ trên mỗi chuyến xe vào quỹ bảo hiểm y tế & tai nạn di động.',
      band55: 'Yes, apps make a lot of money so they should give drivers insurance and holidays like normal office workers.',
      band65: 'Gig workers deserve basic accident insurance and fair pay, although forcing strict full-time contracts might take away the flexible hours that many students rely on.',
      band80: 'Forcing binary full-time classification could erode the scheduling autonomy that attracts gig workers in the first place. A pragmatic middle ground is mandating portable benefits funded proportionally per completed task.',
      upgrades: [
        { before: 'freedom to choose hours', after: 'scheduling autonomy', meaning: 'quyền tự chủ lịch làm việc' },
        { before: 'a fair middle solution', after: 'a pragmatic middle ground', meaning: 'giải pháp dung hòa thực tế' },
        { before: 'insurance that follows worker', after: 'portable benefits', meaning: 'phúc lợi di động gắn theo cá nhân' }
      ]
    },
    {
      id: 'p3-university-value',
      stage: 'advanced',
      title: 'Giá trị Bằng Đại học vs Kỹ năng Thực chiến',
      badge: '🎯 Part 3 · Edu',
      part1: 'Do employers in your field still check university grades closely?',
      part2: 'Describe a practical skill you learned outside the traditional classroom.',
      part3: 'Are traditional four-year university degrees losing their return on investment?',
      followUpChallenge: 'HR xoáy ngược: "Nếu kỹ năng nào cũng học được trên YouTube và khóa ngắn hạn, tại sao các tập đoàn lớn vẫn ưu tiên ứng viên tốt nghiệp đại học uy tín?"',
      counterStrategy: 'Phân tách giữa "kiến thức kỹ thuật" (dễ học online) và "tín hiệu kỷ luật, tư duy hệ thống & mạng lưới đồng môn" (signaling value & peer network) mà đại học vẫn mang lại.',
      band55: 'University costs too much money and teaches old theory. Short online courses are faster and better for getting a job.',
      band65: 'While tuition costs have soared, a university degree still signals persistence and foundational thinking, especially in fields like engineering or law.',
      band80: 'While escalating tuition has compressed the financial payoff of generalist degrees, higher education still provides durable signaling value, structured peer networks, and deep analytical rigor that fragmented short courses rarely replicate.',
      upgrades: [
        { before: 'less worth the money', after: 'compressed the financial payoff', meaning: 'thu hẹp tỷ suất sinh lời tài chính' },
        { before: 'shows you are reliable', after: 'durable signaling value', meaning: 'giá trị tín hiệu bền vững với nhà tuyển dụng' },
        { before: 'short scattered courses', after: 'fragmented short courses', meaning: 'các khóa học ngắn rời rạc' }
      ]
    },
    {
      id: 'p3-climate-equity',
      stage: 'advanced',
      title: 'Chuyển dịch Xanh & Công bằng giữa các quốc gia',
      badge: '🎯 Part 3 · Climate',
      part1: 'What small eco-friendly habits are easiest for young people to keep up?',
      part2: 'Describe a green initiative in your city that actually works well.',
      part3: 'Should developing nations be held to the same emissions deadlines as wealthy countries?',
      followUpChallenge: 'Giám khảo xoáy ngược: "Nhưng nếu các nước đang phát triển tiếp tục dùng than đá để tăng trưởng, chẳng phải cả hành tinh vẫn sẽ chịu thảm họa khí hậu chung sao?"',
      counterStrategy: 'Dùng nguyên tắc "trách nhiệm chung nhưng có phân biệt" (common but differentiated responsibilities): các nước phát triển cần chuyển giao công nghệ sạch & tài trợ vốn lãi suất thấp để nước đang phát triển đi tắt sang năng lượng tái tạo.',
      band55: 'Rich countries polluted more in the past, so they should pay more and let poor countries grow their economy first.',
      band65: 'Developing countries still need affordable power to lift citizens out of poverty, so wealthy nations should help finance clean energy transitions rather than imposing identical deadlines.',
      band80: 'Applying identical decarbonization timelines ignores historical emissions and urgent development needs. The only viable path is differentiated targets backed by concessional green financing and open clean-tech transfer from wealthy economies.',
      upgrades: [
        { before: 'same deadlines for all', after: 'identical decarbonization timelines', meaning: 'lộ trình giảm carbon giống hệt nhau' },
        { before: 'cheap loans for green power', after: 'concessional green financing', meaning: 'tài chính xanh ưu đãi' },
        { before: 'different fair goals', after: 'differentiated targets', meaning: 'mục tiêu phân hóa công bằng' }
      ]
    },
    {
      id: 'p3-attention-economy',
      stage: 'advanced',
      title: 'Kinh tế Chú ý & Luật giới hạn Thuật toán',
      badge: '🎯 Part 3 · Media',
      part1: 'How many hours a day do you spend on short-form video platforms?',
      part2: 'Describe a period when you intentionally cut down your screen time.',
      part3: 'Should governments regulate addictive social media algorithms the same way they regulate tobacco?',
      followUpChallenge: 'Giám khảo xoáy ngược: "Kiểm soát thuật toán đề xuất có nguy cơ biến thành kiểm duyệt nội dung và xâm phạm quyền tự do lựa chọn của người trưởng thành không?"',
      counterStrategy: 'Tách bạch "kiểm duyệt nội dung" (content censorship) với "minh bạch thiết kế gây nghiện" (regulating dark patterns như autoplay vô tận ở trẻ vị thành niên + cho phép tắt feed thuật toán).',
      band55: 'Yes, TikTok and social media are very addictive like cigarettes, so the government must control them strictly.',
      band65: 'Platforms design infinite scrolling to keep users hooked, so regulating addictive features for teenagers makes sense without banning free speech.',
      band80: 'Regulating persuasive design—such as disabling infinite autoplay for minors and mandating chronological feed options—addresses compulsive engagement without crossing into heavy-handed content censorship.',
      upgrades: [
        { before: 'addictive app design', after: 'persuasive design / dark patterns', meaning: 'thiết kế thao túng hành vi gây nghiện' },
        { before: 'strict content control', after: 'heavy-handed content censorship', meaning: 'kiểm duyệt nội dung nặng tay' },
        { before: 'feed sorted by time', after: 'chronological feed options', meaning: 'tùy chọn bảng tin theo thời gian thực' }
      ]
    },
    {
      id: 'p3-urban-loneliness',
      stage: 'advanced',
      title: 'Cô đơn Đô thị & Không gian Thứ ba (Third Places)',
      badge: '🎯 Part 3 · Urban',
      part1: 'Where do young adults in your city usually meet up besides work or home?',
      part2: 'Describe a public space—like a park or library—where people feel welcome without spending money.',
      part3: 'Is urban loneliness mainly a personal lifestyle choice or a failure of modern city planning?',
      followUpChallenge: 'Giám khảo xoáy ngược: "Với mạng xã hội và ứng dụng hẹn hò tiện lợi như hiện nay, liệu việc đầu tư xây thêm công viên hay thư viện có thực sự kéo người trẻ ra khỏi màn hình không?"',
      counterStrategy: 'Chỉ ra nghịch lý kết nối số: tương tác online thiếu sự gắn kết thể chất; khi thành phố có "third places" miễn phí, đi bộ thuận tiện (walkable squares, cộng đồng chạy bộ/CLB), người trẻ vẫn ưu tiên gặp mặt thật.',
      band55: 'Many young people feel lonely in big cities because they work too much and live in small apartments with no friends nearby.',
      band65: 'Urban loneliness is partly driven by long working hours, but disappearing free public spaces also forces young people to pay money just to socialize.',
      band80: 'While digital habits play a role, urban loneliness is deeply structural: car-centric sprawl and the commercialization of leisure have eroded free "third places" where spontaneous, low-cost community ties naturally form.',
      upgrades: [
        { before: 'free hangout places', after: 'accessible "third places"', meaning: 'không gian thứ ba ngoài nhà và công sở' },
        { before: 'must pay to have fun', after: 'the commercialization of leisure', meaning: 'sự thương mại hóa hoạt động giải trí' },
        { before: 'natural friendships', after: 'spontaneous community ties', meaning: 'sự gắn kết cộng đồng tự nhiên' }
      ]
    }
  ];

  window.IeltsSpeakingPackV102 = {
    version: '102.0',
    EXTRA_TOPICS
  };
})();
