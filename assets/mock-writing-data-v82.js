(function () {
  'use strict';

  const t1 = [
  {
    "id": "mwt1-1",
    "task": 1,
    "minWords": 150,
    "minutes": 20,
    "type": "Mock Task 1 • Line Graph (Commuter Modes)",
    "prompt": "The line graph shows the percentage of commuters using four modes of transport (Private Car, Metro Rail, Bus, and Bicycle) in a European capital city between 2005 and 2025. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.",
    "chartTitle": "Modal Share of Daily Commuters in a European Capital (%, 2005–2025)",
    "visualType": "line",
    "chartData": {
      "labels": [
        "2005",
        "2010",
        "2015",
        "2020",
        "2025"
      ],
      "datasets": [
        {
          "label": "Private Car (%)",
          "data": [
            48,
            44,
            38,
            30,
            24
          ],
          "borderColor": "#dc2626",
          "backgroundColor": "rgba(220,38,38,0.1)",
          "tension": 0.3
        },
        {
          "label": "Metro Rail (%)",
          "data": [
            22,
            26,
            31,
            35,
            40
          ],
          "borderColor": "#4f46e5",
          "backgroundColor": "rgba(79,70,229,0.1)",
          "tension": 0.3
        },
        {
          "label": "Bus (%)",
          "data": [
            24,
            22,
            20,
            19,
            17
          ],
          "borderColor": "#d97706",
          "backgroundColor": "rgba(217,119,6,0.1)",
          "tension": 0.3
        },
        {
          "label": "Bicycle (%)",
          "data": [
            6,
            8,
            11,
            16,
            19
          ],
          "borderColor": "#16a34a",
          "backgroundColor": "rgba(22,163,74,0.1)",
          "tension": 0.3
        }
      ]
    },
    "vocabChips": [
      "halved from X to Y",
      "overtook",
      "steadiest climb",
      "modal shift",
      "declined progressively"
    ],
    "outline": [
      "<strong>Introduction:</strong> Paraphrase biểu đồ đường so sánh tỷ lệ người đi làm dùng 4 phương tiện (Private Car, Metro Rail, Bus, Bicycle) tại một thủ đô châu Âu giai đoạn 2005–2025.",
      "<strong>Overview:</strong> Xu hướng chuyển dịch xanh rõ nét: xe cá nhân và xe buýt giảm dần, trong khi tàu điện ngầm và xe đạp tăng mạnh; Metro vượt ô tô trở thành phương tiện số 1.",
      "<strong>Body 1 (Nhóm giảm — Private Car &amp; Bus):</strong> Ô tô cá nhân giảm đúng một nửa từ 48% (2005) xuống 24% (2025); xe buýt giảm nhẹ và đều từ 24% xuống 17%.",
      "<strong>Body 2 (Nhóm tăng — Metro Rail &amp; Bicycle):</strong> Tàu điện ngầm tăng liên tục từ 22% lên 40% (vượt ô tô sau năm 2015); xe đạp tăng hơn gấp 3 lần từ 6% lên 19%, vượt cả xe buýt năm 2025."
    ],
    "modelHtml": "<p>The line graph tracks changes in the percentage of daily commuters travelling by four transport modes—private car, metro rail, bus, and bicycle—in a European capital city between 2005 and 2025.</p><p><span class=\"hl-overview\">Overall, the city experienced a decisive modal shift away from road vehicles toward rail and active travel. While car and bus usage declined progressively over the twenty-year period, metro rail and cycling expanded rapidly, with the metro overtaking private cars as the leading mode of commuting.</span></p><p>Private cars recorded the steepest drop of all four categories. Having dominated commuting at 48% in 2005, car usage <span class=\"hl-colloc\">halved from 48% to 24%</span> by 2025, falling smoothly through 44% in 2010, 38% in 2015, and 30% in 2020. Bus travel followed a gentler downward trajectory, <span class=\"hl-colloc\">declining progressively</span> from 24% to 17% across the two decades.</p><p>In contrast, metro rail achieved the <span class=\"hl-colloc\">steadiest climb</span>, rising from 22% in 2005 to 31% in 2015 before overtaking cars by 2020 (35%) and reaching 40% in 2025. <span class=\"hl-grammar\">Equally striking was the expansion of cycling, which more than tripled from just 6% in 2005 to 19% in 2025</span>, edging ahead of buses in the final year.</p>"
  },
  {
    "id": "mwt1-2",
    "task": 1,
    "minWords": 150,
    "minutes": 20,
    "type": "Mock Task 1 • Bar Chart (R&D Spending)",
    "prompt": "The bar chart compares public and private investment in research and development across five industrial sectors in 2024 (in billions of USD). Summarize the information by selecting and reporting the main features, and make comparisons where relevant.",
    "chartTitle": "Public vs. Private R&D Expenditure by Sector ($ Billion, 2024)",
    "visualType": "bar",
    "chartData": {
      "labels": [
        "Clean Energy",
        "Biotech",
        "AI & Software",
        "Aerospace",
        "Materials"
      ],
      "datasets": [
        {
          "label": "Public Funding ($B)",
          "data": [
            28,
            34,
            14,
            26,
            12
          ],
          "backgroundColor": "#0284c7"
        },
        {
          "label": "Private Funding ($B)",
          "data": [
            42,
            46,
            68,
            19,
            18
          ],
          "backgroundColor": "#b45b3e"
        }
      ]
    },
    "vocabChips": [
      "private-sector dominance",
      "outpaced public backing",
      "combined total",
      "sole exception",
      "widest disparity"
    ],
    "outline": [
      "<strong>Introduction:</strong> Paraphrase biểu đồ cột so sánh đầu tư R&amp;D từ khu vực công và tư nhân across 5 ngành công nghiệp năm 2024 (tỷ USD).",
      "<strong>Overview:</strong> Khu vực tư nhân vượt vốn công ở 4/5 ngành (riêng Aerospace ngược lại); AI &amp; Software dẫn đầu tổng vốn nhờ chênh lệch tư nhân lớn nhất, còn Materials thấp nhất.",
      "<strong>Body 1 (3 ngành vốn tư nhân áp đảo — AI, Biotech, Clean Energy):</strong> AI &amp; Software có mức chênh lớn nhất ($68B tư vs $14B công, tổng $82B); Biotech đạt tổng $80B ($46B tư vs $34B công); Clean Energy đạt $70B ($42B tư vs $28B công).",
      "<strong>Body 2 (2 ngành còn lại — Aerospace &amp; Materials):</strong> Aerospace là ngoại lệ duy nhất có vốn công cao hơn tư ($26B vs $19B, tổng $45B); Materials nhỏ nhất ở cả hai nguồn ($18B tư vs $12B công, tổng $30B)."
    ],
    "modelHtml": "<p>The bar chart compares public and private research and development (R&amp;D) expenditure, measured in billions of US dollars, across five industrial sectors in 2024.</p><p><span class=\"hl-overview\">Overall, private-sector funding outpaced public backing in four of the five industries, with aerospace representing the sole exception. AI and software attracted the largest combined investment by a narrow margin over biotechnology, whereas materials received the smallest total allocation.</span></p><p>The <span class=\"hl-colloc\">widest disparity</span> between funding sources appeared in AI and software, where private investment surged to $68 billion—nearly five times the $14 billion contributed by governments—bringing its <span class=\"hl-colloc\">combined total</span> to $82 billion. Biotechnology followed closely at $80 billion overall, though its funding was more balanced, with $46 billion from private firms and $34 billion from public budgets. Clean energy displayed a similar profile, pairing $42 billion in private capital with $28 billion in state support ($70 billion total).</p><p>In stark contrast, aerospace was the <span class=\"hl-colloc\">sole exception</span> to <span class=\"hl-colloc\">private-sector dominance</span>: <span class=\"hl-grammar\">public funding reached $26 billion, comfortably exceeding the $19 billion invested by private enterprises</span>. Finally, materials attracted the most modest backing in both categories, receiving $18 billion privately and $12 billion publicly.</p>"
  },
  {
    "id": "mwt1-3",
    "task": 1,
    "minWords": 150,
    "minutes": 20,
    "type": "Mock Task 1 • Table (University Library Usage)",
    "prompt": "The table shows annual resource usage statistics at a university library system across three academic years (2015, 2020, and 2025). Summarize the information by selecting and reporting the main features, and make comparisons where relevant.",
    "chartTitle": "University Library Engagement Indicators (2015–2025)",
    "visualType": "table",
    "tableHeaders": [
      "Metric",
      "2015",
      "2020",
      "2025"
    ],
    "tableRows": [
      [
        "Print Book Loans (thousands)",
        "410",
        "265",
        "175"
      ],
      [
        "E-Book & Journal Downloads (thousands)",
        "520",
        "1,180",
        "1,890"
      ],
      [
        "Study Seat Bookings (thousands)",
        "140",
        "210",
        "330"
      ],
      [
        "In-Person Reference Queries (thousands)",
        "62",
        "34",
        "19"
      ]
    ],
    "tableNote": "All figures rounded to nearest thousand.",
    "vocabChips": [
      "digital migration",
      "more than tripled",
      "physical campus space",
      "inverse trajectory",
      "contracted sharply"
    ],
    "outline": [
      "<strong>Introduction:</strong> Paraphrase bảng thống kê mức độ sử dụng 4 dịch vụ thư viện đại học qua 3 năm học (2015, 2020, 2025, đơn vị nghìn lượt).",
      "<strong>Overview:</strong> Hai xu hướng trái chiều rõ rệt: tài nguyên số (e-books) và đặt chỗ học tăng vọt, trong khi mượn sách in và hỏi trực tiếp giảm mạnh.",
      "<strong>Body 1 (Nhóm tăng mạnh — E-Book Downloads &amp; Study Seat Bookings):</strong> Lượt tải e-book/tạp chí tăng hơn 3,6 lần từ 520K (2015) lên 1.180K (2020) và 1.890K (2025); đặt chỗ tự học tăng hơn gấp đôi từ 140K lên 330K.",
      "<strong>Body 2 (Nhóm giảm mạnh — Print Loans &amp; Reference Queries):</strong> Mượn sách in giảm hơn một nửa (410K → 265K → 175K); lượt hỏi trực tiếp tại quầy thu hẹp mạnh nhất theo tỷ lệ (62K → 34K → 19K, giảm gần 70%)."
    ],
    "modelHtml": "<p>The table presents annual usage statistics across four university library services—print book loans, electronic downloads, study seat reservations, and face-to-face reference queries—in 2015, 2020, and 2025, with figures reported in thousands.</p><p><span class=\"hl-overview\">Overall, the library experienced a clear digital migration alongside growing demand for physical study space. While e-book downloads and seat bookings expanded substantially over the decade, traditional print borrowing and in-person enquiries followed an inverse trajectory.</span></p><p>Electronic reading materials showed the sharpest rise in absolute terms. Annual e-book and journal downloads <span class=\"hl-colloc\">more than tripled</span> from 520,000 in 2015 to 1,180,000 in 2020 before climbing further to 1,890,000 in 2025. Demand for <span class=\"hl-colloc\">physical campus space</span> also grew briskly, as study seat bookings rose steadily from 140,000 to 210,000 and reached 330,000 by the final year.</p><p>Conversely, traditional face-to-face and print services <span class=\"hl-colloc\">contracted sharply</span>. Print book loans fell by well over half across the period, dropping from 410,000 in 2015 to 265,000 in 2020 and 175,000 in 2025. <span class=\"hl-grammar\">Even more pronounced in relative terms was the decline in in-person reference queries, which plummeted by nearly 70%</span> from 62,000 to just 19,000.</p>"
  },
  {
    "id": "mwt1-4",
    "task": 1,
    "minWords": 150,
    "minutes": 20,
    "type": "Mock Task 1 • Process Diagram (Coffee Bean Processing)",
    "prompt": "The diagram illustrates the stages involved in the dry and wet industrial processing of ripe coffee cherries into roasted market-ready beans. Summarize the information by selecting and reporting the main features.",
    "chartTitle": "From Harvested Coffee Cherry to Packaged Roast Coffee",
    "visualType": "process",
    "processSteps": [
      {
        "step": "1. Harvesting & Sorting",
        "desc": "Hand-picked red cherries immersed in water tanks; unripe floaters skimmed off."
      },
      {
        "step": "2. Pulping & Fermentation",
        "desc": "Mechanical pulper removes outer skin; beans ferment 18–36h to dissolve mucilage."
      },
      {
        "step": "3. Washing & Sun-Drying",
        "desc": "Clean beans washed with fresh water and raked on patios until moisture reaches 11%."
      },
      {
        "step": "4. Hulling & Grading",
        "desc": "Dry parchment husk stripped off; optical sorters grade green beans by size and density."
      },
      {
        "step": "5. Roasting (200–225°C)",
        "desc": "Drum roaster caramelises sugars over 10–14 minutes before rapid cool-air quenching."
      },
      {
        "step": "6. Degassing & Packaging",
        "desc": "CO2 vents through one-way valve bags sealed for retail distribution."
      }
    ],
    "vocabChips": [
      "six-stage sequence",
      "subsequently",
      "mechanical pulper",
      "optimal moisture content",
      "rapidly quenched"
    ],
    "outline": [
      "<strong>Introduction:</strong> Paraphrase sơ đồ quy trình công nghiệp gồm 6 giai đoạn biến quả cà phê chín thành hạt cà phê rang đóng gói sẵn sàng bán lẻ.",
      "<strong>Overview:</strong> Quy trình tuyến tính 6 bước chia thành 2 pha rõ rệt: sơ chế – làm khô hạt xanh (bước 1–4) và rang – đóng gói bảo quản (bước 5–6).",
      "<strong>Body 1 (Sơ chế ướt &amp; làm khô — Bước 1 đến 3):</strong> Thu hoạch thủ công và lọc quả xanh nổi trong bể nước; máy tách vỏ (mechanical pulper) + lên men 18–36 giờ để phân hủy lớp nhầy; rửa sạch và phơi nắng trên sân đến độ ẩm 11%.",
      "<strong>Body 2 (Tách vỏ trấu, rang &amp; đóng gói — Bước 4 đến 6):</strong> Tách lớp vỏ trấu khô và phân loại hạt xanh bằng máy quang học; rang trống ở 200–225°C trong 10–14 phút rồi làm nguội nhanh bằng khí lạnh; xả khí CO2 qua túi van một chiều."
    ],
    "modelHtml": "<p>The process diagram outlines the industrial production of packaged roasted coffee, tracing the transformation of freshly harvested ripe cherries into retail-ready beans.</p><p><span class=\"hl-overview\">Overall, the manufacturing process follows a linear six-stage sequence that can be divided into two main phases: wet processing and drying to yield graded green beans, followed by thermal roasting and valve-sealed packaging.</span></p><p>The sequence begins when ripe red cherries are hand-picked and immersed in water tanks so that unripe floating fruit can be skimmed away. <span class=\"hl-colloc\">Subsequently</span>, the dense cherries pass through a <span class=\"hl-colloc\">mechanical pulper</span> that strips off the outer skin, after which the beans are fermented for 18 to 36 hours to break down their sticky mucilage layer. Once clean, the beans are washed in fresh water and raked across open drying patios until they reach an <span class=\"hl-colloc\">optimal moisture content</span> of 11%.</p><p>In the fourth stage, dry parchment husks are removed through hulling, and optical sorters grade the green beans by size and density. <span class=\"hl-grammar\">These graded beans are then roasted in a drum roaster at 200–225°C for 10 to 14 minutes to caramelise their sugars before being <span class=\"hl-colloc\">rapidly quenched</span> with cool air</span>. Finally, the roasted coffee is sealed into retail bags fitted with one-way valves that allow carbon dioxide to vent safely.</p>"
  },
  {
    "id": "mwt1-5",
    "task": 1,
    "minWords": 150,
    "minutes": 20,
    "type": "Mock Task 1 • Map Comparison (Harbour Waterfront)",
    "prompt": "The two plans compare the layout of Northbridge Harbourfront in 2005 and its redeveloped layout in 2025. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.",
    "chartTitle": "Northbridge Harbourfront Redevelopment (2005 vs. 2025)",
    "visualType": "map",
    "mapBefore": [
      {
        "zone": "North Quay",
        "label": "Industrial freight warehouses & container crane dock"
      },
      {
        "zone": "West End",
        "label": "Open tarmac surface car park (250 spaces)"
      },
      {
        "zone": "Central Pier",
        "label": "Coal-fired power station & fencing"
      },
      {
        "zone": "South Road",
        "label": "Two-lane heavy lorry access highway"
      }
    ],
    "mapAfter": [
      {
        "zone": "North Quay",
        "label": "Timber public boardwalk, outdoor amphitheatre & ferry pier"
      },
      {
        "zone": "West End",
        "label": "Botanical pocket park & underground bike/EV garage"
      },
      {
        "zone": "Central Pier",
        "label": "Converted Maritime Museum + rooftop solar café"
      },
      {
        "zone": "South Road",
        "label": "Pedestrianised tram promenade & cycle lane"
      }
    ],
    "vocabChips": [
      "underwent comprehensive gentrification",
      "industrial footprint",
      "repurposed into",
      "pedestrianisation",
      "replaced entirely by"
    ],
    "outline": [
      "<strong>Introduction:</strong> Paraphrase hai bản đồ so sánh mặt bằng khu vực Northbridge Harbourfront năm 2005 và sau tái thiết năm 2025.",
      "<strong>Overview:</strong> Cảng công nghiệp nặng đã lột xác hoàn toàn thành không gian công cộng, văn hóa và giao thông xanh; 100% hạ tầng công nghiệp/xe tải bị thay thế hoặc cải tạo công năng.",
      "<strong>Body 1 (Khu phía Bắc &amp; Cầu tàu Trung tâm — North Quay &amp; Central Pier):</strong> Kho hàng và cần cẩu container ở North Quay được thay bằng đường dạo gỗ ven biển, nhà hát ngoài trời và bến phà; nhà máy nhiệt điện than ở Central Pier được cải tạo thành Bảo tàng Hàng hải kèm quán cà phê năng lượng mặt trời trên mái.",
      "<strong>Body 2 (Khu phía Tây &amp; Tuyến đường phía Nam — West End &amp; South Road):</strong> Bãi đỗ xe mặt đất 250 chỗ ở West End nhường chỗ cho công viên thực vật nhỏ và hầm gửi xe đạp/xe điện; đường xe tải 2 làn ở South Road trở thành phố đi bộ có tàu điện và làn xe đạp."
    ],
    "modelHtml": "<p>The two maps illustrate the spatial redevelopment of Northbridge Harbourfront between 2005 and 2025.</p><p><span class=\"hl-overview\">Overall, the waterfront underwent comprehensive gentrification over the twenty-year period, with its entire industrial footprint removed or converted into public leisure, cultural, and sustainable transport amenities.</span></p><p>The most dramatic changes occurred along the water’s edge. At North Quay, the industrial freight warehouses and container crane dock that operated in 2005 were <span class=\"hl-colloc\">replaced entirely by</span> a timber public boardwalk, an outdoor amphitheatre, and a passenger ferry pier. Nearby on Central Pier, the fenced-off coal-fired power station was not demolished outright; instead, <span class=\"hl-grammar\">the historic structure was <span class=\"hl-colloc\">repurposed into</span> a Maritime Museum crowned with a rooftop solar café</span>, turning a restricted energy site into a civic landmark.</p><p>Similar eco-friendly regeneration reshaped the landward zones. In the West End, the open tarmac car park accommodating 250 vehicles gave way to a botanical pocket park above an underground bicycle and electric-vehicle garage. Along the southern perimeter, South Road underwent full <span class=\"hl-colloc\">pedestrianisation</span>, transforming from a two-lane heavy lorry highway into a pedestrian tram promenade paired with a dedicated cycle lane.</p>"
  },
  {
    "id": "mwt1-6",
    "task": 1,
    "minWords": 150,
    "minutes": 20,
    "type": "Mock Task 1 • Doughnut Chart (Household Electricity)",
    "prompt": "The chart shows the percentage breakdown of annual household electricity consumption by end use in an average Canadian home in 2024. Summarize the information by selecting and reporting the main features.",
    "chartTitle": "Average Residential Electricity Use by Category (%, 2024)",
    "visualType": "doughnut",
    "chartData": {
      "labels": [
        "Space Heating (34%)",
        "Water Heating (19%)",
        "Appliances & Cooling (21%)",
        "Lighting (9%)",
        "EV Charging & Electronics (17%)"
      ],
      "datasets": [
        {
          "data": [
            34,
            19,
            21,
            9,
            17
          ],
          "backgroundColor": [
            "#b45b3e",
            "#0284c7",
            "#4f46e5",
            "#d97706",
            "#16a34a"
          ]
        }
      ]
    },
    "vocabChips": [
      "accounted for over half combined",
      "largest single share",
      "second-highest slice",
      "modest proportion",
      "nearly matched"
    ],
    "outline": [
      "<strong>Introduction:</strong> Paraphrase biểu đồ tròn phân bổ tỷ trọng tiêu thụ điện năng hằng năm theo 5 mục đích sử dụng trong một hộ gia đình Canada điển hình năm 2024.",
      "<strong>Overview:</strong> Nhu cầu sưởi ấm (không gian + nước nóng) chiếm hơn một nửa tổng điện năng (53%); thiết bị gia dụng &amp; làm mát đứng thứ hai, còn chiếu sáng chiếm tỷ trọng nhỏ nhất.",
      "<strong>Body 1 (Nhóm sưởi ấm chiếm ưu thế — Space Heating &amp; Water Heating):</strong> Sưởi không gian chiếm thị phần đơn lẻ lớn nhất (34%), kết hợp với đun nước nóng (19%) tạo thành 53% toàn bộ hóa đơn điện.",
      "<strong>Body 2 (3 nhóm còn lại — Appliances, EV/Electronics &amp; Lighting):</strong> Thiết bị gia dụng &amp; làm mát đứng thứ hai với 21% (nhỉnh hơn nước nóng 2 điểm %); sạc xe điện &amp; đồ điện tử đạt 17%; chiếu sáng thấp nhất chỉ 9%."
    ],
    "modelHtml": "<p>The doughnut chart breaks down annual electricity consumption across five domestic end-use categories in an average Canadian household in 2024.</p><p><span class=\"hl-overview\">Overall, thermal needs dominated residential power demand, with space and water heating accounting for over half of total electricity use combined. Appliances and cooling formed the second-largest individual slice, whereas lighting represented by far the smallest share.</span></p><p>Space heating claimed the <span class=\"hl-colloc\">largest single share</span> at 34%, reflecting Canada’s cold climate. When paired with water heating—which consumed a further 19%—the two heating categories <span class=\"hl-colloc\">accounted for over half combined</span> at 53% of the entire household load.</p><p>The remaining 47% was divided unequally among three everyday categories. Appliances and cooling constituted the <span class=\"hl-colloc\">second-highest slice</span> at 21%, narrowly outstripping water heating by two percentage points. Electric-vehicle charging and consumer electronics <span class=\"hl-colloc\">nearly matched</span> water heating as well, drawing 17% of annual consumption. <span class=\"hl-grammar\">By contrast, lighting accounted for only a <span class=\"hl-colloc\">modest proportion</span> of 9%, less than a third of the electricity devoted to space heating</span> and barely half that of EV charging and electronics.</p>"
  },
  {
    "id": "mwt1-7",
    "task": 1,
    "minWords": 150,
    "minutes": 20,
    "type": "Mock Task 1 • Bar Chart (Global Plastics Recycling)",
    "prompt": "The bar chart compares packaging waste disposal outcomes (Recycled, Incinerated, and Landfilled/Unrecovered) across four regions in 2024 (%). Summarize the information by selecting and reporting the main features, and make comparisons where relevant.",
    "chartTitle": "Regional Plastic Packaging Disposal Methods (%, 2024)",
    "visualType": "bar",
    "chartData": {
      "labels": [
        "European Union",
        "East Asia",
        "North America",
        "Latin America"
      ],
      "datasets": [
        {
          "label": "Recycled (%)",
          "data": [
            42,
            26,
            15,
            11
          ],
          "backgroundColor": "#16a34a"
        },
        {
          "label": "Incinerated (%)",
          "data": [
            36,
            44,
            19,
            6
          ],
          "backgroundColor": "#f59e0b"
        },
        {
          "label": "Landfilled / Unrecovered (%)",
          "data": [
            22,
            30,
            66,
            83
          ],
          "backgroundColor": "#64748b"
        }
      ]
    },
    "vocabChips": [
      "stark regional divergence",
      "highest recovery rate",
      "thermal waste-to-energy",
      "overwhelming reliance",
      "nearly fourfold difference"
    ],
    "outline": [
      "<strong>Introduction:</strong> Paraphrase biểu đồ cột so sánh tỷ lệ 3 phương thức xử lý rác thải bao bì nhựa (Recycled, Incinerated, Landfilled/Unrecovered) tại 4 khu vực năm 2024 (%).",
      "<strong>Overview:</strong> Phân hóa khu vực rất mạnh: EU và Đông Á xử lý phần lớn rác qua tái chế hoặc đốt thu hồi năng lượng, trong khi Bắc Mỹ và Mỹ Latinh phụ thuộc nặng nề vào chôn lấp.",
      "<strong>Body 1 (Nhóm EU &amp; Đông Á — ưu tiên tái chế/đốt):</strong> EU có tỷ lệ tái chế cao nhất (42%), kết hợp đốt (36%) giúp giữ tỷ lệ chôn lấp thấp nhất (22%); Đông Á dẫn đầu về đốt rác (44%), tái chế 26% và chôn lấp 30%.",
      "<strong>Body 2 (Nhóm Bắc Mỹ &amp; Mỹ Latinh — chôn lấp áp đảo):</strong> Bắc Mỹ chôn lấp tới 66% (đốt 19%, tái chế 15%); Mỹ Latinh chôn lấp cao nhất tới 83%, tái chế chỉ 11% (gần thấp hơn 4 lần EU) và đốt chỉ 6%."
    ],
    "modelHtml": "<p>The bar chart compares the percentage of plastic packaging waste that was recycled, incinerated, or landfilled and unrecovered across four major world regions in 2024.</p><p><span class=\"hl-overview\">Overall, disposal outcomes reveal a stark regional divergence: the European Union and East Asia diverted the vast majority of plastic waste into recycling or incineration, whereas North America and Latin America exhibited an overwhelming reliance on landfilling.</span></p><p>The European Union achieved the <span class=\"hl-colloc\">highest recovery rate</span>, recycling 42% of its plastic packaging and incinerating another 36%, which kept its landfilled or unrecovered share at a comparatively low 22%. East Asia also limited landfilling to 30%, though it leaned more heavily on <span class=\"hl-colloc\">thermal waste-to-energy</span> incineration (44%)—the highest incineration share of any region—alongside a 26% recycling rate.</p><p>In marked contrast, the two American regions relied predominantly on landfilling. Two-thirds (66%) of North America’s packaging ended up landfilled or unrecovered, leaving only 19% incinerated and 15% recycled. <span class=\"hl-grammar\">Latin America recorded the sharpest imbalance of all, with 83% landfilled, just 6% incinerated, and 11% recycled</span>—a <span class=\"hl-colloc\">nearly fourfold difference</span> compared with the European Union’s recycling rate.</p>"
  },
  {
    "id": "mwt1-8",
    "task": 1,
    "minWords": 150,
    "minutes": 20,
    "type": "Mock Task 1 • Line Graph (Renewable Cost Drop)",
    "prompt": "The line graph shows the average levelised cost of electricity (USD per MWh) for three technologies (Utility Solar PV, Onshore Wind, and Offshore Wind) globally from 2012 to 2024. Summarize the information by selecting and reporting the main features.",
    "chartTitle": "Global Average Levelised Cost of Electricity ($/MWh, 2012–2024)",
    "visualType": "line",
    "chartData": {
      "labels": [
        "2012",
        "2015",
        "2018",
        "2021",
        "2024"
      ],
      "datasets": [
        {
          "label": "Utility Solar PV ($/MWh)",
          "data": [
            195,
            110,
            64,
            45,
            38
          ],
          "borderColor": "#d97706",
          "backgroundColor": "rgba(217,119,6,0.1)",
          "tension": 0.3
        },
        {
          "label": "Offshore Wind ($/MWh)",
          "data": [
            175,
            150,
            108,
            78,
            66
          ],
          "borderColor": "#0284c7",
          "backgroundColor": "rgba(2,132,199,0.1)",
          "tension": 0.3
        },
        {
          "label": "Onshore Wind ($/MWh)",
          "data": [
            84,
            66,
            51,
            39,
            34
          ],
          "borderColor": "#16a34a",
          "backgroundColor": "rgba(22,163,74,0.1)",
          "tension": 0.3
        }
      ]
    },
    "vocabChips": [
      "plummeted by over 80%",
      "cost-competitive",
      "steepest initial drop",
      "narrowed substantially",
      "cheapest power source"
    ],
    "outline": [
      "<strong>Introduction:</strong> Paraphrase biểu đồ đường thể hiện chi phí sản xuất điện bình quân toàn cầu ($/MWh) của 3 công nghệ năng lượng tái tạo (Utility Solar PV, Offshore Wind, Onshore Wind) giai đoạn 2012–2024.",
      "<strong>Overview:</strong> Cả 3 công nghệ đều giảm giá mạnh; điện mặt trời giảm sâu nhất (hơn 80%) từ đắt nhất xuống sát mức rẻ nhất, còn điện gió trên bờ giữ vị trí rẻ nhất xuyên suốt.",
      "<strong>Body 1 (Cú giảm ngoạn mục của Solar PV &amp; Offshore Wind):</strong> Solar PV lao dốc mạnh nhất giai đoạn đầu từ $195 (2012) xuống $110 (2015) rồi $38/MWh (2024); Offshore Wind giảm đều hơn từ $175 xuống $66/MWh nhưng vẫn đắt nhất năm 2024.",
      "<strong>Body 2 (Vị thế ổn định của Onshore Wind &amp; thu hẹp khoảng cách):</strong> Onshore Wind giảm từ $84 xuống $34/MWh, giữ ngôi rẻ nhất cả 12 năm; khoảng cách giữa Solar PV và Onshore Wind thu hẹp từ $111 (2012) xuống chỉ còn $4/MWh (2024)."
    ],
    "modelHtml": "<p>The line graph traces the global average levelised cost of electricity, in US dollars per megawatt-hour, for utility-scale solar PV, offshore wind, and onshore wind between 2012 and 2024.</p><p><span class=\"hl-overview\">Overall, generation costs fell substantially for all three renewable technologies over the twelve-year period. Utility solar PV registered the most dramatic decline, dropping from the priciest option to nearly match onshore wind, which remained the cheapest power source throughout.</span></p><p>Utility solar PV experienced the <span class=\"hl-colloc\">steepest initial drop</span>. Starting at $195/MWh in 2012, its cost fell sharply to $110/MWh by 2015 and $64/MWh by 2018 before easing to $38/MWh in 2024—having <span class=\"hl-colloc\">plummeted by over 80%</span> overall. Offshore wind also became markedly cheaper, declining steadily from $175/MWh in 2012 to $108/MWh in 2018 and $66/MWh in 2024, yet it ended the period as the most expensive of the three.</p><p>Meanwhile, onshore wind maintained its lead as the <span class=\"hl-colloc\">cheapest power source</span> across every year shown, falling gradually from $84/MWh to $34/MWh. <span class=\"hl-grammar\">As a result, the cost gap between solar PV and onshore wind <span class=\"hl-colloc\">narrowed substantially</span> from $111/MWh in 2012 to just $4/MWh in 2024</span>, rendering both technologies highly <span class=\"hl-colloc\">cost-competitive</span>.</p>"
  },
  {
    "id": "mwt1-9",
    "task": 1,
    "minWords": 150,
    "minutes": 20,
    "type": "Mock Task 1 • Table (Healthcare Workforce Ratios)",
    "prompt": "The table compares doctors per 1,000 residents, nurses per 1,000 residents, average hospital stay length (days), and GDP spent on healthcare (%) in four OECD nations in 2023. Summarize the information by selecting and reporting the main features.",
    "chartTitle": "Selected OECD Health System Indicators (2023)",
    "visualType": "table",
    "tableHeaders": [
      "Country",
      "Doctors / 1,000",
      "Nurses / 1,000",
      "Avg Stay (days)",
      "Health % GDP"
    ],
    "tableRows": [
      [
        "Germany",
        "4.6",
        "12.1",
        "7.4",
        "12.6%"
      ],
      [
        "Japan",
        "2.7",
        "12.3",
        "16.0",
        "11.4%"
      ],
      [
        "United Kingdom",
        "3.2",
        "8.7",
        "6.8",
        "10.9%"
      ],
      [
        "South Korea",
        "2.6",
        "9.1",
        "18.2",
        "9.7%"
      ]
    ],
    "tableNote": "Data adapted from comparative health benchmarks.",
    "vocabChips": [
      "striking contrast",
      "considerably longer inpatient stays",
      "physician density",
      "highest expenditure share",
      "outnumbered doctors"
    ],
    "outline": [
      "<strong>Introduction:</strong> Paraphrase bảng so sánh 4 chỉ số hệ thống y tế (bác sĩ/1.000 dân, điều dưỡng/1.000 dân, số ngày nằm viện trung bình, % GDP cho y tế) tại 4 quốc gia OECD năm 2023.",
      "<strong>Overview:</strong> Tương phản rõ rệt giữa châu Âu và Đông Á về thời gian nằm viện (Nhật &amp; Hàn dài hơn gấp đôi Đức &amp; Anh); Đức dẫn đầu về mật độ bác sĩ và chi tiêu y tế, còn điều dưỡng luôn đông hơn bác sĩ ở cả 4 nước.",
      "<strong>Body 1 (Nhân lực y tế — Doctors &amp; Nurses per 1,000):</strong> Đức có mật độ bác sĩ cao nhất (4,6) vượt xa Anh (3,2), Nhật (2,7) và Hàn Quốc (2,6); về điều dưỡng, Nhật (12,3) và Đức (12,1) dẫn đầu, cao hơn hẳn Hàn Quốc (9,1) và Anh (8,7).",
      "<strong>Body 2 (Thời gian nằm viện &amp; Chi tiêu % GDP):</strong> Hàn Quốc (18,2 ngày) và Nhật Bản (16,0 ngày) có thời gian nằm viện rất dài, gấp hơn 2 lần Đức (7,4 ngày) và Anh (6,8 ngày); ngược lại Đức chi % GDP cao nhất (12,6%), tiếp đến Nhật (11,4%), Anh (10,9%) và Hàn Quốc thấp nhất (9,7%)."
    ],
    "modelHtml": "<p>The table compares four healthcare benchmarks—doctor and nurse ratios per 1,000 inhabitants, average inpatient stay duration, and healthcare spending as a share of GDP—across Germany, Japan, the United Kingdom, and South Korea in 2023.</p><p><span class=\"hl-overview\">Overall, a striking contrast separates the European and East Asian systems: Japan and South Korea recorded considerably longer hospital stays despite having fewer physicians per capita, whereas Germany posted the highest doctor density and expenditure share. In all four nations, nurses substantially outnumbered doctors.</span></p><p>In terms of staffing, Germany led in <span class=\"hl-colloc\">physician density</span> at 4.6 doctors per 1,000 residents, well ahead of the United Kingdom (3.2), Japan (2.7), and South Korea (2.6). Nursing ratios showed a different pairing, with Japan (12.3) and Germany (12.1) standing clearly above South Korea (9.1) and the UK (8.7).</p><p>Hospital stay lengths revealed the sharpest divide. <span class=\"hl-grammar\">Patients in South Korea (18.2 days) and Japan (16.0 days) experienced <span class=\"hl-colloc\">considerably longer inpatient stays</span>—more than double the averages in Germany (7.4 days) and the UK (6.8 days)</span>. Interestingly, longer stays did not correspond to higher national outlays: Germany allocated the <span class=\"hl-colloc\">highest expenditure share</span> at 12.6% of GDP, followed by Japan (11.4%) and the UK (10.9%), while South Korea spent the least at 9.7%.</p>"
  },
  {
    "id": "mwt1-10",
    "task": 1,
    "minWords": 150,
    "minutes": 20,
    "type": "Mock Task 1 • Process Diagram (Direct Air Carbon Capture)",
    "prompt": "The diagram depicts a closed-loop Direct Air Capture (DAC) facility that removes CO2 from ambient air and converts it into underground mineral rock. Summarize the information by selecting and reporting the main features.",
    "chartTitle": "Closed-Loop Direct Air Capture & Mineral Storage Cycle",
    "visualType": "process",
    "processSteps": [
      {
        "step": "1. Air Intake Arrays",
        "desc": "Electric fans draw ambient air across contactor chambers holding liquid hydroxide solvent."
      },
      {
        "step": "2. Carbon Binding",
        "desc": "CO2 binds chemically to produce carbonate solution; CO2-depleted air vents out."
      },
      {
        "step": "3. Pellet Reactor & Regeneration",
        "desc": "Solid pellets form and enter a calciner heated to 900°C, releasing pure CO2 gas."
      },
      {
        "step": "4. Solvent Loop Return",
        "desc": "Regenerated calcium oxide is hydrated and piped back to the air contactor for reuse."
      },
      {
        "step": "5. Compression & Dissolving",
        "desc": "Captured pure CO2 is compressed and mixed with deep saline water before injection."
      },
      {
        "step": "6. Basalt Mineralisation",
        "desc": "Injected carbonated water reacts with porous volcanic basalt (800m deep) to form solid rock."
      }
    ],
    "vocabChips": [
      "closed-loop regeneration",
      "chemically binds",
      "thermal calciner",
      "recycled continuously",
      "permanent mineralisation"
    ],
    "outline": [
      "<strong>Introduction:</strong> Paraphrase sơ đồ quy trình khép kín của nhà máy thu giữ carbon trực tiếp từ không khí (DAC) và khoáng hóa CO2 thành đá ngầm dưới lòng đất.",
      "<strong>Overview:</strong> Quy trình 6 bước kết hợp hai mạch chính: vòng tuần hoàn tái tạo dung môi hóa học (bước 1–4) và chuỗi nén – bơm – khoáng hóa vĩnh viễn ở độ sâu 800m (bước 5–6).",
      "<strong>Body 1 (Thu giữ CO2 &amp; Tái tạo dung môi khép kín — Bước 1 đến 4):</strong> Quạt điện hút không khí qua buồng tiếp xúc chứa dung môi hydroxide lỏng để liên kết hóa học với CO2 tạo dung dịch carbonate (khí sạch thoát ra); hạt rắn đi vào lò nung 900°C giải phóng khí CO2 tinh khiết, còn calcium oxide được thủy hóa bơm ngược về tái sử dụng.",
      "<strong>Body 2 (Nén, hòa tan &amp; Khoáng hóa — Bước 5 đến 6):</strong> Khí CO2 tinh khiết được nén và hòa tan vào nước mặn tầng sâu, sau đó bơm xuống tầng đá bazan xốp sâu 800m để phản ứng hóa học tạo thành đá rắn vĩnh viễn."
    ],
    "modelHtml": "<p>The diagram illustrates how a Direct Air Capture (DAC) facility extracts carbon dioxide from ambient air and locks it underground as solid mineral rock.</p><p><span class=\"hl-overview\">Overall, the six-stage operation integrates a closed-loop chemical regeneration cycle, which captures and releases pure CO2 while reusing its solvent continuously, with a final geological storage phase that permanently mineralises the gas deep underground.</span></p><p>The process starts at air intake arrays, where electric fans pull ambient air through contactor chambers containing a liquid hydroxide solvent. Inside these chambers, CO2 <span class=\"hl-colloc\">chemically binds</span> with the liquid to form a carbonate solution, allowing CO2-depleted air to vent back into the atmosphere. Next, solid pellets formed in a pellet reactor enter a <span class=\"hl-colloc\">thermal calciner</span> heated to 900°C, which separates and releases pure CO2 gas. Completing the <span class=\"hl-colloc\">closed-loop regeneration</span>, the leftover calcium oxide is hydrated and piped straight back to the air contactor to be <span class=\"hl-colloc\">recycled continuously</span>.</p><p>In the final two stages, the captured CO2 is compressed and dissolved into deep saline water. <span class=\"hl-grammar\">This carbonated mixture is then injected 800 metres underground into porous volcanic basalt, where natural reactions achieve <span class=\"hl-colloc\">permanent mineralisation</span></span> into solid rock.</p>"
  },
  {
    "id": "mwt1-11",
    "task": 1,
    "minWords": 150,
    "minutes": 20,
    "type": "Mock Task 1 • Mixed Chart & Table (Remote Work & Productivity)",
    "prompt": "The bar chart shows the average weekly days worked remotely across three firm sizes from 2019 to 2024, while the table presents employee retention and office footprint changes. Summarize the information by selecting and reporting the main features.",
    "chartTitle": "Average Weekly Remote Days (2019–2024) & Corporate Outcomes",
    "visualType": "mixed",
    "chartData": {
      "labels": [
        "2019",
        "2021",
        "2024"
      ],
      "datasets": [
        {
          "label": "Tech / Finance Firms",
          "data": [
            0.6,
            3.8,
            2.7
          ],
          "backgroundColor": "#4f46e5"
        },
        {
          "label": "Mid-Size Services",
          "data": [
            0.3,
            2.9,
            1.9
          ],
          "backgroundColor": "#0284c7"
        },
        {
          "label": "Traditional Manufacturing",
          "data": [
            0.1,
            0.9,
            0.5
          ],
          "backgroundColor": "#b45b3e"
        }
      ]
    },
    "tableHeaders": [
      "Sector (2024 vs 2019)",
      "Annual Turnover Change",
      "Office Space Change"
    ],
    "tableRows": [
      [
        "Tech / Finance Firms",
        "-4.2 percentage points",
        "-28% floor area"
      ],
      [
        "Mid-Size Services",
        "-2.5 percentage points",
        "-16% floor area"
      ],
      [
        "Traditional Manufacturing",
        "-0.4 percentage points",
        "-3% floor area"
      ]
    ],
    "tableNote": "Remote days averaged across full-time payroll.",
    "vocabChips": [
      "pandemic spike followed by hybrid stabilisation",
      "proportionally sharper office reductions",
      "improved retention",
      "markedly smaller shift"
    ],
    "outline": [
      "<strong>Introduction:</strong> Paraphrase biểu đồ kết hợp gồm biểu đồ cột (số ngày làm việc từ xa trung bình/tuần ở 3 nhóm ngành 2019–2024) và bảng dữ liệu (thay đổi tỷ lệ nghỉ việc &amp; diện tích văn phòng 2024 so với 2019).",
      "<strong>Overview:</strong> Cả 3 nhóm ngành đều chứng kiến cú bật mạnh năm 2021 rồi ổn định ở mức hybrid năm 2024; ngành áp dụng làm việc từ xa nhiều hơn đồng thời giảm tỷ lệ nghỉ việc và cắt giảm diện tích văn phòng mạnh hơn.",
      "<strong>Body 1 (Biểu đồ cột — Diễn biến số ngày remote 2019 → 2021 → 2024):</strong> Tech/Finance dẫn đầu xuyên suốt (0,6 → 3,8 → 2,7 ngày/tuần); Mid-Size Services theo sát (0,3 → 2,9 → 1,9 ngày); Traditional Manufacturing thay đổi rất ít (0,1 → 0,9 → 0,5 ngày).",
      "<strong>Body 2 (Bảng số liệu — Tác động đến giữ chân nhân sự &amp; diện tích văn phòng):</strong> Tech/Finance giảm nghỉ việc -4,2 điểm % và cắt 28% mặt bằng; Mid-Size Services giảm -2,5 điểm % và 16% mặt bằng; Manufacturing gần như không đổi (-0,4 điểm % và -3%)."
    ],
    "modelHtml": "<p>The bar chart tracks the average number of remote working days per week across three business sectors in 2019, 2021, and 2024, while the accompanying table details corresponding shifts in annual staff turnover and office floor space between 2019 and 2024.</p><p><span class=\"hl-overview\">Overall, every sector experienced a sharp pandemic spike in 2021 followed by hybrid stabilisation in 2024 at levels well above pre-2019 baselines. Crucially, sectors with higher remote-work adoption also achieved stronger retention gains and proportionally sharper office reductions.</span></p><p>Tech and finance firms led remote working throughout, jumping from 0.6 days per week in 2019 to a peak of 3.8 days in 2021 before settling at 2.7 days in 2024. Mid-size service companies mirrored this curve at slightly lower levels, rising from 0.3 to 2.9 days and stabilising at 1.9 days. By contrast, traditional manufacturing underwent a <span class=\"hl-colloc\">markedly smaller shift</span>, peaking at 0.9 days in 2021 and easing to 0.5 days by 2024.</p><p>The table reinforces this hierarchy. <span class=\"hl-grammar\">Tech and finance achieved the most <span class=\"hl-colloc\">improved retention</span>—cutting annual turnover by 4.2 percentage points—while shrinking office space by 28%</span>, followed by mid-size services (-2.5 percentage points; -16% floor area), whereas manufacturing barely moved (-0.4 percentage points; -3%).</p>"
  },
  {
    "id": "mwt1-12",
    "task": 1,
    "minWords": 150,
    "minutes": 20,
    "type": "Mock Task 1 • Bar Chart (Youth Media Consumption)",
    "prompt": "The bar chart illustrates average daily minutes spent by teenagers (13–17) across five media activities in 2014 and 2024. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.",
    "chartTitle": "Average Daily Media Engagement Among Ages 13–17 (Minutes, 2014 vs. 2024)",
    "visualType": "bar",
    "chartData": {
      "labels": [
        "Short-Form Video",
        "Gaming",
        "Broadcast TV",
        "Print Reading",
        "Podcasts / Audio"
      ],
      "datasets": [
        {
          "label": "2014 (mins/day)",
          "data": [
            18,
            62,
            118,
            34,
            14
          ],
          "backgroundColor": "#64748b"
        },
        {
          "label": "2024 (mins/day)",
          "data": [
            124,
            88,
            32,
            19,
            36
          ],
          "backgroundColor": "#b45b3e"
        }
      ]
    },
    "vocabChips": [
      "supplanted broadcast TV",
      "nearly sevenfold surge",
      "steepest contraction",
      "print reading eroded",
      "audio engagement more than doubled"
    ],
    "outline": [
      "<strong>Introduction:</strong> Paraphrase biểu đồ cột so sánh thời gian trung bình mỗi ngày (phút) thanh thiếu niên 13–17 tuổi dành cho 5 hoạt động truyền thông năm 2014 và 2024.",
      "<strong>Overview:</strong> Sự thay đổi ngôi vương rõ rệt: video ngắn bùng nổ gần 7 lần thay thế hoàn toàn truyền hình truyền thống; game và podcast đều tăng, trong khi TV và báo/sách in thu hẹp mạnh.",
      "<strong>Body 1 (3 hoạt động tăng trưởng — Short-Form Video, Gaming, Podcasts):</strong> Short-Form Video nhảy vọt từ 18 phút (2014) lên 124 phút/ngày (2024), dẫn đầu tuyệt đối; Gaming tăng từ 62 lên 88 phút (đứng thứ hai); Podcasts/Audio tăng hơn gấp đôi từ 14 lên 36 phút.",
      "<strong>Body 2 (2 hoạt động suy giảm — Broadcast TV &amp; Print Reading):</strong> Broadcast TV chịu cú sụt mạnh nhất từ vị trí số 1 (118 phút) xuống chỉ còn 32 phút (thấp hơn cả Podcasts); Print Reading giảm gần một nửa từ 34 xuống 19 phút, thấp nhất năm 2024."
    ],
    "modelHtml": "<p>The bar chart compares the average number of minutes per day that teenagers aged 13 to 17 spent on five media activities in 2014 and 2024.</p><p><span class=\"hl-overview\">Overall, adolescent media habits shifted decisively from legacy broadcast and print formats toward interactive and mobile-first content. Short-form video supplanted broadcast television as the dominant pastime, while gaming and audio also expanded substantially.</span></p><p>Short-form video recorded the most dramatic transformation, undergoing a <span class=\"hl-colloc\">nearly sevenfold surge</span> from just 18 minutes per day in 2014 to a commanding 124 minutes in 2024. Gaming remained the second-largest activity in 2024 after climbing steadily from 62 to 88 minutes daily. Meanwhile, <span class=\"hl-colloc\">audio engagement more than doubled</span>, with podcasts and audio rising from 14 minutes—the lowest figure in 2014—to 36 minutes a decade later.</p><p>Traditional formats moved sharply in the opposite direction. Broadcast television suffered the <span class=\"hl-colloc\">steepest contraction</span>, plunging from a leading 118 minutes per day in 2014 to merely 32 minutes in 2024, falling even below podcasts. <span class=\"hl-grammar\">At the same time, <span class=\"hl-colloc\">print reading eroded</span> by nearly half from 34 to 19 minutes daily</span>, finishing as the least popular teenage media activity.</p>"
  }
];

  const t2 = [
  {
    "id": "mw2-1",
    "task": 2,
    "minWords": 250,
    "minutes": 40,
    "type": "Mock Task 2 • Congestion & Public Transport (Opinion)",
    "prompt": "Some governments invest heavily in widening highways to reduce traffic congestion, while others believe subsidies for public transport and congestion charges are far more effective. To what extent do you agree or disagree that expanding roads fails to solve urban congestion?",
    "vocabChips": [
      "induced demand",
      "bottleneck alleviation",
      "modal shift",
      "marginal commuter",
      "fiscal sustainability"
    ],
    "outline": [
      "<strong>Introduction:</strong> Paraphrase tranh luận giữa mở rộng đường cao tốc so với trợ giá giao thông công cộng + thu phí tắc nghẽn; khẳng định hoàn toàn đồng ý rằng mở rộng đường không giải quyết được kẹt xe đô thị.",
      "<strong>Body 1 (Vì sao mở rộng đường thất bại — Induced Demand):</strong> Thừa nhận mở thêm làn giúp thông thoáng ngắn hạn (bottleneck alleviation), nhưng tạo ra \"nhu cầu phát sinh\" (induced demand) kéo thêm người đi ô tô và làm tăng gánh nặng bảo trì ngân sách.",
      "<strong>Body 2 (Giải pháp hiệu quả hơn — Public Transit &amp; Congestion Charges):</strong> Phí tắc nghẽn theo khung giờ cao điểm (như London, Singapore) thúc đẩy người đi làm biên (marginal commuter) chuyển phương tiện; nguồn thu tái đầu tư vào metro/xe buýt tốc độ cao tạo dịch chuyển bền vững (modal shift).",
      "<strong>Conclusion:</strong> Tái khẳng định mở rộng mặt đường chỉ trì hoãn chứ không chữa tận gốc kẹt xe; kết hợp định giá đường và vận tải công cộng mới đảm bảo giao thông bền vững."
    ],
    "modelHtml": "<p>Urban planners have long debated whether chronic city gridlock is best tackled by adding highway lanes or by pairing public transit investment with road pricing. <span class=\"hl-overview\">I strongly agree that expanding road capacity fails to resolve urban congestion in the long run, because wider highways inevitably generate additional private car traffic whereas transit subsidies and congestion charges address demand directly.</span></p><p>Although widening arterial roads can deliver brief <span class=\"hl-colloc\">bottleneck alleviation</span> immediately after construction, decades of transport research demonstrate that the relief rarely lasts. This paradox stems from <span class=\"hl-colloc\">induced demand</span>: once a newly widened motorway promises faster peak-hour trips, drivers who previously travelled off-peak, carpooled, or rode trains switch back to driving alone, while developers build further car-dependent suburbs along the corridor. <span class=\"hl-grammar\">Within five to ten years, expanded highways typically return to pre-construction congestion levels</span> while leaving municipalities with heavier maintenance bills that undermine <span class=\"hl-colloc\">fiscal sustainability</span> and worsen urban air pollution.</p><p>By contrast, combining congestion pricing with reliable public transport alters commuter behaviour at its root. Charging motorists to enter central districts during rush hours nudges the <span class=\"hl-colloc\">marginal commuter</span>—whose trip is flexible in time or mode—to shift toward rail, bus rapid transit, or cycling. Crucially, cities such as Stockholm and Singapore ring-fence toll revenue to expand bus frequency, add dedicated lanes, and subsidise off-peak fares. <span class=\"hl-grammar\">When commuters experience faster, cheaper, and cleaner alternatives to driving, a durable <span class=\"hl-colloc\">modal shift</span> takes hold</span> that frees road space even for emergency vehicles and essential freight.</p><p>In conclusion, pouring concrete into wider urban highways treats a symptom while fuelling the underlying problem of car dependency. Lasting relief from gridlock requires managing road demand through smart pricing and reinvesting those proceeds into high-capacity public transport.</p>"
  },
  {
    "id": "mw2-2",
    "task": 2,
    "minWords": 250,
    "minutes": 40,
    "type": "Mock Task 2 • Preventive Medicine Budget (Discussion)",
    "prompt": "Public health budgets are often spent primarily on building hospitals and treating illnesses, rather than funding preventive education and healthy living programmes. Discuss both priorities and give your own opinion.",
    "vocabChips": [
      "curative infrastructure",
      "preventive intervention",
      "cost-effective yield",
      "chronic disease burden",
      "clinical triage"
    ],
    "outline": [
      "<strong>Introduction:</strong> Paraphrase bài toán phân bổ ngân sách y tế công giữa xây bệnh viện điều trị (curative) và chương trình phòng ngừa/lối sống lành mạnh (preventive); nêu rõ quan điểm: cả hai đều thiết yếu nhưng cần dịch chuyển tỷ trọng lớn hơn sang phòng bệnh.",
      "<strong>Body 1 (Lý do cần ưu tiên hạ tầng điều trị — Curative Infrastructure):</strong> Bệnh viện, phòng cấp cứu và công nghệ chẩn đoán là tuyến phòng thủ sinh tử trước tai nạn, dịch bệnh cấp tính và dân số già hóa; thiếu năng lực điều trị gây quá tải và tử vong tức thì.",
      "<strong>Body 2 (Lý do cần đẩy mạnh phòng ngừa + Quan điểm cá nhân — Preventive Intervention):</strong> Phần lớn chi phí y tế dài hạn đến từ bệnh mạn tính có thể phòng tránh (tim mạch, tiểu đường tuýp 2); đầu tư tiêm chủng, giáo dục dinh dưỡng và sàng lọc sớm mang lại hiệu suất chi phí vượt trội và giảm tải ngược lại cho bệnh viện.",
      "<strong>Conclusion:</strong> Tổng kết: không thể cắt bỏ ngân sách chữa bệnh, nhưng tái cân bằng nguồn lực mạnh hơn cho y tế dự phòng là con đường duy nhất bảo vệ cả sức khỏe cộng đồng lẫn ngân sách quốc gia."
    ],
    "modelHtml": "<p>Governments face a perpetual dilemma when allocating limited healthcare budgets between expanding hospitals for acute treatment and financing long-term preventive campaigns. <span class=\"hl-overview\">While robust clinical capacity remains indispensable for immediate survival, I believe health ministries should shift a significantly larger share of public funding toward preventive intervention, as curbing avoidable illness protects both citizens and hospital systems over time.</span></p><p>Advocates for prioritising <span class=\"hl-colloc\">curative infrastructure</span> raise compelling, immediate concerns. Trauma victims, cancer patients, and elderly citizens with complex emergencies cannot wait for decade-long lifestyle programmes to take effect; they require well-equipped emergency wards, modern surgical theatres, and trained specialists today. Moreover, ageing demographics across developed and emerging nations place relentless pressure on <span class=\"hl-colloc\">clinical triage</span> and intensive care beds. <span class=\"hl-grammar\">Were governments to underfund hospitals in pursuit of long-term education campaigns, waiting lists would lengthen dangerously</span> and preventable mortality from acute conditions would rise sharply.</p><p>Nevertheless, devoting almost the entire health budget to treatment resembles mopping a floor without turning off a leaking tap. A vast proportion of modern hospital admissions stems from the <span class=\"hl-colloc\">chronic disease burden</span>—chiefly cardiovascular illness, hypertension, and type 2 diabetes—which is heavily linked to diet, inactivity, and tobacco. <span class=\"hl-colloc\">Preventive intervention</span>, including childhood vaccination, subsidised cancer screening, school nutrition standards, and anti-smoking initiatives, delivers a far higher <span class=\"hl-colloc\">cost-effective yield</span> per dollar spent. <span class=\"hl-grammar\">Every case of severe diabetes or heart disease averted through early community care spares patients years of suffering</span> while freeing hospital beds and specialist staff for unavoidable emergencies.</p><p>In conclusion, acute hospitals and preventive health are complementary rather than competing missions. However, gradually rebalancing budgets toward early screening and healthier public environments is the most sustainable way to keep curative care affordable and effective.</p>"
  },
  {
    "id": "mw2-3",
    "task": 2,
    "minWords": 250,
    "minutes": 40,
    "type": "Mock Task 2 • University Tuition vs Apprenticeships (Advantages/Disadvantages)",
    "prompt": "In many countries, governments encourage school leavers to choose vocational apprenticeships instead of traditional academic university degrees. Do the advantages of this policy outweigh the disadvantages?",
    "vocabChips": [
      "vocational competence",
      "graduate underemployment",
      "earn-while-learning",
      "theoretical breadth",
      "mobility ceiling"
    ],
    "outline": [
      "<strong>Introduction:</strong> Paraphrase xu hướng chính phủ khuyến khích học sinh tốt nghiệp phổ thông chọn học nghề (vocational apprenticeships) thay vì đại học truyền thống; khẳng định lợi ích vượt trội bất lợi nếu hệ thống đào tạo nghề được nâng chuẩn và mở đường liên thông.",
      "<strong>Body 1 (Bất lợi / Rủi ro — Theoretical Breadth &amp; Mobility Ceiling):</strong> Chương trình học nghề hẹp có thể thiếu nền tảng lý thuyết rộng (theoretical breadth), khiến người lao động khó thích nghi khi công nghệ thay đổi hoặc vấp trần thăng tiến (mobility ceiling) do định kiến bằng cấp.",
      "<strong>Body 2 (Lợi ích vượt trội — Earn-While-Learning &amp; Graduate Underemployment):</strong> Giải quyết tình trạng cử nhân thất nghiệp/làm trái ngành (graduate underemployment) và nợ học phí nhờ mô hình vừa học vừa có lương (earn-while-learning); trực tiếp lấp đầy cơn khát nhân lực kỹ thuật cao (năng lượng xanh, tự động hóa, y tế).",
      "<strong>Conclusion:</strong> Khẳng định lợi ích kinh tế và xã hội của đào tạo nghề vượt trội hạn chế, đặc biệt khi đi kèm cơ chế liên thông đại học và chứng chỉ được tôn trọng."
    ],
    "modelHtml": "<p>To counter skills shortages and soaring higher-education debt, many governments are actively steering school leavers toward structured vocational apprenticeships instead of conventional university degrees. <span class=\"hl-overview\">Although narrow technical training can carry risks of slower career mobility if poorly designed, I contend that the economic and practical advantages of expanding apprenticeships clearly outweigh the disadvantages.</span></p><p>Critics of vocational tracks point to legitimate long-term limitations. Traditional university programmes cultivate <span class=\"hl-colloc\">theoretical breadth</span>, analytical writing, and cross-disciplinary habits that help graduates pivot when specific industries contract. By contrast, an apprentice trained exclusively on one narrow production line may struggle if automation renders that role obsolete. In addition, lingering social prestige attached to academic diplomas can impose an unfair <span class=\"hl-colloc\">mobility ceiling</span>, restricting skilled tradespeople from senior management posts. <span class=\"hl-grammar\">Unless governments establish clear pathways for apprentices to earn advanced qualifications later in life, vocational routes risk being viewed as second-tier options</span>.</p><p>Despite these drawbacks, modern apprenticeships deliver decisive gains for both young adults and national economies. First, the <span class=\"hl-colloc\">earn-while-learning</span> model allows trainees to acquire industry-certified <span class=\"hl-colloc\">vocational competence</span> while drawing a salary, sparing families years of tuition debt. Second, apprenticeships directly combat <span class=\"hl-colloc\">graduate underemployment</span>, a growing phenomenon in which degree holders compete for entry-level clerical jobs that require no university training. <span class=\"hl-grammar\">Meanwhile, economies urgently need certified electricians, renewable-energy technicians, software testers, and healthcare assistants</span>—fields where dual-system countries such as Germany and Switzerland achieve remarkably low youth unemployment and strong middle-class wages.</p><p>In conclusion, while vocational curricula must incorporate digital adaptability and lifelong progression routes to prevent career dead ends, promoting high-quality apprenticeships reduces student debt, aligns training with real labour demand, and yields far greater benefits than drawbacks.</p>"
  },
  {
    "id": "mw2-4",
    "task": 2,
    "minWords": 250,
    "minutes": 40,
    "type": "Mock Task 2 • Historic Buildings vs New Housing (Discussion)",
    "prompt": "Some city planners argue that ageing historic districts should be preserved strictly at all costs, whereas others maintain they should be cleared for modern high-density housing. Discuss both views and give your opinion.",
    "vocabChips": [
      "architectural heritage",
      "housing affordability crisis",
      "adaptive reuse",
      "cultural continuity",
      "urban density"
    ],
    "outline": [
      "<strong>Introduction:</strong> Paraphrase tranh luận quy hoạch đô thị giữa bảo tồn nghiêm ngặt các khu phố cổ hay giải tỏa để xây nhà ở cao tầng hiện đại; nêu rõ quan điểm ủng hộ mô hình bảo tồn có chọn lọc kết hợp tái sử dụng thích ứng (adaptive reuse).",
      "<strong>Body 1 (Quan điểm giải tỏa xây nhà ở mật độ cao — Housing Affordability &amp; Urban Density):</strong> Áp lực khủng hoảng giá nhà (housing affordability crisis) khiến đất trung tâm cực kỳ khan hiếm; tăng mật độ đô thị (urban density) gần trục giao thông công cộng giúp giảm tiền thuê, tiết kiệm năng lượng và thay thế các công trình xuống cấp mất an toàn.",
      "<strong>Body 2 (Quan điểm bảo tồn + Lập trường cá nhân — Architectural Heritage &amp; Adaptive Reuse):</strong> Di sản kiến trúc tạo bản sắc văn hóa (cultural continuity) và sức hút du lịch không thể phục dựng một khi đã phá bỏ; giải pháp tối ưu là giữ nguyên mặt tiền/công trình di sản tiêu biểu qua tái sử dụng thích ứng (adaptive reuse), đồng thời tái phát triển các công trình cũ không có giá trị kiến trúc.",
      "<strong>Conclusion:</strong> Tổng kết: đô thị hiện đại không cần đánh đổi hoàn toàn giữa ký ức lịch sử và chỗ ở cho thế hệ mới nếu áp dụng quy hoạch phân tầng linh hoạt."
    ],
    "modelHtml": "<p>As metropolitan populations swell, city planners increasingly clash over whether ageing historic quarters should be protected unconditionally or cleared to make room for high-density modern housing. <span class=\"hl-overview\">While both housing expansion and heritage protection address vital civic needs, I believe cities should reject rigid extremes in favour of selective preservation paired with adaptive reuse.</span></p><p>Proponents of redevelopment highlight the severity of the contemporary <span class=\"hl-colloc\">housing affordability crisis</span>. In booming capitals, preserving low-rise districts near central job hubs restricts housing supply and pushes young families into distant suburbs with punishing commutes. Increasing <span class=\"hl-colloc\">urban density</span> around existing transit lines allows far more residents to live within walking distance of schools and offices, lowering per-capita carbon emissions. Furthermore, many ageing structures lack earthquake reinforcement, modern fire escapes, or thermal insulation. <span class=\"hl-grammar\">Retaining structurally unsound buildings merely because they are old consumes scarce land and public maintenance budgets</span> that could deliver safe, energy-efficient apartments.</p><p>Conversely, conservationists rightly warn that demolishing <span class=\"hl-colloc\">architectural heritage</span> inflicts permanent cultural loss. Historic streetscapes anchor <span class=\"hl-colloc\">cultural continuity</span>, foster neighbourhood pride, and sustain local artisans and heritage tourism that generic glass towers cannot replicate. In my view, smart urban governance distinguishes landmark districts from ordinary dilapidated stock. <span class=\"hl-grammar\">Through <span class=\"hl-colloc\">adaptive reuse</span>—preserving historically significant facades while retrofitting interiors into modern flats, libraries, or coworking hubs—cities can honour collective memory without freezing residential supply</span>, while permitting higher-density redevelopment on structurally obsolete sites of minimal historical value.</p><p>In conclusion, neither wholesale demolition nor indiscriminate preservation serves growing cities well. A balanced strategy that safeguards authentic landmarks creatively while upgrading low-value ageing plots meets both cultural and housing imperatives.</p>"
  },
  {
    "id": "mw2-5",
    "task": 2,
    "minWords": 250,
    "minutes": 40,
    "type": "Mock Task 2 • Space Exploration Funding (Opinion)",
    "prompt": "Critics contend that billions spent on space exploration would be far better directed toward solving poverty and climate change on Earth. To what extent do you agree or disagree?",
    "vocabChips": [
      "opportunity cost",
      "earth-observation satellites",
      "spin-off innovation",
      "fraction of public budgets",
      "climate telemetry"
    ],
    "outline": [
      "<strong>Introduction:</strong> Paraphrase ý kiến chỉ trích rằng hàng tỷ USD chi cho khám phá không gian nên chuyển sang xóa đói giảm nghèo và chống biến đổi khí hậu; nêu rõ lập trường không đồng ý cắt bỏ vì ngân sách không gian thực tế rất nhỏ nhưng tạo ra công cụ thiết yếu cho chính bài toán khí hậu và phát triển.",
      "<strong>Body 1 (Thừa nhận chi phí cơ hội — Opportunity Cost):</strong> Đói nghèo, y tế cơ bản và thích ứng khí hậu rõ ràng mang lại nhu cầu cấp bách hơn, nên công chúng dễ lo ngại về chi phí cơ hội (opportunity cost) khi thấy các sứ mệnh tốn kém mang tính phô trương.",
      "<strong>Body 2 (Lý do không nên cắt bỏ — Fraction of Public Budgets &amp; Climate Telemetry):</strong> Thực tế ngân sách không gian dân sự chỉ chiếm phần rất nhỏ trong chi tiêu công (fraction of public budgets); vệ tinh quan sát Trái Đất (earth-observation satellites) cung cấp dữ liệu khí hậu chính xác (climate telemetry), cảnh báo thiên tai sớm và nhiều phát minh lan tỏa (spin-off innovation) phục vụ nông nghiệp, nước sạch và y tế.",
      "<strong>Conclusion:</strong> Khẳng định đối lập giữa chi tiêu không gian và phúc lợi mặt đất là ngộ nhận; đầu tư không gian có kỷ luật chính là đòn bẩy khoa học để giải quyết tốt hơn các thách thức trên Trái Đất."
    ],
    "modelHtml": "<p>Whenever space agencies announce multibillion-dollar launch programmes, critics argue that the <span class=\"hl-colloc\">opportunity cost</span> is unacceptable while millions face poverty and accelerating climate disruption on Earth. <span class=\"hl-overview\">Although social welfare and decarbonisation must always command the lion’s share of national budgets, I disagree with redirecting space funding entirely, because aerospace research consumes only a tiny fraction of public spending yet supplies indispensable tools for tackling earthly crises.</span></p><p>Scepticism toward headline-grabbing space budgets is understandable from a humanitarian perspective. With widening inequality, strained rural clinics, and coastal communities threatened by rising seas, taxpayers legitimately demand clear evidence that public funds serve immediate human needs. Vanity missions designed primarily for geopolitical prestige are indeed hard to defend when basic sanitation and clean-energy transitions remain underfunded, reinforcing the need for strict parliamentary oversight over space agencies.</p><p>Nevertheless, treating space science and terrestrial welfare as zero-sum rivals rests on a flawed premise. Civil space agencies typically account for well under one percent—a minuscule <span class=\"hl-colloc\">fraction of public budgets</span> compared with defence, healthcare, or fossil-fuel subsidies—yet their returns directly serve Earth’s most urgent goals. <span class=\"hl-colloc\">Earth-observation satellites</span> provide continuous <span class=\"hl-colloc\">climate telemetry</span>, measuring ice-sheet melt, methane leaks, and drought patterns while giving coastal nations days of advance warning before cyclones strike. <span class=\"hl-grammar\">Equally valuable is <span class=\"hl-colloc\">spin-off innovation</span>: water-purification systems, high-efficiency solar cells, and compact medical sensors pioneered for orbital missions have improved living standards far beyond laboratories</span>.</p><p>In conclusion, cutting space exploration would yield negligible savings for antipoverty programmes while blinding humanity to vital environmental data. Sustaining disciplined, science-driven space investment strengthens rather than undermines our capacity to protect life on Earth.</p>"
  },
  {
    "id": "mw2-6",
    "task": 2,
    "minWords": 250,
    "minutes": 40,
    "type": "Mock Task 2 • Ultra-Processed Foods Tax (Problem–Solution)",
    "prompt": "Consumption of ultra-processed food has climbed sharply worldwide, contributing to rising obesity and metabolic illness. What are the main causes of this trend, and what measures can governments and schools adopt?",
    "vocabChips": [
      "palatable convenience",
      "time-poor households",
      "fiscal disincentive",
      "front-of-pack labelling",
      "subsidising fresh produce"
    ],
    "outline": [
      "<strong>Introduction:</strong> Paraphrase thực trạng tiêu thụ thực phẩm siêu chế biến (ultra-processed food) tăng vọt toàn cầu kéo theo béo phì và bệnh chuyển hóa; nêu mục tiêu phân tích nguyên nhân kinh tế – lối sống và các biện pháp phối hợp từ chính phủ và nhà trường.",
      "<strong>Body 1 (Nguyên nhân — Time-Poor Households &amp; Palatable Convenience):</strong> (1) Các hộ gia đình thiếu thời gian (time-poor households) với lịch làm việc kéo dài chọn đồ ăn sẵn nhanh gọn, giá rẻ hơn rau củ tươi; (2) Công nghiệp thực phẩm thiết kế công thức siêu ngon miệng (palatable convenience) giàu đường – muối – chất béo kết hợp tiếp thị dày đặc.",
      "<strong>Body 2 (Giải pháp từ chính phủ &amp; nhà trường — Fiscal Disincentive, Labelling &amp; Fresh Produce):</strong> Chính phủ áp thuế sức khỏe (fiscal disincentive) với đồ uống nhiều đường/đồ ăn siêu chế biến, dùng nguồn thu trợ giá nông sản tươi (subsidising fresh produce) và bắt buộc dán nhãn cảnh báo mặt trước (front-of-pack labelling); nhà trường loại bỏ máy bán nước ngọt, nâng chuẩn bữa ăn học đường và dạy kỹ năng nấu ăn thực hành.",
      "<strong>Conclusion:</strong> Tổng kết: đảo ngược xu hướng thực phẩm siêu chế biến đòi hỏi thay đổi cả cấu trúc giá – thông tin trên thị trường lẫn thói quen ăn uống ngay từ tuổi học đường."
    ],
    "modelHtml": "<p>Ultra-processed products—ranging from sugary cereals and packaged snacks to reconstituted ready meals—now supply an alarming share of daily calories worldwide, fuelling rising rates of obesity and metabolic disease. <span class=\"hl-overview\">This dietary shift is driven primarily by intense time pressure on working families and aggressive food engineering, yet coordinated fiscal policies from governments and nutrition reforms in schools can reverse it effectively.</span></p><p>Two reinforcing economic and behavioural forces explain the surge in ultra-processed consumption. First, <span class=\"hl-colloc\">time-poor households</span> juggling long commutes and dual shift schedules often lack the hours or energy to shop for and prepare fresh meals from scratch, turning instead to shelf-stable snacks that cost less per calorie than fresh vegetables or lean protein. Second, multinational food corporations engineer products specifically for <span class=\"hl-colloc\">palatable convenience</span>, calibrating precise ratios of sugar, salt, and refined fats to override natural satiety cues while saturating television and social media with persuasive promotions.</p><p>Tackling these drivers requires decisive intervention from both policymakers and educational institutions. Governments should introduce tiered health taxes on sugary drinks and heavily processed snacks as a clear <span class=\"hl-colloc\">fiscal disincentive</span>, while earmarking the resulting revenue for <span class=\"hl-colloc\">subsidising fresh produce</span> in low-income neighbourhoods. Mandatory, colour-coded <span class=\"hl-colloc\">front-of-pack labelling</span> would further empower busy shoppers to spot excessive sugar or sodium at a glance. <span class=\"hl-grammar\">Simultaneously, schools should ban vending machines stocked with sweetened beverages, serve freshly cooked canteen lunches, and embed practical cooking classes into the curriculum</span> so children build healthy habits early.</p><p>In conclusion, convenience pressures and engineered palatability lie at the heart of modern dietary decline. Combining smart taxation, transparent labelling, and hands-on school nutrition programmes can make wholesome eating both affordable and habitual.</p>"
  },
  {
    "id": "mw2-7",
    "task": 2,
    "minWords": 250,
    "minutes": 40,
    "type": "Mock Task 2 • Youth Civic Participation & News (Two-Part)",
    "prompt": "Fewer young adults read traditional newspapers or watch nightly news broadcasts, relying instead on short social-media clips. Why is this happening, and does it pose a serious threat to informed civic debate?",
    "vocabChips": [
      "algorithmic curation",
      "echo chamber",
      "attention fragmentation",
      "civic literacy",
      "source verification"
    ],
    "outline": [
      "<strong>Introduction:</strong> Paraphrase xu hướng người trẻ rời bỏ báo in/bản tin truyền hình để xem tin qua video ngắn trên mạng xã hội; trả lời cả 2 vế: nguyên nhân từ thuật toán cá nhân hóa &amp; rào cản thu phí báo chí, và thực sự tạo mối đe dọa nghiêm trọng cho tranh luận công dân nếu thiếu kỹ năng kiểm chứng.",
      "<strong>Body 1 (Trả lời câu hỏi 1 — Nguyên nhân):</strong> (1) Thuật toán tuyển chọn (algorithmic curation) đẩy tin ngắn miễn phí, trực quan đúng gu và hợp nhịp sống bận rộn; (2) Nhiều tờ báo uy tín đặt tường thu phí (paywall) khiến sinh viên/người trẻ khó tiếp cận.",
      "<strong>Body 2 (Trả lời câu hỏi 2 — Mức độ đe dọa đến tranh luận công dân):</strong> Dù giúp giới trẻ tiếp cận nhanh sự kiện toàn cầu, định dạng ngắn gây vụn vỡ chú ý (attention fragmentation), nhốt người xem trong buồng vang (echo chamber) và làm suy yếu năng lực kiểm chứng nguồn (source verification) lẫn hiểu biết công dân (civic literacy).",
      "<strong>Conclusion:</strong> Tổng kết: tiện lợi và miễn phí thúc đẩy thói quen xem tin ngắn, nhưng để bảo vệ tranh luận dân chủ lành mạnh cần đưa giáo dục truyền thông vào trường học và khuyến khích báo chí chất lượng tiếp cận giới trẻ."
    ],
    "modelHtml": "<p>Traditional print newspapers and scheduled evening television bulletins have steadily lost younger audiences, who increasingly follow current affairs through thirty-second clips on social media. <span class=\"hl-overview\">This transition stems chiefly from frictionless algorithmic delivery and rising paywalls on legacy journalism, and I believe it poses a serious threat to informed civic debate unless countered by stronger media education.</span></p><p>Two practical factors explain why young adults favour social-media feeds over conventional outlets. First, <span class=\"hl-colloc\">algorithmic curation</span> delivers free, visually engaging updates directly to smartphones during brief commutes, fitting busy student and early-career schedules far better than thirty-minute broadcasts. Second, many respected broadsheets have erected digital subscription paywalls to survive shrinking print revenues, effectively pricing out younger readers who feel little incentive to pay for reporting when rapid summaries, commentary threads, and breaking clips circulate freely online without requiring a monthly card.</p><p>While short-form platforms undeniably broaden awareness of breaking global events, relying on them as a primary news diet endangers public discourse. Engagement-driven algorithms reward emotional outrage over nuance, trapping users inside partisan <span class=\"hl-colloc\">echo chambers</span> where opposing viewpoints rarely appear. At the same time, rapid-fire clips encourage <span class=\"hl-colloc\">attention fragmentation</span>, leaving voters impatient with complex policy trade-offs in taxation, healthcare, or diplomacy. <span class=\"hl-grammar\">Because viral clips frequently strip away context and bypass editorial <span class=\"hl-colloc\">source verification</span>, misinformation spreads faster than corrections</span>, steadily eroding the <span class=\"hl-colloc\">civic literacy</span> required for constructive public debate.</p><p>In conclusion, convenience and free access explain why young adults turn to short social-media clips for news. However, the resulting polarisation and shallow verification threaten democratic deliberation unless schools teach critical media literacy and reputable newsrooms adopt accessible formats for younger citizens.</p>"
  },
  {
    "id": "mw2-8",
    "task": 2,
    "minWords": 250,
    "minutes": 40,
    "type": "Mock Task 2 • Museum Free Entry Policy (Advantages/Disadvantages)",
    "prompt": "Some national museums and art galleries charge entry fees to all visitors, whereas others remain completely free using taxpayer subsidies. Do the advantages of free public admission outweigh the disadvantages?",
    "vocabChips": [
      "socioeconomic barrier",
      "taxpayer subsidy",
      "curatorial conservation",
      "cultural equity",
      "voluntary patronage"
    ],
    "outline": [
      "<strong>Introduction:</strong> Paraphrase hai mô hình vận hành bảo tàng và phòng trưng bày quốc gia (thu vé vào cửa so với miễn phí hoàn toàn nhờ ngân sách thuế); khẳng định lợi ích của chính sách miễn phí vượt trội bất lợi nếu đi kèm nguồn thu bổ sung từ triển lãm chuyên đề và tài trợ.",
      "<strong>Body 1 (Bất lợi / Thách thức tài chính — Taxpayer Subsidy &amp; Curatorial Conservation):</strong> Miễn phí hoàn toàn làm tăng gánh nặng trợ cấp ngân sách (taxpayer subsidy) trong khi nhiều người đóng thuế ít đi bảo tàng; áp lực đông khách dễ gây xuống cấp hiện vật và thiếu kinh phí bảo tồn (curatorial conservation).",
      "<strong>Body 2 (Lợi ích vượt trội — Socioeconomic Barrier &amp; Cultural Equity):</strong> Xóa bỏ rào cản kinh tế – xã hội (socioeconomic barrier) giúp gia đình thu nhập thấp, học sinh và người cao tuổi tiếp cận nghệ thuật/lịch sử công bằng (cultural equity); thực tế các bảo tàng miễn phí vẫn có thể thu phí triển lãm đặc biệt, cửa hàng lưu niệm và vận động đóng góp tự nguyện (voluntary patronage).",
      "<strong>Conclusion:</strong> Khẳng định bảo tàng công lập là tài sản tri thức chung; giữ vé vào cửa miễn phí kết hợp nguồn thu phụ trợ mang lại giá trị văn hóa và giáo dục vượt xa chi phí ngân sách."
    ],
    "modelHtml": "<p>National museums and art galleries follow two contrasting funding models: some charge mandatory entry tickets to cover operating costs, while others guarantee free public admission backed by state budgets. <span class=\"hl-overview\">Although abolishing ticket fees places extra pressure on public finances and crowd management, I believe the educational and social advantages of free admission clearly outweigh the disadvantages, particularly when supplemented by commercial and philanthropic revenue.</span></p><p>Opponents of free entry raise valid fiscal and preservation concerns. Maintaining climate-controlled galleries, specialist security, and delicate <span class=\"hl-colloc\">curatorial conservation</span> is enormously expensive, and relying heavily on a <span class=\"hl-colloc\">taxpayer subsidy</span> can feel unfair to rural or lower-income citizens who rarely visit capital-city museums. Moreover, zero-cost entry often attracts dense tourist crowds that accelerate wear on historic interiors and dilute the contemplative visitor experience when ticket revenues are no longer available to expand staffing.</p><p>Nevertheless, the civic payoff of universal free access is far greater. Even modest admission charges act as a real <span class=\"hl-colloc\">socioeconomic barrier</span> for working-class families with several children, effectively turning publicly owned heritage into a middle-class privilege. Removing ticket gates promotes genuine <span class=\"hl-colloc\">cultural equity</span>, encouraging casual repeat visits by school groups, students, and retirees who might browse a single gallery for an hour without worrying about getting value for money. <span class=\"hl-grammar\">Crucially, major institutions such as London’s national museums prove that free permanent collections remain financially viable</span> by charging for temporary blockbuster exhibitions, operating cafés and bookshops, and inviting <span class=\"hl-colloc\">voluntary patronage</span> from affluent visitors and corporate donors.</p><p>In conclusion, while free public museums require disciplined financial management, combining taxpayer support with targeted commercial income keeps shared heritage open to every citizen, delivering cultural dividends that easily justify the cost.</p>"
  },
  {
    "id": "mw2-9",
    "task": 2,
    "minWords": 250,
    "minutes": 40,
    "type": "Mock Task 2 • Compulsory Community Service (Opinion)",
    "prompt": "Some educators propose making a period of unpaid local community service compulsory for all secondary-school students prior to graduation. To what extent do you agree or disagree?",
    "vocabChips": [
      "civic empathy",
      "intrinsic altruism",
      "curriculum overload",
      "structured reflection",
      "intergenerational solidarity"
    ],
    "outline": [
      "<strong>Introduction:</strong> Paraphrase đề xuất bắt buộc học sinh trung học hoàn thành một giai đoạn hoạt động cộng đồng không lương trước khi tốt nghiệp; nêu rõ quan điểm: đồng ý phần lớn (largely agree) với điều kiện thời lượng hợp lý và có định hướng phản tư rõ ràng.",
      "<strong>Body 1 (Lợi ích giáo dục &amp; xã hội — Civic Empathy &amp; Intergenerational Solidarity):</strong> Tiếp xúc trực tiếp với người cao tuổi, bếp ăn từ thiện hay dự án môi trường nuôi dưỡng lòng thấu cảm công dân (civic empathy), phá vỡ khoảng cách thế hệ (intergenerational solidarity) và giúp học sinh thực hành kỹ năng tổ chức ngoài sách vở.",
      "<strong>Body 2 (Thừa nhận rủi ro &amp; điều kiện triển khai — Intrinsic Altruism &amp; Curriculum Overload):</strong> Thừa nhận ép buộc quá mức có thể làm mờ động cơ thiện nguyện tự thân (intrinsic altruism) và gây quá tải chương trình học (curriculum overload) cho học sinh chuẩn bị thi đại học hoặc phải làm thêm; giải pháp là giới hạn 20–30 giờ/năm linh hoạt kèm hoạt động phản tư có cấu trúc (structured reflection).",
      "<strong>Conclusion:</strong> Khẳng định khi được thiết kế linh hoạt và không quá nặng về số giờ, hoạt động cộng đồng bắt buộc giúp hình thành thế hệ trẻ trách nhiệm và gắn kết xã hội hơn."
    ],
    "modelHtml": "<p>A growing number of educators advocate requiring every secondary-school student to complete a fixed period of unpaid community service before graduating. <span class=\"hl-overview\">While poorly designed mandates risk overburdening busy teenagers, I largely agree with this proposal because a modest, well-structured service requirement cultivates civic responsibility that classroom instruction alone cannot impart.</span></p><p>The strongest argument in favour of mandatory volunteering lies in its formative social impact. Teenagers frequently move inside narrow peer circles defined by school, family, and social media; assisting at local food banks, tutoring younger pupils, or visiting care homes exposes them directly to unfamiliar community needs and fosters lasting <span class=\"hl-colloc\">civic empathy</span>. Such placements also strengthen <span class=\"hl-colloc\">intergenerational solidarity</span> by connecting adolescents with elderly residents who often face urban isolation. <span class=\"hl-grammar\">Beyond personal character growth, students gain practical communication and teamwork experience</span> that complements academic exam preparation.</p><p>Critics understandably warn that forcing teenagers to volunteer may weaken <span class=\"hl-colloc\">intrinsic altruism</span>, turning goodwill into a cynical box-ticking chore, while intensifying <span class=\"hl-colloc\">curriculum overload</span> for exam-year students or those who hold part-time jobs to support their families. These concerns, however, reflect poor implementation rather than a flaw in the principle itself. <span class=\"hl-grammar\">Provided schools cap the requirement at roughly twenty to thirty flexible hours per year and pair each placement with <span class=\"hl-colloc\">structured reflection</span></span>, students can choose causes aligned with their own interests—from animal shelters to community gardens—without sacrificing study time or family duties.</p><p>In conclusion, compulsory community service should never become a punitive burden. Yet when kept manageable and student-led, it equips young people with empathy, real-world skills, and a deeper sense of belonging to their communities.</p>"
  },
  {
    "id": "mw2-10",
    "task": 2,
    "minWords": 250,
    "minutes": 40,
    "type": "Mock Task 2 • Single-Use Packaging Ban (Problem–Solution)",
    "prompt": "Despite public awareness campaigns, household plastic packaging waste continues to rise in major cities. Why have voluntary consumer changes failed to solve the problem, and what actions would deliver real reductions?",
    "vocabChips": [
      "structural convenience",
      "extended producer responsibility",
      "deposit-return scheme",
      "refill infrastructure",
      "upstream redesign"
    ],
    "outline": [
      "<strong>Introduction:</strong> Paraphrase thực trạng rác thải bao bì nhựa hộ gia đình tiếp tục tăng ở các đô thị lớn bất chấp các chiến dịch tuyên truyền; nêu mục tiêu phân tích vì sao thay đổi tự nguyện của người tiêu dùng thất bại và các giải pháp mang lại cắt giảm thực chất.",
      "<strong>Body 1 (Vì sao nỗ lực tự nguyện thất bại — Structural Convenience):</strong> Người tiêu dùng bị trói buộc bởi sự tiện lợi mang tính cấu trúc (structural convenience): siêu thị bọc sẵn hầu hết thực phẩm bằng nhựa dùng một lần, lựa chọn không bao bì vừa hiếm vừa đắt, và hệ thống phân loại rác địa phương thiếu đồng bộ khiến cá nhân khó tự thay đổi.",
      "<strong>Body 2 (Giải pháp tạo thay đổi thực chất — EPR, Deposit-Return &amp; Upstream Redesign):</strong> Chuyển trọng tâm sang khâu thiết kế đầu nguồn (upstream redesign) bằng luật Trách nhiệm mở rộng của nhà sản xuất (extended producer responsibility) đánh phí cao vào nhựa khó tái chế; nhân rộng hệ thống hoàn trả tiền cọc chai lọ (deposit-return scheme) và hạ tầng chiết rót lại (refill infrastructure) ngay tại siêu thị.",
      "<strong>Conclusion:</strong> Tổng kết: lời kêu gọi cá nhân chỉ có tác dụng phụ trợ; giảm mạnh rác thải nhựa đòi hỏi luật ràng buộc nhà sản xuất và tái thiết kế hệ thống phân phối."
    ],
    "modelHtml": "<p>Despite years of high-profile environmental campaigns urging citizens to carry reusable bags and sort household bins, urban plastic packaging waste continues to climb. <span class=\"hl-overview\">Voluntary consumer action has fallen short because everyday retail systems lock shoppers into disposable packaging, meaning meaningful reductions require binding producer regulations and accessible reuse infrastructure.</span></p><p>Relying primarily on individual willpower fails because plastic waste is embedded in <span class=\"hl-colloc\">structural convenience</span> rather than simple apathy. Walk into almost any metropolitan supermarket and shoppers find fresh produce, grains, and household staples pre-wrapped in multi-layer plastic films that are technically unrecyclable. Packaging-free alternatives often cost significantly more or require trips to specialist stores that busy families cannot easily fit into working weeks. <span class=\"hl-grammar\">Even when conscientious citizens wash and separate containers diligently, fragmented municipal sorting facilities still divert a large share of mixed plastics to landfill or incineration</span>, eroding public motivation.</p><p>Delivering measurable cuts in packaging waste therefore requires targeting supply chains directly through <span class=\"hl-colloc\">upstream redesign</span>. First, governments should enforce strict <span class=\"hl-colloc\">extended producer responsibility</span> laws that charge manufacturers steeply for hard-to-recycle multi-layer plastics while rewarding mono-material or reusable formats. Second, nationwide <span class=\"hl-colloc\">deposit-return schemes</span>—already achieving collection rates above 85% in Germany and several Nordic nations—create an immediate financial incentive to return beverage containers intact. <span class=\"hl-grammar\">Finally, requiring major grocery chains to install standardised <span class=\"hl-colloc\">refill infrastructure</span> for detergents, cereals, and dry goods would make low-waste shopping effortless</span> and affordable for ordinary households.</p><p>In conclusion, awareness campaigns cannot overcome a retail economy built around single-use plastics. Only by holding producers financially accountable and making refill and return systems the default option can cities curb packaging waste at scale.</p>"
  },
  {
    "id": "mw2-11",
    "task": 2,
    "minWords": 250,
    "minutes": 40,
    "type": "Mock Task 2 • AI Creativity vs Human Artists (Discussion)",
    "prompt": "Generative AI systems can now compose music, illustrate books, and draft articles in seconds. Some fear this will ruin human creative professions, while others view AI merely as a powerful new creative tool. Discuss both views and give your opinion.",
    "vocabChips": [
      "training-data consent",
      "commoditisation of entry-level craft",
      "creative augmentation",
      "lived emotional resonance",
      "attribution rights"
    ],
    "outline": [
      "<strong>Introduction:</strong> Paraphrase tranh luận quanh AI tạo sinh (generative AI) trong sáng tác nhạc, vẽ minh họa và viết lách: một bên lo ngại hủy hoại nghề sáng tạo của con người, bên kia xem đây là công cụ hỗ trợ đắc lực; nêu rõ quan điểm: AI là công cụ tăng cường sáng tạo đầy tiềm năng nhưng cần khung pháp lý bản quyền chặt chẽ để bảo vệ nghệ sĩ.",
      "<strong>Body 1 (Quan điểm lo ngại hủy hoại nghề sáng tạo — Commoditisation &amp; Training-Data Consent):</strong> AI làm rẻ mạt hóa các công việc sáng tạo cấp độ nhập môn (commoditisation of entry-level craft) như vẽ minh họa thương mại, viết copy hay nhạc nền, khiến nghệ sĩ trẻ mất thu nhập khởi đầu; nhiều mô hình còn huấn luyện trên tác phẩm có bản quyền mà không xin phép (training-data consent).",
      "<strong>Body 2 (Quan điểm xem AI là công cụ + Lập trường cá nhân — Creative Augmentation &amp; Lived Emotional Resonance):</strong> Lịch sử cho thấy nhiếp ảnh và phần mềm đồ họa từng gây lo ngại tương tự nhưng lại mở ra loại hình nghệ thuật mới; AI hỗ trợ tăng cường sáng tạo (creative augmentation) ở khâu phác thảo nhanh, song không thể thay thế chiều sâu cảm xúc trải nghiệm thật (lived emotional resonance) của con người; giải pháp là bảo vệ quyền ghi công và chia sẻ bản quyền (attribution rights).",
      "<strong>Conclusion:</strong> Tổng kết: AI sẽ tái định hình chứ không xóa sổ nghệ thuật con người, miễn là luật pháp bảo vệ quyền sở hữu trí tuệ và đãi ngộ công bằng cho người sáng tạo."
    ],
    "modelHtml": "<p>Generative artificial intelligence can now compose orchestral scores, render detailed book illustrations, and draft polished copy within seconds, dividing public opinion over the future of creative work. <span class=\"hl-overview\">While unregulated AI poses a genuine economic threat to emerging artists, I believe it is best understood as a transformative creative tool that will augment rather than replace human artistry, provided strict copyright safeguards are enacted.</span></p><p>Anxieties among writers, illustrators, and musicians are grounded in immediate commercial disruption. Previously, junior creatives funded their artistic growth through routine commissions such as stock photography, jingles, or marketing copy; rapid automation now drives the <span class=\"hl-colloc\">commoditisation of entry-level craft</span>, squeezing freelance rates and narrowing the career ladder for newcomers. Compounding this economic shock is the ethical controversy surrounding <span class=\"hl-colloc\">training-data consent</span>, as many commercial models were trained on millions of copyrighted artworks and articles without permission or compensation for the original creators.</p><p>Yet viewing generative AI solely as the death of human creativity overlooks both artistic history and what audiences value most. Just as photography and digital synthesizers once alarmed painters and orchestral players before expanding expressive possibilities, AI excels at <span class=\"hl-colloc\">creative augmentation</span>—helping designers test lighting concepts, iterate storyboards, or overcome blank-page inertia. Crucially, algorithms recombine statistical patterns without experiencing grief, joy, or cultural struggle; audiences still gravitate toward art anchored in <span class=\"hl-colloc\">lived emotional resonance</span> and authentic human perspective. <span class=\"hl-grammar\">If lawmakers enforce transparent licensing and <span class=\"hl-colloc\">attribution rights</span> so artists share fairly in AI-generated value, human creators and intelligent software can coexist productively</span>.</p><p>In conclusion, generative AI will undeniably reshape commercial creative markets, but it cannot replicate genuine human meaning. Pairing technological innovation with enforceable copyright protection will allow AI to serve artists rather than displace them.</p>"
  },
  {
    "id": "mw2-12",
    "task": 2,
    "minWords": 250,
    "minutes": 40,
    "type": "Mock Task 2 • Mega-Cities vs Mid-Sized Towns (Two-Part)",
    "prompt": "Economic investment in many nations concentrates disproportionately in one or two mega-cities, leaving regional towns struggling. What problems does this imbalance cause, and how can governments encourage balanced regional growth?",
    "vocabChips": [
      "regional brain drain",
      "overheated housing market",
      "high-speed rail connectivity",
      "decentralised civic agencies",
      "polycentric growth"
    ],
    "outline": [
      "<strong>Introduction:</strong> Paraphrase thực trạng dòng vốn đầu tư kinh tế tập trung quá mức vào một hoặc hai siêu đô thị khiến các thị trấn vùng biên tụt hậu; nêu mục tiêu phân tích hệ lụy hai đầu của sự mất cân bằng này và các chiến lược thúc đẩy tăng trưởng đa cực (polycentric growth).",
      "<strong>Body 1 (Trả lời câu hỏi 1 — Hệ lụy tại cả siêu đô thị lẫn vùng tỉnh):</strong> Ở siêu đô thị: thị trường nhà ở quá nóng (overheated housing market), tắc nghẽn và quá tải điện nước khiến lao động thiết yếu (giáo viên, y tá) khó trụ lại; ở địa phương: chảy máu chất xám vùng (regional brain drain), thu hẹp nguồn thu thuế và đóng cửa trường học/phòng khám.",
      "<strong>Body 2 (Trả lời câu hỏi 2 — Giải pháp thúc đẩy tăng trưởng cân bằng):</strong> (1) Đầu tư kết nối đường sắt cao tốc (high-speed rail connectivity) và hạ tầng băng thông rộng rút ngắn khoảng cách kinh tế giữa đô thị vệ tinh với thủ đô; (2) Phân bổ lại các cơ quan công lập, viện nghiên cứu và cơ sở đại học (decentralised civic agencies) để tạo việc làm trụ cột cho các thành phố hạng hai.",
      "<strong>Conclusion:</strong> Tổng kết: phá vỡ thế độc tôn của siêu đô thị bằng hạ tầng giao thông nhanh và phân tán thể chế sẽ giúp giảm áp lực trung tâm đồng thời đánh thức tiềm năng vùng địa phương."
    ],
    "modelHtml": "<p>In many nations, private capital, corporate headquarters, and public infrastructure spending cluster overwhelmingly in one or two dominant mega-cities while regional towns face long-term stagnation. <span class=\"hl-overview\">Left unchecked, this geographic imbalance strains quality of life at both ends of the economy, yet strategic transport links and institutional decentralisation can foster durable polycentric growth.</span></p><p>Extreme economic concentration inflicts severe social and economic damage across the entire country. Inside overstretched capitals, fierce competition for limited space fuels an <span class=\"hl-colloc\">overheated housing market</span> that prices essential nurses, teachers, and young families out of central districts, while lengthening daily commutes and straining water, transit, and power grids. Simultaneously, secondary towns suffer persistent <span class=\"hl-colloc\">regional brain drain</span>: <span class=\"hl-grammar\">as ambitious graduates relocate to the capital in search of viable careers, local consumer spending shrinks, municipal tax bases erode, and community hospitals or schools face closure</span>, deepening political and economic divides.</p><p>Reversing this spiral requires structural investment rather than short-lived corporate tax breaks. First, expanding <span class=\"hl-colloc\">high-speed rail connectivity</span> alongside gigabit fibre networks dramatically cuts practical travel times between mid-sized cities and commercial capitals, enabling firms to open satellite offices where commercial rents are far more affordable. Second, governments should establish <span class=\"hl-colloc\">decentralised civic agencies</span> by relocating selected ministries, national research laboratories, and flagship university campuses to regional centres. <span class=\"hl-grammar\">Anchored by stable public-sector employment and graduate talent, these secondary hubs naturally attract private start-ups and cultural amenities</span>, laying the foundation for genuinely balanced <span class=\"hl-colloc\">polycentric growth</span>.</p><p>In conclusion, over-concentration simultaneously overburdens mega-cities and hollows out regional communities. Connecting mid-sized towns through fast transit and dispersing major public institutions offers the surest path to shared national prosperity.</p>"
  }
];

  window.MOCK_WRITING_PROMPTS_V82 = { t1, t2 };
})();
