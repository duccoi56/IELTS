// Lazy-loaded ES Module for skill: writing (IELTS Mastery Studio v71.0)

export const WRITING_TASK1_PROMPTS = [
      {
            "id": "wt1-1",
            "task": 1,
            "minWords": 150,
            "minutes": 20,
            "type": "Task 1 • Line Graph (Xu hướng theo thời gian)",
            "prompt": "The line graph below shows the share of electricity generated from three renewable energy sources (Solar, Wind, and Hydropower) in a European region between 2010 and 2025. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.",
            "chartTitle": "Share of Electricity Generation by Renewable Source (%, 2010–2025)",
            "visualType": "line",
            "chartData": {
                  "labels": [
                        "2010",
                        "2015",
                        "2020",
                        "2025"
                  ],
                  "datasets": [
                        {
                              "label": "Hydropower (%)",
                              "data": [
                                    24,
                                    23,
                                    22,
                                    21
                              ],
                              "borderColor": "#0ea5e9",
                              "backgroundColor": "rgba(14,165,233,0.12)",
                              "tension": 0.3
                        },
                        {
                              "label": "Wind (%)",
                              "data": [
                                    8,
                                    15,
                                    24,
                                    32
                              ],
                              "borderColor": "#4f46e5",
                              "backgroundColor": "rgba(79,70,229,0.12)",
                              "tension": 0.3
                        },
                        {
                              "label": "Solar (%)",
                              "data": [
                                    2,
                                    7,
                                    16,
                                    28
                              ],
                              "borderColor": "#f59e0b",
                              "backgroundColor": "rgba(245,158,11,0.12)",
                              "tension": 0.3
                        }
                  ]
            },
            "vocabChips": [
                  "witnessed a dramatic surge",
                  "overtook hydropower",
                  "remained relatively stagnant",
                  "fourteen-fold increase"
            ],
            "outline": [
                  "<strong>Introduction:</strong> Paraphrase biểu đồ tỷ trọng điện từ 3 nguồn tái tạo (2010–2025).",
                  "<strong>Overview:</strong> Wind và Solar tăng bứt phá; Hydropower giảm nhẹ và mất vị trí dẫn đầu vào năm 2020.",
                  "<strong>Body 1 (Wind &amp; Solar):</strong> Wind tăng từ 8% lên 32%; Solar tăng gấp 14 lần từ 2% lên 28%.",
                  "<strong>Body 2 (Hydropower):</strong> Dẫn đầu ở mức 24% năm 2010 nhưng giảm đều 1% mỗi 5 năm còn 21%, đứng cuối vào năm 2025."
            ],
            "modelHtml": [
                  "The line graph illustrates the percentage of total electricity generated from three renewable sources—hydropower, wind, and solar energy—in a European region over a fifteen-year period from 2010 to 2025.",
                  "<span class=\"hl-overview\">Overall, while wind and solar power witnessed dramatic upward trajectories throughout the timeframe, hydropower experienced a slow, steady contraction. Notably, wind energy overtook hydropower shortly before 2020 to emerge as the dominant renewable contributor by the end of the period.</span>",
                  "In 2010, hydropower <span class=\"hl-colloc\">accounted for the largest share</span> of renewable output at 24%, <span class=\"hl-grammar\">whereas wind and solar contributed a modest 8% and 2%, respectively</span>. Over the subsequent decade, wind generation expanded rapidly, nearly doubling to 15% in 2015 and climbing to 24% by 2020, before peaking at 32% in 2025. Solar power followed a similarly steep trajectory, <span class=\"hl-grammar\">rising fourteen-fold from its initial 2% to reach 28%</span> by 2025 and narrowing the gap with wind to just four percentage points.",
                  "In stark contrast, hydropower <span class=\"hl-colloc\">remained comparatively stagnant</span>, edging down uniformly by one percentage point every five years to finish at 21% in 2025—falling behind both wind and solar."
            ]
      },
      {
            "id": "wt1-9",
            "task": 1,
            "minWords": 150,
            "minutes": 20,
            "type": "Task 1 • Line Graph (Print vs. Digital Book Sales)",
            "prompt": "The line graph shows annual sales revenue (in billions of dollars) for printed books, e-books, and audiobooks in a national market between 2012 and 2024. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.",
            "chartTitle": "Book Market Revenue by Format ($ Billions, 2012–2024)",
            "visualType": "line",
            "chartData": {
                  "labels": [
                        "2012",
                        "2016",
                        "2020",
                        "2024"
                  ],
                  "datasets": [
                        {
                              "label": "Print Books ($B)",
                              "data": [
                                    14,
                                    13.2,
                                    13.5,
                                    13.8
                              ],
                              "borderColor": "#4f46e5",
                              "backgroundColor": "rgba(79,70,229,0.1)",
                              "tension": 0.3
                        },
                        {
                              "label": "E-Books ($B)",
                              "data": [
                                    3.2,
                                    4.1,
                                    4.6,
                                    4.3
                              ],
                              "borderColor": "#0ea5e9",
                              "backgroundColor": "rgba(14,165,233,0.1)",
                              "tension": 0.3
                        },
                        {
                              "label": "Audiobooks ($B)",
                              "data": [
                                    0.8,
                                    1.9,
                                    3.4,
                                    5.1
                              ],
                              "borderColor": "#f59e0b",
                              "backgroundColor": "rgba(245,158,11,0.1)",
                              "tension": 0.3
                        }
                  ]
            },
            "vocabChips": [
                  "retained market dominance",
                  "overtook e-books",
                  "sixfold expansion",
                  "plateaued around $4B"
            ],
            "outline": [
                  "<strong>Introduction:</strong> Paraphrase biểu đồ doanh thu 3 định dạng sách (Print, E-book, Audiobook) từ 2012 đến 2024.",
                  "<strong>Overview:</strong> Sách giấy vẫn dẫn đầu tuyệt đối và ổn định; Audiobook tăng trưởng nhanh nhất và vượt qua E-book vào giai đoạn 2020–2024.",
                  "<strong>Body 1 (Print Books):</strong> Dao động rất ổn định quanh mức $13.2B–$14.0B, bỏ xa cả 2 định dạng số.",
                  "<strong>Body 2 (E-Books &amp; Audiobooks):</strong> E-book tăng nhẹ từ $3.2B lên đỉnh $4.6B (2020) rồi giảm nhẹ còn $4.3B; Audiobook tăng hơn 6 lần từ $0.8B lên $5.1B."
            ],
            "modelHtml": [
                  "The line graph tracks annual sales revenue, measured in billions of dollars, for printed books, e-books, and audiobooks in a national publishing market from 2012 to 2024.",
                  "<span class=\"hl-overview\">Overall, printed books retained clear market dominance throughout the twelve-year period with minimal fluctuation. Meanwhile, audiobooks recorded the fastest growth of all three formats, overtaking e-books shortly after 2020 to claim second place by 2024.</span>",
                  "In 2012, print sales stood at $14.0 billion, <span class=\"hl-grammar\">more than four times the revenue generated by e-books ($3.2 billion)</span>. Although print revenue dipped marginally to $13.2 billion in 2016, it recovered steadily to reach $13.8 billion by 2024, confirming enduring reader preference for physical copies.",
                  "Within the digital segment, e-books expanded modestly from $3.2 billion to a peak of $4.6 billion in 2020 before edging down to $4.3 billion in 2024. In stark contrast, audiobooks achieved a <span class=\"hl-colloc\">more than sixfold expansion</span>, surging continuously from a negligible $0.8 billion in 2012 to $5.1 billion by the end of the period."
            ]
      },
      {
            "id": "wt1-2",
            "task": 1,
            "minWords": 150,
            "minutes": 20,
            "type": "Task 1 • Bar Chart (So sánh theo nhóm)",
            "prompt": "The bar chart compares the percentage of university graduates entering four employment sectors in 2015 and 2025. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.",
            "chartTitle": "University Graduate Employment by Sector (%, 2015 vs 2025)",
            "visualType": "bar",
            "chartData": {
                  "labels": [
                        "Technology",
                        "Healthcare",
                        "Finance",
                        "Manufacturing"
                  ],
                  "datasets": [
                        {
                              "label": "2015 (%)",
                              "data": [
                                    18,
                                    22,
                                    28,
                                    32
                              ],
                              "backgroundColor": "#94a3b8"
                        },
                        {
                              "label": "2025 (%)",
                              "data": [
                                    36,
                                    27,
                                    21,
                                    16
                              ],
                              "backgroundColor": "#4f46e5"
                        }
                  ]
            },
            "vocabChips": [
                  "doubled over the decade",
                  "halved to 16%",
                  "most pronounced expansion",
                  "in stark contrast"
            ],
            "outline": [
                  "<strong>Introduction:</strong> Paraphrase biểu đồ so sánh tỷ lệ sinh viên gia nhập 4 ngành năm 2015 &amp; 2025.",
                  "<strong>Overview:</strong> Thị trường dịch chuyển từ ngành truyền thống sang Technology &amp; Healthcare.",
                  "<strong>Body 1 (Nhóm giảm):</strong> Manufacturing giảm một nửa (32% → 16%); Finance giảm từ 28% → 21%.",
                  "<strong>Body 2 (Nhóm tăng):</strong> Technology tăng gấp đôi (18% → 36%); Healthcare tăng ổn định (22% → 27%)."
            ],
            "modelHtml": [
                  "The bar chart compares the proportion of university graduates entering four distinct employment sectors—technology, healthcare, finance, and manufacturing—in two separate years, 2015 and 2025.",
                  "<span class=\"hl-overview\">Overall, the graduate labor market underwent a decisive structural shift away from traditional industries toward technology and healthcare. Technology experienced the most pronounced expansion, replacing manufacturing as the single largest destination for new graduates by 2025.</span>",
                  "In 2015, manufacturing attracted the highest share of university leavers at 32%, <span class=\"hl-grammar\">followed closely by finance, which absorbed 28% of the cohort</span>. However, over the following ten years, both sectors lost considerable appeal. Recruitment into manufacturing <span class=\"hl-colloc\">halved precisely to 16%</span> in 2025, making it the smallest sector, while finance recorded a more moderate drop of seven percentage points to finish at 21%.",
                  "Conversely, the technology sector <span class=\"hl-colloc\">doubled its share over the decade</span>, surging from the lowest position of 18% in 2015 to a commanding 36% in 2025. Healthcare also maintained steady momentum, rising by five percentage points from 22% to 27% to become the second most popular career path."
            ]
      },
      {
            "id": "wt1-7",
            "task": 1,
            "minWords": 150,
            "minutes": 20,
            "type": "Task 1 • Bar Chart (Remote Work by Industry)",
            "prompt": "The bar chart below compares the percentage of employees working remotely at least two days per week across four industries (IT & Software, Finance, Education, and Hospitality) in 2019 and 2025. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.",
            "chartTitle": "Employees Working Remotely ≥2 Days/Week by Industry (%, 2019 vs 2025)",
            "visualType": "bar",
            "chartData": {
                  "labels": [
                        "IT & Software",
                        "Finance",
                        "Education",
                        "Hospitality"
                  ],
                  "datasets": [
                        {
                              "label": "2019 (%)",
                              "data": [
                                    24,
                                    12,
                                    6,
                                    2
                              ],
                              "backgroundColor": "#94a3b8"
                        },
                        {
                              "label": "2025 (%)",
                              "data": [
                                    72,
                                    48,
                                    22,
                                    5
                              ],
                              "backgroundColor": "#10b981"
                        }
                  ]
            },
            "vocabChips": [
                  "tripled over the six-year period",
                  "fourfold surge",
                  "remained negligible",
                  "widest disparity"
            ],
            "outline": [
                  "<strong>Introduction:</strong> Paraphrase biểu đồ so sánh tỷ lệ nhân viên làm việc từ xa ≥2 ngày/tuần ở 4 ngành (2019 vs 2025).",
                  "<strong>Overview:</strong> Tỷ lệ làm từ xa tăng mạnh ở mọi ngành, nhưng phân hóa rõ giữa ngành tri thức (IT, Finance) và dịch vụ trực tiếp (Hospitality).",
                  "<strong>Body 1 (IT &amp; Finance):</strong> IT tăng gấp 3 từ 24% lên 72%; Finance tăng gấp 4 từ 12% lên 48%.",
                  "<strong>Body 2 (Education &amp; Hospitality):</strong> Education tăng gần gấp 4 từ 6% lên 22%; Hospitality vẫn rất thấp (chỉ tăng từ 2% lên 5%)."
            ],
            "modelHtml": [
                  "The bar chart compares the proportion of employees working remotely at least two days per week across four sectors—IT and software, finance, education, and hospitality—in 2019 and 2025.",
                  "<span class=\"hl-overview\">Overall, hybrid and remote working expanded dramatically across all four industries over the six-year span, although a stark divide persisted between desk-based knowledge sectors and customer-facing services. IT and software remained the clear frontrunner in both years, whereas hospitality stayed overwhelmingly on-site.</span>",
                  "In 2019, IT and software led remote adoption at 24%, <span class=\"hl-grammar\">which was double the figure recorded in finance (12%)</span>. By 2025, both sectors had undergone radical shifts: remote participation in IT <span class=\"hl-colloc\">tripled to a commanding 72%</span>, while finance experienced a <span class=\"hl-colloc\">fourfold surge</span> to reach nearly half of its workforce at 48%.",
                  "Education also saw substantial relative growth, climbing from just 6% in 2019 to 22% in 2025 as online teaching tools became mainstream. By contrast, remote work in hospitality remained negligible, edging up by only three percentage points from 2% to 5% due to the physical nature of hotel and restaurant roles."
            ]
      },
      {
            "id": "wt1-6",
            "task": 1,
            "minWords": 150,
            "minutes": 20,
            "type": "Task 1 • Pie Chart (Cơ cấu tỷ trọng 2025)",
            "prompt": "The pie chart below compares the breakdown of household energy consumption by end-use (Heating, Cooling, Appliances, Water Heating, and Lighting) in a temperate city in 2025. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.",
            "chartTitle": "Household Energy Consumption by End-Use (%, 2025)",
            "visualType": "doughnut",
            "chartData": {
                  "labels": [
                        "Space Heating (38%)",
                        "Appliances & Electronics (24%)",
                        "Water Heating (19%)",
                        "Air Conditioning (12%)",
                        "Lighting (7%)"
                  ],
                  "datasets": [
                        {
                              "label": "Share (%)",
                              "data": [
                                    38,
                                    24,
                                    19,
                                    12,
                                    7
                              ],
                              "backgroundColor": [
                                    "#4f46e5",
                                    "#0ea5e9",
                                    "#10b981",
                                    "#f59e0b",
                                    "#94a3b8"
                              ]
                        }
                  ]
            },
            "vocabChips": [
                  "accounted for nearly two-fifths",
                  "constituted almost a quarter",
                  "smallest fraction at 7%",
                  "combined share of 62%"
            ],
            "outline": [
                  "<strong>Introduction:</strong> Paraphrase biểu đồ tròn cơ cấu tiêu thụ năng lượng hộ gia đình theo 5 mục đích năm 2025.",
                  "<strong>Overview:</strong> Space Heating và Appliances chiếm áp đảo hơn 60% tổng năng lượng; ngược lại Lighting chỉ chiếm tỷ lệ nhỏ nhất (7%).",
                  "<strong>Body 1 (Nhóm chiếm tỷ trọng lớn):</strong> Space Heating dẫn đầu gần 2/5 tổng lượng (38%), theo sau là Appliances & Electronics gần 1/4 (24%).",
                  "<strong>Body 2 (Nhóm còn lại):</strong> Water Heating đứng thứ ba (19%), cao hơn Air Conditioning (12%) và gần gấp ba lần Lighting (7%)."
            ],
            "modelHtml": [
                  "The pie chart illustrates the percentage breakdown of domestic energy consumption across five primary end-uses—space heating, appliances and electronics, water heating, air conditioning, and lighting—in a temperate city in 2025.",
                  "<span class=\"hl-overview\">Overall, heating homes and powering household appliances dominated domestic energy demand, jointly consuming more than three-fifths of the total. By contrast, lighting represented by far the smallest fraction of household electricity use.</span>",
                  "Space heating <span class=\"hl-colloc\">accounted for the largest single share</span> at 38%, <span class=\"hl-grammar\">equivalent to nearly two-fifths of all residential energy consumed</span>. Appliances and electronics constituted the second most energy-intensive category, absorbing almost a quarter of total demand at 24%. Together, these two categories made up 62% of household usage.",
                  "Among the remaining end-uses, water heating ranked third at 19%, <span class=\"hl-grammar\">which was roughly half the proportion devoted to space heating</span>. Air conditioning consumed a moderate 12% of total energy, while lighting stood at just 7%—less than a fifth of the share required for heating and reflecting widespread adoption of efficient LED bulbs."
            ]
      },
      {
            "id": "wt1-3",
            "task": 1,
            "minWords": 150,
            "minutes": 20,
            "type": "Task 1 • Data Table (Bảng số liệu)",
            "prompt": "The table below shows the average percentage of household income spent on four categories (Housing, Food, Transport, and Leisure) in four countries in 2024. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.",
            "chartTitle": "Household Expenditure Breakdown by Country (%, 2024)",
            "visualType": "table",
            "tableHeaders": [
                  "Country",
                  "Housing",
                  "Food",
                  "Transport",
                  "Leisure"
            ],
            "tableRows": [
                  [
                        "Country A",
                        "34%",
                        "16%",
                        "14%",
                        "12%"
                  ],
                  [
                        "Country B",
                        "28%",
                        "24%",
                        "15%",
                        "9%"
                  ],
                  [
                        "Country C",
                        "22%",
                        "31%",
                        "12%",
                        "7%"
                  ],
                  [
                        "Country D",
                        "38%",
                        "14%",
                        "16%",
                        "13%"
                  ]
            ],
            "vocabChips": [
                  "allocated the highest proportion",
                  "by a wide margin",
                  "lowest outlay on leisure",
                  "striking divergence"
            ],
            "outline": [
                  "<strong>Introduction:</strong> Paraphrase bảng tỷ trọng chi tiêu hộ gia đình tại 4 quốc gia năm 2024.",
                  "<strong>Overview:</strong> Housing chiếm tỷ trọng lớn nhất ở 3 nước (A, B, D), riêng Country C chi cho Food cao nhất; Leisure luôn thấp nhất.",
                  "<strong>Body 1 (Housing &amp; Food):</strong> Country D chi 38% cho Housing (cao nhất), đối lập Country C chi 31% cho Food.",
                  "<strong>Body 2 (Transport &amp; Leisure):</strong> Transport khá đồng đều (12–16%); Leisure dao động thấp từ 7% đến 13%."
            ],
            "modelHtml": [
                  "The table details the average proportion of household income allocated to four spending categories—housing, food, transport, and leisure—across four different countries in 2024.",
                  "<span class=\"hl-overview\">Overall, housing represented the primary financial commitment in Countries A, B, and D, whereas food consumed the largest share of household budgets in Country C. Across all four nations, leisure consistently accounted for the smallest outlay.</span>",
                  "A <span class=\"hl-colloc\">striking divergence</span> emerges when comparing housing and food expenditure. Country D <span class=\"hl-colloc\">allocated the highest proportion</span> of income to housing at 38%, closely trailed by Country A at 34%, <span class=\"hl-grammar\">while devoting merely 14% and 16% to food, respectively</span>. Country B displayed a more balanced split, with 28% spent on housing and 24% on food. Conversely, households in Country C dedicated 31% of their earnings to food—more than double Country D’s share—yet only 22% to housing.",
                  "By comparison, transport figures were remarkably uniform across the four economies, ranging narrowly between 12% in Country C and 16% in Country D. Leisure spending mirrored the hierarchy observed in housing, peaking at 13% in Country D and dipping to just 7% in Country C."
            ],
            "tableNote": "*Note: Selected major expenditure categories only (remaining share covers savings, healthcare, and taxes; rows do not sum to 100%)."
      },
      {
            "id": "wt1-10",
            "task": 1,
            "minWords": 150,
            "minutes": 20,
            "type": "Task 1 • Data Table (Urban Commuting Comparison)",
            "prompt": "The table below compares average one-way commuting time, public transit usage, and cycling share across five major cities in 2024. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.",
            "chartTitle": "Urban Commuting Indicators Across Five Cities (2024)",
            "visualType": "table",
            "tableHeaders": [
                  "City",
                  "Avg. Commute (mins)",
                  "Public Transit (%)",
                  "Cycling (%)"
            ],
            "tableRows": [
                  [
                        "Amsterdam",
                        "26",
                        "32%",
                        "38%"
                  ],
                  [
                        "Tokyo",
                        "48",
                        "74%",
                        "14%"
                  ],
                  [
                        "London",
                        "44",
                        "58%",
                        "9%"
                  ],
                  [
                        "Singapore",
                        "39",
                        "66%",
                        "4%"
                  ],
                  [
                        "Los Angeles",
                        "41",
                        "11%",
                        "2%"
                  ]
            ],
            "vocabChips": [
                  "highest reliance on public transit",
                  "shortest average commute",
                  "stark outlier",
                  "by a wide margin"
            ],
            "outline": [
                  "<strong>Introduction:</strong> Paraphrase bảng so sánh thời gian đi làm, tỷ lệ dùng phương tiện công cộng và đi xe đạp tại 5 thành phố lớn năm 2024.",
                  "<strong>Overview:</strong> Tokyo, Singapore và London phụ thuộc mạnh vào giao thông công cộng; Amsterdam nổi bật với tỷ lệ đi xe đạp cao nhất và thời gian di chuyển ngắn nhất; Los Angeles thấp nhất ở cả hai hình thức xanh.",
                  "<strong>Body 1 (Public Transit &amp; Commute Time):</strong> Tokyo cao nhất về giao thông công cộng (74%) nhưng đi làm lâu nhất (48 phút); Singapore (66%, 39 phút) và London (58%, 44 phút).",
                  "<strong>Body 2 (Cycling &amp; Outlier):</strong> Amsterdam có 38% đi xe đạp và chỉ mất 26 phút đi làm; ngược lại Los Angeles chỉ có 11% đi công cộng và 2% đi xe đạp."
            ],
            "modelHtml": [
                  "The table compares five major international cities—Amsterdam, Tokyo, London, Singapore, and Los Angeles—across three commuting metrics in 2024: average one-way travel time, public transit share, and cycling share.",
                  "<span class=\"hl-overview\">Overall, Asian and European metropolises relied heavily on either mass transit or cycling, whereas Los Angeles stood out as a stark outlier with minimal use of both. Notably, Amsterdam combined the highest cycling rate with by far the shortest daily commute.</span>",
                  "Tokyo recorded the <span class=\"hl-colloc\">highest reliance on public transit</span> at 74%, <span class=\"hl-grammar\">yet its commuters also endured the longest average journey at 48 minutes</span>. Singapore and London followed a similar pattern, with 66% and 58% of residents using public transport and average trips lasting 39 and 44 minutes, respectively.",
                  "In contrast, Amsterdam led all five cities in cycling at 38%—nearly triple Tokyo’s 14%—while keeping average commutes to just 26 minutes. At the opposite extreme, only 11% of Los Angeles commuters used public transit and merely 2% cycled, despite facing a lengthy 41-minute average trip."
            ],
            "tableNote": "*Note: Data reflect 2024 metropolitan transport survey averages for each city."
      },
      {
            "id": "wt1-4",
            "task": 1,
            "minWords": 150,
            "minutes": 20,
            "type": "Task 1 • Process Diagram (Quy trình tái chế)",
            "prompt": "The diagram below illustrates the six-stage process by which discarded plastic bottles are recycled into polyester textile fiber. Summarize the information by selecting and reporting the main features.",
            "chartTitle": "Six-Stage Plastic Bottle-to-Textile Recycling Process",
            "visualType": "process",
            "processSteps": [
                  {
                        "step": "1. Collection",
                        "desc": "Used PET bottles are collected from recycling bins and transported to a sorting facility."
                  },
                  {
                        "step": "2. Sorting & Cleaning",
                        "desc": "Optical sensors separate clear PET bottles; labels and caps are removed before high-temperature washing."
                  },
                  {
                        "step": "3. Shredding",
                        "desc": "Clean bottles are fed into mechanical shredders and cut into small plastic flakes."
                  },
                  {
                        "step": "4. Melting & Pelletizing",
                        "desc": "Flakes are melted at 260°C and extruded into uniform recycled resin pellets."
                  },
                  {
                        "step": "5. Spinning",
                        "desc": "Molten pellets are forced through microscopic spinnerets to form fine polyester filaments."
                  },
                  {
                        "step": "6. Weaving",
                        "desc": "Filaments are wound onto spools and woven into durable fabric for garments."
                  }
            ],
            "vocabChips": [
                  "commences with",
                  "subsequently fed into",
                  "heated to 260°C",
                  "transformed into fine filaments",
                  "passive voice"
            ],
            "outline": [
                  "<strong>Introduction:</strong> Paraphrase sơ đồ quy trình 6 bước tái chế chai nhựa thành sợi vải.",
                  "<strong>Overview:</strong> Quy trình tuyến tính gồm 6 công đoạn, chia làm giai đoạn xử lý cơ học (1–3) và giai đoạn nhiệt – dệt sợi (4–6).",
                  "<strong>Body 1 (Bước 1–3):</strong> Thu gom → cảm biến quang học phân loại, rửa nhiệt độ cao → nghiền thành mảnh nhựa.",
                  "<strong>Body 2 (Bước 4–6):</strong> Nung chảy ở 260°C tạo hạt nhựa → kéo sợi qua đầu phun siêu nhỏ → cuộn ống và dệt vải."
            ],
            "modelHtml": [
                  "The diagram illustrates the linear six-stage manufacturing process through which discarded PET plastic bottles are converted into wearable polyester textile fabric.",
                  "<span class=\"hl-overview\">Overall, the recycling sequence transforms post-consumer plastic waste into finished cloth through two distinct phases: mechanical preparation (collection, sorting, and shredding) followed by thermal and textile processing (melting, spinning, and weaving).</span>",
                  "The cycle <span class=\"hl-colloc\">commences with the collection</span> of used bottles from public recycling bins, <span class=\"hl-grammar\">which are subsequently transported by truck to a dedicated sorting plant</span>. At the second stage, optical sensors isolate clear PET containers from mixed waste, after which caps and labels are stripped off and the bottles undergo thorough high-temperature washing to remove impurities. Next, the sanitized bottles <span class=\"hl-grammar\">are fed into mechanical shredders</span> that slice them into small, uniform plastic flakes.",
                  "In the thermal phase, these clean flakes are melted at 260°C and extruded into standardized resin pellets. Once reheated, the molten pellets are forced through microscopic spinnerets to produce continuous, fine polyester filaments. Finally, the resulting threads are wound onto industrial spools and woven into durable fabric ready for garment manufacturing."
            ]
      },
      {
            "id": "wt1-8",
            "task": 1,
            "minWords": 150,
            "minutes": 20,
            "type": "Task 1 • Process Diagram (Geothermal Power Plant)",
            "prompt": "The diagram below shows the five-stage process by which a geothermal power plant generates electricity using underground thermal energy. Summarize the information by selecting and reporting the main features.",
            "chartTitle": "Five-Stage Geothermal Electricity Generation Process",
            "visualType": "process",
            "processSteps": [
                  {
                        "step": "1. Cold Water Injection",
                        "desc": "Cold water is pumped down an injection well 4.5 km deep into hot underground rock."
                  },
                  {
                        "step": "2. Geothermal Heating",
                        "desc": "Water passes through the fractured geothermal zone, absorbing intense natural heat."
                  },
                  {
                        "step": "3. Hot Water Extraction",
                        "desc": "Superheated water is pumped back up to the surface through a production well."
                  },
                  {
                        "step": "4. Steam Condensation & Turbine",
                        "desc": "In the condenser, hot water converts to high-pressure steam that spins a turbine."
                  },
                  {
                        "step": "5. Electricity Generation",
                        "desc": "The spinning turbine drives a generator, producing electricity fed into the national grid."
                  }
            ],
            "vocabChips": [
                  "is pumped down to a depth of",
                  "absorbs thermal energy",
                  "converted into high-pressure steam",
                  "drives a generator",
                  "closed-loop cycle"
            ],
            "outline": [
                  "<strong>Introduction:</strong> Paraphrase sơ đồ quy trình 5 bước phát điện địa nhiệt.",
                  "<strong>Overview:</strong> Quy trình khép kín gồm 5 giai đoạn, kết hợp bơm nước lạnh xuống lòng đất sâu 4.5 km và thu hồi hơi nước áp suất cao quay tua-bin trên mặt đất.",
                  "<strong>Body 1 (Giai đoạn dưới lòng đất — Bước 1–3):</strong> Bơm nước lạnh xuống giếng 4.5 km → hấp thụ nhiệt từ đá nóng → bơm nước siêu nóng lên qua giếng khai thác.",
                  "<strong>Body 2 (Giai đoạn trên mặt đất — Bước 4–5):</strong> Chuyển hóa thành hơi nước áp suất cao quay tua-bin → máy phát điện truyền lên lưới điện quốc gia."
            ],
            "modelHtml": [
                  "The diagram illustrates the five-stage process through which a geothermal power station harnesses subterranean heat to produce electricity.",
                  "<span class=\"hl-overview\">Overall, electricity generation relies on a continuous closed-loop sequence divided into an underground heating phase—reaching 4.5 kilometers beneath the surface—and an above-ground mechanical conversion phase powered by steam.</span>",
                  "The process <span class=\"hl-colloc\">commences with cold water being pumped</span> down an injection well to a depth of 4.5 kilometers. Once it reaches the fractured geothermal zone, the water circulates through intensely hot underground rocks, <span class=\"hl-grammar\">where it absorbs natural thermal energy</span>. Subsequently, this superheated water is drawn back up to ground level through a separate production well.",
                  "At the surface facility, the hot water enters a condenser chamber and <span class=\"hl-colloc\">is converted into high-pressure steam</span>. This pressurized steam is then directed across a mechanical turbine, causing it to rotate rapidly. Finally, the spinning turbine drives an electrical generator, <span class=\"hl-grammar\">which produces clean electricity that is transmitted directly into the national power grid</span>."
            ]
      },
      {
            "id": "wt1-5",
            "task": 1,
            "minWords": 150,
            "minutes": 20,
            "type": "Task 1 • Map Comparison (So sánh Bản đồ 2005 vs 2025)",
            "prompt": "The two maps below show the layout of Meadowbrook Town Center in 2005 and how it was redeveloped by 2025. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.",
            "chartTitle": "Meadowbrook Town Center Redevelopment (2005 vs. 2025)",
            "visualType": "map",
            "mapBefore": [
                  {
                        "zone": "North-West",
                        "label": "Open-Air Car Park"
                  },
                  {
                        "zone": "North-East",
                        "label": "Old Textile Factory"
                  },
                  {
                        "zone": "Center",
                        "label": "Two-Lane Main Road (Traffic)"
                  },
                  {
                        "zone": "South-West",
                        "label": "Local Market Stalls"
                  },
                  {
                        "zone": "South-East",
                        "label": "Public Library (Unchanged)"
                  }
            ],
            "mapAfter": [
                  {
                        "zone": "North-West",
                        "label": "Underground Parking + Green Park"
                  },
                  {
                        "zone": "North-East",
                        "label": "Tech Hub & Co-working Complex"
                  },
                  {
                        "zone": "Center",
                        "label": "Pedestrianized Plaza & Tram Line"
                  },
                  {
                        "zone": "South-West",
                        "label": "Modern Indoor Food Hall"
                  },
                  {
                        "zone": "South-East",
                        "label": "Public Library (Expanded Wing)"
                  }
            ],
            "vocabChips": [
                  "was demolished to make way for",
                  "pedestrianized",
                  "to the north-east",
                  "remained intact",
                  "underwent radical modernization"
            ],
            "outline": [
                  "<strong>Introduction:</strong> Paraphrase 2 bản đồ cho thấy sự tái quy hoạch trung tâm Meadowbrook giữa 2005 và 2025.",
                  "<strong>Overview:</strong> Trung tâm chuyển đổi mạnh từ khu công nghiệp – xe hơi sang không gian xanh, đi bộ và công nghệ; duy nhất Thư viện phía Đông Nam được giữ lại và mở rộng.",
                  "<strong>Body 1 (Khu phía Bắc &amp; Trung tâm):</strong> Bãi xe ngoài trời Tây Bắc chuyển xuống hầm nhường chỗ cho công viên; nhà máy dệt Đông Bắc bị phá bỏ xây Tech Hub; đường chính thành phố đi bộ có tàu điện.",
                  "<strong>Body 2 (Khu phía Nam):</strong> Chợ ngoài trời Tây Nam thành khu ẩm thực trong nhà hiện đại; Thư viện Đông Nam giữ nguyên vị trí và xây thêm cánh mới."
            ],
            "modelHtml": [
                  "The two maps illustrate the major structural transformations that occurred in Meadowbrook Town Center over a twenty-year period between 2005 and 2025.",
                  "<span class=\"hl-overview\">Overall, the district underwent radical modernization, transitioning from a car-dominated, industrial layout into a pedestrian-friendly, green, and technology-oriented hub. The public library in the south-east was the only original landmark to remain in its initial location, albeit with an extension.</span>",
                  "In the northern half of the town, the former open-air car park in the north-west <span class=\"hl-grammar\">was relocated underground to make way for</span> a landscaped public park. Directly across in the north-east, the old textile factory <span class=\"hl-colloc\">was demolished and replaced by</span> a modern tech hub and co-working complex. Equally significant was the redesign of the central corridor, <span class=\"hl-grammar\">where the busy two-lane road was completely pedestrianized</span> into an open plaza served by a new tram line.",
                  "Turning to the southern sector, the traditional open-air market stalls in the south-west were redeveloped into an indoor food hall. Meanwhile, adjacent to it in the south-east, the public library remained intact and gained an expanded wing to accommodate growing visitor numbers."
            ]
      },
      {
            "id": "wt1-11",
            "task": 1,
            "minWords": 150,
            "minutes": 20,
            "type": "Task 1 • Mixed Charts (Line Graph + Data Table)",
            "prompt": "The line graph below shows the percentage of new passenger cars sold that were electric vehicles (EVs) in four regions between 2018 and 2024. The table compares public fast-charging stations per 10,000 residents in 2024. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.",
            "chartTitle": "EV Share of New Car Sales (%, 2018–2024) & Public Fast Chargers (2024)",
            "visualType": "mixed",
            "chartData": {
                  "labels": [
                        "2018",
                        "2020",
                        "2022",
                        "2024"
                  ],
                  "datasets": [
                        {
                              "label": "Nordic Countries (%)",
                              "data": [
                                    18,
                                    34,
                                    52,
                                    68
                              ],
                              "borderColor": "#4f46e5",
                              "backgroundColor": "rgba(79,70,229,0.12)",
                              "tension": 0.3
                        },
                        {
                              "label": "China (%)",
                              "data": [
                                    5,
                                    8,
                                    25,
                                    42
                              ],
                              "borderColor": "#10b981",
                              "backgroundColor": "rgba(16,185,129,0.12)",
                              "tension": 0.3
                        },
                        {
                              "label": "Western Europe (%)",
                              "data": [
                                    3,
                                    10,
                                    21,
                                    29
                              ],
                              "borderColor": "#f59e0b",
                              "backgroundColor": "rgba(245,158,11,0.12)",
                              "tension": 0.3
                        },
                        {
                              "label": "North America (%)",
                              "data": [
                                    2,
                                    3,
                                    7,
                                    12
                              ],
                              "borderColor": "#ef4444",
                              "backgroundColor": "rgba(239,68,68,0.12)",
                              "tension": 0.3
                        }
                  ]
            },
            "tableHeaders": [
                  "Region",
                  "Fast Chargers / 10k Residents (2024)",
                  "Avg. EV Price Premium vs. Petrol"
            ],
            "tableRows": [
                  [
                        "Nordic Countries",
                        "14.2",
                        "+4%"
                  ],
                  [
                        "China",
                        "11.8",
                        "-6% (Cheaper)"
                  ],
                  [
                        "Western Europe",
                        "7.4",
                        "+12%"
                  ],
                  [
                        "North America",
                        "3.9",
                        "+18%"
                  ]
            ],
            "tableNote": "*Note: Mixed Chart practice — link EV adoption trends in the line graph with charging density and price competitiveness in the table.",
            "vocabChips": [
                  "surged markedly",
                  "closely mirrors",
                  "charging infrastructure density",
                  "price parity",
                  "by contrast",
                  "trailing significantly behind"
            ],
            "outline": [
                  "Introduction: Paraphrase cả 2 hình (biểu đồ đường về tỷ trọng xe điện 2018–2024 và bảng hạ tầng trạm sạc + chênh lệch giá năm 2024).",
                  "Overview: Cả 4 khu vực đều tăng mạnh thị phần EV, dẫn đầu là Bắc Âu và Trung Quốc; đáng chú ý, các khu vực có mật độ trạm sạc cao và chênh lệch giá thấp đạt tỷ lệ xe điện cao nhất.",
                  "Body 1 (Line Graph): So sánh quỹ đạo tăng trưởng — Nordic dẫn đầu (18% → 68%), China bứt tốc mạnh nhất từ 2020 (5% → 42%), Western Europe tăng đều (3% → 29%), North America thấp nhất (2% → 12%).",
                  "Body 2 (Table & Cross-link): Liên kết dữ liệu bảng năm 2024 — Nordic (14.2 trạm, +4% giá) và China (11.8 trạm, rẻ hơn 6% so với xe xăng) vượt xa North America (chỉ 3.9 trạm và đắt hơn 18%)."
            ],
            "modelHtml": [
                  "The line graph illustrates the proportion of new passenger car sales accounted for by electric vehicles (EVs) across four regions from 2018 to 2024, while the table details public fast-charging density and average EV price premiums in 2024.",
                  "<span class='hl-overview'>Overall, EV adoption expanded substantially in every region over the six-year period, with Nordic countries maintaining a commanding lead and China recording the steepest acceleration. Furthermore, higher EV market shares in 2024 closely mirrored denser charging networks and narrower price gaps relative to petrol cars.</span>",
                  "In 2018, electric models already represented 18% of new sales in Nordic nations, far ahead of China (5%), Western Europe (3%), and North America (2%). By 2024, <span class='hl-colloc'>the Nordic figure had surged markedly</span> to 68%, more than double Western Europe’s 29%. Meanwhile, China experienced a dramatic post-2020 inflection, jumping from 8% in 2020 to 42% in 2024, <span class='hl-grammar'>whereas North America trailed significantly behind</span>, reaching just 12% by the end of the period.",
                  "The 2024 infrastructure table helps contextualize these disparities. Nordic countries boasted 14.2 fast chargers per 10,000 residents alongside a modest 4% price premium. Notably, China was the only region where EVs achieved <span class='hl-colloc'>price parity and became 6% cheaper</span> than petrol equivalents, supported by 11.8 chargers per 10,000 people. By contrast, North America combined the sparsest network (3.9 chargers) with the steepest price premium (+18%), while Western Europe occupied an intermediate position at 7.4 chargers and a 12% premium."
            ]
      },
      {"id":"wt1-12","task":1,"minWords":150,"minutes":20,"type":"Task 1 • Line Graph — Dự báo Tương lai (2020–2040)","prompt":"The line graph below shows the percentage of electricity generated from renewable sources and fossil fuels in a European country from 2020, with projections until 2040. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.","chartTitle":"Electricity Generation Share (%) — Actual (2020–2025) & Forecast (2030–2040)","visualType":"line","chartData":{"labels":["2020","2025","2030 (Proj.)","2035 (Proj.)","2040 (Proj.)"],"datasets":[{"label":"Renewables (%)","data":[28,38,52,64,74],"borderColor":"#10b981","backgroundColor":"rgba(16,185,129,0.12)","tension":0.3,"fill":true},{"label":"Fossil Fuels (%)","data":[58,48,34,22,14],"borderColor":"#ef4444","backgroundColor":"rgba(239,68,68,0.10)","tension":0.3,"fill":true},{"label":"Nuclear (%)","data":[14,14,14,14,12],"borderColor":"#6366f1","backgroundColor":"rgba(99,102,241,0.08)","tension":0.2,"fill":false}]},"vocabChips":["is projected to","will have surpassed","undergo a sustained contraction","overtake fossil fuels","remain virtually unchanged","by the end of the period"],"outline":["Intro: Paraphrase đề — chỉ rõ giai đoạn quá khứ/hiện tại (2020–2025) và dự báo tương lai đến 2040.","Overview: Xu hướng đảo ngược rõ rệt — năng lượng tái tạo tăng mạnh để dẫn đầu, nhiên liệu hóa thạch sụt giảm sâu, điện hạt nhân gần như ổn định.","Body 1 (2020–2030): Nêu mốc khởi điểm 2020 (58% vs 28%), giai đoạn thu hẹp khoảng cách 2025 và điểm giao cắt trước năm 2030.","Body 2 (2030–2040): Dùng ngôn ngữ dự báo (is projected to / will have reached) cho mốc 74% (tái tạo), 14% (hóa thạch) và 12% (hạt nhân)."],"modelHtml":["The line graph illustrates historical and projected shares of electricity generated from renewables, fossil fuels, and nuclear power in a European nation between 2020 and 2040.","<span class=\"hl-overview\">Overall, the country’s power mix is forecast to undergo a decisive transformation, with renewables overtaking fossil fuels to become the dominant source, whereas nuclear power is expected to remain broadly stable.</span>","In 2020, fossil fuels accounted for well over half of total generation at 58%, more than double the 28% share of renewables. By 2025, this gap had narrowed markedly as renewable output climbed to 38% while fossil fuel reliance fell by ten percentage points. <span class=\"hl-grammar\">Renewables are projected to overtake fossil fuels shortly before 2030</span>, reaching 52% compared with 34% for coal and gas.","Looking further ahead, <span class=\"hl-colloc\">this divergence is set to widen considerably</span>. <span class=\"hl-grammar\">By 2040, renewable generation will have surged to 74%</span>, whereas fossil fuels are anticipated to <span class=\"hl-colloc\">undergo a sustained contraction</span> to just 14%. Meanwhile, nuclear energy is predicted to hold steady at 14% through 2035 before edging down slightly to 12% at the end of the period."]},
      {"id":"wt1-13","task":1,"minWords":150,"minutes":20,"type":"Task 1 • Process Diagram — Quy trình Tự nhiên (Natural Cycle)","prompt":"The diagram below illustrates the natural life cycle of a salmon from egg to adult fish. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.","chartTitle":"Natural Life Cycle of the Salmon (Active Voice Process)","visualType":"process","processSteps":[{"step":"1. Spawning (Upper River)","desc":"Adult salmon lay eggs among small stones and reeds in slow-moving upper river waters."},{"step":"2. Fry Stage (5–6 months)","desc":"Eggs hatch into tiny fry (3–8 cm) that live in the sheltered lower river."},{"step":"3. Smolt Migration (4 years)","desc":"Young salmon grow into smolts (12–15 cm) and migrate downstream to estuaries."},{"step":"4. Ocean Adaptation","desc":"Smolts gradually adapt from freshwater to saltwater before entering the open sea."},{"step":"5. Adult Maturation (5 years)","desc":"Salmon feed and mature in the open ocean, growing to 70–76 cm in length."},{"step":"6. Upstream Return","desc":"Mature adults swim back upstream to their birthplace to spawn, restarting the cycle."}],"vocabChips":["hatch into","migrate downstream","adapt to saltwater","reach maturity","swim upstream to spawn","complete the cyclical process"],"outline":["Intro: Paraphrase đề — lưu ý đây là quy trình TỰ NHIÊN nên ưu tiên dùng thể CHỦ ĐỘNG (Active Voice), không lạm dụng bị động.","Overview: Vòng đời khép kín gồm 6 giai đoạn kéo dài gần một thập kỷ, di chuyển qua 3 môi trường sống (thượng nguồn sông → cửa sông → đại dương → quay lại thượng nguồn).","Body 1 (Giai đoạn nước ngọt: bước 1–3): Trứng đẻ ở thượng nguồn → nở thành cá bột (fry, 3–8 cm) → lớn thành cá smolt (12–15 cm) bơi xuôi dòng.","Body 2 (Giai đoạn biển & quay lại: bước 4–6): Thích nghi nước mặn → trưởng thành ngoài đại dương suốt 5 năm (70–76 cm) → bơi ngược dòng đẻ trứng."],"modelHtml":["The diagram depicts the biological stages through which salmon develop from eggs into mature adults over the course of their natural life cycle.","<span class=\"hl-overview\">Overall, the cyclical process consists of six distinct phases spanning roughly nine to ten years and involves dramatic physical growth alongside migration between freshwater rivers and the open ocean.</span>","The cycle begins in the slow-moving upper reaches of a river, where adult salmon deposit eggs among reeds and small stones. After five to six months, <span class=\"hl-grammar\">the eggs hatch into tiny fry measuring 3 to 8 centimetres</span>, which shelter in the lower river. Over the next four years, these juveniles <span class=\"hl-colloc\">grow into smolts</span> of 12 to 15 centimetres before <span class=\"hl-colloc\">migrating downstream</span> toward coastal estuaries.","Upon reaching the estuary, <span class=\"hl-grammar\">the young fish gradually adapt from freshwater to saltwater</span> before venturing into the open sea. They spend approximately five years feeding in marine waters, where they <span class=\"hl-colloc\">reach full maturity</span> at 70 to 76 centimetres. Finally, adult salmon <span class=\"hl-colloc\">swim back upstream</span> to their original spawning grounds to lay eggs, <span class=\"hl-grammar\">thereby initiating the cycle anew</span>."]}
];

