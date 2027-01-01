/**
 * IELTS Mastery Studio v101.0 — Đợt 2: Kho Nội Dung Game Hóa 4 Kỹ Năng
 *  - MINIMAL_PAIRS: 12 → 40 cặp âm dễ nhầm (+28 cặp chuẩn IPA cho Minimal Pairs Audio Rush 0ms)
 *  - READING_MICRO_DRILLS: 24 → 60 câu (+36 câu TFNG, Paraphrase, Hedging, Reference, Contrast có gắn stage)
 *  - GRAMMAR_UPGRADE_LAB: 32 → 50 câu (+18 câu nâng cấp C1–C2 cho C1 Sentence Upgrade Blitz)
 *  - Tự động hợp nhất vào __INLINE_SKILL_DATA__ lẫn window.* runtime (0 trùng lặp)
 */
(function initContentGamesSkillsV101() {
  'use strict';

  if (window.IeltsSkillGamesBankV101) return;

  // ==================== 1. MINIMAL PAIRS (+28 → 40 CẶP) ====================
  const MINIMAL_PAIRS_V101_EXTRA = [
    ['seat', 'sit', '/iː/ vs /ɪ/'],
    ['beat', 'bit', '/iː/ vs /ɪ/'],
    ['heat', 'hit', '/iː/ vs /ɪ/'],
    ['feel', 'fill', '/iː/ vs /ɪ/'],
    ['reach', 'rich', '/iː/ vs /ɪ/'],
    ['man', 'men', '/æ/ vs /e/'],
    ['pan', 'pen', '/æ/ vs /e/'],
    ['sand', 'send', '/æ/ vs /e/'],
    ['flash', 'flesh', '/æ/ vs /e/'],
    ['full', 'fool', '/ʊ/ vs /uː/'],
    ['suit', 'soot', '/uː/ vs /ʊ/'],
    ['heart', 'hut', '/ɑː/ vs /ʌ/'],
    ['march', 'much', '/ɑː/ vs /ʌ/'],
    ['short', 'shot', '/ɔː/ vs /ɒ/'],
    ['caught', 'cot', '/ɔː/ vs /ɒ/'],
    ['bird', 'bed', '/ɜː/ vs /e/'],
    ['turn', 'ten', '/ɜː/ vs /e/'],
    ['three', 'free', '/θ/ vs /f/'],
    ['thank', 'tank', '/θ/ vs /t/'],
    ['breathe', 'breeze', '/ð/ vs /z/'],
    ['sip', 'ship', '/s/ vs /ʃ/'],
    ['sell', 'shell', '/s/ vs /ʃ/'],
    ['chair', 'share', '/tʃ/ vs /ʃ/'],
    ['joke', 'choke', '/dʒ/ vs /tʃ/'],
    ['vest', 'west', '/v/ vs /w/'],
    ['back', 'bag', '/k/ vs /g/ (âm cuối)'],
    ['cap', 'cab', '/p/ vs /b/ (âm cuối)'],
    ['rice', 'rise', '/s/ vs /z/ (âm cuối)']
  ];

  // ==================== 2. READING MICRO-DRILLS (+36 → 60 CÂU) ====================
  const READING_DRILLS_V101_EXTRA = {
    tfng: [
      {
        stage: 'starter',
        passage: 'All first-year undergraduates at Northbridge University must complete a two-hour library orientation before borrowing print textbooks.',
        statement: 'Second-year students are required to attend the library orientation every semester.',
        options: ['TRUE', 'FALSE', 'NOT GIVEN'],
        answer: 'NOT GIVEN',
        explain: 'Đoạn văn chỉ nêu quy định cho sinh viên năm nhất (first-year), không hề nhắc sinh viên năm hai có phải học lại hay không → NOT GIVEN.'
      },
      {
        stage: 'starter',
        passage: 'The municipal bike-share fleet grew from 400 bicycles in 2021 to 1,200 bicycles in 2025, cutting short car trips by 18%.',
        statement: 'The number of shared bicycles in the city tripled between 2021 and 2025.',
        options: ['TRUE', 'FALSE', 'NOT GIVEN'],
        answer: 'TRUE',
        explain: 'Tăng từ 400 lên 1.200 chiếc đúng bằng gấp 3 lần (tripled) → TRUE.'
      },
      {
        stage: 'starter',
        passage: 'Entrance to the Botanical Conservatory is free on Tuesday mornings, though visitors still need to reserve a timed ticket online.',
        statement: 'Visitors can walk into the conservatory on Tuesday mornings without booking in advance.',
        options: ['TRUE', 'FALSE', 'NOT GIVEN'],
        answer: 'FALSE',
        explain: 'Đoạn văn nêu rõ du khách vẫn phải đặt vé hẹn giờ online trước ("still need to reserve a timed ticket online") → FALSE.'
      },
      {
        stage: 'bridge',
        passage: 'Although electric buses cost roughly 40% more to purchase upfront than diesel models, transit agencies recoup the difference within four years through lower fuel and brake maintenance bills.',
        statement: 'Electric buses remain more expensive to operate than diesel buses over a five-year period.',
        options: ['TRUE', 'FALSE', 'NOT GIVEN'],
        answer: 'FALSE',
        explain: 'Cơ quan giao thông thu hồi khoản chênh lệch chỉ sau 4 năm nhờ tiết kiệm nhiên liệu & bảo trì, nên sau 5 năm xe buýt điện rẻ hơn → FALSE.'
      },
      {
        stage: 'bridge',
        passage: 'Surveyed software engineers reported higher job satisfaction under a four-day workweek, yet managers noted that client response times on Fridays required a rotating on-call roster.',
        statement: 'Clients complained frequently about slower Friday replies during the four-day trial.',
        options: ['TRUE', 'FALSE', 'NOT GIVEN'],
        answer: 'NOT GIVEN',
        explain: 'Bài chỉ nói quản lý phải bố trí lịch trực xoay vòng thứ Sáu, không hề nhắc khách hàng có phàn nàn thường xuyên hay không → NOT GIVEN.'
      },
      {
        stage: 'bridge',
        passage: 'Permeable asphalt pavements allow storm runoff to filter directly into gravel beds below, lowering street flooding by up to 60% during heavy monsoon downpours.',
        statement: 'Permeable asphalt reduces surface flooding by channeling rainwater into underground gravel layers.',
        options: ['TRUE', 'FALSE', 'NOT GIVEN'],
        answer: 'TRUE',
        explain: '"filter directly into gravel beds below" khớp chính xác với "channeling rainwater into underground gravel layers" → TRUE.'
      },
      {
        stage: 'advanced',
        passage: 'While early trials suggested that cold-water immersion accelerated muscle recovery, larger randomized studies found its benefits were largely indistinguishable from light cycling.',
        statement: 'Large randomized trials confirmed that cold-water immersion outperforms light cycling for muscle recovery.',
        options: ['TRUE', 'FALSE', 'NOT GIVEN'],
        answer: 'FALSE',
        explain: '"largely indistinguishable from light cycling" nghĩa là gần như không khác biệt, trái ngược với "outperforms" (vượt trội hơn) → FALSE.'
      },
      {
        stage: 'advanced',
        passage: 'Vertical farms cut water consumption by over 90% compared with open fields, but their heavy reliance on LED lighting makes staple grain crops economically unviable indoors.',
        statement: 'Vertical farms are currently better suited to leafy greens than staple grain crops due to electricity demands.',
        options: ['TRUE', 'FALSE', 'NOT GIVEN'],
        answer: 'NOT GIVEN',
        explain: 'Bài có nêu cây lương thực chính (staple grain crops) không khả thi về kinh tế vì đèn LED, nhưng không hề so sánh trực tiếp với rau ăn lá (leafy greens) → NOT GIVEN.'
      }
    ],
    paraphrase: [
      {
        stage: 'starter',
        questionPhrase: 'cut down daily travel expenses',
        options: [
          'A. lower routine commuting costs',
          'B. build wider highway lanes',
          'C. delay morning train departures'
        ],
        answer: 'A. lower routine commuting costs',
        explain: 'cut down = lower; daily travel expenses = routine commuting costs → A.'
      },
      {
        stage: 'starter',
        questionPhrase: 'a lack of affordable student housing',
        options: [
          'A. overcrowded university lecture halls',
          'B. a shortage of reasonably priced dormitories',
          'C. rising tuition fees for overseas applicants'
        ],
        answer: 'B. a shortage of reasonably priced dormitories',
        explain: 'a lack of = a shortage of; affordable student housing = reasonably priced dormitories → B.'
      },
      {
        stage: 'bridge',
        questionPhrase: 'curb impulsive online purchases',
        options: [
          'A. restrain unplanned digital spending',
          'B. accelerate overnight parcel delivery',
          'C. expand mobile payment security'
        ],
        answer: 'A. restrain unplanned digital spending',
        explain: 'curb = restrain; impulsive online purchases = unplanned digital spending → A.'
      },
      {
        stage: 'bridge',
        questionPhrase: 'bridge the rural–urban healthcare divide',
        options: [
          'A. privatize regional hospital clinics',
          'B. narrow unequal medical access between villages and cities',
          'C. relocate rural doctors into metropolitan centers'
        ],
        answer: 'B. narrow unequal medical access between villages and cities',
        explain: 'bridge the divide = narrow unequal access; rural–urban = between villages and cities → B.'
      },
      {
        stage: 'bridge',
        questionPhrase: 'prolong the lifespan of consumer electronics',
        options: [
          'A. extend how long digital devices remain usable',
          'B. manufacture thinner smartphone screens',
          'C. export discarded laptops for smelting'
        ],
        answer: 'A. extend how long digital devices remain usable',
        explain: 'prolong the lifespan = extend how long ... remain usable → A.'
      },
      {
        stage: 'advanced',
        questionPhrase: 'erode public confidence in official statistics',
        options: [
          'A. gradually undermine citizens’ trust in state data',
          'B. modernize census collection software',
          'C. publish quarterly economic forecasts'
        ],
        answer: 'A. gradually undermine citizens’ trust in state data',
        explain: 'erode = gradually undermine; public confidence = citizens’ trust; official statistics = state data → A.'
      },
      {
        stage: 'advanced',
        questionPhrase: 'yield diminishing marginal returns',
        options: [
          'A. generate ever-smaller extra gains despite added input',
          'B. guarantee exponential revenue expansion',
          'C. eliminate upfront operational costs'
        ],
        answer: 'A. generate ever-smaller extra gains despite added input',
        explain: 'yield diminishing marginal returns = tạo ra lợi ích tăng thêm ngày càng nhỏ dù tiếp tục bỏ thêm nguồn lực → A.'
      },
      {
        stage: 'advanced',
        questionPhrase: 'perpetuate intergenerational poverty',
        options: [
          'A. break cycles of low household income',
          'B. keep financial hardship passing from parents to children',
          'C. subsidize vocational retraining grants'
        ],
        answer: 'B. keep financial hardship passing from parents to children',
        explain: 'perpetuate = kéo dài dai dẳng; intergenerational poverty = nghèo đói truyền qua các thế hệ → B.'
      }
    ],
    hedging: [
      {
        stage: 'bridge',
        passage: 'Preliminary hospital logs point to a modest link between late-night screen exposure and delayed sleep onset among teenagers.',
        options: [
          'A. Early records indicate a moderate association, though not definitive proof.',
          'B. Hospitals have conclusively proved screens cause total insomnia.',
          'C. Late-night screens have zero measurable effect on teenage sleep.'
        ],
        answer: 'A. Early records indicate a moderate association, though not definitive proof.',
        explain: 'Hai từ rào đón "Preliminary" (sơ bộ) và "modest link" (mối liên hệ vừa phải) loại trừ tuyệt đối phương án cực đoan B và C → A.'
      },
      {
        stage: 'bridge',
        passage: 'Congestion pricing seldom eliminates peak-hour traffic altogether, yet it typically trims central-district delays by 15% to 25%.',
        options: [
          'A. Congestion pricing completely eradicates rush-hour jams.',
          'B. Congestion pricing rarely removes all traffic, but usually reduces delays noticeably.',
          'C. Congestion pricing fails to improve central-district travel times.'
        ],
        answer: 'B. Congestion pricing rarely removes all traffic, but usually reduces delays noticeably.',
        explain: '"seldom" = rarely; "typically" = usually → B khớp hoàn hảo sắc thái rào đón.'
      },
      {
        stage: 'bridge',
        passage: 'Remote mentorship appears particularly beneficial for mid-career specialists, whereas newly hired graduates often struggle without informal deskside guidance.',
        options: [
          'A. Remote mentorship works equally well for every career stage.',
          'B. Experienced staff seem to gain more from remote mentorship than fresh graduates.',
          'C. Fresh graduates refuse to participate in any mentoring program.'
        ],
        answer: 'B. Experienced staff seem to gain more from remote mentorship than fresh graduates.',
        explain: '"appears particularly beneficial" (dường như đặc biệt hữu ích) + "whereas" đối lập với sinh viên mới ra trường → B.'
      },
      {
        stage: 'advanced',
        passage: 'The authors caution that their findings should not be extrapolated uncritically to arid regions with markedly different soil chemistry.',
        options: [
          'A. The study’s conclusions automatically apply to every desert climate.',
          'B. The researchers warn against assuming the results hold true in dry areas with distinct soils.',
          'C. Soil chemistry plays no role in agricultural trials.'
        ],
        answer: 'B. The researchers warn against assuming the results hold true in dry areas with distinct soils.',
        explain: '"caution ... should not be extrapolated uncritically" = cảnh báo không nên suy rộng máy móc sang vùng khô hạn khác thổ nhưỡng → B.'
      },
      {
        stage: 'advanced',
        passage: 'While micro-credentials may bolster employability in fast-moving tech fields, they are unlikely to supplant accredited degrees in regulated professions such as medicine.',
        options: [
          'A. Short certificates can aid tech careers but probably will not replace medical degrees.',
          'B. Micro-credentials have already replaced university diplomas in hospitals.',
          'C. Tech employers strictly reject all micro-credentials.'
        ],
        answer: 'A. Short certificates can aid tech careers but probably will not replace medical degrees.',
        explain: '"may bolster" + "unlikely to supplant" thể hiện dự đoán thận trọng, hai chiều → A.'
      },
      {
        stage: 'advanced',
        passage: 'Critics contend that carbon offsets at best delay emissions reductions, though proponents argue well-audited forestry projects can play a supplementary role.',
        options: [
          'A. All experts agree carbon offsets are completely useless.',
          'B. Critics view offsets skeptically, while supporters see audited projects as an added tool.',
          'C. Forestry offsets alone can solve global warming without cutting emissions.'
        ],
        answer: 'B. Critics view offsets skeptically, while supporters see audited projects as an added tool.',
        explain: '"at best" (cùng lắm chỉ) đối lập với "supplementary role" (vai trò bổ trợ) → B.'
      },
      {
        stage: 'advanced',
        passage: 'Automated essay scoring tracks surface grammar with high reliability, albeit with persistent blind spots regarding irony and original argumentation.',
        options: [
          'A. AI graders evaluate grammar consistently but still miss subtle irony and originality.',
          'B. Automated graders outperform human examiners in assessing creative arguments.',
          'C. Automated graders cannot detect basic grammatical errors.'
        ],
        answer: 'A. AI graders evaluate grammar consistently but still miss subtle irony and originality.',
        explain: '"albeit" (mặc dù vẫn còn) + "persistent blind spots" (điểm mù dai dẳng) → A.'
      },
      {
        stage: 'advanced',
        passage: 'It remains plausible that declining birth rates stem as much from housing insecurity as from shifting personal preferences.',
        options: [
          'A. Housing insecurity could be just as influential as changing lifestyle choices.',
          'B. Changing personal preferences are the sole proven cause of low birth rates.',
          'C. Housing prices have no plausible connection to family planning.'
        ],
        answer: 'A. Housing insecurity could be just as influential as changing lifestyle choices.',
        explain: '"remains plausible" (vẫn có cơ sở khả dĩ) + "as much from X as from Y" (do X nhiều ngang với Y) → A.'
      }
    ],
    reference: [
      {
        stage: 'starter',
        passage: 'Students often skim textbook chapters while checking group chats. THIS MULTITASKING doubles the time needed to recall key formulas.',
        statement: 'Cụm "THIS MULTITASKING" chỉ hành động nào?',
        options: ['A. Recalling key formulas', 'B. Skimming chapters while checking group chats', 'C. Writing textbook summaries'],
        answer: 'B. Skimming chapters while checking group chats',
        explain: '"This multitasking" (việc làm nhiều thứ cùng lúc này) tóm gọn hành động vừa đọc lướt vừa xem tin nhắn nhóm ở câu trước → B.'
      },
      {
        stage: 'starter',
        passage: 'Solar panels require high upfront installation fees, yet THEY slash monthly electricity bills for more than two decades.',
        statement: 'Đại từ "THEY" thay thế cho danh từ nào?',
        options: ['A. Upfront installation fees', 'B. Solar panels', 'C. Monthly electricity bills'],
        answer: 'B. Solar panels',
        explain: 'Chủ ngữ thực hiện hành động cắt giảm hóa đơn điện là "Solar panels" → B.'
      },
      {
        stage: 'bridge',
        passage: 'Traditional print newspapers rely on local classified ads, whereas digital platforms monetize targeted feeds. THE FORMER have struggled to survive declining print circulation.',
        statement: 'Cụm "THE FORMER" chỉ đối tượng nào?',
        options: ['A. Traditional print newspapers', 'B. Digital platforms', 'C. Targeted feeds'],
        answer: 'A. Traditional print newspapers',
        explain: '"The former" luôn chỉ đối tượng được nhắc đến TRƯỚC trong cặp so sánh (Traditional print newspapers) → A.'
      },
      {
        stage: 'bridge',
        passage: 'Municipalities subsidized heat pumps and insulated older council flats. SUCH INTERVENTIONS cut winter energy poverty by nearly a third.',
        statement: 'Cụm "SUCH INTERVENTIONS" chỉ điều gì?',
        options: ['A. Winter energy poverty', 'B. Subsidizing heat pumps and insulating older flats', 'C. Raising electricity tariffs'],
        answer: 'B. Subsidizing heat pumps and insulating older flats',
        explain: '"Such interventions" (những can thiệp như vậy) bao quát hai biện pháp trợ giá máy bơm nhiệt và cách nhiệt căn hộ cũ → B.'
      },
      {
        stage: 'advanced',
        passage: 'Generative models compress vast web archives into statistical weights, A PROCESS THAT inevitably reproduces historical citation biases.',
        statement: 'Cụm "A PROCESS THAT" quy chiếu trực tiếp tới điều gì?',
        options: ['A. Compressing vast web archives into statistical weights', 'B. Historical citation biases', 'C. Manually auditing web archives'],
        answer: 'A. Compressing vast web archives into statistical weights',
        explain: 'Cụm đồng vị "a process that..." tóm tắt cả cơ chế nén kho dữ liệu web thành trọng số thống kê ở mệnh đề trước → A.'
      },
      {
        stage: 'advanced',
        passage: 'Urban planners debate whether to densify inner corridors or build satellite towns. Critics of THE LATTER warn that distant suburbs lock commuters into car dependency.',
        statement: 'Cụm "THE LATTER" chỉ phương án nào?',
        options: ['A. Densifying inner corridors', 'B. Building satellite towns', 'C. Car-free transit lanes'],
        answer: 'B. Building satellite towns',
        explain: '"The latter" chỉ đối tượng được nêu SAU (build satellite towns), khớp với ngữ cảnh "distant suburbs" → B.'
      }
    ],
    contrast: [
      {
        stage: 'bridge',
        passage: 'DESPITE boasting record smartphone ownership, rural provinces still lag behind capitals in high-speed fiber broadband.',
        options: [
          'A. Rural areas have many smartphones, yet still trail big cities in fiber internet.',
          'B. Because rural residents own smartphones, they already lead in fiber broadband.',
          'C. Capitals have lower smartphone ownership than rural provinces.'
        ],
        answer: 'A. Rural areas have many smartphones, yet still trail big cities in fiber internet.',
        explain: '"Despite + V-ing" tạo tương phản: tỷ lệ dùng smartphone kỷ lục nhưng cáp quang tốc độ cao vẫn tụt hậu → A.'
      },
      {
        stage: 'bridge',
        passage: 'WHEREAS short-haul flights emit high carbon per passenger, overnight sleeper trains offer a low-emission alternative across 800-kilometer corridors.',
        options: [
          'A. Both short flights and sleeper trains produce identical carbon emissions.',
          'B. In contrast to high-emission short flights, night trains provide a cleaner option.',
          'C. Sleeper trains cannot operate on 800-kilometer routes.'
        ],
        answer: 'B. In contrast to high-emission short flights, night trains provide a cleaner option.',
        explain: '"Whereas" (trong khi đó) đặt hai đối tượng đối lập trực tiếp về mức phát thải → B.'
      },
      {
        stage: 'bridge',
        passage: 'Public gyms lowered membership fees by 40%; EVEN SO, weekday attendance among shift workers barely budged.',
        options: [
          'A. Cheaper gym fees caused shift-worker attendance to skyrocket.',
          'B. Although fees dropped sharply, shift workers still hardly attended more.',
          'C. Public gyms increased their membership fees by 40%.'
        ],
        answer: 'B. Although fees dropped sharply, shift workers still hardly attended more.',
        explain: '"Even so" = mặc dù vậy; "barely budged" = hầu như không nhúc nhích → B.'
      },
      {
        stage: 'advanced',
        passage: 'RATHER THAN stifling local cafés, pedestrianizing the high street boosted footfall and weekend pastry sales by 28%.',
        options: [
          'A. Pedestrianizing the street hurt local cafés severely.',
          'B. Instead of harming local cafés, making the street car-free increased visitors and sales.',
          'C. Cafés closed on weekends after cars were banned.'
        ],
        answer: 'B. Instead of harming local cafés, making the street car-free increased visitors and sales.',
        explain: '"Rather than + V-ing" = thay vì bóp nghẹt, phố đi bộ lại thúc đẩy lượng khách và doanh số → B.'
      },
      {
        stage: 'advanced',
        passage: 'Fast-fashion brands tout recycled polyester lines; YET independent audits reveal these capsules account for under 3% of total garment output.',
        options: [
          'A. Recycled polyester now makes up nearly all fast-fashion production.',
          'B. Brands promote recycled collections, but audits show they represent a tiny fraction.',
          'C. Independent audits praised fast-fashion brands for eliminating virgin plastic.'
        ],
        answer: 'B. Brands promote recycled collections, but audits show they represent a tiny fraction.',
        explain: '"tout" (quảng bá rầm rộ) đối lập qua "yet" với "under 3%" (tỷ lệ rất nhỏ) → B.'
      },
      {
        stage: 'advanced',
        passage: 'CONVERSELY, countries that pair tuition-free universities with robust vocational tracks avoid the oversupply of underemployed graduates.',
        options: [
          'A. On the other hand, combining free college with strong vocational training prevents graduate oversupply.',
          'B. Similarly, vocational tracks worsen graduate underemployment.',
          'C. Free universities always eliminate the need for vocational schools.'
        ],
        answer: 'A. On the other hand, combining free college with strong vocational training prevents graduate oversupply.',
        explain: '"Conversely" = ngược lại, giới thiệu mô hình đối lập giúp tránh dư thừa cử nhân làm trái ngành → A.'
      }
    ]
  };

  // ==================== 3. C1 GRAMMAR UPGRADE LAB (+18 → 50 CÂU) ====================
  const GRAMMAR_UPGRADE_V101_EXTRA = [
    {
      id: 'up-v101-1',
      targetBand: 'Band 7.5 → 8.5 (Negative Inversion)',
      source: 'Public transit rarely reduces car use unless fares remain affordable and reliable.',
      task: 'Nâng cấp bằng Đảo ngữ phủ định (Rarely does ...):',
      mustInclude: ['rarely', 'does'],
      model: 'Rarely does public transit reduce car use unless fares remain both affordable and reliable.',
      tip: 'Đưa "Rarely" lên đầu câu → đảo trợ động từ "does" lên trước chủ ngữ "public transit".'
    },
    {
      id: 'up-v101-2',
      targetBand: 'Band 7.5 → 8.5 (Not only ... but also Inversion)',
      source: 'Urban tree canopies cool overheated streets and also lower summer electricity bills.',
      task: 'Nâng cấp bằng Đảo ngữ "Not only do ... but they also":',
      mustInclude: ['not only', 'but'],
      model: 'Not only do urban tree canopies cool overheated streets, but they also lower summer electricity bills.',
      tip: 'Đảo "do" trước "urban tree canopies" giúp câu mở đoạn Body Task 2 đạt chuẩn Band 8.0 GRA.'
    },
    {
      id: 'up-v101-3',
      targetBand: 'Band 7.5 → 8.5 (Participle Clause — Result)',
      source: 'Short-form algorithms reward outrage, and this erodes constructive civic dialogue.',
      task: 'Rút gọn mệnh đề kết quả bằng V-ing (..., thereby + V-ing):',
      mustInclude: ['thereby', 'eroding'],
      model: 'Short-form algorithms reward outrage, thereby eroding constructive civic dialogue.',
      tip: 'Cấu trúc ", thereby + V-ing" nối nguyên nhân–hệ quả cực gọn và học thuật.'
    },
    {
      id: 'up-v101-4',
      targetBand: 'Band 7.5 → 8.5 (Past Participle Opener)',
      source: 'Because young workers are burdened by rising rents, they often postpone starting a family.',
      task: 'Nâng cấp mở đầu bằng Phân từ quá khứ (Burdened by ...):',
      mustInclude: ['burdened'],
      model: 'Burdened by rising rents, many young workers postpone starting a family.',
      tip: 'Rút gọn mệnh đề bị động cùng chủ ngữ bằng "Burdened by..." để tăng độ đa dạng cấu trúc câu.'
    },
    {
      id: 'up-v101-5',
      targetBand: 'Band 7.5 → 8.5 (Cleft Sentence — Emphasis)',
      source: 'Lack of affordable childcare prevents many skilled parents from returning to work.',
      task: 'Nhấn mạnh nguyên nhân bằng Câu chẻ (It is ... that ...):',
      mustInclude: ['it is', 'that'],
      model: 'It is the lack of affordable childcare that prevents many skilled parents from returning to work.',
      tip: 'Câu chẻ "It is X that..." tạo trọng tâm lập luận cực sắc trong câu Topic Sentence.'
    },
    {
      id: 'up-v101-6',
      targetBand: 'Band 7.5 → 8.5 (Nominalization)',
      source: 'When cities expand too quickly, local water supplies become heavily polluted.',
      task: 'Danh từ hóa mệnh đề nguyên nhân (Rapid urban expansion ...):',
      mustInclude: ['expansion'],
      model: 'Rapid urban expansion frequently leads to severe contamination of local water supplies.',
      tip: 'Biến động từ "expand quickly" thành cụm danh từ "Rapid urban expansion" nâng ngay văn phong học thuật.'
    },
    {
      id: 'up-v101-7',
      targetBand: 'Band 7.5 → 8.5 (Concession — Albeit)',
      source: 'Electric vehicles cut tailpipe emissions, although their battery supply chains remain carbon-intensive.',
      task: 'Rút gọn nhượng bộ tinh gọn với "albeit":',
      mustInclude: ['albeit'],
      model: 'Electric vehicles cut tailpipe emissions, albeit with carbon-intensive battery supply chains.',
      tip: '"albeit + cụm giới từ/tính từ" thay cho cả mệnh đề "although..." rất đặc trưng ở Band 8.0+.'
    },
    {
      id: 'up-v101-8',
      targetBand: 'Band 7.5 → 8.5 (Conditional Inversion — Were)',
      source: 'If governments taxed ultra-processed snacks, public healthcare costs would decline.',
      task: 'Đảo ngữ Điều kiện loại 2 (Were governments to ...):',
      mustInclude: ['were', 'to'],
      model: 'Were governments to tax ultra-processed snacks, public healthcare costs would gradually decline.',
      tip: '"Were + S + to V" thay cho "If + S + V-ed" là điểm nhấn GRA cực mạnh cho bài giải pháp.'
    },
    {
      id: 'up-v101-9',
      targetBand: 'Band 7.5 → 8.5 (Conditional Inversion — Should)',
      source: 'If employers ignore workplace burnout, staff turnover will surge sharply.',
      task: 'Đảo ngữ Điều kiện loại 1 (Should employers ...):',
      mustInclude: ['should'],
      model: 'Should employers ignore workplace burnout, staff turnover will surge sharply.',
      tip: '"Should + S + V" trang trọng hơn "If" và dùng rất tự nhiên khi cảnh báo hệ quả.'
    },
    {
      id: 'up-v101-10',
      targetBand: 'Band 7.5 → 8.5 (Only by ... Inversion)',
      source: 'Cities can curb air pollution only by investing heavily in clean public rail.',
      task: 'Đảo ngữ nhấn mạnh giải pháp (Only by + V-ing + can ...):',
      mustInclude: ['only by', 'can'],
      model: 'Only by investing heavily in clean public rail can cities sustainably curb air pollution.',
      tip: 'Đưa "Only by + V-ing" lên đầu câu buộc đảo "can" lên trước chủ ngữ "cities".'
    },
    {
      id: 'up-v101-11',
      targetBand: 'Band 7.5 → 8.5 (Preposition + Which)',
      source: 'The speed at which AI tools evolve outpaces traditional university syllabi.',
      task: 'Dùng mệnh đề quan hệ trang trọng với "at which / through which":',
      mustInclude: ['which'],
      model: 'The pace at which generative AI evolves routinely outstrips traditional university syllabi.',
      tip: 'Đặt giới từ trước "which" (the pace at which / the extent to which) nâng tầm độ trang trọng.'
    },
    {
      id: 'up-v101-12',
      targetBand: 'Band 7.5 → 8.5 (Hedging Modal + Passive)',
      source: 'AI tutors will completely replace human teachers in high schools.',
      task: 'Rào đón lập luận tránh cực đoan (are unlikely to ... / may rather ...):',
      mustInclude: ['unlikely'],
      model: 'AI tutors are unlikely to replace human teachers entirely; rather, they may augment classroom instruction.',
      tip: 'Tránh tuyệt đối hóa ("completely replace") bằng "unlikely to" + "augment" chuẩn tư duy Task 2 Band 8.'
    },
    {
      id: 'up-v101-13',
      targetBand: 'Band 7.5 → 8.5 (Notwithstanding)',
      source: 'Even though high-speed rail requires huge upfront budgets, it revitalizes regional towns.',
      task: 'Thay "Even though" bằng giới từ học thuật "Notwithstanding":',
      mustInclude: ['notwithstanding'],
      model: 'Notwithstanding its substantial upfront budget, high-speed rail revitalizes regional towns.',
      tip: '"Notwithstanding + cụm danh từ" thay cho "Despite" giúp tránh lặp từ trong bài luận dài.'
    },
    {
      id: 'up-v101-14',
      targetBand: 'Band 7.5 → 8.5 (What-Cleft — Synthesis)',
      source: 'Graduates need hands-on mentorship more than extra theoretical exams.',
      task: 'Nhấn mạnh bằng mệnh đề danh từ đầu câu (What graduates need most is ...):',
      mustInclude: ['what', 'is'],
      model: 'What graduates need most is hands-on mentorship rather than additional theoretical exams.',
      tip: 'Cấu trúc "What + S + V + is..." cực kỳ tự nhiên cho cả Writing Task 2 lẫn Speaking Part 3.'
    },
    {
      id: 'up-v101-15',
      targetBand: 'Band 7.5 → 8.5 (Far from + V-ing)',
      source: 'Expanding urban motorways does not solve traffic jams; instead, it attracts more cars.',
      task: 'Nâng cấp tương phản mạnh bằng "Far from + V-ing":',
      mustInclude: ['far from'],
      model: 'Far from resolving congestion, expanding urban motorways typically induces additional car travel.',
      tip: '"Far from + V-ing" = không những không làm được X mà còn gây tác dụng ngược.'
    },
    {
      id: 'up-v101-16',
      targetBand: 'Band 7.5 → 8.5 (Non-defining Which — Sentence Reference)',
      source: 'Many rural clinics lack specialist doctors, and this forces patients to travel hours to cities.',
      task: 'Nối mệnh đề hệ quả bằng ", which + V":',
      mustInclude: ['which'],
      model: 'Many rural clinics lack specialist doctors, which compels patients to commute hours to metropolitan hospitals.',
      tip: 'Dấu phẩy + "which" + động từ số ít thay cho toàn bộ thực trạng ở mệnh đề đầu.'
    },
    {
      id: 'up-v101-17',
      targetBand: 'Band 7.5 → 8.5 (Little do ... Inversion)',
      source: 'Many consumers do not realize how much water is required to produce a single pair of jeans.',
      task: 'Nâng cấp bằng Đảo ngữ "Little do ... realize":',
      mustInclude: ['little', 'do'],
      model: 'Little do many consumers realize how much freshwater is consumed to manufacture a single pair of jeans.',
      tip: '"Little do + S + realize..." tạo câu mở bài (hook) đầy ấn tượng cho chủ đề tiêu dùng bền vững.'
    },
    {
      id: 'up-v101-18',
      targetBand: 'Band 7.5 → 8.5 (Provided that — Nuanced Condition)',
      source: 'Tourism can protect heritage sites if revenue is reinvested into local conservation.',
      task: 'Dùng liên từ điều kiện học thuật "provided that":',
      mustInclude: ['provided that'],
      model: 'Cultural tourism can safeguard heritage sites, provided that ticket revenues are reinvested into local conservation.',
      tip: '"provided that" sắc nét hơn "if" khi đưa ra điều kiện then chốt trong đoạn kết luận.'
    }
  ];

  // ==================== MERGE HELPERS ====================
  function mergeMinimalPairs(arr) {
    if (!Array.isArray(arr)) return;
    const seen = new Set(arr.map(p => Array.isArray(p) ? `${p[0]}|${p[1]}`.toLowerCase() : ''));
    MINIMAL_PAIRS_V101_EXTRA.forEach(pair => {
      const k = `${pair[0]}|${pair[1]}`.toLowerCase();
      if (!seen.has(k)) {
        arr.push([pair[0], pair[1], pair[2]]);
        seen.add(k);
      }
    });
  }

  function mergeReadingDrills(drillsObj) {
    if (!drillsObj || typeof drillsObj !== 'object') return;
    const defaultTitles = {
      tfng: 'Drill 1: Phân biệt FALSE vs NOT GIVEN',
      paraphrase: 'Drill 2: Giải mã Paraphrase học thuật',
      hedging: 'Drill 3: Bẫy từ rào đón & cực đoan (Hedging)',
      reference: 'Drill 4: Giải mã Đại từ quy chiếu (Reference Pronouns)',
      contrast: 'Drill 5: Bắt từ nối đảo chiều lập luận (Contrast Markers)'
    };
    const defaultStages = {
      tfng: 'bridge',
      paraphrase: 'bridge',
      hedging: 'advanced',
      reference: 'starter',
      contrast: 'advanced'
    };

    Object.keys(READING_DRILLS_V101_EXTRA).forEach(cat => {
      if (!drillsObj[cat]) {
        drillsObj[cat] = { title: defaultTitles[cat] || cat, subtitle: '', items: [] };
      }
      if (!Array.isArray(drillsObj[cat].items)) drillsObj[cat].items = [];
      drillsObj[cat].items.forEach(it => {
        if (it && !it.stage) it.stage = defaultStages[cat] || 'bridge';
      });
      const seen = new Set(drillsObj[cat].items.map(it =>
        String((it && (it.statement || it.questionPhrase || it.passage)) || '').toLowerCase().trim()
      ));
      READING_DRILLS_V101_EXTRA[cat].forEach(item => {
        const key = String(item.statement || item.questionPhrase || item.passage || '').toLowerCase().trim();
        if (!seen.has(key)) {
          drillsObj[cat].items.push(Object.assign({}, item));
          seen.add(key);
        }
      });
    });
  }

  function mergeGrammarUpgrades(arr) {
    if (!Array.isArray(arr)) return;
    const seen = new Set(arr.map(x => x && x.id));
    GRAMMAR_UPGRADE_V101_EXTRA.forEach(item => {
      if (!seen.has(item.id)) {
        arr.push(Object.assign({}, item));
        seen.add(item.id);
      }
    });
  }

  // Wrap __INLINE_SKILL_DATA__ loaders cleanly
  if (window.__INLINE_SKILL_DATA__) {
    if (typeof window.__INLINE_SKILL_DATA__.vocab === 'function') {
      const origV = window.__INLINE_SKILL_DATA__.vocab;
      window.__INLINE_SKILL_DATA__.vocab = function () {
        const d = origV.apply(this, arguments);
        if (d && Array.isArray(d.MINIMAL_PAIRS)) mergeMinimalPairs(d.MINIMAL_PAIRS);
        return d;
      };
    }
    if (typeof window.__INLINE_SKILL_DATA__.reading === 'function') {
      const origR = window.__INLINE_SKILL_DATA__.reading;
      window.__INLINE_SKILL_DATA__.reading = function () {
        const d = origR.apply(this, arguments);
        if (d && d.READING_MICRO_DRILLS) mergeReadingDrills(d.READING_MICRO_DRILLS);
        return d;
      };
    }
    if (typeof window.__INLINE_SKILL_DATA__.grammar === 'function') {
      const origG = window.__INLINE_SKILL_DATA__.grammar;
      window.__INLINE_SKILL_DATA__.grammar = function () {
        const d = origG.apply(this, arguments);
        if (d && Array.isArray(d.GRAMMAR_UPGRADE_LAB)) mergeGrammarUpgrades(d.GRAMMAR_UPGRADE_LAB);
        return d;
      };
    }
  }

  function applyToWindow() {
    if (Array.isArray(window.MINIMAL_PAIRS)) mergeMinimalPairs(window.MINIMAL_PAIRS);
    if (window.READING_MICRO_DRILLS) mergeReadingDrills(window.READING_MICRO_DRILLS);
    if (Array.isArray(window.GRAMMAR_UPGRADE_LAB)) mergeGrammarUpgrades(window.GRAMMAR_UPGRADE_LAB);
  }
  applyToWindow();

  window.IeltsSkillGamesBankV101 = {
    version: '101.0',
    MINIMAL_PAIRS_V101_EXTRA,
    READING_DRILLS_V101_EXTRA,
    GRAMMAR_UPGRADE_V101_EXTRA,
    mergeMinimalPairs,
    mergeReadingDrills,
    mergeGrammarUpgrades,
    applyToWindow
  };
})();
