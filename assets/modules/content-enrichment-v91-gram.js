/* ==================== V91 GÓI 4B: 8 BÀI GRAMMAR PROOFREADING LAB (ĐOẠN 11–18) ==================== */
/* Mở rộng GRAMMAR_PROOFREADING_LAB từ 10 → 18 bài săn 32 lỗi ngữ pháp kinh điển của thí sinh Việt Nam
 * trong Task 1 & Task 2 (percentage points, thì quá khứ/tương lai biểu đồ, comma splice, dangling modifier,
 * mạo từ, chủ-vị mệnh đề dài, điều kiện & nội động từ bị động sai). */
(function () {
  if (window.__CONTENT_ENRICHMENT_V91_GRAM__) return;
  window.__CONTENT_ENRICHMENT_V91_GRAM__ = true;

  const PROOFREADING_V91_EXTRA = [
    {
      id: 'pr-v91-1',
      title: 'Đoạn 11 (Band 5.5 → 7.5): Writing Task 1 — Percentage vs. Percentage Points & Thì Biểu Đồ',
      instruction: 'Đoạn Task 1 dưới đây chứa 4 lỗi kinh điển khi mô tả số liệu phần trăm và mốc thời gian quá khứ. Hãy tự tìm cả 4 lỗi trước khi mở đáp án.',
      flawedText: 'According to the bar chart, the proportion of urban commuters cycling to work increases from 12% in 2010 to 18% in 2020, a rise of 6%. Meanwhile, private car usage was dropped sharply by 14 percentage points. Overall, there is a clear upward trend in active travel over the ten-year period.',
      errors: [
        {
          wrong: 'increases from 12% in 2010',
          fix: 'increased from 12% in 2010',
          reason: 'Mốc thời gian 2010–2020 đã khép lại trong quá khứ → bắt buộc chia Quá khứ đơn (increased).'
        },
        {
          wrong: 'a rise of 6%',
          fix: 'a rise of 6 percentage points',
          reason: 'Từ 12% lên 18% là tăng thêm 6 điểm phần trăm (percentage points), còn "rise of 6%" tương đương chỉ tăng lên 12,72%.'
        },
        {
          wrong: 'was dropped sharply',
          fix: 'dropped sharply',
          reason: '"drop" (giảm xuống) là nội động từ chỉ xu hướng, KHÔNG chia bị động "was dropped" trong Task 1.'
        },
        {
          wrong: 'there is a clear upward trend',
          fix: 'there was a clear upward trend',
          reason: 'Câu Overview vẫn tường thuật giai đoạn 2010–2020 nên động từ phải đồng bộ thì Quá khứ đơn (was).'
        }
      ],
      modelBand8: 'According to the bar chart, the proportion of urban commuters cycling to work increased from 12% in 2010 to 18% in 2020, representing a rise of 6 percentage points. Meanwhile, private car usage dropped sharply by 14 percentage points. Overall, there was a clear upward trend in active travel over the ten-year period.'
    },
    {
      id: 'pr-v91-2',
      title: 'Đoạn 12 (Band 6.0 → 8.0): Writing Task 2 — Comma Splice & Lỗi Nối Mệnh Đề (Hybrid Work)',
      instruction: 'Tìm 4 lỗi nối câu (comma splice, run-on, thiếu đại từ quan hệ, sai từ loại) thường khiến điểm GRA bị kẹt ở mức 5.5–6.0.',
      flawedText: 'Hybrid working saves staff several hours of commuting every week, however, it can weaken informal team bonding. Many junior employees struggle to get quick feedback, this slows down their professional growth. Companies which adopt flexible schedules they need clear communication rules. Otherwise, blurred work boundaries will cause serious stressful for remote staff.',
      errors: [
        {
          wrong: 'every week, however, it can',
          fix: 'every week; however, it can',
          reason: 'Lỗi Comma Splice: "however" là trạng từ liên kết, không thể nối hai mệnh đề độc lập chỉ bằng dấu phẩy → dùng dấu chấm phẩy (;) hoặc tách câu.'
        },
        {
          wrong: 'quick feedback, this slows down',
          fix: 'quick feedback, which slows down',
          reason: 'Hai mệnh đề độc lập không nối bằng ", this..." → đổi sang mệnh đề quan hệ không xác định ", which slows down".'
        },
        {
          wrong: 'schedules they need',
          fix: 'schedules need',
          reason: 'Lỗi lặp chủ ngữ kinh điển: đã có chủ ngữ "Companies which adopt flexible schedules" thì không chèn thêm đại từ "they".'
        },
        {
          wrong: 'serious stressful',
          fix: 'serious stress',
          reason: 'Sau tính từ "serious" và làm tân ngữ cho "cause" cần danh từ "stress", không dùng tính từ "stressful".'
        }
      ],
      modelBand8: 'Hybrid working saves staff several hours of commuting every week; however, it can weaken informal team bonding. Many junior employees struggle to get quick feedback, which slows down their professional growth. Companies that adopt flexible schedules need clear communication rules. Otherwise, blurred boundaries will cause serious stress for remote staff.'
    },
    {
      id: 'pr-v91-3',
      title: 'Đoạn 13 (Band 6.0 → 8.0): Writing Task 2 — Hòa Hợp Chủ-Vị Mệnh Đề Dài (Cashless Society)',
      instruction: 'Tìm 4 lỗi chia động từ khi chủ ngữ là cụm danh từ dài hoặc V-ing, cùng lỗi giới từ hay gặp ở chủ đề tài chính số.',
      flawedText: 'The rapid expansion of mobile wallets and contactless cards have transformed everyday retail transactions. Relying entirely on digital payments create serious risks for elderly citizens without bank accounts. In addition, a sudden loss of internet access prevent small merchants from processing sales. Despite of these vulnerabilities, electronic transfers remain highly convenient for most shoppers.',
      errors: [
        {
          wrong: 'expansion ... have transformed',
          fix: 'has transformed',
          reason: 'Danh từ trung tâm của chủ ngữ là số ít "The rapid expansion" (không phải cards) → chia "has transformed".'
        },
        {
          wrong: 'Relying ... create serious risks',
          fix: 'creates serious risks',
          reason: 'Chủ ngữ là danh động từ (Gerund) "Relying entirely on digital payments" luôn chia động từ số ít → "creates".'
        },
        {
          wrong: 'a sudden loss ... prevent',
          fix: 'prevents',
          reason: 'Chủ ngữ số ít "a sudden loss" → động từ phải chia số ít "prevents".'
        },
        {
          wrong: 'Despite of these vulnerabilities',
          fix: 'Despite these vulnerabilities',
          reason: '"Despite" không bao giờ đi với "of" (chỉ có "In spite of" hoặc "Despite").'
        }
      ],
      modelBand8: 'The rapid expansion of mobile wallets and contactless cards has transformed everyday retail transactions. Relying entirely on digital payments creates serious risks for elderly citizens without bank accounts. In addition, a sudden loss of internet access prevents small merchants from processing sales. Despite these vulnerabilities, electronic transfers remain highly convenient for most shoppers.'
    },
    {
      id: 'pr-v91-4',
      title: 'Đoạn 14 (Band 6.5 → 8.5): Writing Task 2 — Dangling Modifier & Mệnh Đề Rút Gọn (Short-Form Video)',
      instruction: 'Tìm 4 lỗi ngữ pháp nâng cao (rút gọn mệnh đề lệch chủ ngữ, so sánh kép sai cấu trúc, danh từ không đếm được) trong đoạn văn Band 7+.',
      flawedText: 'Scrolling through endless thirty-second clips, the attention span of young viewers gradually deteriorates. These platforms offer many useful informations on cooking and language tips. However, the more frequently users watch rapid videos, the hardest they find it to read long books. To protect focus, strict daily screen limits should implement by parents and schools.',
      errors: [
        {
          wrong: 'Scrolling ..., the attention span',
          fix: 'Scrolling ..., young viewers gradually suffer a shorter attention span',
          reason: 'Lỗi Dangling Modifier: chủ ngữ của "Scrolling" phải là con người ("young viewers"), không thể là "the attention span".'
        },
        {
          wrong: 'many useful informations',
          fix: 'much useful information (hoặc pieces of useful information)',
          reason: '"information" là danh từ không đếm được: không thêm "-s" và không dùng với "many".'
        },
        {
          wrong: 'the hardest they find it',
          fix: 'the harder they find it',
          reason: 'Cấu trúc so sánh kép "The + so sánh hơn..., the + so sánh hơn..." dùng "the harder", không dùng so sánh nhất "hardest".'
        },
        {
          wrong: 'should implement by parents',
          fix: 'should be implemented by parents',
          reason: 'Chủ ngữ là vật ("strict daily screen limits") + "by parents" → bắt buộc chia bị động "should be implemented".'
        }
      ],
      modelBand8: 'Scrolling through endless thirty-second clips, young viewers gradually experience a shorter attention span. Although these platforms offer useful information on cooking and language tips, the more frequently users watch rapid videos, the harder they find it to read long books. To protect focus, strict daily screen limits should be implemented by parents and schools.'
    },
    {
      id: 'pr-v91-5',
      title: 'Đoạn 15 (Band 6.0 → 8.0): Writing Task 1 Process & Map — Bị Động Quy Trình & Giới Từ Vị Trí',
      instruction: 'Tìm 4 lỗi đặc trưng trong Task 1 Process & Map: thiếu bị động, sai dạng phân từ, sai giới từ vị trí bản đồ và thiếu mạo từ.',
      flawedText: 'At the first stage, ripe coffee cherries are hand-pick and immersed in water tanks to remove unripe fruit. Next, the beans pass through a mechanical pulper, which strips off outer skin before fermentation. Turning to the harbour map, the old freight warehouse was replaced with a public boardwalk at the northern edge. Meanwhile, a new cycle lane was built along the southern road, which located opposite the café.',
      errors: [
        {
          wrong: 'are hand-pick',
          fix: 'are hand-picked',
          reason: 'Cấu trúc bị động trong Process cần quá khứ phân từ V3/ed → "are hand-picked".'
        },
        {
          wrong: 'strips off outer skin',
          fix: 'strips off the outer skin',
          reason: 'Danh từ đếm được xác định trong quy trình ("lớp vỏ ngoài của quả") cần mạo từ "the" → "the outer skin".'
        },
        {
          wrong: 'at the northern edge',
          fix: 'on the northern edge / along the northern edge',
          reason: 'Mô tả vị trí dọc rìa/cạnh bản đồ dùng "on the northern edge" hoặc "along the northern edge", không dùng "at".'
        },
        {
          wrong: 'which located opposite',
          fix: 'which is located opposite (hoặc located opposite)',
          reason: '"located" cần động từ to be ("which is located") hoặc rút gọn hoàn toàn bỏ "which" ("located opposite").'
        }
      ],
      modelBand8: 'At the first stage, ripe coffee cherries are hand-picked and immersed in water tanks to remove unripe fruit. Next, the beans pass through a mechanical pulper, which strips off the outer skin before fermentation. Turning to the harbour map, the old freight warehouse was replaced with a public boardwalk along the northern edge. Meanwhile, a new cycle lane was built along the southern road, located opposite the café.'
    },
    {
      id: 'pr-v91-6',
      title: 'Đoạn 16 (Band 6.0 → 8.0): Writing Task 2 — Mạo Từ & Danh Từ Khái Quát (Public Health & Food)',
      instruction: 'Tìm 4 lỗi mạo từ (a/an/the/zero article) và lượng từ khiến văn phong học thuật thiếu tự nhiên trong Task 2.',
      flawedText: 'The obesity has become a major public health concern across both developed and emerging nations. A main reason is that many families lack the time to prepare fresh meals at home. Consequently, governments should impose higher tax on sugary drinks to discourage unhealthy habits. Revenue from these measures can fund nutrition education in the primary schools nationwide.',
      errors: [
        {
          wrong: 'The obesity has become',
          fix: 'Obesity has become',
          reason: 'Danh từ trừu tượng/bệnh lý nói chung ("obesity", "education", "poverty") KHÔNG đi với "The".'
        },
        {
          wrong: 'A main reason is that',
          fix: 'The main reason is that',
          reason: 'Chỉ lý do chính/duy nhất đang nhấn mạnh thường dùng mạo từ xác định "The main reason" (hoặc "One main reason").'
        },
        {
          wrong: 'impose higher tax on',
          fix: 'impose a higher tax on (hoặc higher taxes on)',
          reason: '"tax" là danh từ đếm được số ít ở đây → cần "a higher tax" hoặc chuyển số nhiều "higher taxes".'
        },
        {
          wrong: 'in the primary schools nationwide',
          fix: 'in primary schools nationwide',
          reason: 'Nói chung về mọi trường tiểu học trên toàn quốc dùng danh từ số nhiều không có "the".'
        }
      ],
      modelBand8: 'Obesity has become a major public health concern across both developed and emerging nations. One key reason is that many families lack the time to prepare fresh meals at home. Consequently, governments should impose a higher tax on sugary drinks to discourage unhealthy consumption. Revenue from these measures can fund nutrition education in primary schools nationwide.'
    },
    {
      id: 'pr-v91-7',
      title: 'Đoạn 17 (Band 6.5 → 8.5): Writing Task 2 — Đảo Ngữ Điều Kiện & Động Từ Khuyết Thiếu (E-Waste)',
      instruction: 'Tìm 4 lỗi trong cấu trúc câu điều kiện, đảo ngữ giả định và cụm động từ học thuật ở chủ đề môi trường.',
      flawedText: 'Were governments enforce strict right-to-repair laws, consumers could keep their smartphones for much longer. Without taking action, toxic heavy metals will continue to leak into local groundwater and threatening rural communities. Manufacturers must also be responsible to collect obsolete batteries from retail outlets. By extending device lifespans, we can significantly reduce the amount of electronic wastes.',
      errors: [
        {
          wrong: 'Were governments enforce',
          fix: 'Were governments to enforce',
          reason: 'Đảo ngữ câu điều kiện loại 2 với động từ thường bắt buộc cấu trúc: Were + S + to V.'
        },
        {
          wrong: 'to leak ... and threatening',
          fix: 'and threaten',
          reason: 'Lỗi song song sau "continue to": "to leak ... and (to) threaten", không chia V-ing "threatening".'
        },
        {
          wrong: 'responsible to collect',
          fix: 'responsible for collecting',
          reason: 'Cấu trúc chuẩn là "responsible for + V-ing / Noun", không dùng "responsible to V".'
        },
        {
          wrong: 'electronic wastes',
          fix: 'electronic waste',
          reason: '"waste" (rác thải) là danh từ không đếm được → không thêm "-s".'
        }
      ],
      modelBand8: 'Were governments to enforce strict right-to-repair laws, consumers could keep their smartphones for much longer. Without decisive action, toxic heavy metals will continue to leak into local groundwater and threaten rural communities. Manufacturers must also be responsible for collecting obsolete batteries from retail outlets. By extending device lifespans, societies can significantly reduce the volume of electronic waste.'
    },
    {
      id: 'pr-v91-8',
      title: 'Đoạn 18 (Band 7.0 → 8.5): Writing Task 1 Future Projection — Thì Dự Báo & Cách Diễn Đạt Mức Độ',
      instruction: 'Tìm 4 lỗi tinh vi khi viết Task 1 biểu đồ dự báo tương lai (2025–2040) và lỗi diễn đạt con số ước lượng.',
      flawedText: 'Looking ahead to 2040, solar capacity is projecting to overtake coal as the leading power source. By 2035, renewable output will expected to reach nearly 65% of total generation. In contrast, fossil-fuel consumption is forecast to decline steady over the final decade. Notably, nuclear energy will remain almost unchanged at around 6 percents throughout the entire projection.',
      errors: [
        {
          wrong: 'is projecting to overtake',
          fix: 'is projected to overtake',
          reason: 'Biểu đồ dự báo dùng cấu trúc bị động: "is projected / is forecast / is expected to V", không dùng chủ động "is projecting".'
        },
        {
          wrong: 'will expected to reach',
          fix: 'is expected to reach (hoặc will likely reach)',
          reason: 'Không ghép "will" trực tiếp với phân từ "expected"; dùng "is expected to reach" hoặc "is predicted to reach".'
        },
        {
          wrong: 'decline steady',
          fix: 'decline steadily',
          reason: 'Bổ nghĩa cho động từ "decline" bắt buộc phải dùng trạng từ "steadily", không dùng tính từ "steady".'
        },
        {
          wrong: '6 percents',
          fix: '6% / 6 percent',
          reason: '"percent" KHÔNG bao giờ thêm "-s" ở dạng số nhiều (chỉ có "percentage" mới có dạng "percentages").'
        }
      ],
      modelBand8: 'Looking ahead to 2040, solar capacity is projected to overtake coal as the leading power source. By 2035, renewable output is expected to reach nearly 65% of total generation. In contrast, fossil-fuel consumption is forecast to decline steadily over the final decade. Notably, nuclear energy is predicted to remain virtually unchanged at around 6% throughout the entire projection.'
    }
  ];

  // Hook into window.__INLINE_SKILL_DATA__.grammar cleanly before legacy-runtime initializes
  if (window.__INLINE_SKILL_DATA__ && typeof window.__INLINE_SKILL_DATA__.grammar === 'function') {
    const origGrammar = window.__INLINE_SKILL_DATA__.grammar;
    window.__INLINE_SKILL_DATA__.grammar = function () {
      const data = origGrammar.apply(this, arguments);
      if (data && Array.isArray(data.GRAMMAR_PROOFREADING_LAB)) {
        const existingIds = new Set(data.GRAMMAR_PROOFREADING_LAB.map(x => x && x.id));
        PROOFREADING_V91_EXTRA.forEach(item => {
          if (!existingIds.has(item.id)) data.GRAMMAR_PROOFREADING_LAB.push(item);
        });
      }
      return data;
    };
  }
})();
