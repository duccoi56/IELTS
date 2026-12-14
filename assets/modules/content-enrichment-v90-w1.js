/* ==================== V90.3 ĐỢT 3A: 6 ĐỀ WRITING TASK 1 THỦ CÔNG (2 MAP • 2 PIE • 2 MIXED) ==================== */
/* Biên soạn cuốn chiếu từng đề một — 100% số liệu khớp biểu đồ, bài mẫu Band 7.5–8.0+ (175–210 từ),
 * kèm hộp đối chiếu Band 6.5 vs Band 8.0 và bản đồ SVG chuẩn Light/Dark Mode + iPhone 375px. */
(function () {
  if (window.__CONTENT_ENRICHMENT_V90_W1__) return;
  window.__CONTENT_ENRICHMENT_V90_W1__ = true;

  function buildMapSvgPair(titleBefore, titleAfter, beforeZones, afterZones) {
    const renderCard = (title, badge, zones, tone) => {
      const cell = (z, bg, bd) =>
        `<div class="v90-map-zone ${tone}" style="--z-bg:${bg};--z-bd:${bd}">` +
          `<span class="v90-map-dir">${z.zone}</span>` +
          `<strong class="v90-map-lbl">${z.label}</strong>` +
        `</div>`;
      return `
        <div class="v90-map-card rounded-xl border p-3 space-y-2">
          <div class="flex items-center justify-between gap-2">
            <span class="text-xs font-extrabold v90-map-title">${title}</span>
            <span class="v90-map-compass" title="Compass Rose">N ↑ • E →</span>
          </div>
          <div class="v90-map-grid">
            ${cell(zones[0], 'rgba(79,70,229,0.08)', 'rgba(79,70,229,0.28)')}
            ${cell(zones[1], 'rgba(14,165,233,0.08)', 'rgba(14,165,233,0.28)')}
            <div class="v90-map-center ${tone}">
              <span class="v90-map-dir">${zones[2].zone}</span>
              <strong class="v90-map-lbl">${zones[2].label}</strong>
            </div>
            ${cell(zones[3], 'rgba(16,185,129,0.08)', 'rgba(16,185,129,0.28)')}
            ${cell(zones[4], 'rgba(245,158,11,0.10)', 'rgba(245,158,11,0.32)')}
          </div>
          <div class="text-[10.5px] v90-map-foot">${badge}</div>
        </div>`;
    };
    return `<div class="v90-map-pair">${renderCard(titleBefore, 'Trạng thái ban đầu (Before)', beforeZones, 'is-before')}${renderCard(titleAfter, 'Sau quy hoạch (After)', afterZones, 'is-after')}</div>`;
  }

  const WRITING_T1_V90_EXTRA = [
    // =========================================================================
    // ĐỀ 1 (wt1-v90-map1): Map Comparison (Quá khứ → Hiện tại) — Harborview Waterfront Park
    // =========================================================================
    {
      id: 'wt1-v90-map1',
      task: 1,
      minWords: 150,
      minutes: 20,
      type: 'Task 1 • Map Comparison (Bến cảng Harborview 2000 vs. 2025)',
      prompt: 'The two maps below show the redevelopment of Harborview Waterfront between 2000 and 2025. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.',
      chartTitle: 'Harborview Waterfront Redevelopment (2000 vs. 2025)',
      visualType: 'map',
      mapBefore: [
        { zone: 'North-West', label: 'Abandoned Shipping Warehouses' },
        { zone: 'North-East', label: 'Cargo Pier & Crane Yard' },
        { zone: 'Center', label: 'Concrete Freight Road' },
        { zone: 'South-West', label: 'Gravel Storage Lot' },
        { zone: 'South-East', label: 'Historic Lighthouse (1892)' }
      ],
      mapAfter: [
        { zone: 'North-West', label: 'Waterfront Promenade & Cycling Path' },
        { zone: 'North-East', label: 'Ferry Terminal & Marina' },
        { zone: 'Center', label: 'Botanical Gardens & Footbridge' },
        { zone: 'South-West', label: 'Community Arts Center & Amphitheater' },
        { zone: 'South-East', label: 'Historic Lighthouse (Restored + Café)' }
      ],
      vocabChips: [
        'was cleared to make way for',
        'repurposed into',
        'retained its original footprint',
        'shifted from industrial to recreational use',
        'running through the center'
      ],
      outline: [
        '<strong>Introduction:</strong> Paraphrase 2 bản đồ mô tả sự tái thiết khu bờ sông Harborview trong giai đoạn 2000–2025.',
        '<strong>Overview:</strong> Khu vực chuyển đổi hoàn toàn từ cảng công nghiệp bỏ hoang sang không gian công cộng, văn hóa và du lịch ven nước; duy nhất ngọn hải đăng 1892 phía Đông Nam được bảo tồn và mở thêm quán cà phê.',
        '<strong>Body 1 (Nửa phía Bắc &amp; Trung tâm):</strong> Kho hàng bỏ hoang Tây Bắc được dỡ bỏ làm lối dạo bộ và đường xe đạp; bến hàng hóa Đông Bắc chuyển thành bến phà &amp; bến du thuyền; tuyến đường xe tải ở trung tâm thay bằng vườn bách thảo và cầu đi bộ.',
        '<strong>Body 2 (Nửa phía Nam):</strong> Bãi tập kết sỏi Tây Nam xây dựng Trung tâm Nghệ thuật &amp; nhà hát ngoài trời; ngọn hải đăng Đông Nam giữ nguyên vị trí, được trùng tu và bổ sung quán cà phê.'
      ],
      modelHtml: [
        'The two maps illustrate how Harborview Waterfront was redeveloped over a 25-year period between 2000 and 2025.',
        '<span class="hl-overview">Overall, the waterfront shifted completely from an underused industrial port into a vibrant recreational, cultural, and passenger-transit district. The only original structure preserved was the 1892 historic lighthouse in the south-east, which was restored and complemented by a visitor café.</span>',
        'In the northern half, the abandoned shipping warehouses in the north-west <span class="hl-grammar">were demolished to make way for</span> a landscaped waterfront promenade and dedicated cycling path. Adjacent to it in the north-east, the former cargo pier and crane yard <span class="hl-colloc">were repurposed into</span> a modern ferry terminal and marina. Meanwhile, the concrete freight road cutting across the center was removed and replaced by botanical gardens connected by a pedestrian footbridge.',
        'Turning to the southern sector, the gravel storage lot in the south-west underwent major construction to become a community arts center with an open-air amphitheater. In contrast, the 1892 lighthouse in the south-east <span class="hl-colloc">retained its original footprint</span>, receiving structural restoration alongside a new café to serve park visitors.',
        '<div class="v90-bcomp-note"><strong>⚖️ Đối chiếu nhanh Band 6.5 vs Band 8.0:</strong> Band 6.5 thường liệt kê lần lượt từng ô bản đồ và lặp động từ <em>"changed into"</em>. Band 8.0 nhóm theo trục địa lý (Bắc–Trung tâm vs. Nam), chỉ rõ xu hướng tổng thể ở Overview (industrial → recreational) và dùng đa dạng bị động chuẩn (<em>were repurposed into, retained its original footprint</em>).</div>'
      ].join(' ')
    },

    // =========================================================================
    // ĐỀ 2 (wt1-v90-map2): Map Comparison (Hiện tại → Tương lai) — Greenfield University Library
    // =========================================================================
    {
      id: 'wt1-v90-map2',
      task: 1,
      minWords: 150,
      minutes: 20,
      type: 'Task 1 • Map Comparison (Thư viện Greenfield Hiện tại vs. 2030)',
      prompt: 'The two plans below show the current layout of Greenfield University Library and the proposed redesign for 2030. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.',
      chartTitle: 'Greenfield University Library Floor Plan (Present vs. Planned 2030)',
      visualType: 'map',
      mapBefore: [
        { zone: 'North-West', label: 'Printed Journal Stacks' },
        { zone: 'North-East', label: 'Individual Quiet Study Desks' },
        { zone: 'Center', label: 'Large Reception & Borrowing Desk' },
        { zone: 'South-West', label: 'Staff Offices & Storage Room' },
        { zone: 'South-East', label: 'Main Entrance (Stairs Only)' }
      ],
      mapAfter: [
        { zone: 'North-West', label: 'Digital Media & Podcast Studios' },
        { zone: 'North-East', label: 'Expanded Silent Reading Zone' },
        { zone: 'Center', label: 'Self-Service Kiosks & Open Atrium' },
        { zone: 'South-West', label: 'Collaborative Group Pods (6 Rooms)' },
        { zone: 'South-East', label: 'Main Entrance + Accessible Ramp & Café' }
      ],
      vocabChips: [
        'is scheduled to be converted into',
        'will give way to',
        'enhanced accessibility',
        'is set to remain in its current location',
        'self-service automation'
      ],
      outline: [
        '<strong>Introduction:</strong> Paraphrase 2 sơ đồ mặt bằng Thư viện Đại học Greenfield hiện tại và phương án cải tạo dự kiến năm 2030.',
        '<strong>Overview:</strong> Thiết kế 2030 giảm không gian lưu trữ giấy và văn phòng nhân viên để mở rộng phòng học nhóm, phòng media số, khu tự phục vụ và lối đi tiếp cận cho người khuyết tật.',
        '<strong>Body 1 (Khu phía Bắc &amp; Trung tâm):</strong> Giá tạp chí in Tây Bắc sẽ chuyển thành phòng Digital Media &amp; Podcast; khu bàn đọc yên tĩnh Đông Bắc được mở rộng; quầy lễ tân lớn ở giữa thay bằng ki-ốt tự phục vụ và giếng trời mở.',
        '<strong>Body 2 (Khu phía Nam):</strong> Phòng nhân viên và kho Tây Nam nhường chỗ cho 6 phòng học nhóm; lối vào chính Đông Nam giữ nguyên vị trí nhưng bổ sung đường dốc tiếp cận và quán cà phê.'
      ],
      modelHtml: [
        'The two floor plans compare the existing layout of Greenfield University Library with the proposed redevelopment scheduled for 2030.',
        '<span class="hl-overview">Overall, the library is set to transition from a traditional print-storage facility into a technology-enabled, collaborative learning space with improved accessibility. While the main entrance in the south-east will remain in place, nearly every interior zone will be reconfigured.</span>',
        'In the northern half of the building, the printed journal stacks in the north-west <span class="hl-grammar">are scheduled to be converted into</span> digital media and podcast studios. Beside them in the north-east, the individual quiet study desks will be retained and enlarged into an expanded silent reading zone. At the center of the floor, the bulky reception and borrowing desk <span class="hl-colloc">will give way to</span> self-service kiosks surrounding an open atrium.',
        'In the southern section, the current staff offices and storage room in the south-west will be replaced by six glass-walled collaborative group pods. Finally, the main entrance in the south-east <span class="hl-grammar">is set to remain in its current location</span>, but it will be upgraded with an accessible ramp and a small café to improve visitor convenience.',
        '<div class="v90-bcomp-note"><strong>⚖️ Đối chiếu nhanh Band 6.5 vs Band 8.0:</strong> Lỗi phổ biến nhất ở đề Bản đồ tương lai là dùng nhầm thì quá khứ (<em>was replaced</em>). Band 8.0 sử dụng chính xác cấu trúc dự kiến tương lai (<em>is scheduled to be converted into, will give way to, is set to remain</em>).</div>'
      ].join(' ')
    },

    // =========================================================================
    // ĐỀ 3 (wt1-v90-pie1): Pie Chart (2 mốc thời gian) — National Electricity Mix 2010 vs 2025
    // =========================================================================
    {
      id: 'wt1-v90-pie1',
      task: 1,
      minWords: 150,
      minutes: 20,
      type: 'Task 1 • Pie Chart (Cơ cấu Điện năng Quốc gia 2010 vs. 2025)',
      prompt: 'The two pie charts below compare the proportion of national electricity generated from five energy sources in 2010 and 2025. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.',
      chartTitle: 'National Electricity Generation by Source (%, 2010 Inner vs. 2025 Outer)',
      visualType: 'doughnut',
      chartData: {
        labels: ['Coal', 'Natural Gas', 'Solar & Wind', 'Hydropower', 'Nuclear'],
        datasets: [
          {
            label: '2025 (%)',
            data: [18, 26, 37, 13, 6],
            backgroundColor: ['#475569', '#f59e0b', '#10b981', '#0ea5e9', '#6366f1']
          },
          {
            label: '2010 (%)',
            data: [46, 28, 8, 12, 6],
            backgroundColor: ['#94a3b8', '#fbbf24', '#34d399', '#38bdf8', '#818cf8']
          }
        ]
      },
      vocabChips: [
        'more than quadrupled',
        'plummeted from 46% to 18%',
        'overtook coal as the primary source',
        'remained virtually unchanged',
        'fossil-fuel dependence'
      ],
      outline: [
        '<strong>Introduction:</strong> Paraphrase biểu đồ tròn so sánh cơ cấu 5 nguồn phát điện quốc gia giữa năm 2010 và năm 2025.',
        '<strong>Overview:</strong> Xu hướng nổi bật nhất là sự đảo chiều giữa than đá và điện mặt trời/gió — năng lượng tái tạo vươn lên dẫn đầu năm 2025 trong khi tỷ trọng than giảm sâu; khí đốt, thủy điện và hạt nhân gần như ổn định.',
        '<strong>Body 1 (Hai nguồn biến động mạnh):</strong> Năm 2010 than đá chiếm gần một nửa (46%) nhưng lao dốc xuống 18% vào 2025; ngược lại điện mặt trời &amp; gió tăng hơn 4,5 lần từ 8% lên 37%, trở thành nguồn lớn nhất.',
        '<strong>Body 2 (Ba nguồn ổn định):</strong> Khí tự nhiên giảm nhẹ từ 28% xuống 26% (đứng thứ hai năm 2025); thủy điện nhích nhẹ 12% → 13%; điện hạt nhân giữ nguyên ở mức thấp nhất 6%.'
      ],
      modelHtml: [
        'The two pie charts compare the percentage share of national electricity produced by five energy sources—coal, natural gas, solar and wind, hydropower, and nuclear—in 2010 and 2025.',
        '<span class="hl-overview">Overall, the country’s power mix shifted decisively away from coal toward renewable generation, with solar and wind overtaking coal as the leading source by 2025. By contrast, natural gas, hydropower, and nuclear power experienced minimal change over the 15-year period.</span>',
        'In 2010, coal dominated electricity output, accounting for 46% of the total. By 2025, however, <span class="hl-colloc">its share had plummeted</span> to just 18%, a drop of 28 percentage points. Conversely, solar and wind generation <span class="hl-grammar">more than quadrupled</span>, surging from a modest 8% in 2010 to 37% in 2025 and supplying well over a third of national electricity.',
        'The remaining three sources <span class="hl-colloc">remained virtually unchanged</span>. Natural gas edged down slightly from 28% to 26%, retaining second place in 2025. Hydropower rose marginally from 12% to 13%, while nuclear energy held steady as the smallest contributor at exactly 6% in both years.',
        '<div class="v90-bcomp-note"><strong>⚖️ Đối chiếu nhanh Band 6.5 vs Band 8.0:</strong> Band 6.5 hay tách Body 1 = toàn bộ năm 2010, Body 2 = toàn bộ năm 2025 (dễ liệt kê rời rạc). Band 8.0 gom theo <strong>nhóm biến động mạnh</strong> (Coal + Solar/Wind) và <strong>nhóm ổn định</strong> (Gas, Hydro, Nuclear), dùng chuẩn <em>percentage points</em> khi trừ hai tỷ lệ %.</div>'
      ].join(' ')
    },

    // =========================================================================
    // ĐỀ 4 (wt1-v90-pie2): Pie Chart (So sánh 2 nhóm tuổi) — Monthly Discretionary Spending
    // =========================================================================
    {
      id: 'wt1-v90-pie2',
      task: 1,
      minWords: 150,
      minutes: 20,
      type: 'Task 1 • Pie Chart (Chi tiêu Tự do theo Nhóm tuổi 25–34 vs. 55–64)',
      prompt: 'The two pie charts below compare how adults aged 25–34 and 55–64 allocated their monthly discretionary spending across five categories in 2025. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.',
      chartTitle: 'Monthly Discretionary Spending by Age Group (%, 25–34 Inner vs. 55–64 Outer, 2025)',
      visualType: 'doughnut',
      chartData: {
        labels: ['Dining & Socializing', 'Travel & Holidays', 'Tech & Subscriptions', 'Health & Wellness', 'Hobbies & Culture'],
        datasets: [
          {
            label: 'Ages 55–64 (%)',
            data: [18, 36, 9, 25, 12],
            backgroundColor: ['#4f46e5', '#0ea5e9', '#f59e0b', '#10b981', '#8b5cf6']
          },
          {
            label: 'Ages 25–34 (%)',
            data: [32, 21, 24, 13, 10],
            backgroundColor: ['#818cf8', '#38bdf8', '#fbbf24', '#34d399', '#a78bfa']
          }
        ]
      },
      vocabChips: [
        'allocated the largest portion to',
        'nearly triple the share of',
        'by stark contrast',
        'combined share of 61%',
        'narrowest gap between the two cohorts'
      ],
      outline: [
        '<strong>Introduction:</strong> Paraphrase biểu đồ tròn so sánh cơ cấu chi tiêu tự do hàng tháng của nhóm 25–34 tuổi và 55–64 tuổi năm 2025.',
        '<strong>Overview:</strong> Nhóm trẻ 25–34 ưu tiên ăn uống–giao lưu và công nghệ (chiếm quá nửa), trong khi nhóm 55–64 dồn hơn 60% ngân sách cho du lịch và chăm sóc sức khỏe.',
        '<strong>Body 1 (Danh mục nhóm trẻ chi cao hơn):</strong> Ăn uống &amp; giao lưu dẫn đầu ở nhóm 25–34 (32%, gần gấp đôi 18% của nhóm lớn tuổi); Công nghệ &amp; gói đăng ký đạt 24%, cao gần gấp ba lần mức 9% của nhóm 55–64.',
        '<strong>Body 2 (Danh mục nhóm lớn tuổi chi cao hơn &amp; tương đồng):</strong> Du lịch đứng đầu ở nhóm 55–64 (36% so với 21%), Sức khỏe chiếm 25% (gần gấp đôi 13%); Sở thích &amp; văn hóa có chênh lệch nhỏ nhất (12% vs. 10%).'
      ],
      modelHtml: [
        'The two pie charts illustrate how adults in two age brackets—25 to 34 and 55 to 64—distributed their monthly discretionary budgets across five spending categories in 2025.',
        '<span class="hl-overview">Overall, younger adults directed most of their non-essential income toward dining and digital services, whereas older adults prioritized travel and health, which together represented over three-fifths of their discretionary budget.</span>',
        'Among 25-to-34-year-olds, dining and socializing <span class="hl-colloc">accounted for the largest portion</span> at 32%, nearly double the 18% recorded by the 55–64 cohort. The sharpest contrast appeared in technology and subscriptions, which absorbed 24% of younger adults’ spending—<span class="hl-grammar">nearly triple the 9% share</span> among older respondents. Combined, these two lifestyle categories made up 56% of the younger group’s budget.',
        '<span class="hl-colloc">By stark contrast</span>, adults aged 55–64 spent 36% of their discretionary funds on travel and holidays, compared with 21% for the younger group. Health and wellness showed a similar divergence, taking 25% of older adults’ budgets versus 13% for those aged 25–34 (a combined 61% share for travel and health). Hobbies and culture displayed the narrowest gap, standing at 12% for the older cohort and 10% for the younger one.',
        '<div class="v90-bcomp-note"><strong>⚖️ Đối chiếu nhanh Band 6.5 vs Band 8.0:</strong> Thay vì dùng lặp cụm <em>"old people / young people"</em> (khẩu ngữ), Band 8.0 dùng linh hoạt <em>"the 55–64 cohort, younger respondents, adults aged 25–34"</em> và so sánh bội số trực tiếp (<em>nearly double, nearly triple</em>).</div>'
      ].join(' ')
    },

    // =========================================================================
    // ĐỀ 5 (wt1-v90-mix1): Mixed Charts (Bar Chart + Data Table) — International Enrolment & Employment
    // =========================================================================
    {
      id: 'wt1-v90-mix1',
      task: 1,
      minWords: 150,
      minutes: 20,
      type: 'Task 1 • Mixed Charts (Bar Chart Tuyển sinh + Bảng Việc làm)',
      prompt: 'The bar chart below shows international university enrolments (in thousands) across four academic fields in 2020 and 2025. The table presents six-month post-graduation employment rates and median starting salaries in 2025. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.',
      chartTitle: 'International Enrolments (Thousands, 2020 vs. 2025) & Graduate Outcomes (2025)',
      visualType: 'mixed',
      chartData: {
        labels: ['CS & AI', 'Business & Finance', 'Engineering', 'Humanities & Arts'],
        datasets: [
          {
            type: 'bar',
            label: '2020 (Thousands)',
            data: [42, 65, 48, 35],
            backgroundColor: 'rgba(148, 163, 184, 0.75)',
            borderColor: '#64748b',
            borderWidth: 1
          },
          {
            type: 'bar',
            label: '2025 (Thousands)',
            data: [78, 71, 56, 27],
            backgroundColor: 'rgba(79, 70, 229, 0.82)',
            borderColor: '#4338ca',
            borderWidth: 1
          }
        ]
      },
      tableHeaders: ['Academic Field', '6-Month Employment Rate (2025)', 'Median Starting Salary (2025)'],
      tableRows: [
        ['Computer Science & AI', '92%', '$64,000'],
        ['Engineering', '89%', '$61,000'],
        ['Business & Finance', '84%', '$54,000'],
        ['Humanities & Arts', '68%', '$41,000']
      ],
      tableNote: '*Note: Liên kết trực tiếp tốc độ tăng tuyển sinh (Bar Chart) với tỷ lệ có việc làm và mức lương khởi điểm (Table).',
      vocabChips: [
        'experienced the most rapid expansion',
        'overtook business as the most popular field',
        'the sole discipline to record a decline',
        'strongly aligned with labor-market outcomes',
        'commanded the highest median salary'
      ],
      outline: [
        '<strong>Introduction:</strong> Paraphrase 2 hình: biểu đồ cột về số sinh viên quốc tế nhập học (nghìn người) năm 2020 và 2025 cùng bảng tỷ lệ có việc làm sau 6 tháng và mức lương khởi điểm trung vị năm 2025.',
        '<strong>Overview:</strong> Ba ngành STEM và Kinh doanh đều tăng trưởng (CS &amp; AI tăng mạnh nhất và vượt Business lên dẫn đầu), trong khi Humanities &amp; Arts là ngành duy nhất sụt giảm — xu hướng này gắn chặt với tỷ lệ việc làm và mức lương ở bảng.',
        '<strong>Body 1 (Bar Chart):</strong> CS &amp; AI nhảy vọt gần gấp đôi (42k → 78k), vượt Business (tăng nhẹ 65k → 71k); Engineering tăng đều (48k → 56k); ngược lại Humanities &amp; Arts giảm từ 35k xuống 27k.',
        '<strong>Body 2 (Table &amp; Liên kết):</strong> Năm 2025, CS &amp; AI dẫn đầu cả việc làm (92%) lẫn lương ($64,000), theo sát là Engineering (89%; $61,000) và Business (84%; $54,000); Humanities thấp nhất ở cả hai tiêu chí (68%; $41,000).'
      ],
      modelHtml: [
        'The bar chart compares international university enrolments across four academic disciplines in 2020 and 2025, while the table details six-month graduate employment rates and median starting salaries in 2025.',
        '<span class="hl-overview">Overall, enrolments expanded in all fields except humanities and arts, with computer science and AI recording the fastest growth to become the top choice by 2025. Notably, rising student demand strongly aligned with superior employment rates and higher starting pay.</span>',
        'In 2020, business and finance led international enrolments at 65,000 students, ahead of engineering (48,000) and computer science and AI (42,000). Over the next five years, however, computer science and AI <span class="hl-colloc">experienced the most rapid expansion</span>, nearly doubling to 78,000 and overtaking business, which grew more modestly to 71,000. Engineering rose steadily to 56,000, whereas humanities and arts was <span class="hl-grammar">the sole discipline to record a decline</span>, falling from 35,000 to 27,000.',
        'The 2025 outcomes table mirrors these enrolment shifts. Computer science and AI graduates achieved the highest employment rate (92%) and <span class="hl-colloc">commanded the highest median salary</span> ($64,000), closely followed by engineering (89% and $61,000). Business and finance posted solid figures (84% and $54,000), while humanities and arts lagged considerably behind at 68% employment and $41,000.',
        '<div class="v90-bcomp-note"><strong>⚖️ Đối chiếu nhanh Band 6.5 vs Band 8.0:</strong> Nhiều thí sinh xử lý Mixed Charts như 2 bài rời nhau. Band 8.0 luôn tạo 1 câu nối chủ đề (<em>"The 2025 outcomes table mirrors these enrolment shifts"</em>) để ghi điểm tối đa tiêu chí Coherence &amp; Task Achievement.</div>'
      ].join(' ')
    },

    // =========================================================================
    // ĐỀ 6 (wt1-v90-mix2): Mixed Charts (Line Graph + Data Table) — Urban Public Transit
    // =========================================================================
    {
      id: 'wt1-v90-mix2',
      task: 1,
      minWords: 150,
      minutes: 20,
      type: 'Task 1 • Mixed Charts (Line Graph Giao thông công cộng + Bảng Giá vé)',
      prompt: 'The line graph below shows annual passenger journeys (in millions) across three urban public transit modes from 2015 to 2025. The table compares average single fares and on-time performance in 2025. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.',
      chartTitle: 'Annual Public Transit Ridership (Millions, 2015–2025) & Service Metrics (2025)',
      visualType: 'mixed',
      chartData: {
        labels: ['2015', '2018', '2021', '2025'],
        datasets: [
          {
            label: 'Metro Rail (Millions)',
            data: [120, 145, 110, 178],
            borderColor: '#4f46e5',
            backgroundColor: 'rgba(79,70,229,0.12)',
            tension: 0.3
          },
          {
            label: 'Electric Bus (Millions)',
            data: [95, 102, 84, 126],
            borderColor: '#10b981',
            backgroundColor: 'rgba(16,185,129,0.12)',
            tension: 0.3
          },
          {
            label: 'Commuter Ferry (Millions)',
            data: [22, 25, 19, 31],
            borderColor: '#f59e0b',
            backgroundColor: 'rgba(245,158,11,0.12)',
            tension: 0.3
          }
        ]
      },
      tableHeaders: ['Transit Mode', 'Avg. Single Fare (2025)', 'On-Time Rate (2025)'],
      tableRows: [
        ['Metro Rail', '$2.40', '96%'],
        ['Electric Bus', '$1.80', '88%'],
        ['Commuter Ferry', '$3.50', '93%']
      ],
      tableNote: '*Note: Nhấn mạnh cú giảm năm 2021, đà phục hồi 2021–2025 và sự đánh đổi giữa giá vé với tỷ lệ đúng giờ.',
      vocabChips: [
        'suffered a temporary downturn in 2021',
        'rebounded strongly to a peak of',
        'remained the dominant mode throughout',
        'the most budget-friendly option',
        'reliability-to-cost balance'
      ],
      outline: [
        '<strong>Introduction:</strong> Paraphrase biểu đồ đường về lượng hành khách hàng năm (triệu lượt) của 3 phương tiện công cộng giai đoạn 2015–2025 và bảng giá vé cùng tỷ lệ đúng giờ năm 2025.',
        '<strong>Overview:</strong> Cả ba phương tiện đều sụt giảm tạm thời vào năm 2021 rồi bật tăng vượt mốc trước đó vào 2025, trong đó Metro Rail luôn dẫn đầu. Về dịch vụ năm 2025, Metro đúng giờ nhất, xe buýt điện rẻ nhất, còn phà có giá vé cao nhất.',
        '<strong>Body 1 (Line Graph):</strong> Metro tăng từ 120M (2015) lên 145M (2018), giảm về 110M (2021) rồi vọt lên đỉnh 178M (2025). Xe buýt điện đi theo quỹ đạo tương tự (95M → 102M → 84M → 126M), còn phà thấp nhất (22M → 25M → 19M → 31M).',
        '<strong>Body 2 (Table &amp; Đối chiếu):</strong> Metro đạt tỷ lệ đúng giờ cao nhất (96%) với giá vé trung bình ($2.40); xe buýt điện rẻ nhất ($1.80) nhưng đúng giờ thấp nhất (88%); phà có độ đúng giờ cao (93%) song đắt nhất ($3.50), lý giải lượng khách khiêm tốn.'
      ],
      modelHtml: [
        'The line graph tracks annual ridership across three urban public transit modes—metro rail, electric buses, and commuter ferries—between 2015 and 2025, while the table summarizes average single fares and punctuality rates in 2025.',
        '<span class="hl-overview">Overall, all three networks suffered a temporary downturn in 2021 before rebounding strongly to record highs by 2025, with metro rail remaining the dominant mode throughout. In 2025, metro services combined the highest reliability with a mid-range fare, whereas ferries were the costliest option and buses the most affordable.</span>',
        'Metro rail carried 120 million passengers in 2015 and climbed to 145 million by 2018. After dipping to 110 million in 2021, <span class="hl-colloc">usage rebounded sharply to a peak of</span> 178 million in 2025. Electric buses followed a parallel trajectory, rising from 95 million to 102 million, dropping to 84 million in 2021, and recovering to 126 million by 2025. Commuter ferries accounted for the smallest volume throughout, moving from 22 million in 2015 to 25 million in 2018, slipping to 19 million in 2021, and finishing at 31 million.',
        'The 2025 service table highlights clear trade-offs. Metro rail achieved the top on-time rate at 96% for a $2.40 fare. Electric buses offered <span class="hl-grammar">the most budget-friendly option</span> at $1.80 per trip, albeit with the lowest punctuality (88%). Conversely, despite strong punctuality (93%), commuter ferries charged the steepest fare ($3.50), consistent with their modest ridership.',
        '<div class="v90-bcomp-note"><strong>⚖️ Đối chiếu nhanh Band 6.5 vs Band 8.0:</strong> Band 6.5 chỉ đọc tuần tự từng năm 2015–2018–2021–2025. Band 8.0 nhận diện đúng <strong>mẫu hình chung</strong> (<em>suffered a temporary downturn in 2021 before rebounding</em>) và giải thích sự tương quan giữa giá vé $3.50 với lượng khách thấp của phà.</div>'
      ].join(' ')
    }
  ];

  // Attach custom minimalist SVG/Grid map HTML for our 2 new Map prompts
  WRITING_T1_V90_EXTRA.forEach(item => {
    if (item.visualType === 'map' && item.mapBefore && item.mapAfter) {
      const beforeTitle = item.id === 'wt1-v90-map1' ? 'Harborview Waterfront (2000)' : 'Greenfield Library (Present)';
      const afterTitle = item.id === 'wt1-v90-map1' ? 'Harborview Waterfront (2025)' : 'Greenfield Library (Planned 2030)';
      item.customMapHtml = buildMapSvgPair(beforeTitle, afterTitle, item.mapBefore, item.mapAfter);
    }
  });

  window.WRITING_T1_V90_EXTRA = WRITING_T1_V90_EXTRA;

  // 1. Additive hook into __INLINE_SKILL_DATA__.writing() (zero mutation of skill-data.js)
  if (window.__INLINE_SKILL_DATA__ && typeof window.__INLINE_SKILL_DATA__.writing === 'function') {
    const origWriting = window.__INLINE_SKILL_DATA__.writing;
    window.__INLINE_SKILL_DATA__.writing = function () {
      const data = origWriting.apply(this, arguments);
      if (data && Array.isArray(data.WRITING_TASK1_PROMPTS)) {
        const existingIds = new Set(data.WRITING_TASK1_PROMPTS.map(x => x && x.id));
        WRITING_T1_V90_EXTRA.forEach(item => {
          if (!existingIds.has(item.id)) data.WRITING_TASK1_PROMPTS.push(item);
        });
      }
      return data;
    };
  }

  // 2. Render authentic customMapHtml for wt1-v90-map1 & wt1-v90-map2 (without touching wt1-5 Meadowbrook or adding MutationObserver)
  const customMapById = {};
  WRITING_T1_V90_EXTRA.forEach(item => {
    if (item.customMapHtml) customMapById[item.id] = item.customMapHtml;
  });

  function syncCustomMapV90() {
    const sel = document.getElementById('writingPromptSelect');
    const vis = document.getElementById('task1CustomVisual');
    if (!sel || !vis) return;
    const html = customMapById[sel.value];
    if (html) {
      vis.innerHTML = html;
      vis.classList.remove('hidden');
    }
  }

  document.addEventListener('change', (e) => {
    if (e.target && e.target.id === 'writingPromptSelect') {
      setTimeout(syncCustomMapV90, 20);
    }
  });
  document.addEventListener('click', (e) => {
    if (e.target && e.target.closest && e.target.closest('#writingTask1ModeBtn, #writingTask1Btn, [data-wtask="1"], [data-tab="writing"]')) {
      setTimeout(syncCustomMapV90, 80);
    }
  });
})();