export const WRITING_TASK2_PROMPTS = [
      {
            "id": "w8",
            "task": 2,
            "minWords": 250,
            "minutes": 40,
            "type": "Task 2 • Nền tảng 5.0–6.5 (Online Shopping)",
            "prompt": "Online shopping is rapidly replacing traditional brick-and-mortar stores in many towns and cities. Do the advantages of this trend outweigh the disadvantages?",
            "outline": [
                  "<strong>Introduction:</strong> Paraphrase xu hướng mua sắm trực tuyến thay thế cửa hàng truyền thống + Quan điểm rõ ràng (lợi ích lớn hơn nếu quản lý tốt rác thải bao bì).",
                  "<strong>Body 1 (Lợi ích cho người tiêu dùng):</strong> Tiết kiệm thời gian di chuyển, dễ so sánh giá cả và đánh giá sản phẩm, tiếp cận hàng hóa đa dạng 24/7.",
                  "<strong>Body 2 (Bất lợi cho địa phương &amp; môi trường):</strong> Các tiệm gia đình nhỏ khó cạnh tranh dẫn đến mất việc làm bán lẻ; tăng rác thải nhựa/hộp các-tông từ giao hàng.",
                  "<strong>Conclusion:</strong> Mua sắm trực tuyến mang lại tiện ích vượt trội, nhưng cần kết hợp bao bì xanh và hỗ trợ tiểu thương chuyển đổi số."
            ],
            "modelHtml": [
                  "In recent years, e-commerce platforms have expanded dramatically, gradually replacing traditional high-street shops in many towns and cities. <span class=\"hl-overview\">Although this shift creates real challenges for small local retailers and increases packaging waste, I believe the overall convenience and economic benefits for consumers outweigh the drawbacks.</span>",
                  "The primary advantage of online shopping lies in its unmatched convenience and price transparency. Busy commuters and families no longer need to battle <span class=\"hl-colloc\">heavy traffic</span> or hunt for parking spaces just to buy everyday essentials. With a few clicks, shoppers can compare prices across dozens of sellers, read verified customer reviews, and order items at any hour of the day. Moreover, e-commerce grants residents in rural or remote areas <span class=\"hl-colloc\">equal access to</span> specialized books, medicines, and household goods that local shops rarely stock, effectively lowering household <span class=\"hl-colloc\">living expenses</span>.",
                  "Nevertheless, the decline of physical stores carries genuine social and environmental costs. Independent family-run businesses often lack the logistics budgets to compete with giant online warehouses, leading to empty storefronts and reduced retail employment in town centers. Furthermore, <span class=\"hl-grammar\">while home delivery saves individual car trips, rapid parcel shipping generates vast quantities of</span> cardboard boxes and single-use plastic wrap. However, these negative effects can be mitigated if governments enforce recyclable packaging standards and help local shopkeepers sell through hybrid online-and-pickup channels.",
                  "In conclusion, despite placing competitive pressure on traditional high-street retail and generating substantial packaging waste, online shopping delivers transformative time savings, broader product choice, and greater everyday affordability for modern households, making this shift an overwhelmingly positive development when paired with greener delivery rules."
            ]
      },
      {
            "id": "w1",
            "task": 2,
            "minWords": 250,
            "minutes": 40,
            "type": "Task 2 • Opinion Essay (Agree / Disagree)",
            "prompt": "Some people believe that universities should focus exclusively on academic subjects that prepare students for future careers, while others argue that courses in art, music, and philosophy are equally important. To what extent do you agree or disagree?",
            "outline": [
                  "<strong>Introduction:</strong> Paraphrase đề bài + Thesis Statement rõ lập trường.",
                  "<strong>Body 1 (Môn nghề nghiệp):</strong> Kỹ năng thực tiễn, tăng khả năng cạnh tranh trong thị trường tự động hóa + ví dụ cụ thể.",
                  "<strong>Body 2 (Nghệ thuật &amp; Triết học):</strong> Tư duy phản biện, đạo đức và sáng tạo — năng lực AI khó thay thế + phân tích hệ quả.",
                  "<strong>Conclusion:</strong> Khẳng định nền giáo dục cân bằng tạo ra công dân linh hoạt nhất."
            ],
            "modelHtml": [
                  "In an increasingly competitive global economy, there is ongoing debate over whether higher education should prioritize strictly career-oriented disciplines or retain humanities such as art, music, and philosophy. <span class=\"hl-overview\">While vocational and technical training is undeniably vital for immediate employability, I firmly disagree with the notion that creative and philosophical subjects should be sidelined, as they cultivate indispensable human capacities.</span>",
                  "Admittedly, focusing on applied sciences, engineering, and business equips graduates with <span class=\"hl-colloc\">tangible skills that directly meet labor-market demands</span>. As rapid automation reshapes traditional industries, students who master quantitative and technical competencies are far more likely to secure stable, well-remunerated employment upon graduation. For instance, universities that partner with technology firms to offer practical coding and data-analytics degrees consistently report higher graduate placement rates and faster economic returns on tuition investment. From a purely pragmatic standpoint, ignoring career readiness would leave young adults financially vulnerable.",
                  "Nevertheless, humanities and the arts nurture cognitive and ethical qualities that technical courses alone rarely develop. Philosophy, for example, <span class=\"hl-colloc\">fosters critical thinking and ethical reasoning</span>—skills that become paramount when leaders confront complex dilemmas such as <span class=\"hl-colloc\">algorithmic bias</span>, genetic engineering, or climate policy. Similarly, <span class=\"hl-grammar\">not only does engagement with music and visual arts stimulate divergent thinking, but it also trains professionals to approach unfamiliar problems creatively</span> rather than merely executing routine formulas. Indeed, many pioneering entrepreneurs credit liberal arts exposure with helping them design products that resonate deeply with human needs.",
                  "In conclusion, although career preparation must remain a central pillar of university curricula, arts and philosophy are equally vital. A balanced higher-education model that integrates practical expertise with humanistic inquiry ultimately produces more adaptable, ethical, and innovative citizens."
            ]
      },
      {
            "id": "w2",
            "task": 2,
            "minWords": 250,
            "minutes": 40,
            "type": "Task 2 • Problem & Solution",
            "prompt": "In many major cities around the world, traffic congestion has become a severe problem affecting both the economy and residents’ health. What are the main causes of this issue, and what measures can governments take to address it?",
            "outline": [
                  "<strong>Introduction:</strong> Paraphrase thực trạng tắc đường + Nêu mục tiêu phân tích nguyên nhân &amp; giải pháp.",
                  "<strong>Body 1 (Nguyên nhân):</strong> Đô thị hóa tập trung quá mức + giao thông công cộng thiếu đồng bộ khiến người dân phụ thuộc xe cá nhân.",
                  "<strong>Body 2 (Giải pháp):</strong> Đầu tư mạng lưới metro/xe buýt tốc độ cao + áp dụng phí tắc nghẽn (congestion pricing) &amp; giờ làm linh hoạt.",
                  "<strong>Conclusion:</strong> Cần kết hợp đầu tư hạ tầng với chính sách điều tiết nhu cầu."
            ],
            "modelHtml": [
                  "Severe traffic congestion has emerged as one of the most pressing challenges facing modern metropolises, imposing substantial economic losses through wasted productivity while deteriorating public health via air pollution. <span class=\"hl-overview\">This essay will examine the primary drivers behind urban gridlock—namely overconcentrated urban density and underfunded public transit—before proposing a combination of infrastructure and regulatory interventions.</span>",
                  "Two interconnected factors largely account for worsening congestion in major cities. Firstly, rapid urbanization has concentrated corporate offices, universities, and commercial hubs within narrow historical cores <span class=\"hl-grammar\">whose road networks were never engineered to accommodate today’s vehicle volume</span>. As housing prices in city centers soar, workers are pushed into distant suburbs and forced to commute inward simultaneously every morning. Secondly, unreliable, overcrowded, or poorly connected public transportation leaves commuters with little viable alternative to private cars and motorbikes. Because individual vehicles occupy far more road space per passenger than trains or buses, arterial highways inevitably become saturated during peak hours.",
                  "To <span class=\"hl-colloc\">alleviate traffic congestion effectively</span>, governments must adopt a dual strategy combining mass-transit investment with smart demand management. Expanding high-capacity metro lines, dedicated bus rapid-transit lanes, and safe cycling corridors provides a punctual, affordable substitute for private driving. Concurrently, municipalities can introduce <span class=\"hl-colloc\">congestion pricing in central business districts</span>—a policy that has measurably cut peak-hour traffic in both London and Singapore—and reinvest the revenue directly into upgrading public fleets. Encouraging employers to adopt staggered working hours and hybrid schedules can further flatten rush-hour demand.",
                  "In summary, urban gridlock stems primarily from unchecked spatial concentration and inadequate transit alternatives. <span class=\"hl-grammar\">Only by pairing modern public transportation with well-designed regulatory policies can cities restore mobility</span>, curb emissions, and safeguard residents’ well-being."
            ]
      },
      {
            "id": "w3",
            "task": 2,
            "minWords": 250,
            "minutes": 40,
            "type": "Task 2 • Discuss Both Views & Opinion",
            "prompt": "Some employers argue that working from home boosts employee productivity, while others insist that working together in a physical office is essential for collaboration and company culture. Discuss both views and give your own opinion.",
            "outline": [
                  "<strong>Introduction:</strong> Paraphrase 2 luồng quan điểm + Đưa ra quan điểm cá nhân (mô hình Hybrid cân bằng nhất).",
                  "<strong>Body 1 (Ủng hộ làm từ xa):</strong> Tiết kiệm thời gian di chuyển, giảm phân tâm văn phòng, tăng work-life balance và giữ chân nhân sự.",
                  "<strong>Body 2 (Ủng hộ làm tại văn phòng):</strong> Giao tiếp trực tiếp thúc đẩy sáng tạo tự phát, dễ hướng dẫn nhân sự mới và xây văn hóa chung.",
                  "<strong>Conclusion:</strong> Khẳng định mô hình làm việc kết hợp (hybrid) khai thác tối đa ưu điểm của cả hai."
            ],
            "modelHtml": [
                  "The rapid expansion of digital collaboration tools has sparked intense debate over whether employees perform better remotely or within traditional office environments. <span class=\"hl-overview\">Although both arrangements offer distinct operational advantages, I contend that a structured hybrid model represents the most effective and sustainable solution for modern organizations.</span>",
                  "Proponents of remote work emphasize its measurable impact on individual focus and overall well-being. Freed from grueling daily commutes and constant desk-side interruptions in open-plan offices, telecommuters can dedicate longer, uninterrupted stretches to complex analytical tasks. Beyond immediate output, flexible schedules allow staff to <span class=\"hl-colloc\">strike a healthier work-life balance</span>, reducing burnout and absenteeism. Consequently, numerous technology and consulting firms have documented higher <span class=\"hl-colloc\">job satisfaction and long-term staff retention</span> since introducing remote-friendly policies, while simultaneously saving substantial capital on commercial real estate.",
                  "On the other hand, advocates of in-person work rightly point out that physical proximity nurtures spontaneous innovation and institutional cohesion. <span class=\"hl-grammar\">Had creative teams relied exclusively on formally scheduled video calls, many informal brainstorming breakthroughs would never have occurred.</span> Furthermore, onboarding and mentoring junior employees prove markedly more effective face to face, as newcomers absorb subtle professional norms simply by observing experienced colleagues in real time. Prolonged isolation behind screens, by contrast, can gradually erode mutual trust and weaken a shared sense of organizational identity.",
                  "In conclusion, while remote work excels at protecting deep individual concentration, physical offices remain vital for mentorship, collaboration, and cultural vitality. Organizations that implement intentional hybrid schedules—reserving anchor office days for teamwork and remote days for focused execution—are best positioned to maximize both productivity and employee morale."
            ]
      },
      {
            "id": "w4",
            "task": 2,
            "minWords": 250,
            "minutes": 40,
            "type": "Task 2 • Advantages vs. Disadvantages",
            "prompt": "Artificial intelligence tutors are increasingly being used in schools to personalize learning for students. Do the advantages of this trend outweigh the disadvantages?",
            "outline": [
                  "<strong>Introduction:</strong> Paraphrase xu hướng dùng gia sư AI trong trường học + Nêu rõ lợi ích vượt trội nếu có giáo viên giám sát.",
                  "<strong>Body 1 (Bất lợi / Rủi ro):</strong> Nguy cơ ỷ lại thụ động, giảm tư duy phản biện, thiên kiến thuật toán và thiếu kết nối cảm xúc.",
                  "<strong>Body 2 (Lợi ích vượt trội):</strong> Cá nhân hóa tốc độ học cho lớp đông, phản hồi tức thì 24/7, giải phóng giáo viên khỏi chấm bài lặp lại.",
                  "<strong>Conclusion:</strong> Lợi ích lớn hơn bất lợi miễn là AI đóng vai trò công cụ hỗ trợ chứ không thay thế giáo viên."
            ],
            "modelHtml": [
                  "Educational institutions worldwide are rapidly integrating artificial intelligence tutors to tailor coursework and feedback to individual learners. <span class=\"hl-overview\">While legitimate concerns exist regarding technological overreliance and reduced human interaction, I firmly believe that the pedagogical advantages of AI tutoring outweigh its drawbacks, provided human educators remain firmly at the helm.</span>",
                  "Admittedly, the unsupervised deployment of AI systems in classrooms carries notable risks. Students who grow accustomed to receiving instant hints or step-by-step solutions from automated software may bypass the productive cognitive struggle required to <span class=\"hl-colloc\">foster critical thinking</span> and independent problem-solving. Moreover, poorly audited educational platforms can perpetuate <span class=\"hl-colloc\">algorithmic bias</span> or widen the digital divide if underfunded public schools cannot afford high-quality subscriptions. Equally concerning is the possibility that excessive screen-based instruction could diminish face-to-face classroom empathy and peer communication skills.",
                  "Nevertheless, when deployed thoughtfully as a teaching assistant, AI delivers transformative gains in educational equity and efficiency. In overcrowded classrooms where a single instructor cannot realistically accommodate thirty distinct learning speeds simultaneously, adaptive algorithms diagnose specific knowledge gaps in real time and generate targeted exercises for each pupil. A shy learner who hesitates to ask questions in front of peers can practice safely at home with patient, round-the-clock guidance. <span class=\"hl-grammar\">By automating routine grading and repetitive drill feedback, AI liberates teachers to concentrate on</span> high-order seminar discussions, emotional mentorship, and creative project coaching.",
                  "In conclusion, although AI tutors require transparent ethical guardrails and careful classroom supervision to prevent passive dependency or unequal access, their remarkable capacity to personalize instruction at scale and amplify human teachers’ pedagogical effectiveness makes this educational trend overwhelmingly advantageous for future learners."
            ]
      },
      {
            "id": "w5",
            "task": 2,
            "minWords": 250,
            "minutes": 40,
            "type": "Task 2 • Two-part Question (Double Question)",
            "prompt": "In many countries, young adults are delaying marriage and having children until much later in life. Why is this happening? Is this a positive or negative development?",
            "outline": [
                  "<strong>Introduction:</strong> Paraphrase xu hướng kết hôn và sinh con muộn + Trả lời ngắn gọn cả 2 vế (do áp lực tài chính/sự nghiệp; xu hướng này mang lại lợi ích cá nhân nhưng tiềm ẩn thách thức nhân khẩu học).",
                  "<strong>Body 1 (Trả lời câu hỏi 1 — Nguyên nhân):</strong> (1) Chi phí nhà ở &amp; sinh hoạt leo thang (cost-of-living crisis); (2) Giới trẻ ưu tiên học cao hơn và ổn định sự nghiệp.",
                  "<strong>Body 2 (Trả lời câu hỏi 2 — Tích cực hay tiêu cực):</strong> Tích cực ở cấp độ gia đình (cha mẹ chín chắn, vững tài chính hơn), nhưng tiêu cực ở cấp độ vĩ mô nếu tỷ lệ sinh giảm quá sâu gây già hóa dân số.",
                  "<strong>Conclusion:</strong> Tóm tắt nguyên nhân kinh tế – nghề nghiệp và khẳng định xu hướng này tích cực nếu nhà nước hỗ trợ chính sách nhà ở &amp; chăm sóc trẻ em."
            ],
            "modelHtml": [
                  "Across both developed and emerging economies, young adults are increasingly postponing marriage and parenthood until their thirties or beyond. <span class=\"hl-overview\">This demographic shift is driven primarily by escalating living costs and longer career preparation, and while it offers tangible benefits for individual family stability, it poses serious long-term challenges for aging societies.</span>",
                  "Two interrelated socioeconomic pressures explain why younger generations hesitate to start families early. Firstly, the ongoing <span class=\"hl-colloc\">cost-of-living crisis</span> and <span class=\"hl-colloc\">acute housing shortage</span> in major metropolitan centers mean that many twenty-somethings cannot afford a secure home or reliable childcare. Secondly, expanding access to higher education and competitive professional tracks encourages both men and women to spend their twenties pursuing postgraduate qualifications and establishing financial independence. <span class=\"hl-grammar\">Rather than rushing into domestic commitments prematurely, young professionals understandably prioritize career stability</span> before taking on the lifelong responsibility of raising children.",
                  "Evaluating whether this trend is beneficial depends on whether one adopts an individual or a societal perspective. At the household level, delaying parenthood is largely positive: older parents generally possess greater emotional maturity, stronger savings, and clearer life priorities, all of which foster a more supportive environment for children. However, from a macroeconomic standpoint, widespread postponement often translates into shrinking birth rates. <span class=\"hl-grammar\">Should fertility rates remain below replacement levels for several decades, governments will face severe labor shortages</span> and unsustainable pension burdens as retired populations outnumber working-age taxpayers.",
                  "In conclusion, economic uncertainty and professional ambition lie at the root of later marriage and childbearing. Although this shift strengthens individual readiness for parenthood, its broader demographic risks mean that policymakers must invest in affordable housing and childcare to make starting a family viable earlier for those who wish to."
            ]
      },
      {
            "id": "w6",
            "task": 2,
            "minWords": 250,
            "minutes": 40,
            "type": "Task 2 • Discuss Both Views (Environment)",
            "prompt": "Some people argue that protecting the environment is primarily the responsibility of national governments and large corporations, while others believe that individual lifestyle choices play a more decisive role. Discuss both views and give your own opinion.",
            "outline": [
                  "<strong>Introduction:</strong> Paraphrase tranh luận giữa trách nhiệm cấp vĩ mô (chính phủ/tập đoàn) và hành động cá nhân + Thesis (chính phủ tạo khung quy mô lớn, nhưng cá nhân tạo áp lực thay đổi).",
                  "<strong>Body 1 (Vai trò Chính phủ &amp; Doanh nghiệp):</strong> Nắm giữ hạ tầng năng lượng, luật thuế carbon và chuỗi cung ứng công nghiệp chiếm phần lớn phát thải.",
                  "<strong>Body 2 (Vai trò Cá nhân):</strong> Lựa chọn tiêu dùng xanh, đi phương tiện công cộng và lá phiếu cử tri định hướng thị trường và chính sách.",
                  "<strong>Conclusion:</strong> Hai lực lượng bổ trợ lẫn nhau, nhưng chính phủ phải dẫn dắt hệ thống trước."
            ],
            "modelHtml": [
                  "As global temperatures continue to climb, debate has intensified over whether tackling environmental degradation rests primarily with governments and corporations or with ordinary citizens. <span class=\"hl-overview\">While individual eco-friendly habits foster vital cultural momentum, I contend that decisive systemic leadership from governments and major industries is indispensable to achieving meaningful emissions reductions.</span>",
                  "Those who place primary responsibility on institutions point to the sheer scale of industrial emissions. Energy grids, heavy manufacturing, and global shipping generate the overwhelming majority of greenhouse gases—sectors that no single household can restructure independently. <span class=\"hl-grammar\">Only by enacting binding carbon taxes, subsidizing renewable energy transitions, and penalizing illegal deforestation can national governments</span> compel multinational corporations to overhaul polluting supply chains. Without affordable metro systems or clean electricity infrastructure provided at the state level, even the most conscientious citizens struggle to lower their <span class=\"hl-colloc\">carbon footprint</span> substantially.",
                  "On the other hand, proponents of grassroots action rightly emphasize that public behavior shapes both corporate strategy and political willpower. When millions of consumers boycott single-use plastics, adopt plant-rich diets, or favor repairable electronics, businesses rapidly pivot to capture shifting market demand. Equally important, environmentally engaged voters hold elected leaders accountable and back policymakers willing to pass ambitious climate legislation, <span class=\"hl-grammar\">demonstrating that millions of everyday individual choices collectively generate both the economic signal and the democratic mandate</span> required for bold systemic reform.",
                  "In conclusion, personal sustainability habits and institutional regulation are mutually reinforcing rather than mutually exclusive. Nevertheless, because governments and corporations control energy systems and industrial standards, they must shoulder the primary burden of driving structural change while empowering citizens to make greener everyday choices."
            ]
      },
      {
            "id": "w7",
            "task": 2,
            "minWords": 250,
            "minutes": 40,
            "type": "Task 2 • Opinion Essay (Health Policy)",
            "prompt": "Some governments have introduced extra taxes on sugary drinks and ultra-processed foods to combat obesity. Do you think this is an effective way to improve public health, or are there better alternatives?",
            "outline": [
                  "<strong>Introduction:</strong> Paraphrase chính sách đánh thuế đồ uống có đường &amp; thực phẩm siêu chế biến + Thesis (hiệu quả một phần, nhưng cần kết hợp giáo dục dinh dưỡng và trợ giá thực phẩm tươi).",
                  "<strong>Body 1 (Hiệu quả của thuế đường):</strong> Tăng giá làm giảm tiêu thụ tức thì ở nhóm trẻ và tạo áp lực buộc doanh nghiệp giảm lượng đường trong công thức.",
                  "<strong>Body 2 (Hạn chế &amp; Giải pháp song song tốt hơn):</strong> Thuế đánh nặng lên hộ thu nhập thấp nếu thiếu lựa chọn rẻ thay thế; cần trợ giá rau củ quả và đưa giáo dục dinh dưỡng vào trường học.",
                  "<strong>Conclusion:</strong> Thuế đường hữu ích như đòn bẩy ban đầu, nhưng hiệu quả bền vững chỉ đến từ gói chính sách toàn diện."
            ],
            "modelHtml": [
                  "In response to surging rates of obesity and diabetes, numerous governments have levied excise taxes on sugary beverages and ultra-processed snacks. <span class=\"hl-overview\">Although such fiscal disincentives can measurably curb unhealthy consumption in the short term, I believe they achieve lasting public health gains only when paired with nutritional education and subsidies for fresh produce.</span>",
                  "Advocates of sugar taxes highlight two well-documented mechanisms. First, raising retail prices creates an immediate financial deterrent, particularly among price-sensitive teenagers who consume disproportionate volumes of sweetened soft drinks. Second, tiered taxation encourages beverage manufacturers to reformulate their recipes quietly to avoid higher tax brackets, <span class=\"hl-grammar\">thereby reducing population-wide sugar intake even among consumers who do not change brands</span>. Revenue collected from these levies can also be ring-fenced to fund <span class=\"hl-colloc\">preventive healthcare</span> initiatives and community sports facilities.",
                  "Nevertheless, taxation alone carries notable limitations. Critics observe that food levies disproportionately burden low-income households who often rely on cheap processed calories simply because fresh fruit, vegetables, and lean proteins remain unaffordable or scarce in their neighborhoods. <span class=\"hl-grammar\">Were governments to rely solely on punitive pricing without improving access to wholesome alternatives</span>, dietary inequality could actually worsen. Embedding <span class=\"hl-colloc\">nutritional literacy</span> into school curricula, restricting junk-food advertising aimed at children, and subsidizing local fresh-food markets address the root behavioral and economic drivers of poor diets far more durably.",
                  "In conclusion, while taxing sugary products serves as a practical initial lever to nudge both consumers and producers, combining it with affordable healthy food options and public education represents a far more equitable and sustainable path to better public health."
            ]
      },
      {
            "id": "w9",
            "task": 2,
            "minWords": 250,
            "minutes": 40,
            "type": "Task 2 • Opinion Essay (Free University Tuition)",
            "prompt": "Some people believe that university education should be completely free for all students, regardless of their financial background. To what extent do you agree or disagree?",
            "outline": [
                  "<strong>Introduction:</strong> Paraphrase tranh luận về miễn học phí đại học hoàn toàn + Thesis (đồng ý hỗ trợ mạnh cho sinh viên khó khăn, nhưng không nên miễn 100% cho mọi gia đình giàu có).",
                  "<strong>Body 1 (Lợi ích của học phí thấp / miễn phí cho nhóm yếu thế):</strong> Đảm bảo công bằng giáo dục (equal access to education), giúp sinh viên tài năng không bị gánh nợ học phí.",
                  "<strong>Body 2 (Bất cập nếu miễn 100% đại trà):</strong> Tạo gánh nặng ngân sách lớn phải lấy từ thuế của cả người không học đại học; nên áp dụng học bổng theo thu nhập (means-tested grants) và cho vay trả sau.",
                  "<strong>Conclusion:</strong> Thay vì miễn đại trà, chính sách miễn giảm theo hoàn cảnh tài chính vừa công bằng vừa bền vững hơn."
            ],
            "modelHtml": [
                  "Rising <span class=\"hl-colloc\">tuition fees</span> in many nations have sparked fierce debate over whether higher education should be made completely free for every student regardless of household wealth. <span class=\"hl-overview\">While I strongly support eliminating financial barriers for low-income learners, I disagree with universal free tuition, as targeted financial aid is both fairer and more fiscally sustainable.</span>",
                  "Advocates of tuition-free universities raise a compelling social argument. When higher education carries steep upfront costs, talented teenagers from modest backgrounds are often deterred from applying or forced to graduate under crushing student debt. Guaranteeing <span class=\"hl-colloc\">equal access to education</span> unlocks human potential across all social classes, strengthens national innovation, and helps <span class=\"hl-colloc\">narrow income inequality</span> over the long run. Countries such as Germany and Norway demonstrate that well-funded public universities can produce highly skilled workforces without pricing out working-class families.",
                  "Nevertheless, abolishing tuition for affluent households as well carries unintended economic drawbacks. Public university budgets are financed through general taxation—meaning that citizens who never attend college effectively subsidize the degrees of wealthy peers who are statistically likely to earn the highest lifetime salaries. <span class=\"hl-grammar\">Were governments to pour limited fiscal resources into universal free tuition</span>, essential funding might be diverted away from primary schools, <span class=\"hl-colloc\">vocational training</span>, or public hospitals. A more equitable alternative is combining full scholarships for lower-income students with modest, income-contingent loans that graduates repay only once their earnings exceed a comfortable threshold.",
                  "In conclusion, no capable student should ever be denied a university degree because of family income. However, rather than offering blanket free tuition to the wealthy, governments should prioritize targeted grants and fair repayment schemes that protect both educational opportunity and public finances."
            ]
      },
      {
            "id": "w10",
            "task": 2,
            "minWords": 250,
            "minutes": 40,
            "type": "Task 2 • Discuss Both Views (Youth Crime)",
            "prompt": "Some people argue that young offenders who commit serious crimes should receive the same strict prison sentences as adults, while others believe that rehabilitation and education are more effective. Discuss both views and give your own opinion.",
            "outline": [
                  "<strong>Introduction:</strong> Paraphrase tranh luận xử lý tội phạm vị thành niên: trừng phạt nghiêm khắc như người lớn vs giáo dục cải tạo + Thesis (cần cân bằng trách nhiệm pháp lý nhưng ưu tiên cải tạo).",
                  "<strong>Body 1 (Quan điểm trừng phạt nghiêm khắc):</strong> Bảo vệ an toàn cộng đồng, mang lại công bằng cho nạn nhân và tạo sức răn đe (deterrent against crime).",
                  "<strong>Body 2 (Quan điểm giáo dục &amp; cải tạo):</strong> Não bộ vị thành niên chưa phát triển hoàn thiện; giam chung với tội phạm trưởng thành dễ làm tăng tỷ lệ tái phạm (reoffending), trong khi đào tạo nghề và tư vấn tâm lý giúp tái hòa nhập.",
                  "<strong>Conclusion:</strong> Dù tội nghiêm trọng vẫn cần chế tài thích đáng, giáo dục cải tạo mang lại an toàn xã hội lâu dài hơn."
            ],
            "modelHtml": [
                  "How justice systems should respond to serious crimes committed by minors remains a deeply contentious issue. While some citizens insist that young offenders deserve the same harsh prison terms as adults, others contend that rehabilitation and education yield far better outcomes. <span class=\"hl-overview\">Although accountability for severe harm is necessary, I firmly believe that prioritizing structured rehabilitation over adult-style imprisonment is far more effective in curbing long-term crime.</span>",
                  "Proponents of strict sentencing focus primarily on public safety and deterrence. When a teenager commits a violent offense, victims and their families understandably expect a firm legal consequence that reflects the gravity of the crime. Supporters further argue that lenient juvenile penalties may fail to <span class=\"hl-colloc\">serve as an effective deterrent against crime</span>, potentially emboldening youths who believe their age shields them from serious punishment.",
                  "On the other hand, criminologists and developmental psychologists highlight compelling <span class=\"hl-colloc\">empirical evidence</span> favoring rehabilitation. Adolescent brains are still maturing in areas governing impulse control and risk assessment, making young people both more susceptible to peer pressure and more responsive to behavioral intervention. <span class=\"hl-grammar\">Placing teenagers inside adult prisons rarely reforms them; instead, it exposes them to hardened criminals</span> and dramatically increases rates of reoffending upon release. By contrast, juvenile programs combining psychological counseling, mandatory schooling, and <span class=\"hl-colloc\">vocational training</span> equip young offenders with the skills needed to earn an honest living and reintegrate productively into society.",
                  "In conclusion, while serious youth crimes must still carry clear legal accountability to protect the public, treating adolescents identically to adult convicts often backfires. Investing in education, mentorship, and targeted rehabilitation offers a far more humane and durable path to safer communities."
            ]
      },
      {
            "id": "w11",
            "task": 2,
            "minWords": 250,
            "minutes": 40,
            "type": "Task 2 • Opinion Essay (Smartphones & Social Life)",
            "prompt": "Many people believe that smartphones have weakened real-life social relationships rather than strengthening them. To what extent do you agree or disagree?",
            "outline": [
                  "<strong>Introduction:</strong> Paraphrase tranh luận về tác động của smartphone lên quan hệ xã hội thực tế + Thesis (đồng ý phần lớn rằng sử dụng thiếu kiểm soát làm giảm chất lượng giao tiếp trực tiếp, dù vẫn có ích cho kết nối đường dài).",
                  "<strong>Body 1 (Lợi ích kết nối từ xa):</strong> Giúp người sống xa nhà giữ liên lạc thường xuyên với gia đình/bạn bè qua gọi video và tin nhắn tức thì.",
                  "<strong>Body 2 (Tác hại lên chất lượng giao tiếp trực tiếp):</strong> Thói quen \"dán mắt vào màn hình\" giữa bữa ăn (phubbing), thay thế trò chuyện sâu bằng các lượt thích hời hợt trên mạng xã hội.",
                  "<strong>Conclusion:</strong> Smartphone mở rộng số lượng kết nối nhưng dễ làm mòn chiều sâu quan hệ thực tế nếu thiếu ranh giới sử dụng."
            ],
            "modelHtml": [
                  "With smartphones now embedded in nearly every waking hour, observers increasingly debate whether these devices enrich human bonds or erode genuine face-to-face relationships. <span class=\"hl-overview\">While mobile technology undeniably simplifies long-distance communication, I largely agree that habitual smartphone use has weakened the depth and attentiveness of everyday real-life interactions.</span>",
                  "Admittedly, smartphones offer undeniable advantages for maintaining ties across geographical barriers. International students, migrant workers, and dispersed families can now hold daily video calls, share milestones instantaneously, and stay emotionally involved in one another’s routines at virtually zero cost. For introverted individuals or people living in remote towns, online communities also provide a vital bridge to like-minded peers who share niche hobbies or support needs.",
                  "Nevertheless, when people are physically together, the <span class=\"hl-colloc\">ubiquitous presence</span> of screens frequently degrades interpersonal quality. Research on conversational dynamics demonstrates that even placing a silenced phone on a café table lowers perceived empathy and discourages meaningful disclosure. Across restaurants and family living rooms, individuals routinely check notifications mid-conversation, replacing sustained eye contact with fragmented attention. Furthermore, curated social feeds encourage shallow interactions—measured in fleeting likes and emojis—<span class=\"hl-grammar\">which can foster a misleading illusion of connectedness while leaving young adults feeling lonelier</span> than previous generations.",
                  "In conclusion, although smartphones excel at bridging physical distance and sustaining international ties, their relentless pull on human attention has measurably diminished the depth and intimacy of in-person relationships. Reclaiming genuine social warmth therefore requires individuals and families to establish intentional phone-free habits during shared meals, weekend gatherings, and meaningful conversations with close friends."
            ]
      },
      {
            "id": "w12",
            "task": 2,
            "minWords": 250,
            "minutes": 40,
            "type": "Task 2 • Problem & Solution (Endangered Languages)",
            "prompt": "Every year, several minority languages disappear as global languages such as English become more dominant. Why is this happening, and what measures can be taken to protect endangered languages?",
            "outline": [
                  "<strong>Introduction:</strong> Paraphrase thực trạng nhiều ngôn ngữ thiểu số biến mất trước sự lấn át của ngôn ngữ toàn cầu + Nêu mục tiêu phân tích nguyên nhân &amp; giải pháp.",
                  "<strong>Body 1 (Nguyên nhân):</strong> (1) Áp lực kinh tế – giáo dục khiến phụ huynh ưu tiên dạy con ngôn ngữ toàn cầu để tìm việc; (2) Truyền thông số và giải trí chủ yếu bằng tiếng Anh/ngôn ngữ lớn.",
                  "<strong>Body 2 (Giải pháp):</strong> (1) Triển khai giáo dục song ngữ ở trường tiểu học địa phương; (2) Dùng công nghệ số hóa từ điển, podcast và tài trợ truyền thông bằng ngôn ngữ bản địa.",
                  "<strong>Conclusion:</strong> Bảo tồn ngôn ngữ là bảo vệ kho tàng văn hóa và tri thức bản địa."
            ],
            "modelHtml": [
                  "Linguists estimate that dozens of minority tongues fall silent every decade as global languages such as English, Mandarin, and Spanish dominate commerce and digital media. <span class=\"hl-overview\">This accelerating decline stems largely from economic pressure and media concentration, yet targeted bilingual education and digital revitalization initiatives can help safeguard endangered languages.</span>",
                  "Two practical forces drive communities away from their ancestral tongues. Firstly, in a <span class=\"hl-colloc\">competitive job market</span>, parents understandably prioritize dominant national or international languages so their children can access higher education and well-paid urban careers. When a minority language offers few economic rewards, younger generations gradually stop speaking it at home. Secondly, global streaming platforms, social media, and educational websites operate overwhelmingly in a handful of major languages, accelerating <span class=\"hl-colloc\">cultural homogenization</span> and leaving minority youth with little engaging content in their mother tongue.",
                  "Reversing this trend requires coordinated policy and technological support. At the educational level, governments should fund bilingual primary programs <span class=\"hl-grammar\">so that children acquire global fluency without abandoning their native heritage</span>—a model that has successfully revived Welsh and Māori. Concurrently, universities and tech organizations can harness smartphones to record elder speakers, build free online dictionaries, and support youth-led podcasts or music in <span class=\"hl-colloc\">endangered languages</span>, transforming them from relics of the past into living modern tools.",
                  "In conclusion, economic ambition and globalized media platforms explain why minority languages vanish so rapidly across modern societies. However, by combining inclusive bilingual primary schooling with community-led digital archives and vibrant local media, nations can preserve invaluable linguistic diversity and ancestral wisdom alongside global economic opportunity for future generations."
            ]
      }
];

