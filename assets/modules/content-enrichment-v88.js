/* ==================== V88.0 GÓI 3: 6 BÀI READING ACADEMIC THỦ CÔNG BÙ 5 DẠNG CÂU HỎI YẾU ==================== */
/* Biên soạn từng bài một chuẩn Cambridge Academic (750–850 từ/bài, 100% trích dẫn bằng chứng nguyên văn)
 * Phủ sâu: Matching Sentence Endings, Multiple Choice (Choose TWO), Summary (Word Bank),
 *          Table / Note Completion, Diagram / Flowchart Completion */
(function () {
  if (window.__CONTENT_ENRICHMENT_V88_READING__) return;
  window.__CONTENT_ENRICHMENT_V88_READING__ = true;

  const READING_V88_EXTRA = [
    // =========================================================================
    // BÀI 1 (r-v88-1): Khảo cổ học & Vật liệu cổ đại
    // Trọng tâm: Matching Sentence Endings (5) + Table/Note Completion (5) + TFNG (3) = 13 câu
    // =========================================================================
    {
      id: 'r-v88-1',
      bandTier: 'advanced', minutes: 20,
      level: 'Band 7.0–8.5 (Academic • Gói 3 • Bài 1)',
      category: 'Archaeology & Materials Science',
      title: '[7.0–8.5] Self-Healing Roman Concrete: Rewriting Ancient Engineering',
      paragraphs: [
        {
          id: 'rv88-1-p1',
          text: 'Paragraph A. For nearly two millennia, Roman harbour breakwaters, aqueducts, and vaulted domes have withstood pounding surf and seismic shocks that routinely reduce modern reinforced concrete to rubble within fifty years. While Portland cement—the binder behind almost all contemporary construction—begins to corrode as soon as saltwater penetrates hairline cracks and reaches its internal steel rebar, Roman marine structures appear to grow stronger with age. Until recently, materials historians attributed this extraordinary longevity almost entirely to one ingredient: volcanic ash quarried from the Phlegraean Fields near Pozzuoli, known as pozzolana, which reacts with lime and seawater to form a dense mineral matrix. Underwater cores drilled from ports such as Cosa and Portus revealed interlocking crystals of aluminium tobermorite growing inside microscopic pores, reinforcing the concrete precisely where wave impact was most relentless. By comparison, modern seawalls poured during the mid-twentieth century routinely require costly cathodic protection and polymer coatings merely to survive a single human lifetime.'
        },
        {
          id: 'rv88-1-p2',
          text: 'Paragraph B. That consensus was challenged in 2023 when an interdisciplinary team led by Admir Masic at the Massachusetts Institute of Technology examined mortar samples from the ancient city wall of Privernum, south of Rome. Scattered throughout the grey concrete were millimetre-scale white mineral specks called lime clasts. Earlier petrographers had dismissed these pale inclusions as evidence of sloppy mixing or low-grade raw materials. Masic’s team, however, noticed a striking pattern under high-resolution spectroscopy: the clasts were chemically distinct from the surrounding paste and showed signs of having formed under extreme temperatures. Using Raman spectroscopy and scanning electron microscopy, the laboratory mapped dozens of clasts across multiple wall sections and discovered that nearly all shared a porous, fractured microstructure typical of anhydrous calcium oxide reactions. That unexpected signature suggested the inclusions were neither accidental contaminants nor signs of provincial craftsmanship, but deliberate chemical artefacts of an overlooked manufacturing method.'
        },
        {
          id: 'rv88-1-p3',
          text: 'Paragraph C. Re-reading the first-century treatise of the Roman architect Vitruvius alongside their chemical scans, the researchers concluded that Roman builders had not merely added slaked lime—a wet paste created by soaking quicklime in water beforehand. Instead, they practised "hot mixing," blending dry, reactive quicklime directly with volcanic ash and water at the construction site. This exothermic reaction drove internal temperatures above 200 degrees Celsius, leaving behind brittle, calcium-rich lime clasts trapped inside the hardened mortar while simultaneously accelerating setting times so crews could raise walls far more rapidly.'
        },
        {
          id: 'rv88-1-p4',
          text: 'Paragraph D. Far from being defects, those trapped lime clasts act as dormant repair reservoirs. Whenever thermal expansion or ground movement opens a microscopic fissure in a Roman wall, rainwater seeps in and dissolves the exposed calcium carbonate inside nearby clasts. The resulting calcium-saturated solution migrates along the fracture and recrystallizes as fresh calcite, sealing the gap before moisture can widen it. In laboratory tests replicating Roman hot-mixed concrete, researchers deliberately cracked cured blocks by half a millimetre and circulated water through them; within two weeks, the fractures had completely closed and water flow ceased, whereas control blocks made without quicklime remained permanently permeable.'
        },
        {
          id: 'rv88-1-p5',
          text: 'Paragraph E. The environmental implications have attracted urgent interest from civil engineers. Global cement manufacturing accounts for roughly eight percent of anthropogenic carbon dioxide emissions, driven both by the fossil fuels burned in kilns and by the chemical breakdown of limestone. Because modern concrete infrastructure must be patched or demolished every few decades, extending service life even by fifty percent would dramatically lower cumulative emissions. Several start-ups are now testing hot-mixed lime formulations for non-structural precast blocks, coastal barriers, and bridge decks where cracking accelerates salt damage. Municipal transport agencies have shown particular interest in bridge abutments and coastal retaining walls, where de-icing salts and tidal spray trigger expensive repair cycles long before structural obsolescence. Even a modest reduction in maintenance frequency could save billions in public budgets while cutting millions of tonnes of clinker demand worldwide.'
        },
        {
          id: 'rv88-1-p6',
          text: 'Paragraph F. Nevertheless, structural engineers caution against assuming that Roman recipes can simply replace modern reinforced concrete in skyscrapers or long-span highways. Roman concrete achieved its strength slowly and carried heavy loads primarily in compression—ideal for thick arches and domes—but it lacks the tensile flexibility needed for slender modern floor slabs without embedded steel. Moreover, high-alkalinity hot mixing can complicate curing controls on large automated job sites, and existing building codes mandate strict 28-day strength benchmarks that slower-curing pozzolanic blends struggle to meet. The realistic path forward, researchers argue, lies not in wholesale imitation of antiquity, but in hybrid binders that borrow Rome’s self-healing chemistry while satisfying contemporary safety standards.'
        }
      ],
      questions: [
        {
          id: 'rv88-1-q1', type: 'Matching Sentence Endings', inputType: 'select',
          text: '1. [Matching Sentence Endings] Modern reinforced concrete tends to deteriorate rapidly in coastal environments because...',
          options: [
            'A. ...it cures too slowly to satisfy contemporary 28-day building regulations.',
            'B. ...seawater enters tiny cracks and corrodes the steel reinforcement inside.',
            'C. ...volcanic ash from Pozzuoli is no longer commercially available.',
            'D. ...it cannot support heavy vertical loads in compression.',
            'E. ...hot mixing prevents calcium from dissolving in rainwater.',
            'F. ...petrographers mistook lime clasts for manufacturing flaws.'
          ],
          answer: 'B. ...seawater enters tiny cracks and corrodes the steel reinforcement inside.',
          evidenceId: 'rv88-1-p1',
          evidenceQuote: 'begins to corrode as soon as saltwater penetrates hairline cracks and reaches its internal steel rebar',
          paraphraseMap: [{ q: 'deteriorate rapidly', p: 'begins to corrode' }, { q: 'tiny cracks', p: 'hairline cracks' }],
          explain: 'Đoạn A nêu rõ bê tông xi măng Portland hiện đại bị ăn mòn ngay khi nước mặn thấm qua vết nứt nhỏ vào lõi thép bên trong → B.'
        },
        {
          id: 'rv88-1-q2', type: 'Matching Sentence Endings', inputType: 'select',
          text: '2. [Matching Sentence Endings] Earlier petrographers failed to recognize the function of lime clasts because they assumed...',
          options: [
            'A. ...the white specks were merely signs of careless mixing or inferior ingredients.',
            'B. ...Vitruvius had intentionally omitted quicklime from his treatise.',
            'C. ...the Privernum wall had been repaired during the nineteenth century.',
            'D. ...high temperatures destroyed the binding power of volcanic ash.',
            'E. ...seawater was required to trigger every chemical reaction in mortar.',
            'F. ...calcite crystals could only form in coastal breakwaters.'
          ],
          answer: 'A. ...the white specks were merely signs of careless mixing or inferior ingredients.',
          evidenceId: 'rv88-1-p2',
          evidenceQuote: 'Earlier petrographers had dismissed these pale inclusions as evidence of sloppy mixing or low-grade raw materials',
          paraphraseMap: [{ q: 'careless mixing', p: 'sloppy mixing' }, { q: 'inferior ingredients', p: 'low-grade raw materials' }],
          explain: 'Đoạn B chỉ ra các nhà thạch học trước đây coi hạt vôi trắng là bằng chứng của trộn ẩu hoặc nguyên liệu kém chất lượng → A.'
        },
        {
          id: 'rv88-1-q3', type: 'Matching Sentence Endings', inputType: 'select',
          text: '3. [Matching Sentence Endings] Blending dry quicklime directly with ash and water on site gave Roman crews an extra practical advantage by...',
          options: [
            'A. ...eliminating the need to quarry volcanic ash near Pozzuoli.',
            'B. ...reducing kiln emissions by roughly eight percent.',
            'C. ...speeding up hardening so walls could be erected more quickly.',
            'D. ...making thin floor slabs flexible enough for tall buildings.',
            'E. ...preventing thermal expansion from ever creating hairline cracks.',
            'F. ...keeping internal mortar temperatures below 100 degrees Celsius.'
          ],
          answer: 'C. ...speeding up hardening so walls could be erected more quickly.',
          evidenceId: 'rv88-1-p3',
          evidenceQuote: 'simultaneously accelerating setting times so crews could raise walls far more rapidly',
          paraphraseMap: [{ q: 'speeding up hardening', p: 'accelerating setting times' }, { q: 'erected more quickly', p: 'raise walls far more rapidly' }],
          explain: 'Đoạn C nêu lợi ích thực tế bổ sung của trộn nóng: rút ngắn thời gian đông kết để thợ xây tường nhanh hơn nhiều → C.'
        },
        {
          id: 'rv88-1-q4', type: 'Matching Sentence Endings', inputType: 'select',
          text: '4. [Matching Sentence Endings] In MIT’s laboratory cracking trials, control blocks cast without quicklime differed from Roman replicas because they...',
          options: [
            'A. ...sealed half-millimetre fractures in under forty-eight hours.',
            'B. ...shattered immediately when exposed to rainwater.',
            'C. ...never closed their cracks and continued letting water pass through.',
            'D. ...developed higher tensile flexibility than steel-reinforced slabs.',
            'E. ...recrystallized into dense volcanic ash within two weeks.',
            'F. ...met strict 28-day strength benchmarks ahead of schedule.'
          ],
          answer: 'C. ...never closed their cracks and continued letting water pass through.',
          evidenceId: 'rv88-1-p4',
          evidenceQuote: 'whereas control blocks made without quicklime remained permanently permeable',
          paraphraseMap: [{ q: 'continued letting water pass through', p: 'remained permanently permeable' }],
          explain: 'Đoạn D đối chiếu: khối đối chứng không dùng vôi sống vẫn bị thấm nước vĩnh viễn ("remained permanently permeable") → C.'
        },
        {
          id: 'rv88-1-q5', type: 'Matching Sentence Endings', inputType: 'select',
          text: '5. [Matching Sentence Endings] Structural engineers argue that pure Roman concrete cannot directly replace modern concrete in skyscrapers because...',
          options: [
            'A. ...it dissolves completely when exposed to inland rainwater.',
            'B. ...it performs poorly in compression under heavy stone domes.',
            'C. ...it lacks sufficient tensile flexibility for slender slabs and cures too slowly for current codes.',
            'D. ...global cement kilns refuse to supply limestone for hybrid binders.',
            'E. ...it emits significantly more carbon dioxide than Portland cement.',
            'F. ...it can only be poured inside submerged marine harbours.'
          ],
          answer: 'C. ...it lacks sufficient tensile flexibility for slender slabs and cures too slowly for current codes.',
          evidenceId: 'rv88-1-p6',
          evidenceQuote: 'lacks the tensile flexibility needed for slender modern floor slabs without embedded steel',
          paraphraseMap: [{ q: 'slender slabs', p: 'slender modern floor slabs' }],
          explain: 'Đoạn F chỉ rõ 2 rào cản cho nhà cao tầng: thiếu độ chịu kéo cho sàn mỏng không cốt thép và đông kết chậm khó đạt chuẩn 28 ngày → C.'
        },
        {
          id: 'rv88-1-q6', type: 'Table / Note Completion', inputType: 'text',
          noteTitle: 'Cơ chế trộn nóng & Tự liền vết nứt của Bê tông La Mã',
          text: '6. [Note • ONE WORD ONLY] Traditional historians credited Roman concrete durability mainly to volcanic ash called ________.',
          answer: 'pozzolana', answers: ['pozzolana'],
          evidenceId: 'rv88-1-p1',
          evidenceQuote: 'volcanic ash quarried from the Phlegraean Fields near Pozzuoli, known as pozzolana',
          explain: 'Đoạn A: tro núi lửa khai thác gần Pozzuoli được gọi là "pozzolana".'
        },
        {
          id: 'rv88-1-q7', type: 'Table / Note Completion', inputType: 'text',
          noteTitle: 'Cơ chế trộn nóng & Tự liền vết nứt của Bê tông La Mã',
          text: '7. [Note • ONE WORD ONLY] MIT researchers studied ancient mortar extracted from the city wall at ________.',
          answer: 'Privernum', answers: ['Privernum', 'privernum'],
          evidenceId: 'rv88-1-p2',
          evidenceQuote: 'examined mortar samples from the ancient city wall of Privernum, south of Rome',
          explain: 'Đoạn B: mẫu vữa được lấy từ bức tường thành cổ của Privernum.'
        },
        {
          id: 'rv88-1-q8', type: 'Table / Note Completion', inputType: 'text',
          noteTitle: 'Cơ chế trộn nóng & Tự liền vết nứt của Bê tông La Mã',
          text: '8. [Note • ONE WORD ONLY] When rainwater enters a crack, dissolved calcium recrystallizes as new ________ to seal the gap.',
          answer: 'calcite', answers: ['calcite'],
          evidenceId: 'rv88-1-p4',
          evidenceQuote: 'migrates along the fracture and recrystallizes as fresh calcite, sealing the gap',
          explain: 'Đoạn D: dung dịch bão hòa canxi kết tinh lại thành "calcite" mới để bịt khe nứt.'
        },
        {
          id: 'rv88-1-q9', type: 'Table / Note Completion', inputType: 'text',
          noteTitle: 'Cơ chế trộn nóng & Tự liền vết nứt của Bê tông La Mã',
          text: '9. [Note • ONE WORD ONLY] Cement production generates around eight percent of global CO2 from kiln fuel and the breakdown of ________.',
          answer: 'limestone', answers: ['limestone'],
          evidenceId: 'rv88-1-p5',
          evidenceQuote: 'driven both by the fossil fuels burned in kilns and by the chemical breakdown of limestone',
          explain: 'Đoạn E: khí thải đến từ nhiên liệu hóa thạch trong lò nung và sự phân hủy hóa học của đá vôi ("limestone").'
        },
        {
          id: 'rv88-1-q10', type: 'Table / Note Completion', inputType: 'text',
          noteTitle: 'Cơ chế trộn nóng & Tự liền vết nứt của Bê tông La Mã',
          text: '10. [Note • ONE WORD ONLY] Engineers recommend developing ________ binders that combine Roman self-healing with modern safety standards.',
          answer: 'hybrid', answers: ['hybrid'],
          evidenceId: 'rv88-1-p6',
          evidenceQuote: 'lies not in wholesale imitation of antiquity, but in hybrid binders that borrow Rome’s self-healing chemistry',
          explain: 'Đoạn F: hướng đi khả thi là chất kết dính lai ("hybrid binders").'
        },
        {
          id: 'rv88-1-q11', type: 'True / False / Not Given', inputType: 'radio',
          text: '11. [TFNG] The exothermic hot-mixing reaction raised the internal temperature of Roman mortar above 200 degrees Celsius.',
          options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'TRUE',
          evidenceId: 'rv88-1-p3',
          evidenceQuote: 'This exothermic reaction drove internal temperatures above 200 degrees Celsius',
          explain: 'Đoạn C khớp chính xác: phản ứng tỏa nhiệt đẩy nhiệt độ bên trong lên trên 200 độ C → TRUE.'
        },
        {
          id: 'rv88-1-q12', type: 'True / False / Not Given', inputType: 'radio',
          text: '12. [TFNG] In MIT’s lab trials, hot-mixed blocks required saltwater rather than fresh water to heal half-millimetre cracks.',
          options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'NOT GIVEN',
          evidenceId: 'rv88-1-p4',
          evidenceQuote: 'researchers deliberately cracked cured blocks by half a millimetre and circulated water through them',
          explain: 'Đoạn D chỉ nói luân chuyển nước ("water"), không hề so sánh hay bắt buộc phải là nước mặn so với nước ngọt → NOT GIVEN.'
        },
        {
          id: 'rv88-1-q13', type: 'True / False / Not Given', inputType: 'radio',
          text: '13. [TFNG] Existing building codes already allow slower-curing pozzolanic blends to bypass 28-day strength testing.',
          options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'FALSE',
          evidenceId: 'rv88-1-p6',
          evidenceQuote: 'existing building codes mandate strict 28-day strength benchmarks that slower-curing pozzolanic blends struggle to meet',
          explain: 'Đoạn F nêu ngược lại: quy chuẩn hiện hành BẮT BUỘC đạt mốc cường độ 28 ngày nghiêm ngặt → FALSE.'
        }
      ]
    },

    // =========================================================================
    // BÀI 2 (r-v88-2): Sinh thái đô thị & Kiến trúc xanh
    // Trọng tâm: Multiple Choice (Choose TWO) (4 câu = 2 cặp) + Summary (Word Bank) (5) + YNNG (4) = 13 câu
    // =========================================================================
    {
      id: 'r-v88-2',
      bandTier: 'advanced', minutes: 20,
      level: 'Band 7.0–8.5 (Academic • Gói 3 • Bài 2)',
      category: 'Urban Ecology & Architecture',
      title: '[7.0–8.5] Cooling the Concrete Canopy: The Real Science of Vertical Forests',
      paragraphs: [
        {
          id: 'rv88-2-p1',
          text: 'Paragraph A. When Milan’s twin Bosco Verticale residential towers opened in 2014, draped in nearly 800 mature trees and 15,000 perennial shrubs, architectural magazines hailed them as the blueprint for carbon-neutral cities. Developers from Nanjing to Eindhoven swiftly commissioned vegetated high-rises promising cooler microclimates, cleaner air, and dramatic reductions in cooling energy. Yet a decade of post-occupancy monitoring has painted a far more nuanced picture: while living facades genuinely soften urban heat islands, their structural and maintenance demands often offset a substantial share of their advertised climate gains. Architects and urban geographers now distinguish carefully between showcase towers engineered for wealthy buyers and pragmatic greening strategies suited to municipal housing budgets. Without transparent accounting for construction materials, water provenance, and long-term botanical survival, promotional renderings risk obscuring the true environmental ledger of vegetated skyscrapers.'
        },
        {
          id: 'rv88-2-p2',
          text: 'Paragraph B. Supporting full-grown trees eighty metres above street level is an intricate feat of structural engineering. Soil saturated with rainwater weighs far more than dry earth, and wind loads at high altitude can uproot shallow-rooted species during autumn storms. Consequently, vertical forests require deeper cantilevered concrete balconies, thicker steel reinforcement, and custom anchor cables tied to every trunk. A 2022 life-cycle assessment by Swiss engineers found that this extra concrete and steel embeds so much upfront carbon during construction that the façade’s trees would need more than sixty years of continuous photosynthesis merely to break even. The study also observed that wind-tunnel testing, specialized waterproofing membranes, and root-barrier liners further inflate embodied emissions before a single sapling takes root. In regions where electricity grids are already decarbonizing rapidly, saving modest amounts of operational cooling energy rarely compensates for pouring hundreds of extra cubic metres of high-emission structural concrete.'
        },
        {
          id: 'rv88-2-p3',
          text: 'Paragraph C. Ongoing upkeep presents a second, often underestimated hurdle. Unlike street parks tended from the ground, high-rise greenery demands automated drip-irrigation networks fed by filtered greywater, moisture sensors in every planter, and teams of certified arborists who rappel down exterior walls twice a year to prune overhanging limbs. In several luxury complexes in Asia, high condominium service fees triggered resident disputes, leading management boards to scale back irrigation or replace struggling native trees with hardy artificial turf—defeating the ecological purpose of the building. Furthermore, high-altitude microclimates expose foliage to harsher ultraviolet radiation, drier winds, and sharper diurnal temperature swings than ground-level parks, meaning nurseries must pre-acclimatize specimens for years before cranes hoist them into place. When original species die off, replacement lifts require street closures and specialized rigging that few homeowners’ associations budget for in advance.'
        },
        {
          id: 'rv88-2-p4',
          text: 'Paragraph D. Even so, ecologists warn against dismissing vertical greenery as mere marketing "greenwashing." Thermal imaging studies in Milan and Singapore confirm that shaded vegetated balconies lower exterior wall surface temperatures by up to 11 degrees Celsius during July heatwaves, cutting peak apartment air-conditioning loads by roughly 18 percent. Moreover, biodiverse terraces stocked with local nectar plants create stepping-stone corridors for solitary bees, butterflies, and urban songbirds that otherwise cannot cross dense expanses of glass and asphalt.'
        },
        {
          id: 'rv88-2-p5',
          text: 'Paragraph E. The crucial variable, landscape researchers increasingly conclude, is matching plant selection to climate and structural weight. Heavy cantilevered trees make little ecological sense on glass skyscrapers in arid cities where potable water is scarce. By contrast, lightweight climbing vines trained onto exterior stainless-steel trellises require minimal soil depth, add negligible structural concrete, and still deliver nearly eighty percent of the shading benefit of full-sized trees. Paired with pale reflective roofs and shaded street-level canopies, these modest green skins offer a scalable path to urban cooling. Pilot projects in Stuttgart and Melbourne have demonstrated that cable-guided climbers can be retrofitted onto existing mid-rise offices at a fraction of the cost of cantilevered planters, delivering immediate summer shade to south- and west-facing glass without altering primary load-bearing columns.'
        },
        {
          id: 'rv88-2-p6',
          text: 'Paragraph F. Ultimately, urban climatologists emphasize that green architecture should be evaluated by whole-life performance rather than photogenic renderings. A tower festooned with imported evergreens that demand heavy concrete ledges and constant desalinated water may look futuristic on a brochure while performing worse than a plain, well-insulated timber building shaded by street oaks. When cities tie green-building subsidies to verified embodied-carbon limits and long-term maintenance funds, vertical greenery shifts from luxury ornament into genuine climate infrastructure.'
        }
      ],
      questions: [
        {
          id: 'rv88-2-q1', type: 'Multiple Choice (Choose TWO)', inputType: 'checkbox', maxSelect: 2,
          text: '1. [MCQ — Chọn ĐÚNG 2 ĐÁP ÁN] Which TWO engineering challenges of placing full-grown trees on high-rise balconies are mentioned in Paragraph B?',
          options: [
            'A. Wet soil becomes considerably heavier after rainfall.',
            'B. High-altitude wind forces can destabilize trees with shallow roots.',
            'C. Tree roots regularly shatter double-glazed apartment windows.',
            'D. Photosynthesis stops above eighty metres due to lower oxygen levels.',
            'E. Municipal authorities ban steel reinforcement on cantilevered ledges.'
          ],
          answer: [
            'A. Wet soil becomes considerably heavier after rainfall.',
            'B. High-altitude wind forces can destabilize trees with shallow roots.'
          ],
          evidenceId: 'rv88-2-p2',
          evidenceQuote: 'Soil saturated with rainwater weighs far more than dry earth, and wind loads at high altitude can uproot shallow-rooted species during autumn storms',
          paraphraseMap: [{ q: 'Wet soil becomes considerably heavier', p: 'Soil saturated with rainwater weighs far more' }, { q: 'destabilize trees with shallow roots', p: 'uproot shallow-rooted species' }],
          distractorNote: 'C, D, E hoàn toàn không xuất hiện trong đoạn B.',
          explain: 'Đoạn B nêu đúng 2 thách thức kỹ thuật: đất ngấm nước mưa nặng hơn nhiều (A) và tải gió trên cao có thể làm bật gốc cây rễ nông (B).'
        },
        {
          id: 'rv88-2-q2', type: 'Multiple Choice (Choose TWO)', inputType: 'checkbox', maxSelect: 2,
          text: '2. [MCQ — Chọn ĐÚNG 2 ĐÁP ÁN] Which TWO operational issues led some Asian residential complexes to compromise their vertical greenery (Paragraph C)?',
          options: [
            'A. Certified arborists refused to work on buildings taller than ten storeys.',
            'B. Elevated maintenance fees sparked disagreements among residents.',
            'C. Management reduced watering or swapped real plants for synthetic grass.',
            'D. Filtered greywater proved toxic to all native shrubs.',
            'E. Automated moisture sensors failed during winter frosts.'
          ],
          answer: [
            'B. Elevated maintenance fees sparked disagreements among residents.',
            'C. Management reduced watering or swapped real plants for synthetic grass.'
          ],
          evidenceId: 'rv88-2-p3',
          evidenceQuote: 'high condominium service fees triggered resident disputes, leading management boards to scale back irrigation or replace struggling native trees with hardy artificial turf',
          paraphraseMap: [{ q: 'sparked disagreements', p: 'triggered resident disputes' }, { q: 'synthetic grass', p: 'artificial turf' }],
          explain: 'Đoạn C nêu phí quản lý cao gây tranh cãi cư dân (B) khiến ban quản lý cắt giảm tưới tiêu hoặc thay bằng cỏ nhân tạo (C).'
        },
        {
          id: 'rv88-2-q3', type: 'Multiple Choice (Choose TWO)', inputType: 'checkbox', maxSelect: 2,
          text: '3. [MCQ — Chọn ĐÚNG 2 ĐÁP ÁN] According to Paragraph D, which TWO measurable benefits do vegetated facades actually deliver?',
          options: [
            'A. They completely eliminate the need for air-conditioning in Milan.',
            'B. They noticeably lower exterior wall surface heat during summer heatwaves.',
            'C. They provide transit habitats for urban pollinators and small birds.',
            'D. They absorb 100% of street-level vehicle exhaust within one year.',
            'E. They increase apartment resale value by at least 18 percent.'
          ],
          answer: [
            'B. They noticeably lower exterior wall surface heat during summer heatwaves.',
            'C. They provide transit habitats for urban pollinators and small birds.'
          ],
          evidenceId: 'rv88-2-p4',
          evidenceQuote: 'lower exterior wall surface temperatures by up to 11 degrees Celsius during July heatwaves, cutting peak apartment air-conditioning loads by roughly 18 percent. Moreover, biodiverse terraces stocked with local nectar plants create stepping-stone corridors for solitary bees, butterflies, and urban songbirds',
          paraphraseMap: [{ q: 'transit habitats', p: 'stepping-stone corridors' }, { q: 'urban pollinators', p: 'solitary bees, butterflies' }],
          explain: 'Đoạn D xác nhận 2 lợi ích đo lường được: giảm nhiệt bề mặt tường tới 11°C (B) và tạo hành lang trung chuyển cho ong, bướm, chim đô thị (C).'
        },
        {
          id: 'rv88-2-q4', type: 'Multiple Choice (Choose TWO)', inputType: 'checkbox', maxSelect: 2,
          text: '4. [MCQ — Chọn ĐÚNG 2 ĐÁP ÁN] Which TWO policy conditions in Paragraph F can turn vertical greenery into genuine climate infrastructure?',
          options: [
            'A. Linking subsidies to verified embodied-carbon ceilings.',
            'B. Requiring developers to import evergreen species from Europe.',
            'C. Tying public incentives to dedicated long-term upkeep funding.',
            'D. Banning all timber construction in dense urban cores.',
            'E. Mandating desalinated water pipes on every residential tower.'
          ],
          answer: [
            'A. Linking subsidies to verified embodied-carbon ceilings.',
            'C. Tying public incentives to dedicated long-term upkeep funding.'
          ],
          evidenceId: 'rv88-2-p6',
          evidenceQuote: 'tie green-building subsidies to verified embodied-carbon limits and long-term maintenance funds',
          paraphraseMap: [{ q: 'embodied-carbon ceilings', p: 'embodied-carbon limits' }, { q: 'upkeep funding', p: 'maintenance funds' }],
          explain: 'Đoạn F nêu 2 điều kiện gắn trợ cấp: giới hạn carbon hàm ẩn được kiểm chứng (A) và quỹ bảo trì dài hạn (C).'
        },
        {
          id: 'rv88-2-q5', type: 'Summary Completion (Word Bank)', inputType: 'wordbank',
          wordBank: ['A. upfront', 'B. negligible', 'C. desalinated', 'D. sixty', 'E. trellises', 'F. artificial', 'G. reflective', 'H. eighteen'],
          options: ['A. upfront', 'B. negligible', 'C. desalinated', 'D. sixty', 'E. trellises', 'F. artificial', 'G. reflective', 'H. eighteen'],
          text: '5. [Word Bank] Extra steel and concrete balconies embed so much ________ carbon that facade trees need decades to compensate.',
          answer: 'A. upfront', evidenceId: 'rv88-2-p2',
          evidenceQuote: 'embeds so much upfront carbon during construction',
          explain: 'Đoạn B: lượng thép và bê tông cộng thêm tạo ra lượng carbon phát thải ban đầu ("upfront carbon") rất lớn → A.'
        },
        {
          id: 'rv88-2-q6', type: 'Summary Completion (Word Bank)', inputType: 'wordbank',
          wordBank: ['A. upfront', 'B. negligible', 'C. desalinated', 'D. sixty', 'E. trellises', 'F. artificial', 'G. reflective', 'H. eighteen'],
          options: ['A. upfront', 'B. negligible', 'C. desalinated', 'D. sixty', 'E. trellises', 'F. artificial', 'G. reflective', 'H. eighteen'],
          text: '6. [Word Bank] Swiss engineers estimated that continuous photosynthesis would require over ________ years just to break even.',
          answer: 'D. sixty', evidenceId: 'rv88-2-p2',
          evidenceQuote: 'would need more than sixty years of continuous photosynthesis merely to break even',
          explain: 'Đoạn B: cây trên mặt đứng cần hơn 60 năm ("more than sixty years") quang hợp liên tục chỉ để hòa vốn carbon → D.'
        },
        {
          id: 'rv88-2-q7', type: 'Summary Completion (Word Bank)', inputType: 'wordbank',
          wordBank: ['A. upfront', 'B. negligible', 'C. desalinated', 'D. sixty', 'E. trellises', 'F. artificial', 'G. reflective', 'H. eighteen'],
          options: ['A. upfront', 'B. negligible', 'C. desalinated', 'D. sixty', 'E. trellises', 'F. artificial', 'G. reflective', 'H. eighteen'],
          text: '7. [Word Bank] In lightweight alternatives, climbing vines are guided along stainless-steel ________ mounted on the exterior.',
          answer: 'E. trellises', evidenceId: 'rv88-2-p5',
          evidenceQuote: 'lightweight climbing vines trained onto exterior stainless-steel trellises',
          explain: 'Đoạn E: dây leo nhẹ được dẫn trên giàn lưới thép không gỉ ("stainless-steel trellises") → E.'
        },
        {
          id: 'rv88-2-q8', type: 'Summary Completion (Word Bank)', inputType: 'wordbank',
          wordBank: ['A. upfront', 'B. negligible', 'C. desalinated', 'D. sixty', 'E. trellises', 'F. artificial', 'G. reflective', 'H. eighteen'],
          options: ['A. upfront', 'B. negligible', 'C. desalinated', 'D. sixty', 'E. trellises', 'F. artificial', 'G. reflective', 'H. eighteen'],
          text: '8. [Word Bank] Because vines need minimal soil depth, they add ________ structural concrete to the building.',
          answer: 'B. negligible', evidenceId: 'rv88-2-p5',
          evidenceQuote: 'require minimal soil depth, add negligible structural concrete',
          explain: 'Đoạn E: dây leo chỉ thêm lượng bê tông kết cấu không đáng kể ("negligible") → B.'
        },
        {
          id: 'rv88-2-q9', type: 'Summary Completion (Word Bank)', inputType: 'wordbank',
          wordBank: ['A. upfront', 'B. negligible', 'C. desalinated', 'D. sixty', 'E. trellises', 'F. artificial', 'G. reflective', 'H. eighteen'],
          options: ['A. upfront', 'B. negligible', 'C. desalinated', 'D. sixty', 'E. trellises', 'F. artificial', 'G. reflective', 'H. eighteen'],
          text: '9. [Word Bank] Combining lightweight green skins with pale ________ roofs offers a scalable urban cooling strategy.',
          answer: 'G. reflective', evidenceId: 'rv88-2-p5',
          evidenceQuote: 'Paired with pale reflective roofs and shaded street-level canopies',
          explain: 'Đoạn E: kết hợp với mái nhà sáng màu phản xạ nhiệt ("pale reflective roofs") → G.'
        },
        {
          id: 'rv88-2-q10', type: 'Yes / No / Not Given', inputType: 'radio',
          text: '10. [YNNG] Ecologists believe vertical forests should be rejected altogether because they are purely a marketing tactic.',
          options: ['YES', 'NO', 'NOT GIVEN'], answer: 'NO',
          evidenceId: 'rv88-2-p4',
          evidenceQuote: 'ecologists warn against dismissing vertical greenery as mere marketing "greenwashing."',
          explain: 'Đoạn D nêu ngược lại: các nhà sinh thái học CẢNH BÁO không nên bác bỏ mảng xanh đứng như chiêu trò tẩy xanh → NO.'
        },
        {
          id: 'rv88-2-q11', type: 'Yes / No / Not Given', inputType: 'radio',
          text: '11. [YNNG] Lightweight climbing vines provide almost eighty percent of the shading effect achieved by full-sized balcony trees.',
          options: ['YES', 'NO', 'NOT GIVEN'], answer: 'YES',
          evidenceId: 'rv88-2-p5',
          evidenceQuote: 'still deliver nearly eighty percent of the shading benefit of full-sized trees',
          explain: 'Đoạn E khẳng định dây leo mang lại gần 80% lợi ích che nắng của cây lớn → YES.'
        },
        {
          id: 'rv88-2-q12', type: 'Yes / No / Not Given', inputType: 'radio',
          text: '12. [YNNG] Residents of Milan’s Bosco Verticale pay higher annual maintenance fees than residents of similar towers in Nanjing.',
          options: ['YES', 'NO', 'NOT GIVEN'], answer: 'NOT GIVEN',
          evidenceId: 'rv88-2-p3',
          evidenceQuote: 'In several luxury complexes in Asia, high condominium service fees triggered resident disputes',
          explain: 'Bài không hề so sánh mức phí bảo trì giữa Milan và Nam Kinh → NOT GIVEN.'
        },
        {
          id: 'rv88-2-q13', type: 'Yes / No / Not Given', inputType: 'radio',
          text: '13. [YNNG] A plain, well-insulated timber building shaded by street trees can outperform a heavily vegetated concrete tower on climate impact.',
          options: ['YES', 'NO', 'NOT GIVEN'], answer: 'YES',
          evidenceId: 'rv88-2-p6',
          evidenceQuote: 'performing worse than a plain, well-insulated timber building shaded by street oaks',
          explain: 'Đoạn F xác nhận tòa tháp phủ cây cần nhiều bê tông/nước khử mặn có thể kém hiệu quả khí hậu hơn tòa nhà gỗ cách nhiệt tốt có cây vỉa hè → YES.'
        }
      ]
    },

    // =========================================================================
    // BÀI 3 (r-v88-3): Lịch sử Khoa học & Thiên văn
    // Trọng tâm: Diagram / Flowchart Completion (5) + Matching Sentence Endings (5) + MCQ (4) = 14 câu
    // =========================================================================
    {
      id: 'r-v88-3',
      bandTier: 'advanced', minutes: 20,
      level: 'Band 7.0–8.5 (Academic • Gói 3 • Bài 3)',
      category: 'History of Science & Astronomy',
      title: '[7.0–8.5] Measuring the Invisible: How the Antikythera Mechanism Decoded the Sky',
      paragraphs: [
        {
          id: 'rv88-3-p1',
          text: 'Paragraph A. In the spring of 1900, Greek sponge divers sheltering from a gale off the tiny island of Antikythera stumbled upon a sunken Roman cargo vessel laden with marble statues and bronze artefacts. Among the haul lay an unremarkable lump of corroded green bronze the size of a shoebox, which sat largely ignored in Athens until it split open months later, revealing finely cut triangular gear teeth. Archaeologists initially struggled to believe that such precision metalwork dated from the second century BCE, assuming instead that a Renaissance clock had somehow fallen onto the ancient wreck. Classical scholarship at the turn of the twentieth century largely portrayed Greek intellectual life as abstract and contemplative, assuming that philosophers prized geometric proofs while disdaining practical mechanical invention. Confronting precision-cut bronze gear trains beside Hellenistic marble sculpture forced historians to reconsider how closely mathematical astronomy and workshop metallurgy had intertwined in the ancient Mediterranean.'
        },
        {
          id: 'rv88-3-p2',
          text: 'Paragraph B. That scepticism vanished in the 1970s when physicist Derek de Solla Price and radiographer Charalampos Karakalos used gamma-ray imaging to peer inside the encrusted fragments. They counted at least thirty meshing bronze gearwheels arranged in interlocking trains. Yet the true breakthrough arrived in 2005 with a custom eight-tonne micro-focus X-ray tomography scanner built in Britain. By rotating each fragment inside a cone of high-energy X-rays, the machine reconstructed three-dimensional slices accurate to forty micrometres, exposing thousands of microscopic Greek inscriptions hidden beneath centuries of marine calcifications.'
        },
        {
          id: 'rv88-3-p3',
          text: 'Paragraph C. Decoding those inscriptions transformed the artefact from a curiosity into the world’s earliest known analogue computer. To operate the device, a user turned a hand crank on the side of its wooden casing, driving a central main gear that represented one solar year. From that single input, secondary gear trains branched outward at mathematically calculated ratios. One train tracked the 19-year Metonic cycle, aligning lunar months with solar years, while an ingenious pin-and-slot linkage mounted slightly off-centre sped up and slowed down the Moon pointer to mirror the Moon’s elliptical orbit—a physical embodiment of Hipparchus’s lunar anomaly theory.'
        },
        {
          id: 'rv88-3-p4',
          text: 'Paragraph D. Even more astonishing was the rear dial, which forecast solar and lunar eclipses across an 18-year Saros cycle. Engraved glyphs inside each monthly cell specified not only whether an eclipse was possible, but also its expected hour and whether the Moon would appear darkened or reddish. A subsidiary dial tracked the four-year Olympiad schedule, indicating when pan-Hellenic athletic festivals such as the Olympic and Pythian games fell. Rather than serving as a navigational instrument at sea—where salt spray would swiftly ruin exposed bronze teeth—the mechanism almost certainly functioned as a prestigious educational or philosophical showcase for wealthy patrons. Epigraphic analysis of the month names engraved around the Metonic dial points toward Corinthian colonies in northwestern Greece or Sicily—most intriguingly Syracuse, the home city of Archimedes—suggesting the device circulated within elite scientific networks stretching across the eastern and central Mediterranean.'
        },
        {
          id: 'rv88-3-p5',
          text: 'Paragraph E. The device’s survival raises a provocative historical question: if Hellenistic artisans mastered epicyclic gearing by 150 BCE, why did comparable clockwork vanish from Europe for over a millennium? Historians of technology note that bronze was extraordinarily valuable and routinely melted down for weapons or coins once a mechanism broke; only a shipwreck sealed the Antikythera fragments out of reach of metal recyclers. Meanwhile, textual references by Cicero to bronze planetary spheres built by Archimedes suggest that geared cosmos models were far less isolated than the sparse archaeological record implies. Later Byzantine and Islamic sundial-calendars preserved simplified geared trains for tracking lunar phases and zodiacal positions, hinting that fragments of the Hellenistic mechanical tradition survived in specialized workshops long before monumental cathedral clocks emerged in fourteenth-century Europe.'
        },
        {
          id: 'rv88-3-p6',
          text: 'Paragraph F. In 2021, a University College London research group published a digital reconstruction of the missing front planetary display, proposing a nested system of hollow shafts that could drive pointers for all five planets visible to the naked eye. Although parts of the front gearing remain lost to the seabed, the reconstruction demonstrates how ancient engineers achieved astonishing astronomical accuracy using only hand files, compasses, and integer ratios. The mechanism thus dismantles the myth of linear technological progress, reminding modern observers that sophisticated scientific traditions can flourish, disappear, and wait centuries to be rediscovered.'
        }
      ],
      questions: [
        {
          id: 'rv88-3-q1', type: 'Diagram / Flowchart Completion', inputType: 'text',
          noteTitle: 'Sơ đồ vận hành Cơ chế Antikythera (Đoạn C & D)',
          text: '1. [Flowchart • ONE WORD ONLY] Step 1 (Input): The operator rotates a side hand ________ mounted on the wooden housing.',
          answer: 'crank', answers: ['crank'],
          evidenceId: 'rv88-3-p3',
          evidenceQuote: 'a user turned a hand crank on the side of its wooden casing',
          explain: 'Đoạn C: người dùng xoay tay quay ("hand crank") ở cạnh vỏ gỗ.'
        },
        {
          id: 'rv88-3-q2', type: 'Diagram / Flowchart Completion', inputType: 'text',
          noteTitle: 'Sơ đồ vận hành Cơ chế Antikythera (Đoạn C & D)',
          text: '2. [Flowchart • ONE WORD ONLY] Step 2 (Primary Drive): Motion transfers to a central main gear corresponding to one ________ year.',
          answer: 'solar', answers: ['solar'],
          evidenceId: 'rv88-3-p3',
          evidenceQuote: 'driving a central main gear that represented one solar year',
          explain: 'Đoạn C: bánh răng chính đại diện cho một năm dương lịch ("one solar year").'
        },
        {
          id: 'rv88-3-q3', type: 'Diagram / Flowchart Completion', inputType: 'text',
          noteTitle: 'Sơ đồ vận hành Cơ chế Antikythera (Đoạn C & D)',
          text: '3. [Flowchart • ONE WORD ONLY] Step 3 (Lunar Speed Control): An off-centre pin-and-slot linkage varies pointer speed to replicate the Moon’s ________ orbit.',
          answer: 'elliptical', answers: ['elliptical'],
          evidenceId: 'rv88-3-p3',
          evidenceQuote: 'mirror the Moon’s elliptical orbit',
          explain: 'Đoạn C: cơ cấu chốt-rãnh lệch tâm mô phỏng quỹ đạo elip ("elliptical orbit") của Mặt Trăng.'
        },
        {
          id: 'rv88-3-q4', type: 'Diagram / Flowchart Completion', inputType: 'text',
          noteTitle: 'Sơ đồ vận hành Cơ chế Antikythera (Đoạn C & D)',
          text: '4. [Flowchart • ONE WORD ONLY] Step 4 (Rear Dial Output): Engraved glyphs forecast solar and lunar ________ across an 18-year Saros cycle.',
          answer: 'eclipses', answers: ['eclipses'],
          evidenceId: 'rv88-3-p4',
          evidenceQuote: 'forecast solar and lunar eclipses across an 18-year Saros cycle',
          explain: 'Đoạn D: mặt số phía sau dự báo nhật thực và nguyệt thực ("eclipses").'
        },
        {
          id: 'rv88-3-q5', type: 'Diagram / Flowchart Completion', inputType: 'text',
          noteTitle: 'Sơ đồ vận hành Cơ chế Antikythera (Đoạn C & D)',
          text: '5. [Flowchart • ONE WORD ONLY] Step 5 (Front Display Reconstruction): UCL’s 2021 model uses nested hollow ________ to move pointers for five planets.',
          answer: 'shafts', answers: ['shafts'],
          evidenceId: 'rv88-3-p6',
          evidenceQuote: 'proposing a nested system of hollow shafts that could drive pointers for all five planets',
          explain: 'Đoạn F: nhóm UCL đề xuất hệ trục rỗng lồng nhau ("hollow shafts") để truyền động kim 5 hành tinh.'
        },
        {
          id: 'rv88-3-q6', type: 'Matching Sentence Endings', inputType: 'select',
          text: '6. [Matching Sentence Endings] Archaeologists in 1900 initially doubted the bronze object’s antiquity because...',
          options: [
            'A. ...its finely cut gear teeth seemed far too advanced for the second century BCE.',
            'B. ...Cicero had never mentioned bronze astronomical models in his writings.',
            'C. ...gamma-ray scans revealed Renaissance steel springs inside the casing.',
            'D. ...sponge divers had found it in shallow coastal waters near Athens.',
            'E. ...no wooden casing fragments survived the shipwreck.'
          ],
          answer: 'A. ...its finely cut gear teeth seemed far too advanced for the second century BCE.',
          evidenceId: 'rv88-3-p1',
          evidenceQuote: 'struggled to believe that such precision metalwork dated from the second century BCE, assuming instead that a Renaissance clock had somehow fallen onto the ancient wreck',
          explain: 'Đoạn A: các nhà khảo cổ khó tin kỹ thuật chế tác răng cưa tinh xảo như vậy lại có từ thế kỷ 2 TCN → A.'
        },
        {
          id: 'rv88-3-q7', type: 'Matching Sentence Endings', inputType: 'select',
          text: '7. [Matching Sentence Endings] The 2005 British tomography scanner marked a turning point because it...',
          options: [
            'A. ...physically dissolved marine calcifications using chemical baths.',
            'B. ...produced 3D cross-sections fine enough to read concealed Greek text.',
            'C. ...proved that the device contained fewer than twenty gearwheels.',
            'D. ...recovered the missing front planetary display from the seabed.',
            'E. ...confirmed the mechanism had been built directly by Archimedes.'
          ],
          answer: 'B. ...produced 3D cross-sections fine enough to read concealed Greek text.',
          evidenceId: 'rv88-3-p2',
          evidenceQuote: 'reconstructed three-dimensional slices accurate to forty micrometres, exposing thousands of microscopic Greek inscriptions hidden beneath centuries of marine calcifications',
          explain: 'Đoạn B: máy quét X-quang cắt lớp 3D chính xác tới 40 micromet làm lộ hàng nghìn dòng chữ Hy Lạp ẩn dưới lớp vôi biển → B.'
        },
        {
          id: 'rv88-3-q8', type: 'Matching Sentence Endings', inputType: 'select',
          text: '8. [Matching Sentence Endings] Historians doubt the Antikythera mechanism was used for maritime navigation because...',
          options: [
            'A. ...it could only display the four-year Olympiad athletic calendar.',
            'B. ...seawater mist would quickly corrode its exposed bronze gear teeth.',
            'C. ...ancient sailors relied exclusively on Hipparchus’s written tables.',
            'D. ...its wooden casing was too heavy to fit on a Roman cargo ship.',
            'E. ...it failed to predict the timing of solar eclipses.'
          ],
          answer: 'B. ...seawater mist would quickly corrode its exposed bronze gear teeth.',
          evidenceId: 'rv88-3-p4',
          evidenceQuote: 'Rather than serving as a navigational instrument at sea—where salt spray would swiftly ruin exposed bronze teeth',
          explain: 'Đoạn D: hơi nước mặn ngoài biển sẽ nhanh chóng làm hỏng răng đồng lộ thiên → B.'
        },
        {
          id: 'rv88-3-q9', type: 'Matching Sentence Endings', inputType: 'select',
          text: '9. [Matching Sentence Endings] Very few comparable Hellenistic geared instruments survive today largely because...',
          options: [
            'A. ...ancient laws prohibited private patrons from owning bronze globes.',
            'B. ...broken bronze devices were routinely melted down and reused.',
            'C. ...only one workshop in Athens knew how to file triangular teeth.',
            'D. ...Roman soldiers deliberately smashed Greek scientific instruments.',
            'E. ...shipwrecks destroyed every metal artefact within fifty years.'
          ],
          answer: 'B. ...broken bronze devices were routinely melted down and reused.',
          evidenceId: 'rv88-3-p5',
          evidenceQuote: 'bronze was extraordinarily valuable and routinely melted down for weapons or coins once a mechanism broke',
          explain: 'Đoạn E: đồng rất đắt giá nên khi máy hỏng thường bị nung chảy làm vũ khí hoặc tiền xu → B.'
        },
        {
          id: 'rv88-3-q10', type: 'Matching Sentence Endings', inputType: 'select',
          text: '10. [Matching Sentence Endings] According to Paragraph F, the Antikythera mechanism challenges modern assumptions by...',
          options: [
            'A. ...proving that naked-eye astronomers already knew about Uranus and Neptune.',
            'B. ...showing that technological advancement does not always move in a straight, uninterrupted line.',
            'C. ...demonstrating that digital modelling is unnecessary in archaeology.',
            'D. ...revealing that ancient craftsmen used steam-powered lathes.',
            'E. ...confirming that European clockwork evolved continuously from 150 BCE.'
          ],
          answer: 'B. ...showing that technological advancement does not always move in a straight, uninterrupted line.',
          evidenceId: 'rv88-3-p6',
          evidenceQuote: 'dismantles the myth of linear technological progress, reminding modern observers that sophisticated scientific traditions can flourish, disappear, and wait centuries to be rediscovered',
          explain: 'Đoạn F: cỗ máy phá bỏ huyền thoại về tiến bộ công nghệ tuyến tính → B.'
        },
        {
          id: 'rv88-3-q11', type: 'Multiple Choice', inputType: 'radio',
          text: '11. [MCQ] What did the subsidiary dial on the rear of the mechanism keep track of?',
          options: [
            'A. Seasonal Mediterranean wind patterns',
            'B. The four-year cycle of major Greek athletic festivals',
            'C. Daily harbour tide heights around Antikythera',
            'D. Tribute payments owed to Roman governors'
          ],
          answer: 'B. The four-year cycle of major Greek athletic festivals',
          evidenceId: 'rv88-3-p4',
          evidenceQuote: 'A subsidiary dial tracked the four-year Olympiad schedule, indicating when pan-Hellenic athletic festivals such as the Olympic and Pythian games fell',
          explain: 'Đoạn D: mặt số phụ theo dõi chu kỳ 4 năm của các đại hội thể thao Hy Lạp (Olympic, Pythian) → B.'
        },
        {
          id: 'rv88-3-q12', type: 'Multiple Choice', inputType: 'radio',
          text: '12. [MCQ] Why does the author mention Cicero in Paragraph E?',
          options: [
            'A. To prove that Cicero purchased the Antikythera mechanism himself',
            'B. To show written evidence that geared astronomical models were not unique anomalies',
            'C. To argue that Roman engineers surpassed Greek mathematicians',
            'D. To explain how the cargo ship sank during a storm in 1900'
          ],
          answer: 'B. To show written evidence that geared astronomical models were not unique anomalies',
          evidenceId: 'rv88-3-p5',
          evidenceQuote: 'textual references by Cicero to bronze planetary spheres built by Archimedes suggest that geared cosmos models were far less isolated than the sparse archaeological record implies',
          explain: 'Đoạn E dẫn ghi chép của Cicero để cho thấy các mô hình vũ trụ có bánh răng không hề đơn độc như lượng hiện vật ít ỏi còn sót lại → B.'
        },
        {
          id: 'rv88-3-q13', type: 'Multiple Choice', inputType: 'radio',
          text: '13. [MCQ] What do the glyphs inside the Saros dial’s monthly cells indicate about a predicted lunar eclipse?',
          options: [
            'A. Its exact duration in minutes and seconds',
            'B. Its expected time and likely colour or brightness',
            'C. Which Mediterranean island would experience the clearest view',
            'D. Whether maritime trade should be suspended'
          ],
          answer: 'B. Its expected time and likely colour or brightness',
          evidenceId: 'rv88-3-p4',
          evidenceQuote: 'specified not only whether an eclipse was possible, but also its expected hour and whether the Moon would appear darkened or reddish',
          explain: 'Đoạn D: ký hiệu ghi rõ giờ dự kiến và việc Mặt Trăng sẽ tối sẫm hay ngả đỏ → B.'
        },
        {
          id: 'rv88-3-q14', type: 'Multiple Choice', inputType: 'radio',
          text: '14. [MCQ] What limitation of the 2021 UCL digital reconstruction is acknowledged in Paragraph F?',
          options: [
            'A. It cannot account for the Moon’s elliptical speed variations.',
            'B. Sections of the original front planetary gearing have never been recovered.',
            'C. Its integer ratios disagree with Hipparchus’s lunar theory.',
            'D. It required modern lasers rather than hand files to simulate.'
          ],
          answer: 'B. Sections of the original front planetary gearing have never been recovered.',
          evidenceId: 'rv88-3-p6',
          evidenceQuote: 'Although parts of the front gearing remain lost to the seabed',
          explain: 'Đoạn F thừa nhận một phần hệ bánh răng mặt trước vẫn còn thất lạc dưới đáy biển → B.'
        }
      ]
    }
  ];
  window.__READING_V88_PART1__ = READING_V88_EXTRA;
})();

