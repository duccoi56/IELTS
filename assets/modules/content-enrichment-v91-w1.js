/* ==================== V91 GÓI 3A: 4 ĐỀ WRITING TASK 1 THỦ CÔNG (2 BAR CHART • 2 DATA TABLE) ==================== */
/* Lấp đầy 2 dạng đề mỏng nhất trong Writing Studio (Bar Chart 2→4, Data Table 2→4 → tổng 23 đề Task 1).
 * 100% số liệu khớp tuyệt đối biểu đồ/bảng, bài mẫu Band 8.0+ (175–205 từ), kèm hộp đối chiếu Band 6.5 vs Band 8.0. */
(function () {
  if (window.__CONTENT_ENRICHMENT_V91_W1__) return;
  window.__CONTENT_ENRICHMENT_V91_W1__ = true;

  const WRITING_T1_V91_EXTRA = [
    {
      id: 'wt1-v91-bar1',
      task: 1,
      minWords: 150,
      minutes: 20,
      type: 'Task 1 • Bar Chart (Digital News Consumption by Age Group)',
      prompt: 'The bar chart below compares the primary sources of daily news used by four age groups (18–29, 30–44, 45–59, and 60+) in 2025. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.',
      chartTitle: 'Primary Source of Daily News by Age Group (%, 2025)',
      visualType: 'bar',
      chartData: {
        labels: ['18–29', '30–44', '45–59', '60+'],
        datasets: [
          {
            label: 'Social Media & Apps (%)',
            data: [62, 41, 22, 9],
            backgroundColor: '#4f46e5'
          },
          {
            label: 'Online News Sites (%)',
            data: [27, 38, 34, 23],
            backgroundColor: '#0ea5e9'
          },
          {
            label: 'TV & Print (%)',
            data: [11, 21, 44, 68],
            backgroundColor: '#94a3b8'
          }
        ]
      },
      vocabChips: [
        'clear generational divide',
        'nearly seven times higher',
        'steady inverse pattern',
        'peaked among the 30–44 cohort'
      ],
      outline: [
        '<strong>Introduction:</strong> Paraphrase biểu đồ so sánh nguồn tin tức hằng ngày chính của 4 nhóm tuổi năm 2025.',
        '<strong>Overview:</strong> Phân hóa thế hệ rõ nét: nhóm trẻ phụ thuộc Social Media &amp; Apps, nhóm lớn tuổi trung thành với TV &amp; Print, còn Online News Sites duy trì mức trung bình ở mọi nhóm.',
        '<strong>Body 1 (Tương phản hai cực — Social Media vs. TV &amp; Print):</strong> Social Media giảm dốc từ 62% (18–29) xuống 9% (60+); ngược lại TV &amp; Print tăng vọt từ 11% lên 68%.',
        '<strong>Body 2 (Nhóm trung gian — Online News Sites &amp; điểm chuyển giao):</strong> Online News Sites dao động hẹp 23%–38% (đỉnh 38% ở nhóm 30–44); nhóm 45–59 là ngưỡng TV &amp; Print vượt lên dẫn đầu (44%).'
      ],
      modelHtml:
        '<p>The bar chart illustrates the main channels through which four age brackets accessed daily news in 2025, categorized into social media and apps, dedicated online news websites, and traditional television or print media.</p>' +
        '<p><span class="hl-overview">Overall, news consumption reveals a clear generational divide: reliance on social media declines sharply with age, whereas preference for television and print rises steeply in the opposite direction. By contrast, online news websites attract a relatively steady share across all four demographics.</span></p>' +
        '<p>Looking at the two contrasting extremes, social media platforms dominated among young adults aged 18 to 29 at 62%—<span class="hl-colloc">nearly seven times higher</span> than the 9% recorded for citizens aged 60 and over. Reliance on social feeds dropped consistently across each older bracket, falling to 41% among 30-to-44-year-olds and 22% among those aged 45 to 59. <span class="hl-grammar">Following a <span class="hl-colloc">steady inverse pattern</span>, traditional television and print media rose more than sixfold from just 11% in the youngest group to a commanding 68% among seniors</span>, overtaking all digital options once readers reached the 45–59 bracket (44%).</p>' +
        '<p>Dedicated online news websites displayed far narrower variation across generations. Usage <span class="hl-colloc">peaked among the 30–44 cohort</span> at 38%, followed closely by 45-to-59-year-olds at 34%, while remaining a secondary choice for both the youngest (27%) and oldest (23%) respondents.</p>' +
        '<div class="v90-bcomp-note"><strong>⚖️ Đối chiếu nhanh Band 6.5 vs Band 8.0:</strong> Band 6.5 hay mô tả lần lượt từng cột tuổi (18–29 có 3 số, 30–44 có 3 số…) khiến bài dài dòng và lặp cấu trúc. Band 8.0 gom theo <strong>quy luật tương phản</strong> (Social Media giảm dốc vs. TV &amp; Print tăng vọt ở Body 1) và tách <strong>kênh ổn định</strong> (Online News Sites ở Body 2), kết hợp phép so sánh bội số (<em>nearly seven times higher</em>, <em>more than sixfold</em>).</div>'
    },
    {
      id: 'wt1-v91-bar2',
      task: 1,
      minWords: 150,
      minutes: 20,
      type: 'Task 1 • Bar Chart (Municipal Waste Recycling Rates 2015 vs. 2025)',
      prompt: 'The bar chart compares the percentage of municipal waste recycled in five countries (Germany, South Korea, Australia, the United Kingdom, and Brazil) in 2015 and 2025. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.',
      chartTitle: 'Municipal Waste Recycled by Country (%, 2015 vs. 2025)',
      visualType: 'bar',
      chartData: {
        labels: ['Germany', 'South Korea', 'Australia', 'United Kingdom', 'Brazil'],
        datasets: [
          {
            label: '2015 (%)',
            data: [66, 59, 41, 44, 14],
            backgroundColor: '#94a3b8'
          },
          {
            label: '2025 (%)',
            data: [71, 68, 54, 52, 29],
            backgroundColor: '#10b981'
          }
        ]
      },
      vocabChips: [
        'across-the-board improvement',
        'retained the top position',
        'narrowed the gap',
        'more than doubled'
      ],
      outline: [
        '<strong>Introduction:</strong> Paraphrase biểu đồ so sánh tỷ lệ tái chế rác thải đô thị của 5 quốc gia năm 2015 và 2025.',
        '<strong>Overview:</strong> Cả 5 nước đều cải thiện tỷ lệ tái chế; Đức và Hàn Quốc dẫn đầu ở cả hai mốc, Úc vượt Anh, còn Brazil tăng mạnh nhất nhưng vẫn đứng cuối.',
        '<strong>Body 1 (Nhóm dẫn đầu — Germany &amp; South Korea):</strong> Đức giữ ngôi đầu (66% → 71%, +5 điểm %), nhưng Hàn Quốc thu hẹp khoảng cách rõ rệt (59% → 68%, +9 điểm %).',
        '<strong>Body 2 (Nhóm giữa &amp; nhóm tăng tốc — Australia, UK, Brazil):</strong> Úc tăng 13 điểm % (41% → 54%) vượt qua Anh (44% → 52%); Brazil tăng hơn gấp đôi (14% → 29%) nhưng vẫn thấp hơn nhiều so với phần còn lại.'
      ],
      modelHtml:
        '<p>The bar chart compares the proportion of municipal waste that was recycled across five countries—Germany, South Korea, Australia, the United Kingdom, and Brazil—in 2015 and 2025.</p>' +
        '<p><span class="hl-overview">Overall, all five nations recorded an across-the-board improvement in recycling performance over the decade. Germany and South Korea remained the clear frontrunners throughout, Australia overtook the United Kingdom in third place, and Brazil achieved the steepest relative growth despite remaining well behind.</span></p>' +
        '<p>At the top of the rankings, Germany <span class="hl-colloc">retained the top position</span> in both years, edging up by five percentage points from 66% in 2015 to 71% in 2025. South Korea, however, <span class="hl-colloc">narrowed the gap</span> noticeably: its recycling rate climbed by nine percentage points from 59% to 68%, finishing only three percentage points behind Germany by the end of the period.</p>' +
        '<p>Among the mid-tier countries, a notable shift in order occurred. <span class="hl-grammar">Having trailed the United Kingdom by three percentage points in 2015 (41% versus 44%), Australia advanced strongly to 54% in 2025</span>, edging past the UK’s more modest rise to 52%. Meanwhile, Brazil’s recycling rate <span class="hl-colloc">more than doubled</span>—jumping by 15 percentage points from 14% to 29%—yet still stood more than twenty percentage points below the fourth-placed United Kingdom.</p>' +
        '<div class="v90-bcomp-note"><strong>⚖️ Đối chiếu nhanh Band 6.5 vs Band 8.0:</strong> Band 6.5 dễ viết nhầm "increased by 5%" thay vì <strong>percentage points</strong> khi trừ hai số liệu phần trăm. Band 8.0 phân biệt rạch ròi <em>percentage points</em> (độ chênh tuyệt đối) với <em>more than doubled</em> (tốc độ tăng tương đối) và nhấn mạnh cú <strong>vượt mặt</strong> giữa Australia và UK.</div>'
    },
    {
      id: 'wt1-v91-tab1',
      task: 1,
      minWords: 150,
      minutes: 20,
      type: 'Task 1 • Data Table (High-Speed Rail Networks in Five Countries)',
      prompt: 'The table below compares key operational indicators of high-speed rail networks in five countries (China, Spain, Japan, France, and Germany) in 2025. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.',
      chartTitle: 'High-Speed Rail Network Indicators Across Five Countries (2025)',
      visualType: 'table',
      tableHeaders: ['Country', 'Operational Length (km)', 'Annual Passengers (M)', 'Max Speed (km/h)'],
      tableRows: [
        ['China', '45,000', '2,900', '350'],
        ['Spain', '3,970', '34', '310'],
        ['Japan', '3,140', '385', '320'],
        ['France', '2,735', '128', '320'],
        ['Germany', '1,630', '104', '300']
      ],
      vocabChips: [
        'dwarfed the other four combined',
        'striking mismatch',
        'more than eleven times as many',
        'narrowest variation'
      ],
      outline: [
        '<strong>Introduction:</strong> Paraphrase bảng so sánh chiều dài mạng lưới, lượng hành khách hằng năm và tốc độ tối đa của đường sắt cao tốc tại 5 nước năm 2025.',
        '<strong>Overview:</strong> Trung Quốc vượt trội tuyệt đối ở cả 3 chỉ số; đáng chú ý ở 4 nước còn lại là sự lệch pha giữa chiều dài và lượng khách (Tây Ban Nha dài thứ hai nhưng ít khách nhất, còn Nhật Bản đông khách thứ hai).',
        '<strong>Body 1 (Vị thế áp đảo của Trung Quốc &amp; chỉ số tốc độ):</strong> Trung Quốc sở hữu 45.000 km đường ray, 2,9 tỷ lượt khách/năm và vận tốc cao nhất 350 km/h; ngược lại tốc độ tối đa ở 4 nước kia khá sát nhau (300–320 km/h).',
        '<strong>Body 2 (Tương phản Tây Ban Nha vs. Nhật Bản &amp; nhóm Pháp – Đức):</strong> Tây Ban Nha dài 3.970 km nhưng chỉ đón 34 triệu khách, kém Nhật Bản hơn 11 lần (385 triệu khách trên 3.140 km); Pháp (2.735 km; 128M) và Đức (1.630 km; 104M) giữ mức trung bình.'
      ],
      modelHtml:
        '<p>The table presents three operational metrics—total track length, annual passenger volume, and maximum operating speed—for high-speed rail systems in China, Spain, Japan, France, and Germany in 2025.</p>' +
        '<p><span class="hl-overview">Overall, China led every category by an overwhelming margin, operating a larger and busier network than the other four countries combined. Among the remaining nations, track length did not correspond directly to ridership, whereas maximum train speeds fell within a relatively narrow range.</span></p>' +
        '<p>China’s 45,000-kilometer system <span class="hl-colloc">dwarfed the other four combined</span> (11,475 km) and carried 2,900 million passengers per year at a top speed of 350 km/h. In contrast, maximum speeds showed the <span class="hl-colloc">narrowest variation</span> across the other countries, clustering tightly between 300 km/h in Germany and 320 km/h in both Japan and France, with Spain sitting just behind at 310 km/h.</p>' +
        '<p>Outside China, a <span class="hl-colloc">striking mismatch</span> emerged between network size and passenger demand. <span class="hl-grammar">Although Spain possessed the second-longest network at 3,970 km, it recorded the lowest ridership at just 34 million trips annually</span>—less than a tenth of Japan’s 385 million passengers on a shorter 3,140 km system. France (2,735 km) and Germany (1,630 km) operated the smallest networks yet carried substantial annual volumes of 128 million and 104 million riders respectively.</p>' +
        '<div class="v90-bcomp-note"><strong>⚖️ Đối chiếu nhanh Band 6.5 vs Band 8.0:</strong> Band 6.5 thường đọc từng hàng bảng (China..., Spain..., Japan...) như danh sách khô cứng. Band 8.0 tự cộng nhanh tổng 4 nước còn lại (11.475 km) để làm bật độ áp đảo của China và chỉ ra <strong>nghịch lý chiều dài – lượng khách</strong> giữa Spain (3.970 km / 34M) và Japan (3.140 km / 385M).</div>'
    },
    {
      id: 'wt1-v91-tab2',
      task: 1,
      minWords: 150,
      minutes: 20,
      type: 'Task 1 • Data Table (University Library Spending 2015 vs. 2025)',
      prompt: 'The table below shows how a university library allocated its annual budget (in thousands of dollars) across four spending categories in 2015 and 2025, along with the percentage change. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.',
      chartTitle: 'Annual University Library Budget Allocation ($ Thousands, 2015 vs. 2025)',
      visualType: 'table',
      tableHeaders: ['Category', '2015 ($K)', '2025 ($K)', 'Change (%)'],
      tableRows: [
        ['Digital Databases & E-Books', '420', '945', '+125%'],
        ['Printed Books & Journals', '680', '340', '-50%'],
        ['Staff Salaries', '520', '598', '+15%'],
        ['Study Spaces & IT Equipment', '180', '360', '+100%'],
        ['Total Budget', '1,800', '2,243', '+24.6%']
      ],
      vocabChips: [
        'decisive pivot toward digital',
        'cut precisely in half',
        'remained the smallest item',
        'modest upward adjustment'
      ],
      outline: [
        '<strong>Introduction:</strong> Paraphrase bảng phân bổ ngân sách hằng năm của một thư viện đại học theo 4 hạng mục năm 2015 và 2025.',
        '<strong>Overview:</strong> Tổng ngân sách tăng gần 25%; điểm nổi bật là sự đảo chiều mạnh mẽ từ sách in (giảm một nửa) sang cơ sở dữ liệu số (tăng hơn gấp đôi và lên số 1).',
        '<strong>Body 1 (Hai hạng mục biến động trái chiều nhất):</strong> Digital Databases &amp; E-Books vọt +125% từ $420K lên $945K (chiếm hơn 42% tổng chi 2025); ngược lại Printed Books &amp; Journals giảm đúng 50% từ $680K xuống $340K.',
        '<strong>Body 2 (Hai hạng mục tăng trưởng khác &amp; tổng ngân sách):</strong> Study Spaces &amp; IT tăng gấp đôi (+100%, $180K → $360K), vượt cả sách in; Staff Salaries tăng nhẹ +15% ($520K → $598K), nâng tổng ngân sách từ $1,800K lên $2,243K (+24.6%).'
      ],
      modelHtml:
        '<p>The table details a university library’s annual expenditure across four budget categories in 2015 and 2025, measured in thousands of dollars, together with the percentage change over the ten-year period.</p>' +
        '<p><span class="hl-overview">Overall, total funding rose by nearly a quarter from $1,800,000 to $2,243,000. Spending underwent a decisive pivot toward digital resources and modern facilities, while outlays on physical print materials fell sharply, marking the sole category to contract.</span></p>' +
        '<p>The most dramatic realignment occurred between digital and printed collections. Expenditure on digital databases and e-books surged by 125% from $420,000 in 2015 to $945,000 in 2025, overtaking print to become the largest single item at over two-fifths of the entire budget. <span class="hl-grammar">Conversely, funding for printed books and journals was <span class="hl-colloc">cut precisely in half</span>, dropping from the top allocation of $680,000 to $340,000</span>—the smallest figure in 2025.</p>' +
        '<p>The remaining two categories also expanded, albeit at very different rates. Investment in study spaces and IT equipment doubled (+100%) from $180,000 to $360,000, edging ahead of printed collections by the end of the decade. Meanwhile, staff salaries experienced only a <span class="hl-colloc">modest upward adjustment</span> of 15%, rising from $520,000 to $598,000 while retaining second place throughout.</p>' +
        '<div class="v90-bcomp-note"><strong>⚖️ Đối chiếu nhanh Band 6.5 vs Band 8.0:</strong> Band 6.5 thường chỉ chép lại cột Change (%) mà bỏ quên sự <strong>đảo vị trí thứ hạng</strong>. Band 8.0 nhấn mạnh Printed Books rơi từ <strong>vị trí số 1 xuống thấp nhất bảng</strong> ($680K → $340K), bị cả Study Spaces &amp; IT ($360K) vượt qua, đồng thời quy đổi $945K/$2,243K thành <em>over two-fifths</em> cực tự nhiên.</div>'
    }
  ];

  // Hook into window.__INLINE_SKILL_DATA__.writing cleanly before legacy-runtime initializes
  if (window.__INLINE_SKILL_DATA__ && typeof window.__INLINE_SKILL_DATA__.writing === 'function') {
    const origWriting = window.__INLINE_SKILL_DATA__.writing;
    window.__INLINE_SKILL_DATA__.writing = function () {
      const data = origWriting.apply(this, arguments);
      if (data && Array.isArray(data.WRITING_TASK1_PROMPTS)) {
        const existingIds = new Set(data.WRITING_TASK1_PROMPTS.map(x => x && x.id));
        WRITING_T1_V91_EXTRA.forEach(item => {
          if (!existingIds.has(item.id)) data.WRITING_TASK1_PROMPTS.push(item);
        });
      }
      return data;
    };
  }
})();