export const TASK2_IDEA_BANK = {
      w8: {
        sideA: ['Tiện lợi vượt trội & minh bạch giá: so sánh hàng trăm nhà bán trong vài giây, tiết kiệm thời gian di chuyển.', 'Tiếp cận sản phẩm đa dạng ở khu vực nông thôn nơi cửa hàng truyền thống thiếu nguồn cung.'],
        sideB: ['Cửa hàng truyền thống đóng cửa làm giảm sức sống khu phố và mất việc làm bán lẻ địa phương.', 'Tăng lượng rác thải bao bì và khí thải giao hàng chặng cuối (last-mile delivery).'],
        example: 'Ví dụ thực tế: Nhiều tuyến phố thương mại (High Streets) ở Anh ghi nhận tỷ lệ mặt bằng bỏ trống tăng mạnh từ sau 2020 do thói quen mua sắm trực tuyến.'
      },
      w1: {
        sideA: ['Tập trung nghề nghiệp giúp sinh viên sẵn sàng làm việc ngay, giảm thất nghiệp cử nhân và đáp ứng thiếu hụt nhân lực kỹ thuật.', 'Tối ưu ngân sách giáo dục công vào các ngành tạo tăng trưởng kinh tế trực tiếp.'],
        sideB: ['Kỹ năng chuyên môn hẹp nhanh lỗi thời trước AI; tư duy phản biện, đạo đức và nghệ thuật mới tạo khả năng thích nghi dài hạn.', 'Đại học là nơi nuôi dưỡng công dân toàn diện chứ không chỉ là trung tâm đào tạo nghề.'],
        example: 'Ví dụ thực tế: Các tập đoàn công nghệ lớn ngày càng tuyển sinh viên ngành nhân văn cho vị trí thiết kế sản phẩm và quản trị đạo đức AI.'
      },
      w2: {
        sideA: ['Nguyên nhân: Đô thị hóa nhanh vượt hạ tầng giao thông công cộng + tâm lý chuộng xe cá nhân.', 'Hệ lụy: Lãng phí hàng trăm giờ mỗi năm, gia tăng bụi mịn PM2.5 và bệnh hô hấp.'],
        sideB: ['Giải pháp 1: Đầu tư tàu điện/xe buýt đúng giờ kết hợp trợ giá vé.', 'Giải pháp 2: Thu phí vào nội đô giờ cao điểm (congestion charge) và khuyến khích làm việc linh hoạt.'],
        example: 'Ví dụ thực tế: London và Singapore giảm đáng kể mật độ xe giờ cao điểm nhờ kết hợp phí nội đô với mạng lưới MRT/Underground dày đặc.'
      },
      w3: {
        sideA: ['Ủng hộ làm từ xa: Tiết kiệm 1–2 giờ đi lại mỗi ngày, giảm căng thẳng và cho phép tập trung sâu không bị gián đoạn văn phòng.', 'Doanh nghiệp tiết kiệm chi phí thuê mặt bằng và tuyển được nhân tài xuyên biên giới.'],
        sideB: ['Ủng hộ lên văn phòng: Trao đổi trực tiếp thúc đẩy sáng tạo ngẫu hứng, gắn kết văn hóa đội nhóm và kèm cặp nhân sự trẻ tốt hơn.', 'Ranh giới công việc – cuộc sống dễ mờ nhòa khi làm tại nhà.'],
        example: 'Ví dụ thực tế: Mô hình Hybrid (2–3 ngày tại văn phòng) đang trở thành chuẩn cân bằng của nhiều tập đoàn toàn cầu.'
      },
      w4: {
        sideA: ['Lợi ích: Cá nhân hóa tốc độ học cho từng học sinh, phản hồi bài tập tức thì 24/7 và giảm tải chấm bài cho giáo viên.', 'Hỗ trợ học sinh vùng xa tiếp cận gia sư chất lượng với chi phí thấp.'],
        sideB: ['Bất lợi: Nguy cơ lệ thuộc công nghệ, giảm tương tác xã hội – cảm xúc và kỹ năng làm việc nhóm.', 'Chênh lệch tiếp cận thiết bị (digital divide) giữa gia đình khá giả và thu nhập thấp.'],
        example: 'Ví dụ thực tế: Nhiều trường học dùng AI hỗ trợ luyện toán/ngoại ngữ nhưng vẫn giữ giáo viên dẫn dắt thảo luận và tư duy phản biện.'
      },
      w5: {
        sideA: ['Nguyên nhân: Chi phí nhà ở & nuôi dạy con tăng cao; phụ nữ và nam giới ưu tiên ổn định sự nghiệp và tự do cá nhân trước tuổi 30.'],
        sideB: ['Tác động: Tích cực ở việc cha mẹ trưởng thành tài chính và tâm lý hơn; nhưng tiêu cực ở tốc độ già hóa dân số nhanh và thiếu hụt lực lượng lao động trẻ.'],
        example: 'Ví dụ thực tế: Hàn Quốc và Nhật Bản đang đối mặt tỷ lệ sinh thấp kỷ lục dù thu nhập bình quân đầu người cao.'
      },
      w6: {
        sideA: ['Vai trò Chính phủ: Chỉ nhà nước mới có quyền ban hành luật cấm nhựa dùng một lần, đánh thuế carbon và đầu tư lưới điện tái tạo quy mô quốc gia.'],
        sideB: ['Vai trò Cá nhân: Thói quen tiêu dùng (ăn uống, đi lại, phân loại rác) tạo áp lực thị trường buộc doanh nghiệp xanh hóa chuỗi cung ứng.'],
        example: 'Ví dụ thực tế: Chương trình đặt cọc vỏ chai (deposit-return scheme) ở Đức chỉ đạt tỷ lệ tái chế >90% nhờ luật kết hợp ý thức người dân.'
      },
      w7: {
        sideA: ['Ủng hộ thuế đường: Tăng giá bán trực tiếp làm giảm tiêu thụ nước ngọt (đặc biệt ở thanh thiếu niên) và tạo nguồn thu tái đầu tư y tế dự phòng.'],
        sideB: ['Phản đối: Mang tính lũy thoái (ảnh hưởng người thu nhập thấp nhiều hơn); cần kết hợp trợ giá rau quả tươi và giáo dục dinh dưỡng học đường.'],
        example: 'Ví dụ thực tế: Sau khi Anh áp thuế đồ uống có đường năm 2018, nhiều hãng nước giải khát đã chủ động giảm hàm lượng đường trong công thức.'
      },
      w9: {
        sideA: ['Ủng hộ miễn học phí: Mở rộng cơ hội thăng tiến xã hội (social mobility) cho sinh viên nghèo và tránh gánh nặng nợ sinh viên kéo dài hàng thập kỷ.'],
        sideB: ['Phản đối: Tạo áp lực lớn lên ngân sách/người đóng thuế, có nguy cơ làm giảm chất lượng đào tạo hoặc khiến người học thiếu động lực tốt nghiệp đúng hạn.'],
        example: 'Ví dụ thực tế: Đức miễn học phí đại học công lập nhưng siết chuẩn đầu ra rất chặt; nhiều nước khác chọn học bổng theo thu nhập.'
      },
      w10: {
        sideA: ['Án phạt nghiêm khắc (như người lớn): Tạo sức răn đe mạnh với tội phạm bạo lực nghiêm trọng và đảm bảo công bằng cho nạn nhân.'],
        sideB: ['Cải tạo & giáo dục: Não bộ vị thành niên chưa phát triển hoàn thiện; giam chung với tội phạm trưởng thành làm tăng tỷ lệ tái phạm (recidivism).'],
        example: 'Ví dụ thực tế: Mô hình tư pháp phục hồi (rehabilitative justice) tại Na Uy đạt tỷ lệ tái phạm thấp nhất châu Âu.'
      },
      w11: {
        sideA: ['Làm suy yếu quan hệ thật: Hiện tượng "phubbing" (cắm mặt vào điện thoại khi ăn cùng nhau) làm giảm sự đồng cảm và trò chuyện sâu.'],
        sideB: ['Củng cố kết nối: Giúp duy trì tình cảm gia đình/bạn bè xa địa lý qua gọi video tức thì và kết nối các cộng đồng chung sở thích.'],
        example: 'Ví dụ thực tế: Người lao động xa quê hoặc du học sinh duy trì liên lạc hàng ngày với cha mẹ nhờ ứng dụng gọi video miễn phí.'
      },
      w12: {
        sideA: ['Nguyên nhân: Toàn cầu hóa ưu tiên tiếng Anh trong thương mại – giáo dục; thế hệ trẻ chuyển sang ngôn ngữ phổ biến để tìm việc làm.'],
        sideB: ['Giải pháp: Dạy song ngữ ở bậc tiểu học, số hóa từ điển/truyện dân gian và sản xuất nội dung truyền thông – âm nhạc bằng tiếng bản địa.'],
        example: 'Ví dụ thực tế: New Zealand đã hồi sinh đáng kể tiếng Māori nhờ đưa vào trường học, truyền hình và bảng chỉ dẫn công cộng.'
      }
    };