(function () {
  if (window.__CONTENT_ENRICHMENT_V88_PART2__) return;
  window.__CONTENT_ENRICHMENT_V88_PART2__ = true;

  const READING_V88_PART2 = [
    // =========================================================================
    // BÀI 4 (r-v88-4): Kinh tế hành vi & Ra quyết định
    // Trọng tâm: Multiple Choice (Choose TWO) (4) + Summary (Word Bank) (5) + Matching Features (4) = 13 câu
    // =========================================================================
    {
      id: 'r-v88-4',
      bandTier: 'advanced', minutes: 20,
      level: 'Band 7.0–8.5 (Academic • Gói 3 • Bài 4)',
      category: 'Behavioral Economics & Public Policy',
      title: '[7.0–8.5] Beyond the Nudge: Why Choice Architecture Alone Cannot Fix Structural Problems',
      paragraphs: [
        {
          id: 'rv88-4-p1',
          text: 'Paragraph A. Over the past fifteen years, governments from London to Singapore have established dedicated "behavioural insights" units inspired by Richard Thaler and Cass Sunstein’s theory of nudging. Rather than banning unhealthy habits or imposing heavy taxes, nudges subtly redesign the environment in which citizens choose—placing fruit at eye level in cafeterias, sending text reminders before medical appointments, or enrolling employees into pension plans by default unless they actively opt out. Because these interventions cost fractions of a penny per person and preserve nominal freedom of choice, policymakers embraced them with remarkable enthusiasm. Within a decade, more than two hundred behavioural teams operated inside ministries, central banks, and international development agencies, testing subtle tweaks to letter wording, form layouts, and digital defaults across healthcare, taxation, and consumer finance. For cash-strapped administrations wary of political backlash against new taxes or mandates, choice architecture promised measurable social gains without legislative gridlock.'
        },
        {
          id: 'rv88-4-p2',
          text: 'Paragraph B. Early pilot studies appeared to vindicate that optimism. Enrolling British workers automatically into workplace pensions lifted participation rates from barely 55 percent to nearly 88 percent within a decade. Similarly, municipal utilities in the United States trimmed household electricity usage by around two percent simply by printing smiley faces and neighbourhood comparisons on monthly bills. Encouraged by these headline wins, ministries began deploying reminder letters and simplified web forms to tackle everything from tax evasion to vaccine hesitancy. Social-norm messages informing late taxpayers that nine out of ten neighbours had already filed on time yielded swift revenue increases at minimal administrative cost. Yet critics later observed that many early flagship cases targeted low-resistance behaviours—such as forgetting a deadline—rather than deeply entrenched economic trade-offs.'
        },
        {
          id: 'rv88-4-p3',
          text: 'Paragraph C. Yet as meta-analyses accumulated after 2020, a sobering pattern emerged. Economist Stefano DellaVigna and colleague Elizabeth Linos examined 126 large-scale field trials run by American government nudge units covering more than 23 million citizens. While published academic experiments reported an average effect size of nearly nine percentage points, real-world municipal trials achieved an average impact of only 1.4 percentage points. The gap stemmed partly from publication bias—journals rarely celebrate null results—and partly from the messy friction of scaling tidy university experiments to diverse, distracted populations. In university trials, researchers often hand-picked compliant mailing lists and refined messages iteratively until statistical significance appeared, whereas city officials had to reach low-income households juggling shift work, unstable housing, and competing financial pressures. Under those real-world conditions, a politely reworded postcard rarely overcame material barriers such as lack of childcare or unaffordable bus fares.'
        },
        {
          id: 'rv88-4-p4',
          text: 'Paragraph D. Even more pointedly, public-policy scholar Nick Chater and economist George Loewenstein have argued that the behavioural-science movement inadvertently became a convenient distraction for entrenched industries and cautious politicians. By framing systemic crises such as obesity, climate change, and retirement poverty as individual cognitive flaws fixable through clever framing ("i-frame" solutions), nudging often crowds out harder "s-frame" reforms—such as carbon pricing, sugary-drink levies, or strict urban zoning—that alter underlying economic incentives. Corporate lobbies quickly recognized the political appeal of individual-focused campaigns: funding recycling-bin stickers or calorie labels costs far less than accepting binding packaging quotas or phased bans on high-emission vehicles. As a result, well-intentioned behavioural teams risked lending scientific legitimacy to incrementalism when decisive structural legislation was urgently required.'
        },
        {
          id: 'rv88-4-p5',
          text: 'Paragraph E. Defenders of choice architecture counter that pitting nudges against regulation creates a false dichotomy. Behavioural economist Dilip Soman notes that structural laws frequently fail on the "last mile" when citizens face labyrinthine paperwork, confusing eligibility rules, or intimidating bureaucracy—a phenomenon researchers call "sludge." Removing sludge by pre-filling tax returns, translating benefit forms into plain language, and simplifying clinic booking portals can dramatically boost uptake of social programmes without replacing core legislation.'
        },
        {
          id: 'rv88-4-p6',
          text: 'Paragraph F. A maturing consensus now treats behavioural design as a precision complement rather than a substitute for institutional reform. Nudges excel when people already share a goal—such as saving for retirement or attending a check-up—and simply stumble over procrastination or administrative friction. Where corporate profit models actively pull against the public interest, however, gentle reminders rarely suffice. Effective governance, researchers conclude, pairs robust structural rules with frictionless, human-centred delivery.'
        }
      ],
      questions: [
        {
          id: 'rv88-4-q1', type: 'Multiple Choice (Choose TWO)', inputType: 'checkbox', maxSelect: 2,
          text: '1. [MCQ — Chọn ĐÚNG 2 ĐÁP ÁN] Which TWO features explain why policymakers initially embraced nudges so eagerly (Paragraph A)?',
          options: [
            'A. They cost very little to implement per citizen.',
            'B. They legally ban harmful consumer products nationwide.',
            'C. They technically leave individuals free to make their own decision.',
            'D. They guarantee at least a 10% reduction in household electricity use.',
            'E. They replace the need for national pension systems.'
          ],
          answer: [
            'A. They cost very little to implement per citizen.',
            'C. They technically leave individuals free to make their own decision.'
          ],
          evidenceId: 'rv88-4-p1',
          evidenceQuote: 'cost fractions of a penny per person and preserve nominal freedom of choice, policymakers embraced them with remarkable enthusiasm',
          explain: 'Đoạn A nêu 2 lý do chính: chi phí cực thấp trên mỗi người dân (A) và vẫn giữ quyền tự do lựa chọn trên danh nghĩa (C).'
        },
        {
          id: 'rv88-4-q2', type: 'Multiple Choice (Choose TWO)', inputType: 'checkbox', maxSelect: 2,
          text: '2. [MCQ — Chọn ĐÚNG 2 ĐÁP ÁN] According to Paragraph C, which TWO factors account for the gap between academic nudge results and real-world municipal trials?',
          options: [
            'A. Academic journals seldom publish trials that show no meaningful effect.',
            'B. American cities refused to share data from more than 23 million residents.',
            'C. Scaling controlled university studies to varied, busy populations introduces practical friction.',
            'D. Citizens deliberately ignored text reminders sent by municipal utilities.',
            'E. DellaVigna and Linos excluded pension enrolment data from their review.'
          ],
          answer: [
            'A. Academic journals seldom publish trials that show no meaningful effect.',
            'C. Scaling controlled university studies to varied, busy populations introduces practical friction.'
          ],
          evidenceId: 'rv88-4-p3',
          evidenceQuote: 'stemmed partly from publication bias—journals rarely celebrate null results—and partly from the messy friction of scaling tidy university experiments to diverse, distracted populations',
          explain: 'Đoạn C chỉ rõ 2 nguyên nhân: thiên lệch xuất bản khi tạp chí ít đăng kết quả bằng 0 (A) và ma sát thực tế khi mở rộng ra dân số đa dạng (C).'
        },
        {
          id: 'rv88-4-q3', type: 'Multiple Choice (Choose TWO)', inputType: 'checkbox', maxSelect: 2,
          text: '3. [MCQ — Chọn ĐÚNG 2 ĐÁP ÁN] Which TWO examples of removing "sludge" are mentioned in Paragraph E?',
          options: [
            'A. Printing neighbourhood energy comparisons on monthly bills.',
            'B. Completing tax forms in advance for citizens.',
            'C. Rewriting welfare eligibility documents in clearer everyday language.',
            'D. Introducing carbon taxes on manufacturing plants.',
            'E. Placing fresh fruit at eye level in school cafeterias.'
          ],
          answer: [
            'B. Completing tax forms in advance for citizens.',
            'C. Rewriting welfare eligibility documents in clearer everyday language.'
          ],
          evidenceId: 'rv88-4-p5',
          evidenceQuote: 'Removing sludge by pre-filling tax returns, translating benefit forms into plain language, and simplifying clinic booking portals',
          explain: 'Đoạn E nêu rõ 2 ví dụ xóa "sludge": điền sẵn tờ khai thuế (B) và chuyển mẫu đơn trợ cấp sang ngôn ngữ dễ hiểu (C).'
        },
        {
          id: 'rv88-4-q4', type: 'Multiple Choice (Choose TWO)', inputType: 'checkbox', maxSelect: 2,
          text: '4. [MCQ — Chọn ĐÚNG 2 ĐÁP ÁN] Under which TWO conditions do researchers in Paragraph F say nudges work best?',
          options: [
            'A. When citizens already want to achieve the underlying objective.',
            'B. When corporate profit incentives strongly oppose public health.',
            'C. When people are mainly held back by delay or bureaucratic obstacles.',
            'D. When structural laws have been repealed altogether.',
            'E. When governments avoid testing interventions in field trials.'
          ],
          answer: [
            'A. When citizens already want to achieve the underlying objective.',
            'C. When people are mainly held back by delay or bureaucratic obstacles.'
          ],
          evidenceId: 'rv88-4-p6',
          evidenceQuote: 'Nudges excel when people already share a goal—such as saving for retirement or attending a check-up—and simply stumble over procrastination or administrative friction',
          explain: 'Đoạn F chốt 2 điều kiện: người dân đã có sẵn mục tiêu đó (A) và chỉ vướng do trì hoãn hoặc rào cản thủ tục (C).'
        },
        {
          id: 'rv88-4-q5', type: 'Summary Completion (Word Bank)', inputType: 'wordbank',
          wordBank: ['A. default', 'B. procrastination', 'C. sludge', 'D. levies', 'E. dichotomy', 'F. enthusiasm', 'G. evasion', 'H. complement'],
          options: ['A. default', 'B. procrastination', 'C. sludge', 'D. levies', 'E. dichotomy', 'F. enthusiasm', 'G. evasion', 'H. complement'],
          text: '5. [Word Bank] Automatic pension enrolment registers employees by ________ unless they choose to withdraw.',
          answer: 'A. default', evidenceId: 'rv88-4-p1',
          evidenceQuote: 'enrolling employees into pension plans by default unless they actively opt out',
          explain: 'Đoạn A: đăng ký nhân viên vào quỹ hưu trí theo mặc định ("by default") → A.'
        },
        {
          id: 'rv88-4-q6', type: 'Summary Completion (Word Bank)', inputType: 'wordbank',
          wordBank: ['A. default', 'B. procrastination', 'C. sludge', 'D. levies', 'E. dichotomy', 'F. enthusiasm', 'G. evasion', 'H. complement'],
          options: ['A. default', 'B. procrastination', 'C. sludge', 'D. levies', 'E. dichotomy', 'F. enthusiasm', 'G. evasion', 'H. complement'],
          text: '6. [Word Bank] Critics warn that focusing on individual nudges can displace structural reforms such as sugary-drink ________.',
          answer: 'D. levies', evidenceId: 'rv88-4-p4',
          evidenceQuote: 'harder "s-frame" reforms—such as carbon pricing, sugary-drink levies, or strict urban zoning',
          explain: 'Đoạn D: các cải cách hệ thống như thuế đồ uống có đường ("sugary-drink levies") → D.'
        },
        {
          id: 'rv88-4-q7', type: 'Summary Completion (Word Bank)', inputType: 'wordbank',
          wordBank: ['A. default', 'B. procrastination', 'C. sludge', 'D. levies', 'E. dichotomy', 'F. enthusiasm', 'G. evasion', 'H. complement'],
          options: ['A. default', 'B. procrastination', 'C. sludge', 'D. levies', 'E. dichotomy', 'F. enthusiasm', 'G. evasion', 'H. complement'],
          text: '7. [Word Bank] Supporters argue that framing nudges and laws as opposites creates a misleading ________.',
          answer: 'E. dichotomy', evidenceId: 'rv88-4-p5',
          evidenceQuote: 'pitting nudges against regulation creates a false dichotomy',
          explain: 'Đoạn E: đặt cú hích đối lập với luật pháp tạo ra sự phân đôi giả tạo ("false dichotomy") → E.'
        },
        {
          id: 'rv88-4-q8', type: 'Summary Completion (Word Bank)', inputType: 'wordbank',
          wordBank: ['A. default', 'B. procrastination', 'C. sludge', 'D. levies', 'E. dichotomy', 'F. enthusiasm', 'G. evasion', 'H. complement'],
          options: ['A. default', 'B. procrastination', 'C. sludge', 'D. levies', 'E. dichotomy', 'F. enthusiasm', 'G. evasion', 'H. complement'],
          text: '8. [Word Bank] Confusing paperwork and intimidating bureaucracy that block citizens from public benefits are termed ________.',
          answer: 'C. sludge', evidenceId: 'rv88-4-p5',
          evidenceQuote: 'labyrinthine paperwork, confusing eligibility rules, or intimidating bureaucracy—a phenomenon researchers call "sludge."',
          explain: 'Đoạn E: thủ tục rườm rà gây cản trở được gọi là "sludge" → C.'
        },
        {
          id: 'rv88-4-q9', type: 'Summary Completion (Word Bank)', inputType: 'wordbank',
          wordBank: ['A. default', 'B. procrastination', 'C. sludge', 'D. levies', 'E. dichotomy', 'F. enthusiasm', 'G. evasion', 'H. complement'],
          options: ['A. default', 'B. procrastination', 'C. sludge', 'D. levies', 'E. dichotomy', 'F. enthusiasm', 'G. evasion', 'H. complement'],
          text: '9. [Word Bank] The emerging consensus views behavioural design as a targeted ________ to institutional reform rather than a replacement.',
          answer: 'H. complement', evidenceId: 'rv88-4-p6',
          evidenceQuote: 'treats behavioural design as a precision complement rather than a substitute for institutional reform',
          explain: 'Đoạn F: thiết kế hành vi là phần bổ trợ chính xác ("precision complement") chứ không thay thế cải cách thể chế → H.'
        },
        {
          id: 'rv88-4-q10', type: 'Matching Features', inputType: 'select',
          text: '10. [Matching Features] Pioneered the theoretical framework that inspired government behavioural insights units.',
          options: ['A. Richard Thaler & Cass Sunstein', 'B. Stefano DellaVigna & Elizabeth Linos', 'C. Nick Chater & George Loewenstein', 'D. Dilip Soman'],
          answer: 'A. Richard Thaler & Cass Sunstein',
          evidenceId: 'rv88-4-p1',
          evidenceQuote: 'dedicated "behavioural insights" units inspired by Richard Thaler and Cass Sunstein’s theory of nudging',
          explain: 'Đoạn A: các đơn vị khoa học hành vi lấy cảm hứng từ thuyết "nudge" của Thaler & Sunstein → A.'
        },
        {
          id: 'rv88-4-q11', type: 'Matching Features', inputType: 'select',
          text: '11. [Matching Features] Quantified the sharp drop in effect size between published academic trials and 126 real-world government trials.',
          options: ['A. Richard Thaler & Cass Sunstein', 'B. Stefano DellaVigna & Elizabeth Linos', 'C. Nick Chater & George Loewenstein', 'D. Dilip Soman'],
          answer: 'B. Stefano DellaVigna & Elizabeth Linos',
          evidenceId: 'rv88-4-p3',
          evidenceQuote: 'Stefano DellaVigna and colleague Elizabeth Linos examined 126 large-scale field trials run by American government nudge units',
          explain: 'Đoạn C: DellaVigna và Linos phân tích 126 thử nghiệm thực địa của chính phủ Mỹ (1,4% vs 9%) → B.'
        },
        {
          id: 'rv88-4-q12', type: 'Matching Features', inputType: 'select',
          text: '12. [Matching Features] Warned that focusing on individual framing ("i-frame") can crowd out systemic policy reforms ("s-frame").',
          options: ['A. Richard Thaler & Cass Sunstein', 'B. Stefano DellaVigna & Elizabeth Linos', 'C. Nick Chater & George Loewenstein', 'D. Dilip Soman'],
          answer: 'C. Nick Chater & George Loewenstein',
          evidenceId: 'rv88-4-p4',
          evidenceQuote: 'Nick Chater and economist George Loewenstein have argued that the behavioural-science movement inadvertently became a convenient distraction',
          explain: 'Đoạn D: Chater & Loewenstein cảnh báo giải pháp "i-frame" có thể đẩy lùi cải cách hệ thống "s-frame" → C.'
        },
        {
          id: 'rv88-4-q13', type: 'Matching Features', inputType: 'select',
          text: '13. [Matching Features] Highlighted how administrative friction on the "last mile" can undermine otherwise sound legislation.',
          options: ['A. Richard Thaler & Cass Sunstein', 'B. Stefano DellaVigna & Elizabeth Linos', 'C. Nick Chater & George Loewenstein', 'D. Dilip Soman'],
          answer: 'D. Dilip Soman',
          evidenceId: 'rv88-4-p5',
          evidenceQuote: 'Dilip Soman notes that structural laws frequently fail on the "last mile" when citizens face labyrinthine paperwork',
          explain: 'Đoạn E: Dilip Soman chỉ ra luật pháp thường thất bại ở "chặng cuối" do giấy tờ rườm rà → D.'
        }
      ]
    },

    // =========================================================================
    // BÀI 5 (r-v88-5): Sinh học biển & Di cư động vật
    // Trọng tâm: Table / Note Completion (6) + Diagram / Flowchart Completion (4) + TFNG (4) = 14 câu
    // =========================================================================
    {
      id: 'r-v88-5',
      bandTier: 'advanced', minutes: 20,
      level: 'Band 7.0–8.5 (Academic • Gói 3 • Bài 5)',
      category: 'Marine Biology & Animal Navigation',
      title: '[7.0–8.5] Reading the Earth’s Invisible Map: How Sea Turtles Navigate Open Oceans',
      paragraphs: [
        {
          id: 'rv88-5-p1',
          text: 'Paragraph A. Moments after breaking free from sandy nests on Florida’s Atlantic coast, loggerhead sea turtle hatchlings scramble toward the surf and swim relentlessly offshore into the Gulf Stream. Over the next decade, these solitary juveniles traverse the entire North Atlantic Gyre—a circular ocean current spanning more than 12,000 kilometres—before returning with astonishing fidelity to nest within tens of kilometres of the exact beach where they hatched. Because open-ocean water offers no permanent visual landmarks and shifting currents constantly push swimmers off course, explaining how turtles steer across featureless blue water puzzled marine biologists for generations. Satellite transmitters attached to juvenile loggerheads later revealed that individuals swept off track by autumn hurricanes do not drift passively until they perish; instead, they actively correct their bearings and rejoin the main circular current weeks later. Such deliberate course correction confirmed that turtles possess not merely a simple directional compass, but a genuine sense of geographic position.'
        },
        {
          id: 'rv88-5-p2',
          text: 'Paragraph B. A major piece of the riddle fell into place through experiments led by Kenneth and Catherine Lohmann at the University of North Carolina. Placing newly hatched loggerheads inside water-filled circular arenas surrounded by large electromagnetic coils, the researchers simulated the exact magnetic fields found at distant points along the Atlantic migration loop. Even though the hatchlings had never left the laboratory, exposing them to the magnetic signature of northern Portugal caused them to swim southward, whereas the magnetic field of the southern Sargasso Sea prompted them to head northwest—precisely the headings needed to stay inside the warm, food-rich gyre.'
        },
        {
          id: 'rv88-5-p3',
          text: 'Paragraph C. Remarkably, sea turtles extract two distinct coordinates from Earth’s geomagnetic field, functioning much like a biological GPS. First, they detect inclination angle—the steepness at which magnetic field lines dip into the planet’s surface, ranging from horizontal at the equator to vertical near the poles. Second, they sense total field intensity, which varies subtly across oceanic basins. Because contours of inclination and intensity intersect at oblique angles across much of the Atlantic, combining both readings creates a bi-coordinate magnetic map that tells an experienced turtle both its latitude and approximate longitude. Exactly how turtles transduce faint geomagnetic forces into neural signals remains an active frontier of biophysics. Leading hypotheses focus on microscopic chains of biogenic magnetite crystals embedded in sensory tissue alongside light-sensitive cryptochrome proteins in the retina, suggesting animals may literally perceive subtle magnetic patterns superimposed on their visual field.'
        },
        {
          id: 'rv88-5-p4',
          text: 'Paragraph D. While juvenile turtles rely on an inherited magnetic programme to survive their first circuit, adult females refine that compass through "geomagnetic imprinting." As a hatchling crawls down its natal beach and enters shallow coastal water, it memorizes the unique magnetic signature of that stretch of coastline. Years later, as a mature adult returning to lay eggs, the turtle swims along the continental shelf until it encounters the imprinted magnetic value matching its birthplace. Because Earth’s magnetic field slowly drifts over decades—a phenomenon called secular variation—biologists have observed nesting clusters shifting gradually up or down coastlines in tandem with moving magnetic isolines.'
        },
        {
          id: 'rv88-5-p5',
          text: 'Paragraph E. Once within a few kilometres of shore, however, magnetic cues alone become too coarse to pinpoint a specific cove. At that final stage, turtles switch to local sensory signals: they sample dissolved chemical plumes washing off coastal estuaries, listen to low-frequency surf rhythms, and align themselves with approaching ocean wave swells. This multi-stage handoff—from coarse open-ocean magnetoreception to fine-scale olfactory and hydrodynamic cues—explains how turtles recover even when storms temporarily displace them. Field tagging studies off Florida and Costa Rica have shown that even when adults are experimentally transported dozens of kilometres away from their nesting beaches, they swiftly re-establish shoreward trajectories once coastal chemical and wave signatures come back within sensory range.'
        },
        {
          id: 'rv88-5-p6',
          text: 'Paragraph F. Understanding this sensory choreography has practical urgency for marine conservation. High-voltage subsea power cables linking offshore wind farms to coastal grids generate localized electromagnetic anomalies that could momentarily deflect migrating juveniles if cables are left unburied. Similarly, artificial beachfront lighting disorients emerging hatchlings before they ever reach the surf to begin their magnetic journey. Encouragingly, burying subsea cables at least one metre beneath the seabed and replacing bright white coastal lamps with shielded amber wavelengths dramatically reduces interference, allowing ancient navigational instincts to coexist with modern energy infrastructure.'
        }
      ],
      questions: [
        {
          id: 'rv88-5-q1', type: 'Table / Note Completion', inputType: 'text',
          noteTitle: 'Tóm tắt hệ thống định vị địa từ của Rùa biển',
          text: '1. [Note • ONE WORD ONLY] Florida loggerhead juveniles ride a 12,000-kilometre circular current known as the North Atlantic ________.',
          answer: 'Gyre', answers: ['Gyre', 'gyre'],
          evidenceId: 'rv88-5-p1',
          evidenceQuote: 'traverse the entire North Atlantic Gyre—a circular ocean current spanning more than 12,000 kilometres',
          explain: 'Đoạn A: dòng hải lưu vòng cung dài hơn 12.000 km là "North Atlantic Gyre".'
        },
        {
          id: 'rv88-5-q2', type: 'Table / Note Completion', inputType: 'text',
          noteTitle: 'Tóm tắt hệ thống định vị địa từ của Rùa biển',
          text: '2. [Note • ONE WORD ONLY] In laboratory arenas surrounded by electromagnetic ________, hatchlings adjusted their swimming direction automatically.',
          answer: 'coils', answers: ['coils'],
          evidenceId: 'rv88-5-p2',
          evidenceQuote: 'water-filled circular arenas surrounded by large electromagnetic coils',
          explain: 'Đoạn B: bể thử nghiệm được bao quanh bởi các cuộn dây điện từ ("electromagnetic coils").'
        },
        {
          id: 'rv88-5-q3', type: 'Table / Note Completion', inputType: 'text',
          noteTitle: 'Tóm tắt hệ thống định vị địa từ của Rùa biển',
          text: '3. [Note • ONE WORD ONLY] Turtles gauge latitude using the ________ angle at which magnetic field lines enter the Earth.',
          answer: 'inclination', answers: ['inclination'],
          evidenceId: 'rv88-5-p3',
          evidenceQuote: 'detect inclination angle—the steepness at which magnetic field lines dip into the planet’s surface',
          explain: 'Đoạn C: rùa cảm nhận góc nghiêng từ ("inclination angle").'
        },
        {
          id: 'rv88-5-q4', type: 'Table / Note Completion', inputType: 'text',
          noteTitle: 'Tóm tắt hệ thống định vị địa từ của Rùa biển',
          text: '4. [Note • ONE WORD ONLY] Gradual drift in Earth’s magnetic field over decades is known as secular ________.',
          answer: 'variation', answers: ['variation'],
          evidenceId: 'rv88-5-p4',
          evidenceQuote: 'Earth’s magnetic field slowly drifts over decades—a phenomenon called secular variation',
          explain: 'Đoạn D: sự dịch chuyển chậm của từ trường Trái Đất qua nhiều thập kỷ gọi là "secular variation".'
        },
        {
          id: 'rv88-5-q5', type: 'Table / Note Completion', inputType: 'text',
          noteTitle: 'Tóm tắt hệ thống định vị địa từ của Rùa biển',
          text: '5. [Note • ONE WORD ONLY] High-voltage underwater power cables from offshore ________ farms can create localized magnetic anomalies.',
          answer: 'wind', answers: ['wind'],
          evidenceId: 'rv88-5-p6',
          evidenceQuote: 'High-voltage subsea power cables linking offshore wind farms to coastal grids',
          explain: 'Đoạn F: cáp điện ngầm nối các trang trại điện gió ngoài khơi ("offshore wind farms").'
        },
        {
          id: 'rv88-5-q6', type: 'Table / Note Completion', inputType: 'text',
          noteTitle: 'Tóm tắt hệ thống định vị địa từ của Rùa biển',
          text: '6. [Note • ONE WORD ONLY] Swapping bright white beachfront lights for shielded ________ lamps protects newly hatched turtles.',
          answer: 'amber', answers: ['amber'],
          evidenceId: 'rv88-5-p6',
          evidenceQuote: 'replacing bright white coastal lamps with shielded amber wavelengths dramatically reduces interference',
          explain: 'Đoạn F: thay đèn trắng sáng bằng đèn màu hổ phách có chao chắn ("shielded amber wavelengths").'
        },
        {
          id: 'rv88-5-q7', type: 'Diagram / Flowchart Completion', inputType: 'text',
          noteTitle: 'Chu trình định vị 4 giai đoạn từ khi nở đến khi quay lại đẻ trứng',
          text: '7. [Flowchart • ONE WORD ONLY] Stage 1 (Birth): Hatchling crawls down its natal beach and memorizes the coastline’s magnetic signature via geomagnetic ________.',
          answer: 'imprinting', answers: ['imprinting'],
          evidenceId: 'rv88-5-p4',
          evidenceQuote: 'adult females refine that compass through "geomagnetic imprinting." As a hatchling crawls down its natal beach',
          explain: 'Đoạn D: quá trình ghi nhớ dấu ấn từ trường bãi biển sinh ra gọi là "geomagnetic imprinting".'
        },
        {
          id: 'rv88-5-q8', type: 'Diagram / Flowchart Completion', inputType: 'text',
          noteTitle: 'Chu trình định vị 4 giai đoạn từ khi nở đến khi quay lại đẻ trứng',
          text: '8. [Flowchart • ONE WORD ONLY] Stage 2 (Open Ocean): Turtle combines inclination and total field ________ to determine both latitude and longitude.',
          answer: 'intensity', answers: ['intensity'],
          evidenceId: 'rv88-5-p3',
          evidenceQuote: 'sense total field intensity, which varies subtly across oceanic basins',
          explain: 'Đoạn C: kết hợp góc nghiêng và cường độ từ trường tổng ("total field intensity").'
        },
        {
          id: 'rv88-5-q9', type: 'Diagram / Flowchart Completion', inputType: 'text',
          noteTitle: 'Chu trình định vị 4 giai đoạn từ khi nở đến khi quay lại đẻ trứng',
          text: '9. [Flowchart • ONE WORD ONLY] Stage 3 (Coastal Approach): Returning adult follows the continental ________ until matching its imprinted magnetic reading.',
          answer: 'shelf', answers: ['shelf'],
          evidenceId: 'rv88-5-p4',
          evidenceQuote: 'swims along the continental shelf until it encounters the imprinted magnetic value matching its birthplace',
          explain: 'Đoạn D: rùa trưởng thành bơi dọc thềm lục địa ("continental shelf") cho đến khi khớp giá trị từ trường đã ghi nhớ.'
        },
        {
          id: 'rv88-5-q10', type: 'Diagram / Flowchart Completion', inputType: 'text',
          noteTitle: 'Chu trình định vị 4 giai đoạn từ khi nở đến khi quay lại đẻ trứng',
          text: '10. [Flowchart • ONE WORD ONLY] Stage 4 (Final Cove Pinpointing): Within kilometres of shore, turtle samples dissolved chemical ________ from estuaries and tracks wave swells.',
          answer: 'plumes', answers: ['plumes'],
          evidenceId: 'rv88-5-p5',
          evidenceQuote: 'sample dissolved chemical plumes washing off coastal estuaries',
          explain: 'Đoạn E: ở chặng cuối gần bờ, rùa dò theo luồng hóa chất hòa tan ("chemical plumes") trôi ra từ cửa sông.'
        },
        {
          id: 'rv88-5-q11', type: 'True / False / Not Given', inputType: 'radio',
          text: '11. [TFNG] In the Lohmanns’ laboratory experiment, hatchlings exposed to the magnetic field of northern Portugal swam southward despite having no prior ocean experience.',
          options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'TRUE',
          evidenceId: 'rv88-5-p2',
          evidenceQuote: 'Even though the hatchlings had never left the laboratory, exposing them to the magnetic signature of northern Portugal caused them to swim southward',
          explain: 'Đoạn B khớp chính xác: rùa con chưa từng rời phòng thí nghiệm nhưng tự bơi về hướng nam khi gặp từ trường bắc Bồ Đào Nha → TRUE.'
        },
        {
          id: 'rv88-5-q12', type: 'True / False / Not Given', inputType: 'radio',
          text: '12. [TFNG] Magnetic field lines dip vertically at the equator and lie horizontally near the Earth’s poles.',
          options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'FALSE',
          evidenceId: 'rv88-5-p3',
          evidenceQuote: 'ranging from horizontal at the equator to vertical near the poles',
          explain: 'Đoạn C nêu ngược lại: đường sức từ nằm NGANG ở xích đạo và THẲNG ĐỨNG gần hai cực → FALSE.'
        },
        {
          id: 'rv88-5-q13', type: 'True / False / Not Given', inputType: 'radio',
          text: '13. [TFNG] Male loggerhead turtles rely more heavily on estuary chemical cues than female turtles do.',
          options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'NOT GIVEN',
          evidenceId: 'rv88-5-p5',
          evidenceQuote: 'turtles switch to local sensory signals: they sample dissolved chemical plumes washing off coastal estuaries',
          explain: 'Bài không hề so sánh mức độ phụ thuộc tín hiệu hóa học giữa rùa đực và rùa cái → NOT GIVEN.'
        },
        {
          id: 'rv88-5-q14', type: 'True / False / Not Given', inputType: 'radio',
          text: '14. [TFNG] Burying offshore power cables at least one metre beneath the seabed helps reduce magnetic interference for migrating turtles.',
          options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'TRUE',
          evidenceId: 'rv88-5-p6',
          evidenceQuote: 'burying subsea cables at least one metre beneath the seabed and replacing bright white coastal lamps with shielded amber wavelengths dramatically reduces interference',
          explain: 'Đoạn F xác nhận chôn cáp ngầm sâu ít nhất 1 mét dưới đáy biển làm giảm đáng kể nhiễu từ → TRUE.'
        }
      ]
    },

    // =========================================================================
    // BÀI 6 (r-v88-6): Ngôn ngữ học & Nhận thức
    // Trọng tâm: Matching Sentence Endings (5) + Multiple Choice (Choose TWO) (4) + Summary (Word Bank) (4) = 13 câu
    // =========================================================================
    {
      id: 'r-v88-6',
      bandTier: 'advanced', minutes: 20,
      level: 'Band 7.0–8.5 (Academic • Gói 3 • Bài 6)',
      category: 'Linguistics & Cognitive Psychology',
      title: '[7.0–8.5] Does the Language You Speak Reshape How You See the World?',
      paragraphs: [
        {
          id: 'rv88-6-p1',
          text: 'Paragraph A. In the mid-twentieth century, linguist Benjamin Lee Whorf proposed a bold hypothesis: that the grammar and vocabulary of a person’s native tongue do not merely express preexisting thoughts, but actively constrain what thoughts are possible. For decades, mainstream cognitive scientists rejected this "strong" version of linguistic relativity, pointing out that speakers of languages lacking a dedicated word for a concept can still grasp it through explanation and translation. By the 1990s, however, a new generation of experimental psychologists revived a subtler "neo-Whorfian" question—not whether language imprisons thought, but whether habitual linguistic distinctions bias what our brains routinely notice and remember. Rather than relying on anecdotal comparisons of isolated vocabulary lists—such as the widely debunked claim about dozens of Inuit words for snow—contemporary researchers began designing controlled reaction-time tests, eye-tracking studies, and cross-linguistic memory tasks capable of measuring subtle processing differences under laboratory conditions.'
        },
        {
          id: 'rv88-6-p2',
          text: 'Paragraph B. Colour perception offered one of the clearest laboratories for testing this subtler claim. Unlike English, which groups light and dark shades under the single label "blue," Russian mandates an obligatory lexical split between goluboy (light blue) and siniy (dark blue). In timed visual discrimination tasks run by Lera Boroditsky and colleagues at Stanford University, Russian speakers distinguished between a light-blue and a dark-blue square measurably faster than English speakers—specifically when the two squares crossed the linguistic boundary between goluboy and siniy. Crucially, when participants were asked to repeat random digits aloud during the task—occupying their verbal working memory—the Russian speed advantage vanished.'
        },
        {
          id: 'rv88-6-p3',
          text: 'Paragraph C. Spatial grammar reveals even deeper habitual effects. Most European languages rely predominantly on egocentric coordinates ("left," "right," "in front of"), anchored to the speaker’s own body. By contrast, speakers of Guugu Yimithirr, an Indigenous Australian language of northern Queensland, describe almost every spatial relation using absolute cardinal directions ("north of your foot," "move the cup slightly east"). Because they cannot construct an ordinary sentence without knowing which way is north, Guugu Yimithirr speakers maintain an extraordinary internal compass even inside windowless rooms or unfamiliar landscapes—a cognitive skill trained continuously from early childhood.'
        },
        {
          id: 'rv88-6-p4',
          text: 'Paragraph D. Grammatical framing also nudges how eyewitnesses recall accidental events. In English, people frequently describe unintentional mishaps using transitive agentive clauses ("John broke the vase"), whereas Spanish and Japanese speakers are far more likely to use non-agentive constructions ("The vase broke itself") when an action is clearly accidental. Memory experiments showed that while speakers of all three languages remembered intentional actors equally well, English speakers recalled the identity of the person who caused an accident significantly more accurately than Spanish or Japanese speakers, who instead paid closer attention to whether the act had been deliberate. Follow-up eye-tracking experiments confirmed that these divergences begin while events are still unfolding: English speakers fixated slightly longer on the person holding an object moments before a mishap, whereas Spanish speakers distributed their gaze more evenly across the falling object and the surrounding scene.'
        },
        {
          id: 'rv88-6-p5',
          text: 'Paragraph E. Still, sceptics such as cognitive scientist Steven Pinker caution against exaggerating these findings into sweeping cultural determinism. Many observed differences are measured in tens of milliseconds or modest shifts in eyewitness recall, disappearing whenever verbal channels are busy or when people are explicitly instructed to look for alternative details. Moreover, bilingual speakers tested in both of their languages often shift subtly between cognitive patterns depending on which tongue they are currently using, proving that human minds remain flexible rather than permanently locked into a single linguistic mould. Furthermore, developmental studies show that infants across all cultures perceive basic colour categories and physical causation in remarkably similar ways before they acquire fluent speech, confirming that core human perception rests on shared biological foundations rather than purely verbal invention.'
        },
        {
          id: 'rv88-6-p6',
          text: 'Paragraph F. Taken together, contemporary psycholinguistics points toward a balanced synthesis. Language does not dictate what humans are capable of conceiving, nor does it trap speakers in incompatible realities. Instead, as linguist Roman Jakobson famously observed, languages differ less in what they CAN convey than in what they MUST convey. By obliging speakers to attend relentlessly to blue shades, compass bearings, or human agency every time they open their mouths, each language quietly trains distinct habits of attention.'
        }
      ],
      questions: [
        {
          id: 'rv88-6-q1', type: 'Matching Sentence Endings', inputType: 'select',
          text: '1. [Matching Sentence Endings] Mainstream cognitive scientists initially rejected Whorf’s strong hypothesis because...',
          options: [
            'A. ...people can still understand ideas even when their language lacks a single dedicated word for them.',
            'B. ...Russian speakers failed to distinguish light blue from dark blue in laboratory trials.',
            'C. ...every European language already uses absolute cardinal directions for space.',
            'D. ...bilingual individuals permanently lose the ability to switch mental habits.',
            'E. ...eyewitnesses never remember who caused an intentional event.'
          ],
          answer: 'A. ...people can still understand ideas even when their language lacks a single dedicated word for them.',
          evidenceId: 'rv88-6-p1',
          evidenceQuote: 'speakers of languages lacking a dedicated word for a concept can still grasp it through explanation and translation',
          explain: 'Đoạn A: giới khoa học nhận thức bác bỏ giả thuyết Whorf cực đoan vì người nói vẫn hiểu được khái niệm qua giải thích và dịch thuật → A.'
        },
        {
          id: 'rv88-6-q2', type: 'Matching Sentence Endings', inputType: 'select',
          text: '2. [Matching Sentence Endings] In Boroditsky’s Stanford experiment, Russian speakers lost their speed advantage over English speakers when...',
          options: [
            'A. ...both squares fell clearly inside the light-blue category.',
            'B. ...participants were kept busy repeating random numbers aloud during the test.',
            'C. ...the laboratory lighting was dimmed to simulate windowless rooms.',
            'D. ...Spanish and Japanese speakers joined the colour-matching group.',
            'E. ...researchers removed the linguistic boundary between green and blue.'
          ],
          answer: 'B. ...participants were kept busy repeating random numbers aloud during the test.',
          evidenceId: 'rv88-6-p2',
          evidenceQuote: 'when participants were asked to repeat random digits aloud during the task—occupying their verbal working memory—the Russian speed advantage vanished',
          explain: 'Đoạn B: khi người tham gia phải đọc lặp các chữ số ngẫu nhiên (chiếm trí nhớ làm việc ngôn ngữ), lợi thế tốc độ của người Nga biến mất → B.'
        },
        {
          id: 'rv88-6-q3', type: 'Matching Sentence Endings', inputType: 'select',
          text: '3. [Matching Sentence Endings] Speakers of Guugu Yimithirr develop a remarkable internal compass largely because...',
          options: [
            'A. ...their region of northern Queensland lacks distinguishable visual landmarks.',
            'B. ...everyday grammar requires them to track cardinal directions continuously from childhood.',
            'C. ...they memorize maps of unfamiliar windowless rooms before travelling.',
            'D. ...their vocabulary contains separate obligatory words for light and dark blue.',
            'E. ...they never use egocentric pronouns such as "I" or "you."'
          ],
          answer: 'B. ...everyday grammar requires them to track cardinal directions continuously from childhood.',
          evidenceId: 'rv88-6-p3',
          evidenceQuote: 'Because they cannot construct an ordinary sentence without knowing which way is north, Guugu Yimithirr speakers maintain an extraordinary internal compass even inside windowless rooms or unfamiliar landscapes—a cognitive skill trained continuously from early childhood',
          explain: 'Đoạn C: họ không thể đặt câu thông thường nếu không biết hướng bắc ở đâu, nên kỹ năng định hướng được rèn liên tục từ nhỏ → B.'
        },
        {
          id: 'rv88-6-q4', type: 'Matching Sentence Endings', inputType: 'select',
          text: '4. [Matching Sentence Endings] In eyewitness memory trials involving accidental mishaps, English speakers differed from Spanish and Japanese speakers by...',
          options: [
            'A. ...forgetting who performed deliberate actions more rapidly.',
            'B. ...remembering the identity of the accidental agent more accurately.',
            'C. ...refusing to use transitive verbs when describing broken objects.',
            'D. ...focusing exclusively on whether the event had been intentional.',
            'E. ...performing identically across both intentional and accidental scenes.'
          ],
          answer: 'B. ...remembering the identity of the accidental agent more accurately.',
          evidenceId: 'rv88-6-p4',
          evidenceQuote: 'English speakers recalled the identity of the person who caused an accident significantly more accurately than Spanish or Japanese speakers',
          explain: 'Đoạn D: người nói tiếng Anh nhớ chính xác hơn hẳn danh tính người gây ra tai nạn vô ý → B.'
        },
        {
          id: 'rv88-6-q5', type: 'Matching Sentence Endings', inputType: 'select',
          text: '5. [Matching Sentence Endings] Studies of bilingual speakers undermine rigid linguistic determinism by showing that...',
          options: [
            'A. ...only monolingual adults exhibit measurable millisecond shifts in colour tasks.',
            'B. ...human cognition stays adaptable and can shift patterns depending on the language currently spoken.',
            'C. ...Roman Jakobson’s observation applies solely to European languages.',
            'D. ...learning a second language erases early-childhood spatial orientation.',
            'E. ...cultural norms play no role in how eyewitnesses describe accidents.'
          ],
          answer: 'B. ...human cognition stays adaptable and can shift patterns depending on the language currently spoken.',
          evidenceId: 'rv88-6-p5',
          evidenceQuote: 'bilingual speakers tested in both of their languages often shift subtly between cognitive patterns depending on which tongue they are currently using, proving that human minds remain flexible',
          explain: 'Đoạn E: người song ngữ dịch chuyển tinh tế giữa các khuôn mẫu nhận thức tùy theo ngôn ngữ đang dùng, chứng minh trí não rất linh hoạt → B.'
        },
        {
          id: 'rv88-6-q6', type: 'Multiple Choice (Choose TWO)', inputType: 'checkbox', maxSelect: 2,
          text: '6. [MCQ — Chọn ĐÚNG 2 ĐÁP ÁN] Which TWO points describe the "neo-Whorfian" approach revived in the 1990s (Paragraph A)?',
          options: [
            'A. It asks whether routine language distinctions shape what people habitually notice.',
            'B. It argues that translation between unrelated languages is impossible.',
            'C. It investigates how language biases everyday memory patterns.',
            'D. It claims grammar completely imprisons human imagination.',
            'E. It rejects all laboratory experiments in favour of historical texts.'
          ],
          answer: [
            'A. It asks whether routine language distinctions shape what people habitually notice.',
            'C. It investigates how language biases everyday memory patterns.'
          ],
          evidenceId: 'rv88-6-p1',
          evidenceQuote: 'not whether language imprisons thought, but whether habitual linguistic distinctions bias what our brains routinely notice and remember',
          explain: 'Đoạn A: hướng "neo-Whorfian" đặt câu hỏi liệu các phân biệt ngôn ngữ quen thuộc có định hướng những gì não thường xuyên chú ý (A) và ghi nhớ (C).'
        },
        {
          id: 'rv88-6-q7', type: 'Multiple Choice (Choose TWO)', inputType: 'checkbox', maxSelect: 2,
          text: '7. [MCQ — Chọn ĐÚNG 2 ĐÁP ÁN] According to Paragraph E, which TWO reasons lead sceptics like Steven Pinker to urge caution about neo-Whorfian effects?',
          options: [
            'A. Many measured differences are small, such as tens of milliseconds.',
            'B. The effects vanish when verbal channels are occupied or people are told what else to look for.',
            'C. Russian colour trials were never replicated with English speakers.',
            'D. Spanish speakers cannot express intentional actions grammatically.',
            'E. Bilinguals refuse to participate in eyewitness memory studies.'
          ],
          answer: [
            'A. Many measured differences are small, such as tens of milliseconds.',
            'B. The effects vanish when verbal channels are occupied or people are told what else to look for.'
          ],
          evidenceId: 'rv88-6-p5',
          evidenceQuote: 'measured in tens of milliseconds or modest shifts in eyewitness recall, disappearing whenever verbal channels are busy or when people are explicitly instructed to look for alternative details',
          explain: 'Đoạn E nêu 2 lý do thận trọng: chênh lệch rất nhỏ (vài chục mili-giây, A) và biến mất khi kênh ngôn ngữ bận hoặc có chỉ dẫn chú ý chi tiết khác (B).'
        },
        {
          id: 'rv88-6-q8', type: 'Multiple Choice (Choose TWO)', inputType: 'checkbox', maxSelect: 2,
          text: '8. [MCQ — Chọn ĐÚNG 2 ĐÁP ÁN] Which TWO statements reflect the balanced conclusion in Paragraph F?',
          options: [
            'A. Languages lock speakers into mutually incompatible mental realities.',
            'B. Languages differ more in what details they oblige speakers to express than in what they are capable of expressing.',
            'C. Habitual grammatical requirements gradually cultivate particular habits of attention.',
            'D. Visual colour perception is unaffected by verbal working memory.',
            'E. Only spatial grammar has been verified by experimental psychology.'
          ],
          answer: [
            'B. Languages differ more in what details they oblige speakers to express than in what they are capable of expressing.',
            'C. Habitual grammatical requirements gradually cultivate particular habits of attention.'
          ],
          evidenceId: 'rv88-6-p6',
          evidenceQuote: 'languages differ less in what they CAN convey than in what they MUST convey. By obliging speakers to attend relentlessly to blue shades, compass bearings, or human agency every time they open their mouths, each language quietly trains distinct habits of attention',
          explain: 'Đoạn F đúc kết: ngôn ngữ khác nhau chủ yếu ở điều chúng BẮT BUỘC phải diễn đạt (B) và từ đó âm thầm rèn các thói quen chú ý khác nhau (C).'
        },
        {
          id: 'rv88-6-q9', type: 'Multiple Choice (Choose TWO)', inputType: 'checkbox', maxSelect: 2,
          text: '9. [MCQ — Chọn ĐÚNG 2 ĐÁP ÁN] Which TWO facts about eyewitness memory in Paragraph D are explicitly reported?',
          options: [
            'A. Speakers of English, Spanish, and Japanese remembered intentional actors equally well.',
            'B. Spanish and Japanese speakers commonly use non-agentive phrasing for clear accidents.',
            'C. English speakers could not distinguish accidental from deliberate acts.',
            'D. Japanese speakers remembered accidental actors better than English speakers.',
            'E. Transitive verbs are forbidden in Spanish eyewitness testimonies.'
          ],
          answer: [
            'A. Speakers of English, Spanish, and Japanese remembered intentional actors equally well.',
            'B. Spanish and Japanese speakers commonly use non-agentive phrasing for clear accidents.'
          ],
          evidenceId: 'rv88-6-p4',
          evidenceQuote: 'Spanish and Japanese speakers are far more likely to use non-agentive constructions ("The vase broke itself") when an action is clearly accidental. Memory experiments showed that while speakers of all three languages remembered intentional actors equally well',
          explain: 'Đoạn D xác nhận cả 3 nhóm nhớ người hành động cố ý ngang nhau (A) và người nói tiếng Tây Ban Nha/Nhật hay dùng cấu trúc không nêu chủ thể khi vô ý (B).'
        },
        {
          id: 'rv88-6-q10', type: 'Summary Completion (Word Bank)', inputType: 'wordbank',
          wordBank: ['A. egocentric', 'B. obligatory', 'C. transitive', 'D. incompatible', 'E. cardinal', 'F. deliberate', 'G. attention'],
          options: ['A. egocentric', 'B. obligatory', 'C. transitive', 'D. incompatible', 'E. cardinal', 'F. deliberate', 'G. attention'],
          text: '10. [Word Bank] Unlike English, Russian enforces an ________ distinction between light blue (goluboy) and dark blue (siniy).',
          answer: 'B. obligatory', evidenceId: 'rv88-6-p2',
          evidenceQuote: 'Russian mandates an obligatory lexical split between goluboy (light blue) and siniy (dark blue)',
          explain: 'Đoạn B: tiếng Nga bắt buộc phân tách từ vựng ("obligatory lexical split") giữa xanh nhạt và xanh đậm → B.'
        },
        {
          id: 'rv88-6-q11', type: 'Summary Completion (Word Bank)', inputType: 'wordbank',
          wordBank: ['A. egocentric', 'B. obligatory', 'C. transitive', 'D. incompatible', 'E. cardinal', 'F. deliberate', 'G. attention'],
          options: ['A. egocentric', 'B. obligatory', 'C. transitive', 'D. incompatible', 'E. cardinal', 'F. deliberate', 'G. attention'],
          text: '11. [Word Bank] Most European languages anchor spatial relations using ________ terms like "left" and "right."',
          answer: 'A. egocentric', evidenceId: 'rv88-6-p3',
          evidenceQuote: 'Most European languages rely predominantly on egocentric coordinates ("left," "right," "in front of")',
          explain: 'Đoạn C: phần lớn ngôn ngữ châu Âu dùng hệ tọa độ lấy bản thân làm gốc ("egocentric coordinates") → A.'
        },
        {
          id: 'rv88-6-q12', type: 'Summary Completion (Word Bank)', inputType: 'wordbank',
          wordBank: ['A. egocentric', 'B. obligatory', 'C. transitive', 'D. incompatible', 'E. cardinal', 'F. deliberate', 'G. attention'],
          options: ['A. egocentric', 'B. obligatory', 'C. transitive', 'D. incompatible', 'E. cardinal', 'F. deliberate', 'G. attention'],
          text: '12. [Word Bank] Guugu Yimithirr instead expresses everyday locations through absolute ________ directions such as north and east.',
          answer: 'E. cardinal', evidenceId: 'rv88-6-p3',
          evidenceQuote: 'describe almost every spatial relation using absolute cardinal directions ("north of your foot," "move the cup slightly east")',
          explain: 'Đoạn C: tiếng Guugu Yimithirr dùng phương hướng tuyệt đối theo la bàn ("cardinal directions") → E.'
        },
        {
          id: 'rv88-6-q13', type: 'Summary Completion (Word Bank)', inputType: 'wordbank',
          wordBank: ['A. egocentric', 'B. obligatory', 'C. transitive', 'D. incompatible', 'E. cardinal', 'F. deliberate', 'G. attention'],
          options: ['A. egocentric', 'B. obligatory', 'C. transitive', 'D. incompatible', 'E. cardinal', 'F. deliberate', 'G. attention'],
          text: '13. [Word Bank] Rather than trapping speakers in separate realities, each language gradually trains distinct habits of ________.',
          answer: 'G. attention', evidenceId: 'rv88-6-p6',
          evidenceQuote: 'each language quietly trains distinct habits of attention',
          explain: 'Đoạn F: mỗi ngôn ngữ âm thầm rèn luyện những thói quen chú ý ("habits of attention") khác nhau → G.'
        }
      ]
    }
  ];

  const ALL_V88_READINGS = (window.__READING_V88_PART1__ || []).concat(READING_V88_PART2);
  window.READING_V88_EXTRA = ALL_V88_READINGS;

  // Nạp đồng bộ vào __INLINE_SKILL_DATA__.reading() trước khi legacy-runtime.js tiêu thụ
  if (window.__INLINE_SKILL_DATA__ && typeof window.__INLINE_SKILL_DATA__.reading === 'function') {
    const origReading = window.__INLINE_SKILL_DATA__.reading;
    window.__INLINE_SKILL_DATA__.reading = function () {
      const res = origReading.apply(this, arguments);
      if (res && Array.isArray(res.READING_PASSAGES)) {
        const existing = new Set(res.READING_PASSAGES.map(p => p && p.id));
        ALL_V88_READINGS.forEach(p => { if (!existing.has(p.id)) res.READING_PASSAGES.push(p); });
      }
      return res;
    };
  }
})();
