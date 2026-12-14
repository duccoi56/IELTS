/* ==================== V87.0 SPRINT 5: ACADEMIC CONTENT ENRICHMENT ==================== */
/* 1) 4 bài Reading Academic (43 câu bù 4 dạng yếu: Matching Info, Matching Features, YNNG, Flowchart)
 * 2) Collocations tự nhiên cho Core 800 & chuẩn hóa trường example cho 256 mục VOCAB_DATA
 * 3) 30 cặp lỗi Vietlish -> Academic + Công cụ Soát lỗi & Tự chấm Writing Offline (0 cần AI key)
 * 4) Minh bạch cơ chế chấm phát âm STT Offline & Nhãn trọng âm/ngắt nhịp cho Speaking */
(function () {
  if (window.__CONTENT_ENRICHMENT_V87__) return;
  window.__CONTENT_ENRICHMENT_V87__ = true;

  // ==================== 1. 4 BÀI READING ACADEMIC BÙ 4 DẠNG YẾU (43 CÂU) ====================
  const READING_V87_EXTRA = [
    {
      id: 'r-v87-1',
      bandTier: 'advanced',
      level: 'Band 7.0–8.0 (Nâng cao • Sprint 5)',
      category: 'Cognitive Science & Technology',
      title: '[7.0–8.0] The Cognitive Cost of Algorithmic Navigation',
      paragraphs: [
        {
          id: 'rv87-1-p1',
          text: 'Paragraph A. Over the past two decades, turn-by-turn satellite navigation has transformed urban mobility from an active spatial skill into a passive sequence of spoken prompts. Neuroscientists studying London taxi drivers famously demonstrated that memorizing thousands of interconnected streets physically enlarges the posterior hippocampus, the brain region responsible for constructing internal cognitive maps. By contrast, when commuters delegate route selection entirely to smartphone algorithms, hippocampal activity drops sharply because the brain no longer needs to evaluate landmarks, distances, or alternative turns.'
        },
        {
          id: 'rv87-1-p2',
          text: 'Paragraph B. In a controlled virtual-reality experiment conducted at McGill University, researchers tracked 50 young adults over three years of routine GPS use. Participants who relied most heavily on automated directions showed a measurable decline in their ability to orient themselves without digital assistance, even in familiar neighborhoods. Crucially, the study ruled out pre-existing spatial weakness as the cause: baseline tests taken before heavy GPS adoption were virtually identical across all participants.'
        },
        {
          id: 'rv87-1-p3',
          text: 'Paragraph C. Urban planners argue that the consequences extend well beyond individual memory. Routing apps optimize for single-vehicle travel time by diverting thousands of drivers onto quiet residential streets whenever arterial roads congest. Although each driver may shave two or three minutes off a commute, local councils face accelerated road wear, heightened pedestrian risk, and frustrated residents who never consented to hosting commuter overflow.'
        },
        {
          id: 'rv87-1-p4',
          text: 'Paragraph D. Defenders of navigation software counter that human cognitive capacity is finite and that offloading routine wayfinding frees mental bandwidth for more creative or demanding tasks. From this perspective, criticizing GPS for weakening spatial memory is no different from lamenting that pocket calculators eroded mental arithmetic. Yet cognitive psychologists note an important asymmetry: unlike arithmetic, spatial orientation is closely linked to episodic memory and healthy aging, making its atrophy potentially more consequential.'
        },
        {
          id: 'rv87-1-p5',
          text: 'Paragraph E. Rather than abandoning digital maps, several interface designers have begun testing "landmark-based" navigation prototypes. Instead of issuing robotic commands such as "turn left in 150 meters," these systems highlight distinctive buildings, bridges, or parks and occasionally omit minor prompts to keep users mentally engaged. Early trials suggest that drivers using landmark cues arrive just as punctually while retaining nearly twice as much layout knowledge a week later.'
        }
      ],
      questions: [
        {
          id: 'rv87-1-q1', type: 'Matching Information', inputType: 'select',
          text: '1. [Matching Information] Which paragraph mentions an unintended infrastructural burden placed on residential areas by routing apps?',
          options: ['Paragraph A', 'Paragraph B', 'Paragraph C', 'Paragraph D', 'Paragraph E'],
          answer: 'Paragraph C', evidenceId: 'rv87-1-p3',
          evidenceQuote: 'local councils face accelerated road wear, heightened pedestrian risk, and frustrated residents',
          explain: 'Đoạn C nêu hệ quả hạ tầng ngoài ý muốn khi app đẩy xe vào đường dân cư: xuống cấp mặt đường nhanh hơn và tăng rủi ro cho người đi bộ.'
        },
        {
          id: 'rv87-1-q2', type: 'Matching Information', inputType: 'select',
          text: '2. [Matching Information] Which paragraph explains how researchers eliminated an alternative explanation for declining spatial skills?',
          options: ['Paragraph A', 'Paragraph B', 'Paragraph C', 'Paragraph D', 'Paragraph E'],
          answer: 'Paragraph B', evidenceId: 'rv87-1-p2',
          evidenceQuote: 'the study ruled out pre-existing spatial weakness as the cause: baseline tests taken before heavy GPS adoption were virtually identical',
          explain: 'Đoạn B giải thích nhóm nghiên cứu McGill đã loại trừ giả thuyết "yếu không gian sẵn có" nhờ bài kiểm tra đầu vào gần như giống hệt nhau.'
        },
        {
          id: 'rv87-1-q3', type: 'Matching Information', inputType: 'select',
          text: '3. [Matching Information] Which paragraph describes a prototype design that intentionally withholds certain instructions?',
          options: ['Paragraph A', 'Paragraph B', 'Paragraph C', 'Paragraph D', 'Paragraph E'],
          answer: 'Paragraph E', evidenceId: 'rv87-1-p5',
          evidenceQuote: 'occasionally omit minor prompts to keep users mentally engaged',
          explain: 'Đoạn E mô tả nguyên mẫu định vị theo mốc địa danh cố tình bỏ bớt chỉ dẫn nhỏ để giữ não người dùng chủ động.'
        },
        {
          id: 'rv87-1-q4', type: 'Matching Information', inputType: 'select',
          text: '4. [Matching Information] Which paragraph compares GPS reliance to an earlier technological shift in everyday calculation?',
          options: ['Paragraph A', 'Paragraph B', 'Paragraph C', 'Paragraph D', 'Paragraph E'],
          answer: 'Paragraph D', evidenceId: 'rv87-1-p4',
          evidenceQuote: 'criticizing GPS for weakening spatial memory is no different from lamenting that pocket calculators eroded mental arithmetic',
          explain: 'Đoạn D so sánh việc phụ thuộc GPS với việc máy tính bỏ túi làm giảm tính nhẩm trước đây.'
        },
        {
          id: 'rv87-1-q5', type: 'Matching Information', inputType: 'select',
          text: '5. [Matching Information] Which paragraph cites biological evidence linking active navigation to physical brain structure?',
          options: ['Paragraph A', 'Paragraph B', 'Paragraph C', 'Paragraph D', 'Paragraph E'],
          answer: 'Paragraph A', evidenceId: 'rv87-1-p1',
          evidenceQuote: 'memorizing thousands of interconnected streets physically enlarges the posterior hippocampus',
          explain: 'Đoạn A dẫn chứng nghiên cứu tài xế taxi London cho thấy việc ghi nhớ đường phố làm phình to vùng hồi hải mã sau.'
        },
        {
          id: 'rv87-1-q6', type: 'Yes / No / Not Given', inputType: 'radio',
          text: '6. [YNNG] The McGill University experiment proved that older adults suffer faster hippocampal decline from GPS use than young adults.',
          options: ['YES', 'NO', 'NOT GIVEN'], answer: 'NOT GIVEN', evidenceId: 'rv87-1-p2',
          evidenceQuote: 'researchers tracked 50 young adults over three years of routine GPS use',
          explain: 'Đoạn B chỉ theo dõi 50 thanh niên (young adults), hoàn toàn không so sánh tốc độ suy giảm với người cao tuổi → NOT GIVEN.'
        },
        {
          id: 'rv87-1-q7', type: 'Yes / No / Not Given', inputType: 'radio',
          text: '7. [YNNG] Cognitive psychologists agree that losing spatial orientation carries the same low stakes as losing mental arithmetic.',
          options: ['YES', 'NO', 'NOT GIVEN'], answer: 'NO', evidenceId: 'rv87-1-p4',
          evidenceQuote: 'cognitive psychologists note an important asymmetry: unlike arithmetic, spatial orientation is closely linked to episodic memory and healthy aging',
          explain: 'Đoạn D chỉ ra sự bất đối xứng quan trọng: định hướng không gian gắn liền với trí nhớ sự kiện và lão hóa khỏe mạnh, nên hệ quả nặng hơn tính nhẩm → NO.'
        },
        {
          id: 'rv87-1-q8', type: 'Yes / No / Not Given', inputType: 'radio',
          text: '8. [YNNG] Early trials indicate that landmark-based navigation forces drivers to sacrifice punctuality in exchange for better memory.',
          options: ['YES', 'NO', 'NOT GIVEN'], answer: 'NO', evidenceId: 'rv87-1-p5',
          evidenceQuote: 'drivers using landmark cues arrive just as punctually while retaining nearly twice as much layout knowledge',
          explain: 'Đoạn E khẳng định tài xế vẫn đến đúng giờ ngang bằng ("arrive just as punctually") đồng thời nhớ bản đồ gấp đôi → NO.'
        },
        {
          id: 'rv87-1-q9', type: 'Yes / No / Not Given', inputType: 'radio',
          text: '9. [YNNG] The author implies that individual time savings from routing apps can impose collective costs on local neighborhoods.',
          options: ['YES', 'NO', 'NOT GIVEN'], answer: 'YES', evidenceId: 'rv87-1-p3',
          evidenceQuote: 'Although each driver may shave two or three minutes off a commute, local councils face accelerated road wear, heightened pedestrian risk',
          explain: 'Đoạn C đối lập trực tiếp lợi ích 2–3 phút của từng tài xế với chi phí chung đè lên khu dân cư → YES.'
        },
        {
          id: 'rv87-1-q10', type: 'Yes / No / Not Given', inputType: 'radio',
          text: '10. [YNNG] Most commercial navigation companies have already committed to replacing distance prompts with landmark cues by 2030.',
          options: ['YES', 'NO', 'NOT GIVEN'], answer: 'NOT GIVEN', evidenceId: 'rv87-1-p5',
          evidenceQuote: 'several interface designers have begun testing "landmark-based" navigation prototypes',
          explain: 'Đoạn E chỉ nói một số nhà thiết kế bắt đầu thử nghiệm nguyên mẫu, không hề nhắc đến cam kết thay thế của các hãng lớn hay mốc 2030 → NOT GIVEN.'
        }
      ]
    },
    {
      id: 'r-v87-2',
      bandTier: 'advanced',
      level: 'Band 7.0–8.5 (Nâng cao • Sprint 5)',
      category: 'Ecology & Urban Policy',
      title: '[7.0–8.5] Rewilding Europe’s River Corridors',
      paragraphs: [
        {
          id: 'rv87-2-p1',
          text: 'Paragraph A. For much of the twentieth century, European river engineering pursued a single goal: straightening meandering channels into concrete chutes to drain farmland and move barges faster. Yet as extreme rainfall intensifies, hydrologists have realized that rigid channels merely accelerate floodwaters downstream toward densely populated towns. In response, municipalities from Vienna to Manchester are dismantling embankments and restoring natural floodplains.'
        },
        {
          id: 'rv87-2-p2',
          text: 'Paragraph B. Hydrologist Dr. Elena Kovacs, who led a decade-long assessment of the Danube basin, argues that reconnecting just fifteen percent of historic wetlands can cut peak flood heights by nearly a third. However, Kovacs warns that ecological restoration cannot rely on engineering alone: without clear compensation schemes for farmers whose fields temporarily absorb seasonal water, political resistance quickly stalls projects.'
        },
        {
          id: 'rv87-2-p3',
          text: 'Paragraph C. Freshwater ecologist Professor Lukas Meyer focuses on biodiversity recovery rather than flood mechanics. His monitoring of six re-meandered tributaries in Bavaria revealed that native trout and dragonfly populations rebounded within four years of concrete removal. Meyer nonetheless cautions against expecting identical results everywhere, noting that rivers heavily polluted by industrial runoff require upstream chemical remediation before physical rewilding can succeed.'
        },
        {
          id: 'rv87-2-p4',
          text: 'Paragraph D. Municipal economist Claire Beaumont examined property values and insurance premiums across twelve restored riverfront districts in France and the Netherlands. Contrary to early fears that widening flood zones would depress real estate, Beaumont found that parks designed to double as flood basins boosted adjacent home values by an average of nine percent while lowering municipal storm-damage payouts.'
        },
        {
          id: 'rv87-2-p5',
          text: 'Paragraph E. Despite these encouraging metrics, heritage preservationist Matteo Conti raises a cultural objection. Along several Alpine valleys, century-old stone levees and canal locks form part of regional identity and tourism. Conti contends that wholesale demolition erases historical craftsmanship and advocates hybrid designs that retain historic masonry along town centers while rewilding upstream stretches.'
        }
      ],
      questions: [
        {
          id: 'rv87-2-q1', type: 'Matching Features', inputType: 'select',
          text: '1. [Matching Features] Match statement to expert: "Financial incentives for landowners are essential to prevent public opposition from halting river restoration."',
          options: ['A. Dr. Elena Kovacs', 'B. Professor Lukas Meyer', 'C. Claire Beaumont', 'D. Matteo Conti'],
          answer: 'A. Dr. Elena Kovacs', evidenceId: 'rv87-2-p2',
          evidenceQuote: 'without clear compensation schemes for farmers whose fields temporarily absorb seasonal water, political resistance quickly stalls projects',
          explain: 'Đoạn B: Dr. Elena Kovacs cảnh báo thiếu cơ chế bồi thường cho nông dân sẽ khiến phản đối chính trị làm đình trệ dự án.'
        },
        {
          id: 'rv87-2-q2', type: 'Matching Features', inputType: 'select',
          text: '2. [Matching Features] Match statement to expert: "Multi-purpose flood parks can simultaneously raise neighborhood property prices and reduce public disaster costs."',
          options: ['A. Dr. Elena Kovacs', 'B. Professor Lukas Meyer', 'C. Claire Beaumont', 'D. Matteo Conti'],
          answer: 'C. Claire Beaumont', evidenceId: 'rv87-2-p4',
          evidenceQuote: 'parks designed to double as flood basins boosted adjacent home values by an average of nine percent while lowering municipal storm-damage payouts',
          explain: 'Đoạn D: Claire Beaumont chứng minh công viên kiêm hồ chứa lũ làm tăng giá nhà trung bình 9% và giảm tiền bồi thường bão lũ.'
        },
        {
          id: 'rv87-2-q3', type: 'Matching Features', inputType: 'select',
          text: '3. [Matching Features] Match statement to expert: "Physical channel restoration will fail to revive wildlife if toxic pollution upstream is left untreated."',
          options: ['A. Dr. Elena Kovacs', 'B. Professor Lukas Meyer', 'C. Claire Beaumont', 'D. Matteo Conti'],
          answer: 'B. Professor Lukas Meyer', evidenceId: 'rv87-2-p3',
          evidenceQuote: 'rivers heavily polluted by industrial runoff require upstream chemical remediation before physical rewilding can succeed',
          explain: 'Đoạn C: GS Lukas Meyer lưu ý sông bị ô nhiễm công nghiệp cần xử lý hóa chất thượng nguồn trước khi tái hoang dã vật lý.'
        },
        {
          id: 'rv87-2-q4', type: 'Matching Features', inputType: 'select',
          text: '4. [Matching Features] Match statement to expert: "A compromise approach should preserve old stonework in urban cores while restoring natural banks upstream."',
          options: ['A. Dr. Elena Kovacs', 'B. Professor Lukas Meyer', 'C. Claire Beaumont', 'D. Matteo Conti'],
          answer: 'D. Matteo Conti', evidenceId: 'rv87-2-p5',
          evidenceQuote: 'advocates hybrid designs that retain historic masonry along town centers while rewilding upstream stretches',
          explain: 'Đoạn E: Matteo Conti đề xuất thiết kế lai giữ lại kè đá lịch sử ở trung tâm thị trấn và tái hoang dã vùng thượng lưu.'
        },
        {
          id: 'rv87-2-q5', type: 'Matching Features', inputType: 'select',
          text: '5. [Matching Features] Match statement to expert: "Restoring a modest fraction of former wetlands can substantially reduce peak flood levels."',
          options: ['A. Dr. Elena Kovacs', 'B. Professor Lukas Meyer', 'C. Claire Beaumont', 'D. Matteo Conti'],
          answer: 'A. Dr. Elena Kovacs', evidenceId: 'rv87-2-p2',
          evidenceQuote: 'reconnecting just fifteen percent of historic wetlands can cut peak flood heights by nearly a third',
          explain: 'Đoạn B: Dr. Elena Kovacs nêu chỉ cần kết nối lại 15% vùng đất ngập nước cũ có thể giảm gần 1/3 đỉnh lũ.'
        },
        {
          id: 'rv87-2-q6', type: 'Yes / No / Not Given', inputType: 'radio',
          text: '6. [YNNG] Concrete river channels built in the twentieth century have proven effective at protecting downstream towns during extreme rainfall.',
          options: ['YES', 'NO', 'NOT GIVEN'], answer: 'NO', evidenceId: 'rv87-2-p1',
          evidenceQuote: 'rigid channels merely accelerate floodwaters downstream toward densely populated towns',
          explain: 'Đoạn A khẳng định kênh bê tông cứng chỉ làm nước lũ đổ nhanh hơn về các thị trấn đông dân ở hạ lưu → NO.'
        },
        {
          id: 'rv87-2-q7', type: 'Yes / No / Not Given', inputType: 'radio',
          text: '7. [YNNG] Native wildlife in Bavaria needed more than a decade to return after concrete riverbanks were removed.',
          options: ['YES', 'NO', 'NOT GIVEN'], answer: 'NO', evidenceId: 'rv87-2-p3',
          evidenceQuote: 'native trout and dragonfly populations rebounded within four years of concrete removal',
          explain: 'Đoạn C nêu cá hồi và chuồn chuồn bản địa phục hồi chỉ trong vòng 4 năm ("within four years"), không phải hơn một thập kỷ → NO.'
        },
        {
          id: 'rv87-2-q8', type: 'Yes / No / Not Given', inputType: 'radio',
          text: '8. [YNNG] Claire Beaumont’s findings challenged an earlier assumption about how flood-zone expansion affects local housing markets.',
          options: ['YES', 'NO', 'NOT GIVEN'], answer: 'YES', evidenceId: 'rv87-2-p4',
          evidenceQuote: 'Contrary to early fears that widening flood zones would depress real estate, Beaumont found that parks designed to double as flood basins boosted adjacent home values',
          explain: 'Đoạn D dùng "Contrary to early fears..." xác nhận kết quả đi ngược lại nỗi lo giảm giá nhà trước đó → YES.'
        },
        {
          id: 'rv87-2-q9', type: 'Yes / No / Not Given', inputType: 'radio',
          text: '9. [YNNG] Matteo Conti believes tourism revenue is more important than flood safety in Alpine towns.',
          options: ['YES', 'NO', 'NOT GIVEN'], answer: 'NOT GIVEN', evidenceId: 'rv87-2-p5',
          evidenceQuote: 'Conti contends that wholesale demolition erases historical craftsmanship and advocates hybrid designs',
          explain: 'Đoạn E chỉ nói Conti phản đối phá bỏ hoàn toàn và ủng hộ thiết kế lai, không hề so sánh doanh thu du lịch quan trọng hơn an toàn lũ → NOT GIVEN.'
        },
        {
          id: 'rv87-2-q10', type: 'Yes / No / Not Given', inputType: 'radio',
          text: '10. [YNNG] Vienna spent a larger sum dismantling embankments than Manchester did.',
          options: ['YES', 'NO', 'NOT GIVEN'], answer: 'NOT GIVEN', evidenceId: 'rv87-2-p1',
          evidenceQuote: 'municipalities from Vienna to Manchester are dismantling embankments and restoring natural floodplains',
          explain: 'Đoạn A chỉ nhắc hai thành phố như ví dụ phạm vi địa lý, không đề cập chi phí → NOT GIVEN.'
        }
      ]
    },
    {
      id: 'r-v87-3',
      bandTier: 'bridge',
      level: 'Band 6.5–7.5 (Cầu nối–Nâng cao • Sprint 5)',
      category: 'Industrial Process & Sustainability',
      title: '[6.5–7.5] How Closed-Loop Textile Recycling Works',
      paragraphs: [
        {
          id: 'rv87-3-p1',
          text: 'Paragraph A. Less than one percent of discarded clothing worldwide is currently recycled into new garments, largely because most fabrics are intimate blends of cotton and synthetic polyester. Mechanical shredding—the traditional method—shortens cotton fibers so drastically that the output can only be downcycled into mattress stuffing or industrial insulation rather than wearable yarn.'
        },
        {
          id: 'rv87-3-p2',
          text: 'Paragraph B. Modern closed-loop plants begin with automated optical sorting. Conveyor belts pass collected garments beneath near-infrared scanners that identify exact fiber ratios in milliseconds. Items containing metal zippers, buttons, or heavy coatings are routed to a trimming station where hardware is mechanically stripped before chemical processing begins.'
        },
        {
          id: 'rv87-3-p3',
          text: 'Paragraph C. Next, the trimmed fabric is shredded into fine flakes and immersed in a heated solvent bath. This selective dissolution stage breaks down cotton cellulose into a viscous pulp while leaving polyester filaments intact as solid strands. A pressurized filtration unit then separates the liquid cellulose from the remaining polyester solids.'
        },
        {
          id: 'rv87-3-p4',
          text: 'Paragraph D. Each separated stream follows its own regeneration track. The cellulose pulp is purified, bleached without chlorine, and extruded through microscopic nozzles called spinnerets to form silky regenerated fibers comparable to virgin lyocell. Meanwhile, the recovered polyester solids are washed, melted into pellets, and re-spun into durable synthetic thread.'
        },
        {
          id: 'rv87-3-p5',
          text: 'Paragraph E. Despite technical breakthroughs, commercial scaling faces an economic bottleneck: virgin polyester derived from petroleum remains cheaper than chemically recycled pellets. Industry analysts suggest that extended producer responsibility laws—requiring fashion brands to fund collection and sorting—will be decisive in closing this price gap.'
        }
      ],
      questions: [
        {
          id: 'rv87-3-q1', type: 'Diagram / Flowchart Completion', inputType: 'text',
          text: '1. [Flowchart • ONE WORD ONLY] Stage 1 (Sorting): Garments move under near-infrared _______ to measure exact fiber blends.',
          answer: 'scanners', evidenceId: 'rv87-3-p2',
          evidenceQuote: 'near-infrared scanners that identify exact fiber ratios in milliseconds',
          explain: 'Đoạn B nêu băng chuyền đưa quần áo qua "near-infrared scanners" → đáp án 1 từ: scanners.'
        },
        {
          id: 'rv87-3-q2', type: 'Diagram / Flowchart Completion', inputType: 'text',
          text: '2. [Flowchart • ONE WORD ONLY] Stage 2 (Preparation): Zippers and buttons are removed at a _______ station.',
          answer: 'trimming', evidenceId: 'rv87-3-p2',
          evidenceQuote: 'routed to a trimming station where hardware is mechanically stripped',
          explain: 'Đoạn B: "routed to a trimming station" → đáp án: trimming.'
        },
        {
          id: 'rv87-3-q3', type: 'Diagram / Flowchart Completion', inputType: 'text',
          text: '3. [Flowchart • ONE WORD ONLY] Stage 3 (Dissolution): Fabric flakes enter a heated _______ bath that turns cotton into pulp.',
          answer: 'solvent', evidenceId: 'rv87-3-p3',
          evidenceQuote: 'immersed in a heated solvent bath',
          explain: 'Đoạn C: "immersed in a heated solvent bath" → đáp án: solvent.'
        },
        {
          id: 'rv87-3-q4', type: 'Diagram / Flowchart Completion', inputType: 'text',
          text: '4. [Flowchart • ONE WORD ONLY] Stage 4 (Cellulose track): Purified pulp is pushed through tiny nozzles known as _______.',
          answer: 'spinnerets', evidenceId: 'rv87-3-p4',
          evidenceQuote: 'extruded through microscopic nozzles called spinnerets',
          explain: 'Đoạn D: "microscopic nozzles called spinnerets" → đáp án: spinnerets.'
        },
        {
          id: 'rv87-3-q5', type: 'Diagram / Flowchart Completion', inputType: 'text',
          text: '5. [Flowchart • ONE WORD ONLY] Stage 4 (Polyester track): Washed polyester solids are melted into _______ before re-spinning.',
          answer: 'pellets', evidenceId: 'rv87-3-p4',
          evidenceQuote: 'washed, melted into pellets, and re-spun into durable synthetic thread',
          explain: 'Đoạn D: "melted into pellets" → đáp án: pellets.'
        },
        {
          id: 'rv87-3-q6', type: 'Matching Information', inputType: 'select',
          text: '6. [Matching Information] Which paragraph explains why conventional shredding fails to produce clothing-grade yarn?',
          options: ['Paragraph A', 'Paragraph B', 'Paragraph C', 'Paragraph D', 'Paragraph E'],
          answer: 'Paragraph A', evidenceId: 'rv87-3-p1',
          evidenceQuote: 'Mechanical shredding—the traditional method—shortens cotton fibers so drastically that the output can only be downcycled',
          explain: 'Đoạn A giải thích việc xé cơ học làm ngắn sợi bông quá mức nên chỉ dùng làm ruột đệm/cách nhiệt.'
        },
        {
          id: 'rv87-3-q7', type: 'Matching Information', inputType: 'select',
          text: '7. [Matching Information] Which paragraph identifies a policy tool that could make recycled textiles price-competitive?',
          options: ['Paragraph A', 'Paragraph B', 'Paragraph C', 'Paragraph D', 'Paragraph E'],
          answer: 'Paragraph E', evidenceId: 'rv87-3-p5',
          evidenceQuote: 'extended producer responsibility laws—requiring fashion brands to fund collection and sorting—will be decisive in closing this price gap',
          explain: 'Đoạn E chỉ ra luật trách nhiệm mở rộng của nhà sản xuất (EPR) là yếu tố quyết định thu hẹp chênh lệch giá.'
        },
        {
          id: 'rv87-3-q8', type: 'Matching Information', inputType: 'select',
          text: '8. [Matching Information] Which paragraph describes how a liquid and a solid fiber component are physically divided?',
          options: ['Paragraph A', 'Paragraph B', 'Paragraph C', 'Paragraph D', 'Paragraph E'],
          answer: 'Paragraph C', evidenceId: 'rv87-3-p3',
          evidenceQuote: 'A pressurized filtration unit then separates the liquid cellulose from the remaining polyester solids',
          explain: 'Đoạn C mô tả bộ lọc áp suất tách cellulose lỏng khỏi sợi polyester rắn.'
        },
        {
          id: 'rv87-3-q9', type: 'Matching Information', inputType: 'select',
          text: '9. [Matching Information] Which paragraph mentions an environmentally gentler bleaching step?',
          options: ['Paragraph A', 'Paragraph B', 'Paragraph C', 'Paragraph D', 'Paragraph E'],
          answer: 'Paragraph D', evidenceId: 'rv87-3-p4',
          evidenceQuote: 'The cellulose pulp is purified, bleached without chlorine',
          explain: 'Đoạn D nêu bột cellulose được tẩy trắng không dùng clo ("bleached without chlorine").'
        },
        {
          id: 'rv87-3-q10', type: 'Matching Information', inputType: 'select',
          text: '10. [Matching Information] Which paragraph notes a current global statistic on garment-to-garment recycling?',
          options: ['Paragraph A', 'Paragraph B', 'Paragraph C', 'Paragraph D', 'Paragraph E'],
          answer: 'Paragraph A', evidenceId: 'rv87-3-p1',
          evidenceQuote: 'Less than one percent of discarded clothing worldwide is currently recycled into new garments',
          explain: 'Đoạn A mở đầu bằng số liệu dưới 1% quần áo thải bỏ toàn cầu được tái chế thành quần áo mới.'
        }
      ]
    },
    {
      id: 'r-v87-4',
      bandTier: 'advanced',
      level: 'Band 7.5–8.5 (Nâng cao • Sprint 5)',
      category: 'Marine Biology & Engineering',
      title: '[7.5–8.5] Acoustic Ecology and Underwater Noise Mitigation',
      paragraphs: [
        {
          id: 'rv87-4-p1',
          text: 'Paragraph A. Sound travels nearly five times faster in seawater than in air, making the ocean an acoustic realm where whales, dolphins, and reef fish depend on sound to hunt, navigate, and locate mates. Over the past fifty years, however, low-frequency noise from commercial container ships has doubled roughly every decade along major shipping lanes, shrinking the effective communication range of baleen whales by up to eighty percent.'
        },
        {
          id: 'rv87-4-p2',
          text: 'Paragraph B. Marine acoustician Dr. Henrik Lindholm demonstrated that the single loudest culprit on a cargo vessel is propeller cavitation—the violent formation and collapse of microscopic vapor bubbles along fast-spinning blades. Lindholm’s sea trials in the Baltic showed that simply slowing vessels from 14 knots to 11 knots reduces underwater acoustic energy by more than half while cutting fuel consumption.'
        },
        {
          id: 'rv87-4-p3',
          text: 'Paragraph C. While shipping generates chronic background rumble, offshore wind-farm construction produces intense impulsive blasts during seabed pile driving. To dampen these shockwaves, coastal engineer Dr. Priya Nair helped refine the "double bubble curtain": perforated hoses laid in concentric rings on the ocean floor release compressed air, forming a dense vertical wall of bubbles that scatters acoustic waves before they spread across marine habitats.'
        },
        {
          id: 'rv87-4-p4',
          text: 'Paragraph D. Biologist Professor Tomas Herrera studies less visible victims—crustaceans and larval reef fish—which rarely attract public campaigns. Herrera’s laboratory playback trials revealed that noisy shipping tracks disorient settling crab larvae, preventing them from detecting the natural crackling chorus of healthy coral reefs that guides them home.'
        },
        {
          id: 'rv87-4-p5',
          text: 'Paragraph E. Port administrator Nadia Mansour stresses that technical fixes only scale when paired with harbor incentives. Under the Port of Vancouver’s voluntary EcoAction program she analyzed, ships certified with quiet-propeller designs receive discounts of up to forty-seven percent on harbor dues—a policy that lifted participation to over eighty percent of calling vessels without requiring protracted international treaties.'
        }
      ],
      questions: [
        {
          id: 'rv87-4-q1', type: 'Matching Features', inputType: 'select',
          text: '1. [Matching Features] Match finding to specialist: "Voluntary fee reductions at ports can achieve wide compliance faster than binding global agreements."',
          options: ['A. Dr. Henrik Lindholm', 'B. Dr. Priya Nair', 'C. Professor Tomas Herrera', 'D. Nadia Mansour'],
          answer: 'D. Nadia Mansour', evidenceId: 'rv87-4-p5',
          evidenceQuote: 'discounts of up to forty-seven percent on harbor dues—a policy that lifted participation to over eighty percent of calling vessels without requiring protracted international treaties',
          explain: 'Đoạn E: Nadia Mansour phân tích chương trình giảm phí cảng tự nguyện đạt >80% tàu tham gia mà không cần hiệp ước kéo dài.'
        },
        {
          id: 'rv87-4-q2', type: 'Matching Features', inputType: 'select',
          text: '2. [Matching Features] Match finding to specialist: "Modest speed reductions simultaneously cut underwater noise and lower fuel burn."',
          options: ['A. Dr. Henrik Lindholm', 'B. Dr. Priya Nair', 'C. Professor Tomas Herrera', 'D. Nadia Mansour'],
          answer: 'A. Dr. Henrik Lindholm', evidenceId: 'rv87-4-p2',
          evidenceQuote: 'slowing vessels from 14 knots to 11 knots reduces underwater acoustic energy by more than half while cutting fuel consumption',
          explain: 'Đoạn B: Dr. Henrik Lindholm chứng minh giảm tốc từ 14 xuống 11 hải lý giảm hơn một nửa năng lượng âm thanh và tiết kiệm nhiên liệu.'
        },
        {
          id: 'rv87-4-q3', type: 'Matching Features', inputType: 'select',
          text: '3. [Matching Features] Match finding to specialist: "Vessel noise interferes with natural reef sounds needed by juvenile marine animals to find habitat."',
          options: ['A. Dr. Henrik Lindholm', 'B. Dr. Priya Nair', 'C. Professor Tomas Herrera', 'D. Nadia Mansour'],
          answer: 'C. Professor Tomas Herrera', evidenceId: 'rv87-4-p4',
          evidenceQuote: 'noisy shipping tracks disorient settling crab larvae, preventing them from detecting the natural crackling chorus of healthy coral reefs',
          explain: 'Đoạn D: GS Tomas Herrera chứng minh tiếng tàu làm mất phương hướng ấu trùng cua khi tìm về rạn san hô.'
        },
        {
          id: 'rv87-4-q4', type: 'Matching Features', inputType: 'select',
          text: '4. [Matching Features] Match finding to specialist: "A physical air-based barrier on the seabed can scatter construction shockwaves."',
          options: ['A. Dr. Henrik Lindholm', 'B. Dr. Priya Nair', 'C. Professor Tomas Herrera', 'D. Nadia Mansour'],
          answer: 'B. Dr. Priya Nair', evidenceId: 'rv87-4-p3',
          evidenceQuote: 'helped refine the "double bubble curtain": perforated hoses laid in concentric rings on the ocean floor release compressed air',
          explain: 'Đoạn C: Dr. Priya Nair phát triển màn bong bóng kép dưới đáy biển để tán xạ sóng xung kích.'
        },
        {
          id: 'rv87-4-q5', type: 'Matching Features', inputType: 'select',
          text: '5. [Matching Features] Match finding to specialist: "Collapsing vapor bubbles around spinning blades are the primary source of cargo-ship noise."',
          options: ['A. Dr. Henrik Lindholm', 'B. Dr. Priya Nair', 'C. Professor Tomas Herrera', 'D. Nadia Mansour'],
          answer: 'A. Dr. Henrik Lindholm', evidenceId: 'rv87-4-p2',
          evidenceQuote: 'the single loudest culprit on a cargo vessel is propeller cavitation—the violent formation and collapse of microscopic vapor bubbles',
          explain: 'Đoạn B: Dr. Henrik Lindholm xác định hiện tượng xâm thực chân vịt (propeller cavitation) là nguồn ồn lớn nhất.'
        },
        {
          id: 'rv87-4-q6', type: 'Diagram / Flowchart Completion', inputType: 'text',
          text: '6. [Diagram • ONE WORD ONLY] Double Bubble Curtain: Perforated _______ are arranged in concentric rings on the seabed.',
          answer: 'hoses', evidenceId: 'rv87-4-p3',
          evidenceQuote: 'perforated hoses laid in concentric rings on the ocean floor',
          explain: 'Đoạn C: "perforated hoses laid in concentric rings" → đáp án: hoses.'
        },
        {
          id: 'rv87-4-q7', type: 'Diagram / Flowchart Completion', inputType: 'text',
          text: '7. [Diagram • ONE WORD ONLY] Compressed _______ is pumped through the rings to create a dense vertical barrier.',
          answer: 'air', evidenceId: 'rv87-4-p3',
          evidenceQuote: 'release compressed air, forming a dense vertical wall of bubbles',
          explain: 'Đoạn C: "release compressed air" → đáp án: air.'
        },
        {
          id: 'rv87-4-q8', type: 'Diagram / Flowchart Completion', inputType: 'text',
          text: '8. [Diagram • ONE WORD ONLY] The rising wall of bubbles _______ acoustic shockwaves before they reach marine life.',
          answer: 'scatters', evidenceId: 'rv87-4-p3',
          evidenceQuote: 'wall of bubbles that scatters acoustic waves before they spread across marine habitats',
          explain: 'Đoạn C: "scatters acoustic waves" → đáp án: scatters.'
        },
        {
          id: 'rv87-4-q9', type: 'Diagram / Flowchart Completion', inputType: 'text',
          text: '9. [Diagram • ONE WORD ONLY] This barrier is deployed during seabed _______ driving for offshore wind turbines.',
          answer: 'pile', evidenceId: 'rv87-4-p3',
          evidenceQuote: 'intense impulsive blasts during seabed pile driving',
          explain: 'Đoạn C: "seabed pile driving" → đáp án: pile.'
        },
        {
          id: 'rv87-4-q10', type: 'Matching Information', inputType: 'select',
          text: '10. [Matching Information] Which paragraph quantifies how much shipping noise has reduced whale communication distance?',
          options: ['Paragraph A', 'Paragraph B', 'Paragraph C', 'Paragraph D', 'Paragraph E'],
          answer: 'Paragraph A', evidenceId: 'rv87-4-p1',
          evidenceQuote: 'shrinking the effective communication range of baleen whales by up to eighty percent',
          explain: 'Đoạn A nêu rõ tiếng ồn tàu làm thu hẹp phạm vi giao tiếp của cá voi tới 80%.'
        },
        {
          id: 'rv87-4-q11', type: 'Matching Information', inputType: 'select',
          text: '11. [Matching Information] Which paragraph distinguishes between continuous background noise and sudden construction blasts?',
          options: ['Paragraph A', 'Paragraph B', 'Paragraph C', 'Paragraph D', 'Paragraph E'],
          answer: 'Paragraph C', evidenceId: 'rv87-4-p3',
          evidenceQuote: 'While shipping generates chronic background rumble, offshore wind-farm construction produces intense impulsive blasts',
          explain: 'Đoạn C phân biệt tiếng ồn nền liên tục từ tàu và xung nổ mạnh từ đóng cọc điện gió.'
        },
        {
          id: 'rv87-4-q12', type: 'Matching Information', inputType: 'select',
          text: '12. [Matching Information] Which paragraph notes that smaller sea creatures rarely receive public attention?',
          options: ['Paragraph A', 'Paragraph B', 'Paragraph C', 'Paragraph D', 'Paragraph E'],
          answer: 'Paragraph D', evidenceId: 'rv87-4-p4',
          evidenceQuote: 'less visible victims—crustaceans and larval reef fish—which rarely attract public campaigns',
          explain: 'Đoạn D nhắc các loài giáp xác và ấu trùng cá ít thu hút chiến dịch công chúng.'
        },
        {
          id: 'rv87-4-q13', type: 'Matching Information', inputType: 'select',
          text: '13. [Matching Information] Which paragraph gives the physical reason why sound is especially effective underwater?',
          options: ['Paragraph A', 'Paragraph B', 'Paragraph C', 'Paragraph D', 'Paragraph E'],
          answer: 'Paragraph A', evidenceId: 'rv87-4-p1',
          evidenceQuote: 'Sound travels nearly five times faster in seawater than in air',
          explain: 'Đoạn A giải thích âm thanh truyền nhanh gần gấp 5 lần trong nước biển so với không khí.'
        }
      ]
    }
  ];

  // ==================== 2. CORE 800 COLLOCATIONS & VOCAB_DATA EXAMPLES ====================
  const CORE_COLLOC_CURATED = {
    wake: ['wake up early (dậy sớm)', 'wake up to reality (tỉnh ngộ)'],
    make: ['make a decision (đưa ra quyết định)', 'make progress (tiến bộ)'],
    take: ['take responsibility (chịu trách nhiệm)', 'take part in (tham gia)'],
    give: ['give priority to (ưu tiên cho)', 'give feedback (đưa phản hồi)'],
    have: ['have access to (tiếp cận với)', 'have an impact on (tác động lên)'],
    do: ['do research (nghiên cứu)', 'do harm to (gây hại cho)'],
    work: ['work remotely (làm việc từ xa)', 'work under pressure (làm việc dưới áp lực)'],
    study: ['study abroad (du học)', 'carry out a study (thực hiện nghiên cứu)'],
    time: ['save time (tiết kiệm thời gian)', 'spend time on (dành thời gian cho)'],
    money: ['save money (tiết kiệm tiền)', 'waste money on (lãng phí tiền vào)'],
    health: ['mental health (sức khỏe tinh thần)', 'public health (y tế công cộng)'],
    city: ['city center (trung tâm thành phố)', 'major city (thành phố lớn)'],
    family: ['close-knit family (gia đình gắn kết)', 'family life (đời sống gia đình)'],
    friend: ['close friend (bạn thân)', 'make friends (kết bạn)'],
    school: ['primary school (trường tiểu học)', 'attend school (đi học)'],
    job: ['full-time job (công việc toàn thời gian)', 'apply for a job (nộp đơn xin việc)'],
    problem: ['solve a problem (giải quyết vấn đề)', 'serious problem (vấn đề nghiêm trọng)'],
    change: ['climate change (biến đổi khí hậu)', 'make a change (tạo ra thay đổi)'],
    learn: ['learn a skill (học một kỹ năng)', 'learn from mistakes (học từ sai lầm)'],
    use: ['make use of (tận dụng)', 'heavy use of (sử dụng nhiều)'],
    care: ['take care of (chăm sóc)', 'health care (chăm sóc sức khỏe)'],
    income: ['disposable income (thu nhập khả dụng)', 'low-income households (hộ gia đình thu nhập thấp)'],
    distance: ['long-distance travel (di chuyển đường dài)', 'keep a safe distance (giữ khoảng cách an toàn)'],
    sky: ['clear sky (bầu trời quang đãng)', 'night sky (bầu trời đêm)'],
    month: ['monthly budget (ngân sách hằng tháng)', 'in recent months (trong những tháng gần đây)'],
    year: ['academic year (năm học)', 'in recent years (trong những năm gần đây)'],
    rise: ['sharp rise (tăng mạnh)', 'rise steadily (tăng đều đặn)'],
    fall: ['fall dramatically (giảm mạnh)', 'a slight fall (mức giảm nhẹ)'],
    'lead to': ['lead to serious consequences (dẫn đến hậu quả nghiêm trọng)', 'lead to higher costs (dẫn đến chi phí cao hơn)'],
    'depend on': ['depend heavily on (phụ thuộc nặng nề vào)', 'depend on individual needs (tùy thuộc vào nhu cầu cá nhân)'],
    famous: ['world-famous landmark (địa danh nổi tiếng thế giới)', 'famous for its cuisine (nổi tiếng về ẩm thực)'],
    efficient: ['energy-efficient system (hệ thống tiết kiệm năng lượng)', 'highly efficient method (phương pháp hiệu quả cao)']
  };

  function deriveCollocationsFromExample(item) {
    const w = String(item.word || '').toLowerCase().trim();
    if (CORE_COLLOC_CURATED[w]) return CORE_COLLOC_CURATED[w];
    const ex = String(item.ex || '').replace(/[.,!?;:"]/g, ' ').trim();
    const tokens = ex.split(/\s+/).filter(Boolean);
    const stem = w.length >= 4 ? w.slice(0, w.length - 1) : w;
    const idx = tokens.findIndex(t => t.toLowerCase() === w || (stem.length >= 3 && t.toLowerCase().startsWith(stem)));
    if (idx >= 0) {
      const start = Math.max(0, idx - 1);
      const end = Math.min(tokens.length, idx + 3);
      const phrase = tokens.slice(start, end).join(' ').trim();
      if (phrase.split(/\s+/).length >= 2) return [phrase];
    }
    return [];
  }

  // Patch __INLINE_SKILL_DATA__ synchronously before legacy-runtime.js consumes it!
  if (window.__INLINE_SKILL_DATA__) {
    const origReading = window.__INLINE_SKILL_DATA__.reading;
    if (typeof origReading === 'function') {
      window.__INLINE_SKILL_DATA__.reading = function () {
        const res = origReading();
        if (res && Array.isArray(res.READING_PASSAGES)) {
          const existing = new Set(res.READING_PASSAGES.map(p => p && p.id));
          READING_V87_EXTRA.forEach(p => { if (!existing.has(p.id)) res.READING_PASSAGES.push(p); });
        }
        return res;
      };
    }
    const origVocab = window.__INLINE_SKILL_DATA__.vocab;
    if (typeof origVocab === 'function') {
      window.__INLINE_SKILL_DATA__.vocab = function () {
        const res = origVocab();
        if (res && Array.isArray(res.CORE_800_WORDS_V58)) {
          res.CORE_800_WORDS_V58.forEach(item => {
            if (!item) return;
            if (!Array.isArray(item.collocations) || !item.collocations.length) {
              item.collocations = deriveCollocationsFromExample(item);
            }
            if (item.collocations.length && item.exVi && !String(item.exVi).includes('Cụm từ:')) {
              item.exVi = String(item.exVi) + ' • Cụm từ: ' + item.collocations.join(' / ');
            }
          });
        }
        if (res && Array.isArray(res.VOCAB_DATA)) {
          res.VOCAB_DATA.forEach(item => {
            if (item && !item.example) {
              item.example = item.band8 || ('In academic contexts, "' + item.word + '" is commonly used to express ' + (item.meaning || 'a key idea') + '.');
            }
          });
        }
        return res;
      };
    }
  }

  // ==================== 3. 30 CẶP LỖI VIETLISH -> ACADEMIC & TỰ CHẤM WRITING OFFLINE ====================
  window.WRITING_VIETLISH_BANK_V87 = [
    // GRA (10)
    { cat: 'GRA', re: /\balthough\b[^.!?]{2,60}\bbut\b/i, wrong: 'Although ..., but ...', right: 'Although ..., [bỏ but]', why: 'Không dùng đồng thời Although và but trong cùng một câu.' },
    { cat: 'GRA', re: /\bbecause\b[^.!?]{2,60}\bso\b/i, wrong: 'Because ..., so ...', right: 'Because ..., [bỏ so]', why: 'Không dùng đồng thời Because và so trong cùng một câu.' },
    { cat: 'GRA', re: /\bin\s+[a-z]+\s+have\s+many\b/i, wrong: 'In [place] have many...', right: 'There are many... in [place]', why: 'Cụm giới từ không thể làm chủ ngữ; dùng chủ ngữ giả There are.' },
    { cat: 'GRA', re: /\bmore\s+(?:cheaper|better|easier|faster|higher|bigger|smaller)\b/i, wrong: 'more cheaper / more better', right: 'cheaper / better', why: 'Lỗi so sánh kép (double comparative).' },
    { cat: 'GRA', re: /\bvery\s+(?:like|love|hate|want|need|enjoy)\b/i, wrong: 'very like / very need', right: 'really enjoy / strongly need', why: 'Không đặt "very" trực tiếp trước động từ thường.' },
    { cat: 'GRA', re: /\bcan\s+able\s+to\b/i, wrong: 'can able to', right: 'can / be able to', why: 'Lặp trợ động từ khuyết thiếu.' },
    { cat: 'GRA', re: /\bdiscuss\s+about\b/i, wrong: 'discuss about', right: 'discuss [không có about]', why: 'Discuss là ngoại động từ, đi thẳng với tân ngữ.' },
    { cat: 'GRA', re: /\bdepend\s+(?:in|at|with)\b/i, wrong: 'depend in/with', right: 'depend on', why: 'Giới từ chuẩn của depend là on.' },
    { cat: 'GRA', re: /\binformati?ons\b|\badvices\b|\bequipments\b|\bresearchs\b/i, wrong: 'informations / advices / equipments', right: 'information / advice / equipment', why: 'Danh từ không đếm được — không thêm -s.' },
    { cat: 'GRA', re: /\bpeoples\s+(?:think|are|use|live|want)\b/i, wrong: 'peoples think/are...', right: 'people think/are...', why: 'People đã là danh từ số nhiều.' },
    // LR (10)
    { cat: 'LR', re: /\bmake\s+(?:a\s+)?research\b/i, wrong: 'make a research', right: 'conduct / carry out research', why: 'Sai collocation động từ + danh từ không đếm được.' },
    { cat: 'LR', re: /\bopen\s+the\s+(?:light|tv|computer|air)\b/i, wrong: 'open the light/TV', right: 'turn on / switch on', why: 'Dịch thẳng từ tiếng Việt; thiết bị điện dùng turn on.' },
    { cat: 'LR', re: /\bdo\s+(?:a\s+)?mistake\b/i, wrong: 'do a mistake', right: 'make a mistake', why: 'Collocation chuẩn là make a mistake.' },
    { cat: 'LR', re: /\bbig\s+(?:problem|impact|effect|number)\b/i, wrong: 'big problem / big impact', right: 'major / pressing problem; profound impact', why: 'Từ "big" quá thông tục cho Writing Academic.' },
    { cat: 'LR', re: /\ba\s+lot\s+of\s+(?:good|bad)\s+things\b/i, wrong: 'a lot of good/bad things', right: 'substantial benefits / severe drawbacks', why: 'Diễn đạt mơ hồ và mang văn phong nói.' },
    { cat: 'LR', re: /\bnowadays\s*,?\s*with\s+the\s+development\s+of\b/i, wrong: 'Nowadays, with the development of...', right: 'Paraphrase trực tiếp chủ đề đề bài', why: 'Cụm mở bài sáo rỗng (cliché) phổ biến ở Band 5.5.' },
    { cat: 'LR', re: /\bdouble-edged\s+sword\b/i, wrong: 'a double-edged sword', right: 'brings both tangible benefits and notable risks', why: 'Thành ngữ bị lạm dụng quá mức (Overuse Alert > 7.0).' },
    { cat: 'LR', re: /\bmore\s+and\s+more\s+people\b/i, wrong: 'more and more people', right: 'a growing proportion of citizens / increasingly', why: 'Lặp cấu trúc thông tục; nên nâng sang diễn đạt học thuật.' },
    { cat: 'LR', re: /\bget\s+(?:a\s+)?(?:good|high)\s+score\b/i, wrong: 'get good score', right: 'achieve strong academic results', why: 'Nâng cấp động từ "get" sang achieve/attain.' },
    { cat: 'LR', re: /\bsolve\s+this\s+issue\s+completely\b/i, wrong: 'solve ... completely', right: 'mitigate / curb ... substantially', why: 'Tránh khẳng định tuyệt đối (overgeneralization); dùng hedging.' },
    // CC (5)
    { cat: 'CC', re: /\bin\s+a\s+nutshell\b|\ball\s+in\s+all\b/i, wrong: 'In a nutshell / All in all', right: 'In conclusion / To summarize', why: 'Từ nối văn nói, không hợp sắc thái Academic.' },
    { cat: 'CC', re: /\bbesides\s*,/i, wrong: 'Besides, ... (đầu câu học thuật)', right: 'Furthermore, ... / In addition, ...', why: 'Besides đứng đầu câu mang sắc thái hội thoại.' },
    { cat: 'CC', re: /\band\s+also\b/i, wrong: 'and also', right: 'and / as well as / while also', why: 'Thừa từ nối lặp nghĩa.' },
    { cat: 'CC', re: /\bso\s+that\s*,/i, wrong: 'So that, ... (đầu câu)', right: 'Consequently, ... / Therefore, ...', why: 'So that chỉ mục đích giữa câu, không dùng làm từ nối kết quả đầu câu.' },
    { cat: 'CC', re: /\bsecondly\b[\s\S]{0,400}\bthirdly\b[\s\S]{0,400}\bfourthly\b/i, wrong: 'Firstly... Secondly... Thirdly... Fourthly...', right: 'Triển khai sâu 1–2 ý bằng PEEL thay vì liệt kê 4 ý nông', why: 'Liệt kê cơ học kéo tụt cả CC lẫn TR.' },
    // TA / TR (5)
    { cat: 'TR', re: /\beveryone\s+(?:knows|agrees|thinks)\b/i, wrong: 'Everyone knows / agrees...', right: 'It is widely acknowledged that...', why: 'Khái quát hóa tuyệt đối thiếu căn cứ học thuật.' },
    { cat: 'TR', re: /\balways\s+(?:causes|leads\s+to|brings)\b/i, wrong: 'always causes / leads to', right: 'often contributes to / tends to result in', why: 'Thiếu ngôn ngữ rào chắn (hedging) làm lập luận dễ bị phản bác.' },
    { cat: 'TR', re: /\bin\s+my\s+opinion\s*,?\s*i\s+think\b/i, wrong: 'In my opinion, I think...', right: 'In my view, ... / I contend that...', why: 'Lặp chủ ngữ ý kiến cá nhân.' },
    { cat: 'TR', re: /\bthere\s+are\s+many\s+reasons\s+for\s+this\b/i, wrong: 'There are many reasons for this. (câu rỗng)', right: 'Nêu thẳng 2 nguyên nhân cụ thể ngay trong câu chủ đề', why: 'Câu rỗng không chứa nội dung (empty filler sentence).' },
    { cat: 'TR', re: /\bpros\s+and\s+cons\b/i, wrong: 'pros and cons', right: 'advantages and drawbacks / merits and limitations', why: 'Cụm từ thông tục, nên thay bằng danh từ học thuật.' }
  ];

  // V90.16 Đợt 3D: Pure technical analyzer (Length • Vietlish • Lexical Repetition)
  const V90_STOPWORDS = new Set([
    'that','this','with','from','have','has','had','will','would','should','could','about','their','there','these','those',
    'which','while','where','when','what','into','over','under','more','most','some','such','many','much','very','also',
    'only','than','then','them','they','were','been','being','make','made','just','even','other','each','both','between',
    'because','however','therefore','although','though','through','during','before','after','since','still','well','your',
    'ours','they','will','must','need','does','done','doing','same','like','good','great','people'
  ]);

  window.analyzeWritingTechnicalV90 = function (rawText, minTarget) {
    const text = String(rawText || '').trim();
    const words = text ? text.split(/\s+/).filter(Boolean) : [];
    const wc = words.length;
    const target = Number(minTarget) || 250;
    const paragraphs = text ? text.split(/\n\s*\n/).filter(p => p.trim().length > 0).length : 0;
    const sentences = text ? text.split(/[.!?]+/).filter(s => s.trim().length > 2).length : 0;
    const avgSent = sentences ? Math.round(wc / sentences) : 0;
    const hits = (window.WRITING_VIETLISH_BANK_V87 || []).filter(item => item.re.test(text));
    const freq = Object.create(null);
    const cleaned = text.toLowerCase().match(/[a-z]{4,}/g) || [];
    for (let i = 0; i < cleaned.length; i++) {
      const w = cleaned[i];
      if (V90_STOPWORDS.has(w)) continue;
      freq[w] = (freq[w] || 0) + 1;
    }
    const repeatedWords = Object.keys(freq)
      .filter(w => freq[w] >= 4)
      .sort((a, b) => freq[b] - freq[a] || a.localeCompare(b))
      .slice(0, 8)
      .map(w => ({ word: w, count: freq[w] }));
    return {
      wordCount: wc,
      minTarget: target,
      shortfall: Math.max(0, target - wc),
      paragraphs: paragraphs,
      avgSentenceWords: avgSent,
      vietlishHits: hits,
      repeatedWords: repeatedWords
    };
  };

  window.openWritingOfflineAuditV87 = function () {
    const isMockActive = document.getElementById('tab-mocktest') && document.getElementById('tab-mocktest').classList.contains('active');
    const ta = (isMockActive && document.getElementById('mockWritingTextarea')) || document.getElementById('writingTextarea');
    const text = ta ? String(ta.value || '') : '';
    const wcBadge = document.getElementById('writingWordCountBadge');
    const targetMatch = wcBadge ? String(wcBadge.textContent || '').match(/\/\s*(\d+)/) : null;
    const minTarget = targetMatch ? Number(targetMatch[1]) : 250;
    const stats = window.analyzeWritingTechnicalV90(text, minTarget);
    const hits = stats.vietlishHits;
    const wc = stats.wordCount;
    const reps = stats.repeatedWords;

    let modal = document.getElementById('v87WritingOfflineModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'v87WritingOfflineModal';
      modal.className = 'v87-modal-backdrop';
      document.body.appendChild(modal);
    }
    const bandOpts = [5.0, 5.5, 6.0, 6.5, 7.0, 7.5, 8.0, 8.5].map(b => '<option value="' + b + '"' + (b === 6.5 ? ' selected' : '') + '>' + b.toFixed(1) + '</option>').join('');
    const lenStatus = !wc
      ? '<span class="v90-waudit-pill is-muted">Chưa có bài</span>'
      : (stats.shortfall > 0
          ? '<span class="v90-waudit-pill is-warn">Thiếu ' + stats.shortfall + ' từ</span>'
          : '<span class="v90-waudit-pill is-ok">Đạt mốc ≥' + stats.minTarget + '</span>');

    modal.innerHTML =
      '<div class="v87-modal-card p-4 sm:p-5 space-y-4 text-xs">' +
        '<div class="flex items-start justify-between gap-2 border-b border-slate-200 dark:border-slate-700 pb-2.5">' +
          '<div>' +
            '<div class="text-[10.5px] font-extrabold uppercase tracking-wide text-indigo-600 dark:text-indigo-300">Writing Technical Audit • Offline</div>' +
            '<h3 class="text-sm sm:text-base font-extrabold mt-0.5">Soát lỗi kỹ thuật nhanh (Độ dài • Vietlish • Lặp từ)</h3>' +
          '</div>' +
          '<button type="button" id="v87CloseWModal" class="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 font-extrabold shrink-0" aria-label="Đóng">✕</button>' +
        '</div>' +

        '<div class="v90-waudit-notice">' +
          '<strong>Minh bạch cơ chế:</strong> Công cụ Offline chỉ kiểm tra các chỉ số kỹ thuật bề mặt (<em>Độ dài • 30 lỗi Vietlish/Cliché • Lặp từ</em>) — <strong>không</strong> thay thế đánh giá lập luận (TA/TR) hay ngữ pháp học thuật (GRA) của Giám khảo IELTS.' +
        '</div>' +

        '<div class="v90-waudit-metrics">' +
          '<div class="v90-waudit-metric">' +
            '<div class="v90-waudit-m-label">1. Độ dài &amp; Bố cục</div>' +
            '<div class="v90-waudit-m-val">' + wc + ' / ' + stats.minTarget + ' từ</div>' +
            '<div class="v90-waudit-m-sub">' + lenStatus + (wc ? ' · ' + stats.paragraphs + ' đoạn · TB ' + stats.avgSentenceWords + ' từ/câu' : '') + '</div>' +
          '</div>' +
          '<div class="v90-waudit-metric">' +
            '<div class="v90-waudit-m-label">2. Lỗi Vietlish / Cliché</div>' +
            '<div class="v90-waudit-m-val">' + hits.length + ' dấu hiệu</div>' +
            '<div class="v90-waudit-m-sub">' + (hits.length ? '<span class="v90-waudit-pill is-err">Cần sửa bên dưới</span>' : '<span class="v90-waudit-pill is-ok">Chưa thấy lỗi mẫu</span>') + '</div>' +
          '</div>' +
          '<div class="v90-waudit-metric">' +
            '<div class="v90-waudit-m-label">3. Lặp từ nội dung (≥4 lần)</div>' +
            '<div class="v90-waudit-m-val">' + reps.length + ' từ lặp</div>' +
            '<div class="v90-waudit-m-sub">' + (reps.length ? '<span class="v90-waudit-pill is-warn">Nên paraphrase</span>' : '<span class="v90-waudit-pill is-ok">Đa dạng từ tốt</span>') + '</div>' +
          '</div>' +
        '</div>' +

        (reps.length ? (
          '<div class="v90-waudit-reps">' +
            '<div class="font-extrabold mb-1.5">🔁 Từ nội dung lặp nhiều lần (gợi ý thay bằng từ đồng nghĩa/paraphrase):</div>' +
            '<div class="flex flex-wrap gap-1.5">' +
              reps.map(r => '<span class="v90-waudit-rep-chip"><strong>' + r.word + '</strong> <span>×' + r.count + '</span></span>').join('') +
            '</div>' +
          '</div>'
        ) : '') +

        '<div class="rounded-xl p-3 ' + (hits.length ? 'bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/70' : 'bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/70') + '">' +
          '<div class="font-extrabold">' + (wc ? 'Quét Vietlish/Cliché: ' + hits.length + ' dấu hiệu phát hiện trong ' + wc + ' từ' : 'Chưa có nội dung trong khung viết — dán bài viết rồi bấm lại để quét tự động.') + '</div>' +
          (hits.length ? '<ul class="mt-2 space-y-1.5">' + hits.map(h =>
            '<li class="rounded-lg bg-white dark:bg-slate-800 p-2 border border-rose-200/80 dark:border-rose-800/60"><span class="px-1.5 py-0.5 rounded bg-rose-100 text-rose-800 font-mono text-[10px] font-extrabold mr-1">' + h.cat + '</span><strong>✗ ' + h.wrong + '</strong> → <strong class="text-emerald-700 dark:text-emerald-300">✓ ' + h.right + '</strong><div class="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5">' + h.why + '</div></li>'
          ).join('') + '</ul>' : '') +
        '</div>' +

        '<div class="v90-waudit-ai-cta">' +
          '<div class="space-y-0.5">' +
            '<div class="font-extrabold text-[13px]">🤖 Cần chấm Band &amp; nhận xét chuẩn Giám khảo IELTS?</div>' +
            '<div class="text-[11.5px] opacity-85">Chấm sâu 4 tiêu chí TA/TR • CC • LR • GRA, chỉ lỗi từng câu và gợi ý bản nâng cấp.</div>' +
          '</div>' +
          '<button type="button" id="v90TriggerAiGradeFromAudit" class="v90-waudit-ai-btn">Chấm AI 4 tiêu chí →</button>' +
        '</div>' +

        '<details class="rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50/40 dark:bg-amber-950/20 p-3">' +
          '<summary class="cursor-pointer font-extrabold text-amber-950 dark:text-amber-200 flex items-center justify-between gap-2">' +
            '<span>🎯 Bảng tự ước lượng Band (Thủ công — Tham khảo)</span>' +
            '<span id="v87SelfBandOut" class="px-2.5 py-0.5 rounded-full bg-indigo-600 text-white font-mono font-extrabold">Overall: 6.5</span>' +
          '</summary>' +
          '<div class="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-2.5">' +
            [['TA/TR','Đáp ứng đề'], ['CC','Mạch lạc'], ['LR','Từ vựng'], ['GRA','Ngữ pháp']].map(([k, lbl]) =>
              '<label class="rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-2 space-y-1"><span class="block font-extrabold">' + k + '</span><span class="block text-[10px] text-slate-500">' + lbl + '</span><select data-v87-wband="' + k + '" class="w-full rounded border border-slate-300 dark:border-slate-600 bg-transparent px-1.5 py-1 font-mono font-extrabold">' + bandOpts + '</select></label>'
            ).join('') +
          '</div>' +
        '</details>' +

        '<details class="rounded-xl border border-slate-200 dark:border-slate-700 p-3">' +
          '<summary class="cursor-pointer font-extrabold">📚 Xem trọn bộ 30 cặp lỗi Vietlish → Academic (TA/TR • CC • LR • GRA)</summary>' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2.5">' +
            window.WRITING_VIETLISH_BANK_V87.map(h =>
              '<div class="rounded-lg bg-slate-50 dark:bg-slate-800 p-2 border border-slate-200 dark:border-slate-700"><span class="font-mono text-[10px] font-extrabold text-indigo-700 dark:text-indigo-300">[' + h.cat + ']</span> <span class="text-rose-700 dark:text-rose-300">✗ ' + h.wrong + '</span> → <strong class="text-emerald-700 dark:text-emerald-300">✓ ' + h.right + '</strong></div>'
            ).join('') +
          '</div>' +
        '</details>' +
      '</div>';
    modal.classList.remove('hidden');
    modal.querySelector('#v87CloseWModal').addEventListener('click', () => modal.classList.add('hidden'));
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.add('hidden'); });
    const aiTrigger = modal.querySelector('#v90TriggerAiGradeFromAudit');
    if (aiTrigger) {
      aiTrigger.addEventListener('click', () => {
        modal.classList.add('hidden');
        const aiBtn = document.getElementById('aiGradeWritingBtn');
        if (aiBtn && !isMockActive) {
          aiBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
          if (wc > 0) aiBtn.click();
          else if (ta) ta.focus();
        } else if (ta) {
          ta.focus();
        }
      });
    }
    const recalc = () => {
      const vals = Array.from(modal.querySelectorAll('[data-v87-wband]')).map(s => Number(s.value) || 6.5);
      const avg = vals.reduce((a, b) => a + b, 0) / 4;
      const rounded = Math.round(avg * 2) / 2;
      const out = modal.querySelector('#v87SelfBandOut');
      if (out) out.textContent = 'Overall: ' + rounded.toFixed(1);
    };
    modal.querySelectorAll('[data-v87-wband]').forEach(s => s.addEventListener('change', recalc));
  };

  // ==================== 4. SPEAKING RHYTHM MARKERS & STT TRANSPARENCY ====================
  window.SPEAKING_RHYTHM_GUIDE_V87 = {
    sttNotice: 'Lưu ý khoa học: Chấm phát âm Offline (Web Speech STT) chỉ đo tỷ lệ khớp mặt chữ nhận diện được — KHÔNG đo được trọng âm câu, ngữ điệu (intonation) hay nguyên âm dài/ngắn. Hãy kết hợp nghe lại bản thu âm và đọc theo dấu TRỌNG ÂM + ngắt nhịp (/) bên dưới.',
    samples: [
      { level: 'A0–A2', topic: 'Giới thiệu bản thân', rhythm: 'I LIVE in HA NOI / and I WORK as an engiNEER. / In my FREE time, / I REALLY enjoy COOKING / for my FAMily.' },
      { level: 'B1–B2', topic: 'Part 2 — Kể trải nghiệm', rhythm: 'ONE of the MOST MEMorable trips / I’ve EVER taken / was a WEEKend visit / to a SMALL COASTal town / LAST SUMmer.' },
      { level: 'C1 (7.5+)', topic: 'Part 3 — Phản biện xã hội', rhythm: 'BROADly SPEAKing, / remote WORK offers TREMENdous flexiBILity; / THAT said, / it can ALSO blur the BOUNDary / between PROfessional and PERsonal life.' }
    ]
  };

  // Event delegation for Writing Offline Audit & Transparent Offline Feedback Banner (zero MutationObservers)
  document.addEventListener('click', (e) => {
    const btn = e.target && e.target.closest && e.target.closest('[data-v87-writing-audit]');
    if (btn) {
      window.openWritingOfflineAuditV87();
      return;
    }
    const inlineAi = e.target && e.target.closest && e.target.closest('[data-v90-inline-ai-grade]');
    if (inlineAi) {
      const aiBtn = document.getElementById('aiGradeWritingBtn');
      if (aiBtn) aiBtn.click();
      return;
    }
    const analyzeBtn = e.target && e.target.closest && e.target.closest('#analyzeWritingBtn');
    if (analyzeBtn) {
      const injectBanner = () => {
        const panel = document.getElementById('writingFeedbackPanel');
        if (!panel || panel.querySelector('.v90-waudit-inline-bar')) return;
        const bar = document.createElement('div');
        bar.className = 'v90-waudit-inline-bar';
        bar.innerHTML =
          '<div class="v90-waudit-inline-text"><strong>🔍 Soát lỗi kỹ thuật nhanh (Độ dài • Vietlish • Lặp từ)</strong> — Chỉ số Offline tham khảo, không phải điểm Band Giám khảo chính thức.</div>' +
          '<button type="button" data-v90-inline-ai-grade="1" class="v90-waudit-inline-btn">🤖 Chấm AI 4 tiêu chí</button>';
        panel.insertBefore(bar, panel.firstChild);
      };
      if (typeof requestAnimationFrame === 'function') requestAnimationFrame(injectBanner);
      else setTimeout(injectBanner, 0);
    }
  });
})();