export const WRITING_MICRO_DRILLS = {
      intro: {
        title: 'Bài tập 1: Paraphrase đề bài thành Mở bài chuẩn Band 8.0 (2 phút)',
        prompt: 'Đề gốc: "Some people think that governments should spend more money on public transport rather than building new roads."',
        tip: 'Đổi cấu trúc câu + từ đồng nghĩa chính xác (không dịch từng từ máy móc): governments → national authorities / policymakers; spend more money on → allocate greater funding to; rather than → instead of expanding.',
        model: 'It is often argued that policymakers should allocate greater public funding to mass transit networks rather than expanding road infrastructure. While wider highways may ease short-term bottlenecks, I firmly believe that prioritizing public transport yields far greater long-term benefits.'
      },
      overview: {
        title: 'Bài tập 2: Viết đoạn Overview Task 1 KHÔNG chèn số liệu (3 phút)',
        prompt: 'Dữ liệu: Tỷ lệ điện mặt trời tăng từ 10% (2015) lên 45% (2035 dự báo); điện than giảm từ 60% xuống 15%; thủy điện giữ quanh 20%.',
        tip: 'Overview Band 8.0+ chỉ tóm tắt 2–3 xu hướng lớn nhất + đối tượng cao nhất/thấp nhất, dùng "Overall," và TUYỆT ĐỐI không ghi con số % cụ thể.',
        model: 'Overall, the electricity mix is projected to undergo a dramatic shift toward renewables, with solar power overtaking coal to become the leading energy source, whereas hydropower is expected to remain relatively stable throughout the period.'
      },
      peel: {
        title: 'Bài tập 3: Viết 1 đoạn Body theo khung PEEL 4 câu (8 phút)',
        prompt: 'Chủ đề: Lợi ích của việc đầu tư giao thông công cộng đối với môi trường và năng suất đô thị.',
        tip: 'P (Point — câu chủ đề rõ 1 ý) → E (Explain — giải thích nhân–quả bằng thereby/resulting in) → E (Example — ví dụ cụ thể 1 thành phố) → L (Link — chốt lại trả lời đề).',
        model: 'Firstly, expanding reliable public transit directly curbs urban air pollution while boosting commuter productivity. When metro lines and express buses offer punctual, affordable alternatives, fewer residents rely on private cars, thereby lowering exhaust emissions and traffic gridlock. For instance, Singapore’s integrated MRT network enables millions to commute predictably each day without severe congestion. Consequently, investing in mass transit delivers measurable environmental and economic returns.'
      }
    };

