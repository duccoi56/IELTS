(function () {
  'use strict';

  const t1 = [
    {
      id: 'mwt1-1',
      task: 1,
      minWords: 150,
      minutes: 20,
      type: 'Mock Task 1 • Line Graph (Commuter Modes)',
      prompt: 'The line graph shows the percentage of commuters using four modes of transport (Private Car, Metro Rail, Bus, and Bicycle) in a European capital city between 2005 and 2025. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.',
      chartTitle: 'Modal Share of Daily Commuters in a European Capital (%, 2005–2025)',
      visualType: 'line',
      chartData: {
        labels: ['2005', '2010', '2015', '2020', '2025'],
        datasets: [
          { label: 'Private Car (%)', data: [48, 44, 38, 30, 24], borderColor: '#dc2626', backgroundColor: 'rgba(220,38,38,0.1)', tension: 0.3 },
          { label: 'Metro Rail (%)', data: [22, 26, 31, 35, 40], borderColor: '#4f46e5', backgroundColor: 'rgba(79,70,229,0.1)', tension: 0.3 },
          { label: 'Bus (%)', data: [24, 22, 20, 19, 17], borderColor: '#d97706', backgroundColor: 'rgba(217,119,6,0.1)', tension: 0.3 },
          { label: 'Bicycle (%)', data: [6, 8, 11, 16, 19], borderColor: '#16a34a', backgroundColor: 'rgba(22,163,74,0.1)', tension: 0.3 }
        ]
      },
      vocabChips: ['halved from X to Y', 'overtook', 'steadiest climb', 'modal shift', 'declined progressively'],
      outline: [
        'Overview: Car usage halved from 48% to 24% while Metro Rail surged to become the leading mode by 2020.',
        'Body 1 (Cars & Bus): Contrast the sharp contraction in private car commuting with the gentler slide in buses.',
        'Body 2 (Metro & Cycling): Detail Metro surpassing cars around 2018 and cycling more than tripling from 6% to 19%.'
      ],
      modelHtml: '<p>The line graph illustrates shifts in commuter transport preferences in a European capital from 2005 to 2025. Overall, reliance on private vehicles halved over the two-decade span, whereas metro rail and cycling recorded sustained expansion, with rail overtaking cars as the primary commuting mode.</p><p>In 2005, private cars dominated daily travel at 48%, twice the proportion of bus users (24%) and comfortably ahead of metro rail (22%). Thereafter, car commuting contracted steadily to 38% in 2015 and bottomed out at 24% by 2025. Bus patronage also drifted downward, falling modestly from 24% to 17%.</p><p>Conversely, metro usage climbed relentlessly, reaching 31% in 2015 before overtaking cars prior to 2020 and peaking at 40% in 2025. Although bicycles started as the least common choice at just 6%, cycling recorded the fastest proportional growth, more than tripling to 19% and surpassing buses in 2025.</p>'
    },
    {
      id: 'mwt1-2',
      task: 1,
      minWords: 150,
      minutes: 20,
      type: 'Mock Task 1 • Bar Chart (R&D Spending)',
      prompt: 'The bar chart compares public and private investment in research and development across five industrial sectors in 2024 (in billions of USD). Summarize the information by selecting and reporting the main features, and make comparisons where relevant.',
      chartTitle: 'Public vs. Private R&D Expenditure by Sector ($ Billion, 2024)',
      visualType: 'bar',
      chartData: {
        labels: ['Clean Energy', 'Biotech', 'AI & Software', 'Aerospace', 'Materials'],
        datasets: [
          { label: 'Public Funding ($B)', data: [28, 34, 14, 26, 12], backgroundColor: '#0284c7' },
          { label: 'Private Funding ($B)', data: [42, 46, 68, 19, 18], backgroundColor: '#b45b3e' }
        ]
      },
      vocabChips: ['private-sector dominance', 'outpaced public backing', 'combined total', 'sole exception', 'widest disparity'],
      outline: [
        'Overview: Private capital exceeded public funding in four of five sectors, led overwhelmingly by AI & Software.',
        'Body 1 (Top Spenders): Highlight AI ($82B combined, 68B private) and Biotech ($80B balanced high totals).',
        'Body 2 (Remaining Sectors): Note Clean Energy ($70B), Aerospace (only public-led field: $26B vs $19B), and Materials ($30B).'
      ],
      modelHtml: '<p>The grouped bar chart compares government and corporate research outlays across five industries in 2024. Overall, private funding surpassed public spending in four categories—most dramatically in AI & Software—while Aerospace was the sole domain where public investment dominated.</p><p>AI & Software attracted the highest combined total at $82 billion, driven overwhelmingly by private firms ($68 billion against just $14 billion from public sources). Biotech followed closely at $80 billion overall, though funding was notably more balanced, with $46 billion from private backers and $34 billion from state grants.</p><p>Clean Energy drew $42 billion in corporate capital alongside $28 billion in government support. In sharp contrast, Aerospace relied predominantly on state backing ($26 billion versus $19 billion private), while Materials received the lowest total investment at $30 billion combined.</p>'
    },
    {
      id: 'mwt1-3',
      task: 1,
      minWords: 150,
      minutes: 20,
      type: 'Mock Task 1 • Table (University Library Usage)',
      prompt: 'The table shows annual resource usage statistics at a university library system across three academic years (2015, 2020, and 2025). Summarize the information by selecting and reporting the main features, and make comparisons where relevant.',
      chartTitle: 'University Library Engagement Indicators (2015–2025)',
      visualType: 'table',
      tableHeaders: ['Metric', '2015', '2020', '2025'],
      tableRows: [
        ['Print Book Loans (thousands)', '410', '265', '175'],
        ['E-Book & Journal Downloads (thousands)', '520', '1,180', '1,890'],
        ['Study Seat Bookings (thousands)', '140', '210', '330'],
        ['In-Person Reference Queries (thousands)', '62', '34', '19']
      ],
      tableNote: 'All figures rounded to nearest thousand.',
      vocabChips: ['digital migration', 'more than tripled', 'physical campus space', 'inverse trajectory', 'contracted sharply'],
      outline: [
        'Overview: Traditional print loans and desk queries dropped steeply, whereas digital downloads and physical study-seat bookings rose sharply.',
        'Body 1 (Digital vs Print): Compare print falling 57% (410k→175k) against e-downloads jumping 3.6x (520k→1,890k).',
        'Body 2 (Campus Behaviour): Contrast study-seat bookings expanding from 140k to 330k while reference desk queries fell from 62k to 19k.'
      ],
      modelHtml: '<p>The table details shifts in how students engaged with a university library in 2015, 2020, and 2025. Overall, physical borrowing and face-to-face reference inquiries fell markedly, while digital resource downloads and individual study-space reservations surged.</p><p>Printed book checkouts dropped by over half across the period, declining from 410,000 in 2015 to 175,000 in 2025. Over the exact same timeframe, e-book and journal downloads expanded more than threefold, accelerating from 520,000 to 1,180,000 in 2020 and 1,890,000 by 2025.</p><p>Interestingly, falling print demand did not empty the building: study-seat reservations rose consistently from 140,000 to 330,000. Conversely, in-person reference desk inquiries shrank by roughly two-thirds, dropping from 62,000 to just 19,000.</p>'
    },
    {
      id: 'mwt1-4',
      task: 1,
      minWords: 150,
      minutes: 20,
      type: 'Mock Task 1 • Process Diagram (Coffee Bean Processing)',
      prompt: 'The diagram illustrates the stages involved in the dry and wet industrial processing of ripe coffee cherries into roasted market-ready beans. Summarize the information by selecting and reporting the main features.',
      chartTitle: 'From Harvested Coffee Cherry to Packaged Roast Coffee',
      visualType: 'process',
      processSteps: [
        { step: '1. Harvesting & Sorting', desc: 'Hand-picked red cherries immersed in water tanks; unripe floaters skimmed off.' },
        { step: '2. Pulping & Fermentation', desc: 'Mechanical pulper removes outer skin; beans ferment 18–36h to dissolve mucilage.' },
        { step: '3. Washing & Sun-Drying', desc: 'Clean beans washed with fresh water and raked on patios until moisture reaches 11%.' },
        { step: '4. Hulling & Grading', desc: 'Dry parchment husk stripped off; optical sorters grade green beans by size and density.' },
        { step: '5. Roasting (200–225°C)', desc: 'Drum roaster caramelises sugars over 10–14 minutes before rapid cool-air quenching.' },
        { step: '6. Degassing & Packaging', desc: 'CO2 vents through one-way valve bags sealed for retail distribution.' }
      ],
      vocabChips: ['six-stage sequence', 'subsequently', 'mechanical pulper', 'optimal moisture content', 'rapidly quenched'],
      outline: [
        'Overview: Linear 6-stage transformation separating agricultural wet prep (1–3) from thermal processing & packaging (4–6).',
        'Body 1 (Steps 1–3): Water density sorting, pulping + 18–36h fermentation, washing, and sun-drying to 11% moisture.',
        'Body 2 (Steps 4–6): Parchment hulling, optical grading, roasting at 200–225°C, cooling, and one-way valve sealing.'
      ],
      modelHtml: '<p>The diagram outlines the six-stage industrial sequence used to convert fresh coffee cherries into packaged roasted coffee. Overall, the workflow splits evenly between wet agricultural preparation to stabilise green beans and thermal roasting prior to retail distribution.</p><p>Initially, hand-picked ripe cherries are placed in water tanks so defective floaters can be discarded. Remaining dense fruit enters a mechanical pulper to strip off outer skins, after which beans ferment for 18 to 36 hours to break down sticky mucilage. Next, they are washed and sun-dried on patios until internal moisture falls to 11%.</p><p>During finishing stages, hulling machines remove the dried parchment shell and optical sensors sort beans by weight and size. Finally, drum roasters heat the green beans at 200–225°C for 10 to 14 minutes before cool-air quenching and sealing in one-way degassing valve bags.</p>'
    },
    {
      id: 'mwt1-5',
      task: 1,
      minWords: 150,
      minutes: 20,
      type: 'Mock Task 1 • Map Comparison (Harbour Waterfront)',
      prompt: 'The two plans compare the layout of Northbridge Harbourfront in 2005 and its redeveloped layout in 2025. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.',
      chartTitle: 'Northbridge Harbourfront Redevelopment (2005 vs. 2025)',
      visualType: 'map',
      mapBefore: [
        { zone: 'North Quay', label: 'Industrial freight warehouses & container crane dock' },
        { zone: 'West End', label: 'Open tarmac surface car park (250 spaces)' },
        { zone: 'Central Pier', label: 'Coal-fired power station & fencing' },
        { zone: 'South Road', label: 'Two-lane heavy lorry access highway' }
      ],
      mapAfter: [
        { zone: 'North Quay', label: 'Timber public boardwalk, outdoor amphitheatre & ferry pier' },
        { zone: 'West End', label: 'Botanical pocket park & underground bike/EV garage' },
        { zone: 'Central Pier', label: 'Converted Maritime Museum + rooftop solar café' },
        { zone: 'South Road', label: 'Pedestrianised tram promenade & cycle lane' }
      ],
      vocabChips: ['underwent comprehensive gentrification', 'industrial footprint', 'repurposed into', 'pedestrianisation', 'replaced entirely by'],
      outline: [
        'Overview: Complete transformation from heavy freight/power infrastructure in 2005 to recreational, civic, and low-carbon amenities by 2025.',
        'Body 1 (North & Central): Freight docks gave way to boardwalk/amphitheatre/ferry pier; coal station converted into Maritime Museum.',
        'Body 2 (West & South): Open car park greened into pocket park + underground garage; lorry highway replaced by tram/bike promenade.'
      ],
      modelHtml: '<p>The two maps illustrate major structural changes to Northbridge Harbourfront between 2005 and 2025. Overall, the district shifted completely away from heavy maritime logistics and fossil-fuel generation toward pedestrian-friendly leisure, culture, and green transit.</p><p>Along the northern waterfront, commercial freight warehouses and container cranes were demolished to make room for a continuous timber boardwalk, an open-air amphitheatre, and a passenger ferry terminal. Nearby on Central Pier, the fenced coal-fired power station was retained structurally but repurposed into a Maritime Museum crowned with a solar café.</p><p>Inland transformations were equally striking. The open tarmac car park at the West End was replaced by a botanical pocket park above an underground bicycle and electric-vehicle garage, while the southern lorry road was pedestrianised to carry trams and separated bike lanes.</p>'
    },
    {
      id: 'mwt1-6',
      task: 1,
      minWords: 150,
      minutes: 20,
      type: 'Mock Task 1 • Doughnut Chart (Household Electricity)',
      prompt: 'The chart shows the percentage breakdown of annual household electricity consumption by end use in an average Canadian home in 2024. Summarize the information by selecting and reporting the main features.',
      chartTitle: 'Average Residential Electricity Use by Category (%, 2024)',
      visualType: 'doughnut',
      chartData: {
        labels: ['Space Heating (34%)', 'Water Heating (19%)', 'Appliances & Cooling (21%)', 'Lighting (9%)', 'EV Charging & Electronics (17%)'],
        datasets: [{ data: [34, 19, 21, 9, 17], backgroundColor: ['#b45b3e', '#0284c7', '#4f46e5', '#d97706', '#16a34a'] }]
      },
      vocabChips: ['accounted for over half combined', 'largest single share', 'second-highest slice', 'modest proportion', 'nearly matched'],
      outline: [
        'Overview: Thermal regulation (space + water heating) dominated at 53% combined, whereas lighting represented under a tenth.',
        'Body 1 (Top Uses): Space heating led at 34%, followed by Appliances & Cooling (21%) and Water Heating (19%).',
        'Body 2 (Smaller Uses): EV Charging & Electronics formed 17%, roughly double traditional Lighting (9%).'
      ],
      modelHtml: '<p>The doughnut chart illustrates how electricity is distributed across five household categories in an average Canadian residence in 2024. Overall, heating systems dominated demand—accounting for over half of total consumption—while traditional lighting required the smallest share.</p><p>Space heating alone consumed roughly a third of domestic electricity (34%), far outweighing any other category. Combined with water heating at 19%, thermal regulation absorbed 53% of household power. General appliances and refrigeration/cooling formed the second-largest individual segment at 21%.</p><p>Noticeably, modern electric-vehicle charging and home electronics together represented 17% of usage, nearly double the proportion consumed by domestic lighting (9%).</p>'
    },
    {
      id: 'mwt1-7',
      task: 1,
      minWords: 150,
      minutes: 20,
      type: 'Mock Task 1 • Bar Chart (Global Plastics Recycling)',
      prompt: 'The bar chart compares packaging waste disposal outcomes (Recycled, Incinerated, and Landfilled/Unrecovered) across four regions in 2024 (%). Summarize the information by selecting and reporting the main features, and make comparisons where relevant.',
      chartTitle: 'Regional Plastic Packaging Disposal Methods (%, 2024)',
      visualType: 'bar',
      chartData: {
        labels: ['European Union', 'East Asia', 'North America', 'Latin America'],
        datasets: [
          { label: 'Recycled (%)', data: [42, 26, 15, 11], backgroundColor: '#16a34a' },
          { label: 'Incinerated (%)', data: [36, 44, 19, 6], backgroundColor: '#f59e0b' },
          { label: 'Landfilled / Unrecovered (%)', data: [22, 30, 66, 83], backgroundColor: '#64748b' }
        ]
      },
      vocabChips: ['stark regional divergence', 'highest recovery rate', 'thermal waste-to-energy', 'overwhelming reliance', 'nearly fourfold difference'],
      outline: [
        'Overview: EU led recycling (42%), East Asia relied most heavily on incineration (44%), while Americas predominantly landfilled waste.',
        'Body 1 (EU & East Asia): Compare EU (42% recycled, 36% incinerated, 22% landfill) vs East Asia (44% incinerated, 26% recycled).',
        'Body 2 (Americas): Contrast North America (66% landfill, 15% recycled) and Latin America (83% landfill, 11% recycled, 6% incinerated).'
      ],
      modelHtml: '<p>The chart contrasts how plastic packaging waste was managed across four global regions in 2024. Overall, recovery methods differed sharply: the European Union achieved the highest recycling share and lowest landfill rate, whereas North and Latin America continued to send most discarded plastics to landfill.</p><p>Within the European Union, 42% of plastic packaging was recycled and 36% incinerated, leaving just 22% unrecovered in landfills. East Asia exhibited the highest thermal incineration share at 44%, alongside 26% recycling and 30% landfill disposal.</p><p>By contrast, landfilling dominated across the Americas, absorbing roughly two-thirds (66%) of waste in North America and 83% in Latin America, where recycling stood at only 15% and 11%, respectively.</p>'
    },
    {
      id: 'mwt1-8',
      task: 1,
      minWords: 150,
      minutes: 20,
      type: 'Mock Task 1 • Line Graph (Renewable Cost Drop)',
      prompt: 'The line graph shows the average levelised cost of electricity (USD per MWh) for three technologies (Utility Solar PV, Onshore Wind, and Offshore Wind) globally from 2012 to 2024. Summarize the information by selecting and reporting the main features.',
      chartTitle: 'Global Average Levelised Cost of Electricity ($/MWh, 2012–2024)',
      visualType: 'line',
      chartData: {
        labels: ['2012', '2015', '2018', '2021', '2024'],
        datasets: [
          { label: 'Utility Solar PV ($/MWh)', data: [195, 110, 64, 45, 38], borderColor: '#d97706', backgroundColor: 'rgba(217,119,6,0.1)', tension: 0.3 },
          { label: 'Offshore Wind ($/MWh)', data: [175, 150, 108, 78, 66], borderColor: '#0284c7', backgroundColor: 'rgba(2,132,199,0.1)', tension: 0.3 },
          { label: 'Onshore Wind ($/MWh)', data: [84, 66, 51, 39, 34], borderColor: '#16a34a', backgroundColor: 'rgba(22,163,74,0.1)', tension: 0.3 }
        ]
      },
      vocabChips: ['plummeted by over 80%', 'cost-competitive', 'steepest initial drop', 'narrowed substantially', 'cheapest power source'],
      outline: [
        'Overview: Costs fell across all three renewables between 2012 and 2024; Utility Solar experienced the steepest drop (from highest to near cheapest).',
        'Body 1 (Solar Transformation): Track Solar tumbling from $195/MWh in 2012 to $64 in 2018 and $38 by 2024.',
        'Body 2 (Wind Comparisons): Contrast Onshore Wind (consistently lowest: $84 → $34) and Offshore Wind ($175 → $66).'
      ],
      modelHtml: '<p>The line graph tracks declining electricity generation costs across three renewable technologies between 2012 and 2024. Overall, all three sources became substantially cheaper, with utility-scale solar undergoing the steepest price collapse to closely rival onshore wind.</p><p>In 2012, utility solar was the costliest option at $195 per MWh—well above offshore wind ($175) and more than double onshore wind ($84). Over the next six years, solar prices plummeted by two-thirds to $64 in 2018 before easing to $38 in 2024, an overall reduction of roughly 80%.</p><p>Onshore wind remained the least expensive source throughout the timeline, falling smoothly from $84 to $34 per MWh. Meanwhile, offshore wind also dropped markedly from $175 to $66, yet stayed noticeably costlier than land-based alternatives.</p>'
    },
    {
      id: 'mwt1-9',
      task: 1,
      minWords: 150,
      minutes: 20,
      type: 'Mock Task 1 • Table (Healthcare Workforce Ratios)',
      prompt: 'The table compares doctors per 1,000 residents, nurses per 1,000 residents, average hospital stay length (days), and GDP spent on healthcare (%) in four OECD nations in 2023. Summarize the information by selecting and reporting the main features.',
      chartTitle: 'Selected OECD Health System Indicators (2023)',
      visualType: 'table',
      tableHeaders: ['Country', 'Doctors / 1,000', 'Nurses / 1,000', 'Avg Stay (days)', 'Health % GDP'],
      tableRows: [
        ['Germany', '4.6', '12.1', '7.4', '12.6%'],
        ['Japan', '2.7', '12.3', '16.0', '11.4%'],
        ['United Kingdom', '3.2', '8.7', '6.8', '10.9%'],
        ['South Korea', '2.6', '9.1', '18.2', '9.7%']
      ],
      tableNote: 'Data adapted from comparative health benchmarks.',
      vocabChips: ['striking contrast', 'considerably longer inpatient stays', 'physician density', 'highest expenditure share', 'outnumbered doctors'],
      outline: [
        'Overview: Germany led physician density & GDP share (12.6%), whereas Asian systems showed more than double European hospital stay durations.',
        'Body 1 (Workforce): Compare Germany (4.6 doctors, 12.1 nurses) and Japan (12.3 nurses, 2.7 doctors) against UK/Korea.',
        'Body 2 (Stay Length & Spending): Highlight Korea/Japan stays (18.2 and 16.0 days) vs UK/Germany (6.8 and 7.4 days) despite lower % GDP.'
      ],
      modelHtml: '<p>The table presents four healthcare staffing, capacity, and expenditure indicators across four OECD countries in 2023. Overall, nurses outnumbered doctors everywhere by three- to four-fold, while Japan and South Korea reported inpatient hospital stays more than twice as long as those in Europe despite dedicating a smaller GDP share to health.</p><p>Germany led both physician density (4.6 per 1,000 residents) and economic allocation (12.6% of GDP). Japan recorded the highest nursing ratio at 12.3 per 1,000—virtually matching Germany—yet operated with only 2.7 doctors per 1,000. The United Kingdom registered fewer nurses (8.7) alongside moderate doctor numbers (3.2).</p><p>The widest gap appeared in average inpatient stays: patients stayed 18.2 days in South Korea and 16.0 days in Japan, compared with just 7.4 days in Germany and 6.8 days in the UK.</p>'
    },
    {
      id: 'mwt1-10',
      task: 1,
      minWords: 150,
      minutes: 20,
      type: 'Mock Task 1 • Process Diagram (Direct Air Carbon Capture)',
      prompt: 'The diagram depicts a closed-loop Direct Air Capture (DAC) facility that removes CO2 from ambient air and converts it into underground mineral rock. Summarize the information by selecting and reporting the main features.',
      chartTitle: 'Closed-Loop Direct Air Capture & Mineral Storage Cycle',
      visualType: 'process',
      processSteps: [
        { step: '1. Air Intake Arrays', desc: 'Electric fans draw ambient air across contactor chambers holding liquid hydroxide solvent.' },
        { step: '2. Carbon Binding', desc: 'CO2 binds chemically to produce carbonate solution; CO2-depleted air vents out.' },
        { step: '3. Pellet Reactor & Regeneration', desc: 'Solid pellets form and enter a calciner heated to 900°C, releasing pure CO2 gas.' },
        { step: '4. Solvent Loop Return', desc: 'Regenerated calcium oxide is hydrated and piped back to the air contactor for reuse.' },
        { step: '5. Compression & Dissolving', desc: 'Captured pure CO2 is compressed and mixed with deep saline water before injection.' },
        { step: '6. Basalt Mineralisation', desc: 'Injected carbonated water reacts with porous volcanic basalt (800m deep) to form solid rock.' }
      ],
      vocabChips: ['closed-loop regeneration', 'chemically binds', 'thermal calciner', 'recycled continuously', 'permanent mineralisation'],
      outline: [
        'Overview: Continuous 6-stage industrial cycle combining chemical solvent recovery with deep geological sequestration.',
        'Body 1 (Steps 1–4): Ambient air contact, carbonate capture, 900°C calcination releasing pure CO2, and closed-loop solvent recycling.',
        'Body 2 (Steps 5–6): Compression into deep water and permanent reaction with basalt 800m underground.'
      ],
      modelHtml: '<p>The diagram explains how a closed-loop Direct Air Capture plant extracts atmospheric carbon dioxide and locks it permanently underground. Overall, the operation pairs a continuous chemical-recovery circuit with deep geological storage, ensuring capture solvents are reused rather than discarded.</p><p>First, intake fans pull ambient air over contactor screens coated with hydroxide solvent, which traps CO2 into a carbonate liquid while cleaned air returns to the atmosphere. Solid carbonate pellets are then fed into a 900°C calciner to release concentrated CO2 gas; the residual calcium oxide is rehydrated and returned to step one.</p><p>In the storage phase, separated CO2 is pressurised and dissolved into deep saline water before injection 800 metres below ground, where it reacts with volcanic basalt to harden permanently into solid carbonate rock.</p>'
    },
    {
      id: 'mwt1-11',
      task: 1,
      minWords: 150,
      minutes: 20,
      type: 'Mock Task 1 • Mixed Chart & Table (Remote Work & Productivity)',
      prompt: 'The bar chart shows the average weekly days worked remotely across three firm sizes from 2019 to 2024, while the table presents employee retention and office footprint changes. Summarize the information by selecting and reporting the main features.',
      chartTitle: 'Average Weekly Remote Days (2019–2024) & Corporate Outcomes',
      visualType: 'mixed',
      chartData: {
        labels: ['2019', '2021', '2024'],
        datasets: [
          { label: 'Tech / Finance Firms', data: [0.6, 3.8, 2.7], backgroundColor: '#4f46e5' },
          { label: 'Mid-Size Services', data: [0.3, 2.9, 1.9], backgroundColor: '#0284c7' },
          { label: 'Traditional Manufacturing', data: [0.1, 0.9, 0.5], backgroundColor: '#b45b3e' }
        ]
      },
      tableHeaders: ['Sector (2024 vs 2019)', 'Annual Turnover Change', 'Office Space Change'],
      tableRows: [
        ['Tech / Finance Firms', '-4.2 percentage points', '-28% floor area'],
        ['Mid-Size Services', '-2.5 percentage points', '-16% floor area'],
        ['Traditional Manufacturing', '-0.4 percentage points', '-3% floor area']
      ],
      tableNote: 'Remote days averaged across full-time payroll.',
      vocabChips: ['pandemic spike followed by hybrid stabilisation', 'proportionally sharper office reductions', 'improved retention', 'markedly smaller shift'],
      outline: [
        'Overview: Remote days peaked sharply in 2021 before settling into permanent hybrid patterns above 2019 baselines, driving lower turnover and leaner offices.',
        'Body 1 (Remote Trend): Tech/Finance jumped 0.6→3.8→2.7 days; Mid-Size 0.3→2.9→1.9; Manufacturing stayed ≤0.9.',
        'Body 2 (Corporate Table): Larger remote adoption correlated directly with deeper office downsizing (-28% Tech) and turnover drops (-4.2pp).'
      ],
      modelHtml: '<p>The chart and table illustrate shifts in remote working frequency between 2019 and 2024 alongside corresponding retention and real-estate outcomes. Overall, remote days surged during 2021 and settled at elevated hybrid levels in 2024, enabling knowledge-sector firms to trim both staff turnover and office floor space.</p><p>Before 2020, remote work averaged under 0.6 days weekly in every group. During 2021, Tech and Finance jumped to 3.8 days before moderating to a steady 2.7-day hybrid week in 2024, while Mid-Size Services settled at 1.9 days. Traditional Manufacturing shifted marginally, peaking below one day.</p><p>The table reveals a clear parallel impact: Tech and Finance slashed office area by 28% and cut staff turnover by 4.2 percentage points, whereas Manufacturing posted minimal change (-3% space and -0.4 points).</p>'
    },
    {
      id: 'mwt1-12',
      task: 1,
      minWords: 150,
      minutes: 20,
      type: 'Mock Task 1 • Bar Chart (Youth Media Consumption)',
      prompt: 'The bar chart illustrates average daily minutes spent by teenagers (13–17) across five media activities in 2014 and 2024. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.',
      chartTitle: 'Average Daily Media Engagement Among Ages 13–17 (Minutes, 2014 vs. 2024)',
      visualType: 'bar',
      chartData: {
        labels: ['Short-Form Video', 'Gaming', 'Broadcast TV', 'Print Reading', 'Podcasts / Audio'],
        datasets: [
          { label: '2014 (mins/day)', data: [18, 62, 118, 34, 14], backgroundColor: '#64748b' },
          { label: '2024 (mins/day)', data: [124, 88, 32, 19, 36], backgroundColor: '#b45b3e' }
        ]
      },
      vocabChips: ['supplanted broadcast TV', 'nearly sevenfold surge', 'steepest contraction', 'print reading eroded', 'audio engagement more than doubled'],
      outline: [
        'Overview: Short-form video exploded to replace Broadcast TV as teenagers\' #1 daily media habit, while print declined.',
        'Body 1 (Video vs TV flip): Short-form surged from 18→124 mins as Broadcast TV collapsed from 118→32 mins.',
        'Body 2 (Gaming, Audio & Print): Gaming climbed 62→88 mins and audio 14→36 mins, while print shrank from 34→19 mins.'
      ],
      modelHtml: '<p>The grouped bar chart compares how teenagers aged 13 to 17 allocated their daily media time across five formats in 2014 and 2024. Overall, viewing habits inverted dramatically: short-form digital video replaced broadcast television as the primary pastime, while audio and gaming expanded at the expense of print reading.</p><p>In 2014, broadcast TV topped the ranking at 118 minutes per day—more than six times the time spent on short-form clips (18 minutes). By 2024, however, short-form video jumped almost sevenfold to 124 minutes daily, whereas scheduled TV dropped by nearly three-quarters to just 32 minutes.</p><p>Digital gaming also rose substantially from 62 to 88 minutes, and podcast/audio listening grew from 14 to 36 minutes. Conversely, daily print reading nearly halved, falling from 34 to 19 minutes.</p>'
    }
  ];

  const t2 = [
    {
      id: 'mw2-1',
      task: 2,
      minWords: 250,
      minutes: 40,
      type: 'Mock Task 2 • Congestion & Public Transport (Opinion)',
      prompt: 'Some governments invest heavily in widening highways to reduce traffic congestion, while others believe subsidies for public transport and congestion charges are far more effective. To what extent do you agree or disagree that expanding roads fails to solve urban congestion?',
      vocabChips: ['induced demand', 'bottleneck alleviation', 'modal shift', 'marginal commuter', 'fiscal sustainability'],
      outline: [
        'Thesis: Strongly agree—expanding urban roads triggers induced demand, whereas pricing and reliable mass transit deliver durable relief.',
        'Body 1: Why wider highways fail (induced demand fills added lanes within years; bottleneck merely shifts to inner junctions).',
        'Body 2: Why transit subsidies + congestion pricing succeed (raises throughput per metre of lane, earmarks revenue for buses/metro).'
      ],
      modelHtml: '<p>Urban traffic bottlenecks erode both economic productivity and respiratory health. While expanding highway capacity appears an intuitive fix, I strongly agree that adding asphalt fails to alleviate congestion over the long term compared with targeted congestion pricing and public-transit subsidies.</p><p>Expanding multi-lane roads typically backfires because of a well-documented phenomenon known as induced demand. When fresh lanes temporarily accelerate journey times, suburban sprawl accelerates and commuters abandon slower buses or carpools for private cars. Within a few years, total vehicle volume expands to refill the enlarged highway, pushing the identical bottleneck merely toward narrower inner-city junctions while inflating road-maintenance liabilities.</p><p>By contrast, combining road-user pricing during peak hours with reliable mass-transit investment alters commuter incentives at the margin. Charging private motorists to enter congested business districts immediately filters out discretionary single-occupant trips, while dedicating those revenues to frequent metro trains and bus-priority lanes ensures travellers have a rapid, affordable alternative.</p><p>In conclusion, widening urban highways treats traffic volume as static when it is fundamentally elastic. Only by pricing scarce road space fairly and expanding high-capacity transit can cities secure lasting congestion relief.</p>'
    },
    {
      id: 'mw2-2',
      task: 2,
      minWords: 250,
      minutes: 40,
      type: 'Mock Task 2 • Preventive Medicine Budget (Discussion)',
      prompt: 'Public health budgets are often spent primarily on building hospitals and treating illnesses, rather than funding preventive education and healthy living programmes. Discuss both priorities and give your own opinion.',
      vocabChips: ['curative infrastructure', 'preventive intervention', 'cost-effective yield', 'chronic disease burden', 'clinical triage'],
      outline: [
        'Overview/Opinion: Both pillars are indispensable, yet shifting marginal funding toward prevention eases acute hospital overload.',
        'Body 1 (Hospitals & Treatment): Immediate life-saving necessity (trauma, surgery, aging populations), political visibility.',
        'Body 2 (Prevention): Sugar regulation, walkable neighbourhoods, early screening yield far greater healthy life-years per dollar.'
      ],
      modelHtml: '<p>Allocating scarce national healthcare funds between hospital treatment and preventive programmes poses a recurring policy dilemma. While modern acute-care hospitals remain indispensable for emergencies, shifting a larger share of spending toward preventive health measures offers a more sustainable way to improve public well-being.</p><p>Supporters of prioritising curative facilities rightly note that citizens facing heart attacks, cancer, or road trauma cannot wait for decade-long educational campaigns. Furthermore, ageing populations require surgical suites, specialist pharmaceuticals, and emergency capacity whose complexity continues to rise each year.</p><p>Nevertheless, starving preventive initiatives forces hospitals into a costly reactive cycle. Modest outlays on clean-air enforcement, food-labelling rules, community exercise parks, and early blood-pressure screening cut rates of type-2 diabetes and cardiovascular disease dramatically. Preventing a single chronic condition avoids decades of expensive outpatient drugs and emergency admissions, freeing clinical beds for unavoidable emergencies.</p><p>Ultimately, hospitals and prevention should operate as sequential partners rather than rivals. Governments must preserve emergency hospital quality while progressively expanding preventive funding to curb avoidable demand.</p>'
    },
    {
      id: 'mw2-3',
      task: 2,
      minWords: 250,
      minutes: 40,
      type: 'Mock Task 2 • University Tuition vs Apprenticeships (Advantages/Disadvantages)',
      prompt: 'In many countries, governments encourage school leavers to choose vocational apprenticeships instead of traditional academic university degrees. Do the advantages of this policy outweigh the disadvantages?',
      vocabChips: ['vocational competence', 'graduate underemployment', 'earn-while-learning', 'theoretical breadth', 'mobility ceiling'],
      outline: [
        'Thesis: Advantages clearly outweigh disadvantages provided apprentices keep pathways open for later academic upskilling.',
        'Body 1 (Advantages): Addresses acute skilled-trade shortages (grid technicians, nurses), cuts student debt, speeds workforce entry.',
        'Body 2 (Disadvantages & Guardrails): Risk of premature specialisation or lower long-term flexibility unless modular credits bridge into degrees.'
      ],
      modelHtml: '<p>Facing acute shortages of skilled technicians alongside rising graduate underemployment, many nations actively promote vocational apprenticeships as an alternative to conventional degrees. Although rigid tracking carries minor risks, the economic and personal advantages of expanding high-status apprenticeships clearly outweigh the drawbacks.</p><p>The strongest argument in favour is rapid alignment between education and labour demand. Clean-energy electricians, robotics technicians, and healthcare technologists learn cutting-edge equipment directly alongside experienced practitioners while earning salaries without accumulating student loans. Simultaneously, employers cultivate loyal staff trained precisely to industry standards.</p><p>Admittedly, channelled early into a narrow trade, young learners might struggle if automation later transforms that industry, and certain employers treat apprenticeships as rigid tiers lacking liberal-arts analytical breadth. However, these pitfalls are easily mitigated by granting apprentices portable academic credits that permit mid-career entry into bachelor\'s programmes.</p><p>In sum, elevating apprenticeships ends the artificial mismatch between over-supplied theoretical degrees and under-staffed technical trades, delivering superior debt-free career starts when paired with lifelong credit mobility.</p>'
    },
    {
      id: 'mw2-4',
      task: 2,
      minWords: 250,
      minutes: 40,
      type: 'Mock Task 2 • Historic Buildings vs New Housing (Discussion)',
      prompt: 'Some city planners argue that ageing historic districts should be preserved strictly at all costs, whereas others maintain they should be cleared for modern high-density housing. Discuss both views and give your opinion.',
      vocabChips: ['architectural heritage', 'housing affordability crisis', 'adaptive reuse', 'cultural continuity', 'urban density'],
      outline: [
        'Position: Blanket demolition erases civic identity, while rigid preservation locks out young residents; selective adaptive reuse bridges both.',
        'Body 1 (Strict Preservation): Safeguards tourism, identity, and embodied carbon already spent in stone/timber structures.',
        'Body 2 (High-Density Redevelopment): Cuts housing shortages near transit hubs and reduces suburban commute emissions; propose adaptive infill.'
      ],
      modelHtml: '<p>Balancing architectural heritage against acute urban housing shortages is one of the fiercest debates in modern planning. Although strict preservationists and rapid developers each voice legitimate priorities, adaptive reuse coupled with targeted high-density infill offers a far stronger solution than either extreme.</p><p>Defenders of strict preservation emphasise that historic quarters anchor collective civic memory, attract cultural tourism, and sustain craft traditions impossible to rebuild once bulldozed. Retaining structurally sound masonry buildings also avoids releasing the massive carbon emissions required to demolish old material and cast fresh concrete.</p><p>Conversely, housing advocates warn that freezing vast central districts inside museum-like restrictions inflates rents, pushes young families into distant car-dependent suburbs, and starves cities of vital density near rail hubs. Replacing dilapidated non-landmark warehouses with well-designed multi-storey apartments lowers per-capita infrastructure costs and expands accessible housing.</p><p>Rather than viewing history and density as mutually exclusive, municipalities should protect genuinely significant monuments while encouraging sensitive vertical extensions and adaptive conversion of obsolete commercial blocks.</p>'
    },
    {
      id: 'mw2-5',
      task: 2,
      minWords: 250,
      minutes: 40,
      type: 'Mock Task 2 • Space Exploration Funding (Opinion)',
      prompt: 'Critics contend that billions spent on space exploration would be far better directed toward solving poverty and climate change on Earth. To what extent do you agree or disagree?',
      vocabChips: ['opportunity cost', 'earth-observation satellites', 'spin-off innovation', 'fraction of public budgets', 'climate telemetry'],
      outline: [
        'Position: Disagree with cutting space funding—most space expenditure directly monitors Earth\'s climate and stays tiny relative to social budgets.',
        'Body 1: Space investment is rarely burned "off-planet"—wages pay engineers on Earth, while satellites track deforestation, droughts, and methane leaks.',
        'Body 2: Budget context (space accounts for ~0.5% vs massive defence/fossil subsidies) and critical technological spin-offs (water purification, solar cells).'
      ],
      modelHtml: '<p>Spending substantial public sums on orbital missions often draws criticism when poverty and climate instability persist on Earth. Nevertheless, I disagree that space exploration drains resources needed for terrestrial crises; in practice, orbital technology underpins modern climate science while consuming a tiny fraction of national budgets.</p><p>Crucially, money allocated to space agencies is spent entirely on Earth—paying technicians, university laboratories, and precision manufacturers—and its flagship output is indispensable Earth observation. Satellites map illegal Amazon logging, monitor declining Himalayan glaciers, track agricultural droughts, and guide maritime disaster rescue far more reliably than ground surveys alone.</p><p>Furthermore, framing space exploration as the main obstacle to poverty relief distorts fiscal scale. Even leading space nations devote roughly 0.4% to 0.5% of government budgets to space, dwarfed by military outlays or inefficient fossil-fuel subsidies. Historical space challenges have also catalysed ultra-efficient solar photovoltaics, closed-loop water recycling, and weather forecasting models that shield vulnerable coastal farmers.</p><p>In short, cutting orbital science would blind humanity\'s clearest climate sensors without meaningfully altering social-welfare capacity.</p>'
    },
    {
      id: 'mw2-6',
      task: 2,
      minWords: 250,
      minutes: 40,
      type: 'Mock Task 2 • Ultra-Processed Foods Tax (Problem–Solution)',
      prompt: 'Consumption of ultra-processed food has climbed sharply worldwide, contributing to rising obesity and metabolic illness. What are the main causes of this trend, and what measures can governments and schools adopt?',
      vocabChips: ['palatable convenience', 'time-poor households', 'fiscal disincentive', 'front-of-pack labelling', 'subsidising fresh produce'],
      outline: [
        'Causes: Aggressive shelf-marketing + engineered sugar/salt palatability + long working hours making scratch cooking costly in time.',
        'Solutions: Graduated sugar/salt taxes earmarking revenue to fresh-food subsidies in low-income areas + clear traffic-light labels & healthy school lunches.'
      ],
      modelHtml: '<p>Ultra-processed foods rich in refined sugars, sodium, and industrial additives now dominate supermarket aisles worldwide. This dietary shift stems primarily from economic convenience and commercial engineering, yet coordinated fiscal and educational measures can reverse it effectively.</p><p>Two forces explain the surge. First, food conglomerates engineer hyper-palatable snacks with long shelf lives and aggressive youth advertising, pricing them below fresh fruit or vegetables per calorie. Second, longer commuting and dual-earner work schedules leave busy families exhausted, making five-minute microwave meals far more practical than daily scratch cooking.</p><p>Addressing these root drivers demands policies beyond lecturing individuals. Governments should impose tiered taxes on sugary beverages and ultra-processed snacks while channelling revenue directly into fresh-produce vouchers and neighbourhood farmers\' markets in low-income districts. Simultaneously, mandatory front-of-pack warning labels curb deceptive marketing, while banning junk vending inside schools and serving nutrient-dense hot meals reshapes lifelong habits early.</p><p>Only when healthy fresh food becomes as fast, visible, and affordable as processed alternatives will chronic metabolic illness decline sustainably.</p>'
    },
    {
      id: 'mw2-7',
      task: 2,
      minWords: 250,
      minutes: 40,
      type: 'Mock Task 2 • Youth Civic Participation & News (Two-Part)',
      prompt: 'Fewer young adults read traditional newspapers or watch nightly news broadcasts, relying instead on short social-media clips. Why is this happening, and does it pose a serious threat to informed civic debate?',
      vocabChips: ['algorithmic curation', 'echo chamber', 'attention fragmentation', 'civic literacy', 'source verification'],
      outline: [
        'Causes: Smartphones + frictionless algorithmic feeds match short attention windows and distrust of stiff legacy broadcasts.',
        'Impact: Mixed but serious threat—lowers barriers to political awareness, yet rewards outrage over nuanced context unless media literacy is taught.'
      ],
      modelHtml: '<p>Across much of the world, younger generations have largely abandoned print newspapers and scheduled television bulletins in favour of brief social-media video summaries. While this migration reflects natural shifts in media habits, relying solely on algorithmic feeds poses a genuine risk to thoughtful civic understanding.</p><p>The decline of legacy formats is straightforward. Young adults live on smartphones engineered around sixty-second vertical clips, whereas thirty-minute evening broadcasts feel rigid and detached from peer conversation. Moreover, independent creators explain complex housing or climate bills using plain language rather than formal studio jargon.</p><p>Nevertheless, replacing edited journalism with engagement-driven algorithms undermines informed debate. Social platforms systematically amplify emotional outrage, unverified rumours, and partisan clips that lock users inside echo chambers while omitting dull yet decisive budget trade-offs or counter-evidence. Fortunately, verified public-interest newsrooms publishing transparent source links on modern apps—paired with mandatory school source-checking courses—can preserve accessibility without sacrificing depth.</p><p>Ultimately, while legacy paper is not essential for democracy, disciplined fact verification and patience for context remain irreplaceable.</p>'
    },
    {
      id: 'mw2-8',
      task: 2,
      minWords: 250,
      minutes: 40,
      type: 'Mock Task 2 • Museum Free Entry Policy (Advantages/Disadvantages)',
      prompt: 'Some national museums and art galleries charge entry fees to all visitors, whereas others remain completely free using taxpayer subsidies. Do the advantages of free public admission outweigh the disadvantages?',
      vocabChips: ['socioeconomic barrier', 'taxpayer subsidy', 'curatorial conservation', 'cultural equity', 'voluntary patronage'],
      outline: [
        'Thesis: Advantages of free permanent-collection entry outweigh costs, especially if temporary blockbuster exhibitions help offset deficits.',
        'Body 1 (Advantages): Removes cost hurdles for students/families, treats heritage as a shared civic good, encourages repeat short visits.',
        'Body 2 (Disadvantages & Hybrid): Revenue pressure on conservation/staffing and overcrowding; solved by free resident permanent galleries + paid special shows.'
      ],
      modelHtml: '<p>Whether public museums should open their doors free of charge or levy ticket prices sparks ongoing fiscal debate. In my view, abolishing entrance fees for permanent national collections yields civic and educational benefits that far outweigh funding pressures, particularly when paired with paid special exhibitions.</p><p>Making permanent galleries free democratises cultural capital. For low-income families or curious teenagers, an entrance fee turns a twenty-minute afternoon visit into a costly outing they simply skip. Open doors invite repeated casual exploration, fostering deeper historical empathy and artistic literacy across all social classes rather than catering solely to affluent tourists.</p><p>Critics counter that zero-fee policies leave institutions dependent on volatile government grants, risking underfunded conservation labs and crowded halls. Yet this shortfall is readily managed through a hybrid model: keeping core collections taxpayer-funded and free for residents while charging modest admission for international tourists or temporary blockbuster loans alongside gift-shop revenue.</p><p>In essence, free permanent museum access mirrors public libraries as a cornerstone of cultural equity without jeopardising curatorial standards.</p>'
    },
    {
      id: 'mw2-9',
      task: 2,
      minWords: 250,
      minutes: 40,
      type: 'Mock Task 2 • Compulsory Community Service (Opinion)',
      prompt: 'Some educators propose making a period of unpaid local community service compulsory for all secondary-school students prior to graduation. To what extent do you agree or disagree?',
      vocabChips: ['civic empathy', 'intrinsic altruism', 'curriculum overload', 'structured reflection', 'intergenerational solidarity'],
      outline: [
        'Position: Largely agree when kept flexible (30–40 hours/year with real choice) and integrated cleanly into school timetables.',
        'Body 1 (Benefits): Exposes privileged teens to real elderly-care, literacy tutoring, or park stewardship, sharpening practical teamwork.',
        'Body 2 (Caveats): Poorly managed coercion breeds resentment or hits working-class teens holding part-time jobs; must credit flexible choices.'
      ],
      modelHtml: '<p>Integrating mandatory community service into secondary schooling is frequently championed as a practical remedy for social fragmentation among teenagers. I largely agree with requiring modest civic volunteering prior to graduation, provided programmes offer genuine personal choice and accommodate students with family or paid-work commitments.</p><p>Well-structured service pulls adolescents briefly outside insular peer circles and exam-only routines. Whether tutoring younger readers, clearing urban stream banks, or assisting elderly residents with digital banking, teenagers witness tangible consequences of their effort and gain workplace communication skills rarely cultivated inside lecture halls.</p><p>Opponents rightly warn that heavy-handed mandates contradict voluntary altruism and unfairly penalise working-class students who already spend weekends caring for younger siblings or earning essential income. However, capping requirements at an achievable 25 to 30 hours annually, integrating projects within school timetable slots, and allowing students to select environmental, artistic, or care initiatives dissolves much of that friction.</p><p>Handled thoughtfully, light-touch community service nurtures empathetic citizenship without burdening disadvantaged youth.</p>'
    },
    {
      id: 'mw2-10',
      task: 2,
      minWords: 250,
      minutes: 40,
      type: 'Mock Task 2 • Single-Use Packaging Ban (Problem–Solution)',
      prompt: 'Despite public awareness campaigns, household plastic packaging waste continues to rise in major cities. Why have voluntary consumer changes failed to solve the problem, and what actions would deliver real reductions?',
      vocabChips: ['structural convenience', 'extended producer responsibility', 'deposit-return scheme', 'refill infrastructure', 'upstream redesign'],
      outline: [
        'Causes: Awareness cannot override grocery shelves wrapped almost exclusively in disposable plastic + cheaper virgin resin pricing.',
        'Solutions: Upstream Producer Responsibility laws (manufacturers pay disposal costs), deposit-return bottle systems, and tax breaks for bulk refill stations.'
      ],
      modelHtml: '<p>Decades of recycling slogans have failed to arrest the steady growth of household plastic waste across cities. This persistence reflects the fact that consumers confront supermarket shelves dominated by disposable wrappers, meaning lasting reductions demand upstream producer accountability rather than consumer guilt.</p><p>Voluntary shopping changes falter chiefly because the choice architecture works against shoppers. Fresh produce comes pre-sealed in polythene trays, cheap fossil-derived resin undercuts recycled material, and confusing municipal bin rules contaminate collections when greasy containers enter sorting plants. Expecting rushed workers to locate scarce plastic-free grocers daily is structurally unrealistic.</p><p>Meaningful change requires shifting costs and redesign onto manufacturers. Under strict Extended Producer Responsibility rules, companies paying the actual collection cost of non-recyclable wrappers rapidly switch toward mono-material cartons or reusable containers. Simultaneously, national deposit-return schemes adding a refundable ten-cent fee on bottles routinely achieve collection rates above eighty-five percent while supporting standardised urban refill kiosks.</p><p>Only systemic rules aligning business costs with waste reduction will make low-waste living effortless for everyday households.</p>'
    },
    {
      id: 'mw2-11',
      task: 2,
      minWords: 250,
      minutes: 40,
      type: 'Mock Task 2 • AI Creativity vs Human Artists (Discussion)',
      prompt: 'Generative AI systems can now compose music, illustrate books, and draft articles in seconds. Some fear this will ruin human creative professions, while others view AI merely as a powerful new creative tool. Discuss both views and give your opinion.',
      vocabChips: ['training-data consent', 'commoditisation of entry-level craft', 'creative augmentation', 'lived emotional resonance', 'attribution rights'],
      outline: [
        'Position: AI functions effectively as a prototyping assistant for seasoned creators, yet threatens entry-level creative livelihoods without copyright reform.',
        'Body 1 (Threat): Eliminates paid junior illustration/copywriting rungs where artists hone craft and trains on uncompensated copyrighted works.',
        'Body 2 (Augmentation): Accelerates mood-boarding, arrangement, and accessibility while leaving distinctive lived narrative uniquely human.'
      ],
      modelHtml: '<p>The sudden arrival of generative AI across illustration, music composition, and copywriting has divided creative industries. While these tools undeniably streamline early brainstorming for established artists, unregulated deployment threatens entry-level creative careers unless copyright and attribution safeguards keep pace.</p><p>Concerns over professional erosion rest on solid commercial grounds. Historically, aspiring illustrators, jingle writers, and editors financed years of artistic growth through routine commercial commissions—precisely the mid-tier assignments studios now hand to subscription algorithms trained on existing artists\' unpaid portfolios. Stripping away these stepping stones risks hollowing out future creative talent pipelines.</p><p>Conversely, advocates compare generative software to photography\'s effect on portraiture or digital synthesisers in music. Used ethically with licensed datasets, AI handles repetitive layout testing, rough storyboards, or multilingual drafts rapidly, freeing human authors to focus on original narrative tension, cultural subtlety, and lived emotional truth that audiences instinctively seek in art.</p><p>Ultimately, society can harness AI as an empowering studio assistant only by outlawing unconsented dataset scraping and enforcing transparent human authorship labelling.</p>'
    },
    {
      id: 'mw2-12',
      task: 2,
      minWords: 250,
      minutes: 40,
      type: 'Mock Task 2 • Mega-Cities vs Mid-Sized Towns (Two-Part)',
      prompt: 'Economic investment in many nations concentrates disproportionately in one or two mega-cities, leaving regional towns struggling. What problems does this imbalance cause, and how can governments encourage balanced regional growth?',
      vocabChips: ['regional brain drain', 'overheated housing market', 'high-speed rail connectivity', 'decentralised civic agencies', 'polycentric growth'],
      outline: [
        'Problems: Crippling megacity rents, gridlock, and strain on water/schools vs hollowed-out regional clinics and shrinking tax bases.',
        'Solutions: Fast inter-city rail + relocating select government ministries/universities + fibre broadband incentives for satellite tech hubs.'
      ],
      modelHtml: '<p>Across both developed and emerging economies, capital and skilled graduates increasingly cluster inside one dominant metropolis while secondary towns stagnate. Left unchecked, this geographic concentration inflicts severe costs at both ends, though targeted infrastructure and institutional decentralisation can foster balanced regional growth.</p><p>Extreme centralisation damages liveability across the entire nation. Overcrowded mega-cities experience spiralling rents that price essential teachers and nurses out of neighbourhoods, punishing commute times, and overloaded power grids. Simultaneously, regional towns suffer persistent brain drain: as bright graduates depart, local clinics close, consumer tax bases shrink, and regional resentment deepens.</p><p>Reversing this spiral requires more than token tax holidays for remote factories. First, investing in fast, reliable inter-city rail shrinks practical travel times between mid-sized towns and capitals to under an hour, encouraging firms to set up satellite offices in cheaper regions. Second, relocating selected public research institutes, university faculties, and digital government ministries creates stable anchor jobs alongside gigabit fibre networks capable of attracting high-value knowledge teams.</p><p>By weaving secondary cities into high-speed transit and institutional networks, nations unlock productive land while easing crushing metropolitan congestion.</p>'
    }
  ];

  window.MOCK_WRITING_PROMPTS_V82 = { t1, t2 };
})();