export const TASK2_VOCAB_CHIPS = {
      w8: ['e-commerce convenience', 'brick-and-mortar retailers', 'impulse purchasing', 'price transparency', 'local commercial vitality', 'doorstep delivery'],
      w1: ['technological displacement', 'lifelong reskilling', 'cognitive automation', 'vocational adaptability', 'labor market polarization', 'human-centric roles'],
      w2: ['urban congestion', 'public transit subsidies', 'airborne particulate matter', 'sustainable urban planning', 'car-dependent infrastructure', 'pedestrianized zones'],
      w3: ['academic autonomy', 'standardized assessment', 'holistic personal growth', 'curriculum diversification', 'intrinsic motivation', 'employability prospects'],
      w4: ['cross-border mobility', 'cultural homogenization', 'economic interdependence', 'indigenous heritage', 'global supply chains', 'mutual cultural enrichment'],
      w5: ['sedentary lifestyle', 'preventive healthcare', 'ultra-processed diets', 'public awareness campaigns', 'fiscal incentives', 'long-term medical burden'],
      w6: ['individual ecological footprint', 'binding regulatory frameworks', 'industrial carbon emissions', 'corporate accountability', 'collective behavioral shift', 'renewable transition'],
      w7: ['regressive fiscal measure', 'dietary behavioral nudge', 'chronic metabolic disorders', 'subsidized fresh produce', 'public health expenditure', 'consumer autonomy'],
      w9: ['social mobility', 'merit-based scholarships', 'fiscal sustainability', 'tuition-free higher education', 'human capital investment', 'taxpayer burden'],
      w10: ['rehabilitative justice', 'juvenile recidivism', 'socioeconomic deprivation', 'deterrent sentencing', 'community mentorship', 'reintegration programs'],
      w11: ['hyper-connectivity', 'face-to-face intimacy', 'algorithmic distraction', 'digital etiquette', 'meaningful interpersonal bonds', 'attentional fragmentation'],
      w12: ['linguistic diversity', 'cultural identity preservation', 'intergenerational transmission', 'bilingual schooling', 'global lingua franca', 'irreversible heritage loss']
    };

export const WRITING_BAND_LADDERS = {
      task1: [
        { band: 'Band 5.0 (Mất điểm)', tone: 'bg-rose-50 border-rose-200 text-rose-900', text: 'The chart shows solar energy go up from 10% in 2010 to 40% in 2025. Coal go down a lot. Overall, solar is higher.' },
        { band: 'Band 6.5 (Ổn định)', tone: 'bg-amber-50 border-amber-200 text-amber-900', text: 'Overall, solar energy increased significantly over the period, while coal experienced a steady decline from 2010 to 2025.' },
        { band: 'Band 8.5+ (Ăn điểm tối đa)', tone: 'bg-emerald-50 border-emerald-200 text-emerald-900', text: 'Overall, the energy mix underwent a decisive shift toward renewables: solar output quadrupled to 40% by 2025, whereas coal saw a sustained contraction, surrendering its leading share.' }
      ],
      task2: [
        { band: 'Band 5.0 (Mất điểm)', tone: 'bg-rose-50 border-rose-200 text-rose-900', text: 'Many people think cars cause pollution. Because people drive a lot, air is very dirty. So government should ban cars.' },
        { band: 'Band 6.5 (Ổn định)', tone: 'bg-amber-50 border-amber-200 text-amber-900', text: 'Heavy reliance on private vehicles is a major cause of urban air pollution. Therefore, governments should invest more in public transport to reduce emissions.' },
        { band: 'Band 8.5+ (Ăn điểm tối đa)', tone: 'bg-emerald-50 border-emerald-200 text-emerald-900', text: 'Excessive dependence on private vehicles stems largely from underfunded transit networks, thereby accelerating urban air degradation; consequently, subsidizing reliable public rail is a far more viable remedy than an outright ban.' }
      ]
    };
