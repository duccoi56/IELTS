/**
 * IELTS Mastery Studio v100.0 — Đợt 1: Kho Nội Dung Mini Game Phân Tầng 3 Chặng
 *  - Nâng cấp VOCAB_COLLOCATION_MATCHER: 18 → 165 cặp (45 Chặng 0 + 60 Chặng 1–2 + 60 Chặng 3)
 *  - Nâng cấp PARAPHRASE_BANK: 64 → 170 cặp (gắn nhãn stage cho 100% mục: starter / bridge / advanced)
 *  - Tự động hợp nhất vào __INLINE_SKILL_DATA__.vocab() lẫn window.* runtime (0 trùng lặp)
 */
(function initContentGamesStageV100() {
  'use strict';

  if (window.IeltsGamesStageBankV100) return;

  // ==================== 1. COLLOCATION BANK (+147 CẶP → 165 TỔNG) ====================
  const COLLOCATION_V100_EXTRA = {
    // Chặng 0 (<5.5): +39 cặp (cùng 6 cặp gốc = 45 cặp) — tập trung bẫy dịch word-by-word của người Việt
    starter: [
      { left: 'make', right: 'a mistake', wrongTrap: 'do a mistake', explain: 'Mắc lỗi luôn dùng động từ "make a mistake", không dùng "do".' },
      { left: 'do', right: 'homework', wrongTrap: 'make homework', explain: 'Bài tập về nhà & việc nhà (homework, housework) luôn đi với "do".' },
      { left: 'take', right: 'a photo', wrongTrap: 'make a photo', explain: 'Chụp ảnh dùng "take a photo/picture", tránh dịch thẳng từ "làm ảnh".' },
      { left: 'have', right: 'breakfast', wrongTrap: 'eat a breakfast', explain: 'Bữa ăn chuẩn tự nhiên là "have breakfast/lunch/dinner" (không có mạo từ "a").' },
      { left: 'catch', right: 'a bus', wrongTrap: 'take catch a bus', explain: 'Bắt xe buýt/tàu dùng "catch a bus/train" hoặc "take the bus".' },
      { left: 'miss', right: 'a deadline', wrongTrap: 'lose a deadline', explain: 'Trễ hạn nộp bài/công việc dùng "miss a deadline", không dùng "lose".' },
      { left: 'save', right: 'time and money', wrongTrap: 'keep time and money', explain: 'Tiết kiệm thời gian/tiền bạc dùng "save time/money", không dùng "keep".' },
      { left: 'spend', right: 'time on', wrongTrap: 'spend time for', explain: 'Dành thời gian cho việc gì: "spend time on + N / V-ing", không dùng "for".' },
      { left: 'get', right: 'stuck in traffic', wrongTrap: 'be catched in traffic', explain: 'Bị kẹt xe tự nhiên trong Speaking Part 1: "get stuck in traffic".' },
      { left: 'turn off', right: 'the lights', wrongTrap: 'close the lights', explain: 'Bật/tắt thiết bị điện dùng "turn on/off", tránh dịch "đóng/mở đèn" (open/close).' },
      { left: 'take', right: 'medicine', wrongTrap: 'eat medicine', explain: 'Uống thuốc dùng "take medicine", không dịch word-by-word thành "eat/drink medicine".' },
      { left: 'tell', right: 'the truth', wrongTrap: 'say the truth', explain: 'Nói sự thật / nói dối luôn đi với "tell" (tell the truth / tell a lie).' },
      { left: 'say', right: 'goodbye to', wrongTrap: 'tell goodbye to', explain: 'Chào tạm biệt / xin lỗi / cảm ơn đi với "say" (say goodbye/sorry/thanks).' },
      { left: 'make', right: 'friends with', wrongTrap: 'do friends with', explain: 'Kết bạn với ai: "make friends with someone".' },
      { left: 'keep', right: 'a promise', wrongTrap: 'hold a promise', explain: 'Giữ lời hứa dùng "keep a promise" (trái nghĩa: break a promise).' },
      { left: 'do', right: 'regular exercise', wrongTrap: 'make regular exercise', explain: 'Tập thể dục dùng "do exercise" hoặc "work out", không dùng "make exercise".' },
      { left: 'strong', right: 'coffee', wrongTrap: 'heavy coffee', explain: 'Cà phê đậm đặc dùng "strong coffee", ngược với mưa/kẹt xe dùng "heavy".' },
      { left: 'fast', right: 'food', wrongTrap: 'quick food', explain: 'Đồ ăn nhanh cố định là "fast food" (còn bữa ăn vội là "a quick meal").' },
      { left: 'high', right: 'salary', wrongTrap: 'expensive salary', explain: 'Mức lương cao dùng "high salary", không dùng "expensive" hay "big".' },
      { left: 'broad', right: 'horizons', wrongTrap: 'wide minds', explain: 'Mở rộng tầm nhìn: "broaden one\'s horizons" (rất ăn điểm Speaking Part 1–2).' },
      { left: 'give', right: 'a presentation', wrongTrap: 'tell a presentation', explain: 'Thuyết trình trước lớp/công ty: "give/deliver a presentation".' },
      { left: 'pass', right: 'an exam', wrongTrap: 'win an exam', explain: 'Thi đỗ dùng "pass an exam" (trái nghĩa: fail an exam), không dùng "win".' },
      { left: 'attend', right: 'a lecture', wrongTrap: 'join a lecture', explain: 'Tham dự bài giảng/lớp học dùng "attend a lecture/class" (không cần giới từ).' },
      { left: 'apply', right: 'for a job', wrongTrap: 'apply to a job', explain: 'Ứng tuyển vị trí việc làm: "apply for a job" ("apply to" chỉ đi với tên công ty/trường).' },
      { left: 'earn', right: 'a living', wrongTrap: 'gain a living', explain: 'Kiếm sống: "earn a living" hoặc "make a living".' },
      { left: 'take', right: 'a short break', wrongTrap: 'do a short break', explain: 'Nghỉ giải lao ngắn: "take a break" hoặc "have a break".' },
      { left: 'go', right: 'on a diet', wrongTrap: 'make a diet', explain: 'Ăn kiêng dùng "go on a diet" hoặc "follow a balanced diet".' },
      { left: 'lose', right: 'weight', wrongTrap: 'drop weight', explain: 'Giảm cân chuẩn là "lose weight" (tăng cân: "gain / put on weight").' },
      { left: 'catch', right: 'a cold', wrongTrap: 'get a coldness', explain: 'Bị cảm lạnh: "catch a cold".' },
      { left: 'make', right: 'an appointment', wrongTrap: 'do an appointment', explain: 'Đặt lịch hẹn bác sĩ/đối tác: "make/book an appointment".' },
      { left: 'reach', right: 'a goal', wrongTrap: 'arrive a goal', explain: 'Đạt được mục tiêu: "reach/achieve a goal", không dùng "arrive".' },
      { left: 'share', right: 'a flat', wrongTrap: 'divide a flat', explain: 'Ở ghép chung căn hộ sinh viên: "share a flat/room".' },
      { left: 'pay', right: 'by card', wrongTrap: 'pay with card', explain: 'Thanh toán bằng thẻ: "pay by card/bank transfer" (tiền mặt: "pay in cash").' },
      { left: 'book', right: 'tickets in advance', wrongTrap: 'order tickets in advance', explain: 'Đặt vé/phòng trước: "book tickets/a hotel in advance".' },
      { left: 'keep', right: 'in touch with', wrongTrap: 'stay touch with', explain: 'Giữ liên lạc với bạn bè: "keep/stay in touch with someone".' },
      { left: 'take', right: 'responsibility for', wrongTrap: 'bring responsibility for', explain: 'Chịu trách nhiệm về việc gì: "take responsibility for".' },
      { left: 'make', right: 'good use of', wrongTrap: 'do good use of', explain: 'Tận dụng tốt thời gian/nguồn lực: "make good use of".' },
      { left: 'gain', right: 'work experience', wrongTrap: 'receive work experience', explain: 'Tích lũy kinh nghiệm làm việc: "gain practical/work experience".' },
      { left: 'deep', right: 'sleep', wrongTrap: 'heavy sleep', explain: 'Giấc ngủ sâu dùng "deep sleep" (người ngủ say là "heavy sleeper").' }
    ],

    // Chặng 1–2 (5.5–7.0): +54 cặp (cùng 6 cặp gốc = 60 cặp) — cốt lõi Writing Task 1/2 & Reading
    bridge: [
      { left: 'bridge', right: 'the generation gap', wrongTrap: 'connect the generation gap', explain: 'Thu hẹp khoảng cách thế hệ/kỹ thuật số luôn dùng động từ "bridge the gap".' },
      { left: 'combat', right: 'climate change', wrongTrap: 'fight with climate change', explain: 'Chống biến đổi khí hậu học thuật dùng "combat/tackle climate change" (không có "with").' },
      { left: 'curb', right: 'carbon emissions', wrongTrap: 'stop down carbon emissions', explain: 'Kiềm chế lượng khí thải carbon: "curb/cut carbon emissions".' },
      { left: 'foster', right: 'economic growth', wrongTrap: 'grow economic growth', explain: 'Thúc đẩy tăng trưởng kinh tế: "foster/stimulate economic growth".' },
      { left: 'boost', right: 'workplace productivity', wrongTrap: 'rise workplace productivity', explain: 'Nâng cao năng suất lao động: "boost/enhance productivity" ("rise" là nội động từ).' },
      { left: 'implement', right: 'strict regulations', wrongTrap: 'do strict regulations', explain: 'Áp dụng/thực thi quy định nghiêm ngặt: "implement/enforce strict regulations".' },
      { left: 'launch', right: 'an awareness campaign', wrongTrap: 'open an awareness campaign', explain: 'Phát động chiến dịch truyền thông: "launch a campaign", không dùng "open".' },
      { left: 'conduct', right: 'in-depth research', wrongTrap: 'make in-depth research', explain: 'Tiến hành nghiên cứu: "conduct/carry out research" (không dùng "make" hay số nhiều "researches").' },
      { left: 'draw', right: 'a clear conclusion', wrongTrap: 'take a clear conclusion', explain: 'Rút ra kết luận rõ ràng: "draw a conclusion".' },
      { left: 'meet', right: 'growing demand', wrongTrap: 'answer growing demand', explain: 'Đáp ứng nhu cầu ngày càng tăng: "meet/satisfy growing demand".' },
      { left: 'shoulder', right: 'the financial burden', wrongTrap: 'carry financial heavy', explain: 'Gánh vác gánh nặng tài chính: "shoulder/bear the financial burden".' },
      { left: 'pursue', right: 'higher education', wrongTrap: 'follow higher education', explain: 'Theo đuổi bậc học đại học/sau đại học: "pursue higher education".' },
      { left: 'acquire', right: 'transferable skills', wrongTrap: 'take transferable skills', explain: 'Tiếp thu kỹ năng chuyển đổi linh hoạt: "acquire transferable skills".' },
      { left: 'narrow', right: 'the income gap', wrongTrap: 'short the income gap', explain: 'Thu hẹp chênh lệch thu nhập: "narrow/reduce the income gap".' },
      { left: 'preserve', right: 'cultural heritage', wrongTrap: 'keep safely cultural heritage', explain: 'Bảo tồn di sản văn hóa: "preserve/safeguard cultural heritage".' },
      { left: 'promote', right: 'sustainable tourism', wrongTrap: 'push sustainable tourism', explain: 'Thúc đẩy du lịch bền vững: "promote sustainable tourism".' },
      { left: 'reduce', right: 'reliance on fossil fuels', wrongTrap: 'reduce depending on fossil fuels', explain: 'Giảm phụ thuộc nhiên liệu hóa thạch: "reduce reliance/dependence on".' },
      { left: 'invest', right: 'heavily in renewable energy', wrongTrap: 'invest strongly in renewable energy', explain: 'Đầu tư mạnh tay luôn đi với trạng từ "heavily" (invest heavily in).' },
      { left: 'adopt', right: 'a sedentary lifestyle', wrongTrap: 'use a sedentary lifestyle', explain: 'Hình thành lối sống ít vận động: "adopt/lead a sedentary lifestyle".' },
      { left: 'suffer', right: 'from chronic stress', wrongTrap: 'suffer chronic stress', explain: 'Chịu đựng căng thẳng kéo dài: "suffer from + N" (bắt buộc có giới từ "from").' },
      { left: 'maintain', right: 'work-life balance', wrongTrap: 'hold work-life balance', explain: 'Duy trì cân bằng công việc – cuộc sống: "maintain/achieve work-life balance".' },
      { left: 'face', right: 'fierce competition', wrongTrap: 'meet hard competition', explain: 'Đối mặt cạnh tranh gay gắt: "face fierce/intense competition".' },
      { left: 'spark', right: 'heated debate', wrongTrap: 'burn heated debate', explain: 'Châm ngòi tranh luận sôi nổi: "spark/trigger heated debate".' },
      { left: 'yield', right: 'promising results', wrongTrap: 'make promising results', explain: 'Mang lại kết quả đầy hứa hẹn: "yield/produce promising results".' },
      { left: 'exert', right: 'a profound influence on', wrongTrap: 'give a big influence for', explain: 'Tạo ảnh hưởng sâu sắc lên ai/cái gì: "exert a profound influence on".' },
      { left: 'address', right: 'the root cause', wrongTrap: 'fix the root reason', explain: 'Giải quyết nguyên nhân gốc rễ: "address/tackle the root cause".' },
      { left: 'impose', right: 'heavy fines on', wrongTrap: 'put heavy fines to', explain: 'Áp mức phạt nặng đối với hành vi vi phạm: "impose heavy fines on".' },
      { left: 'deter', right: 'potential offenders', wrongTrap: 'prevent away potential offenders', explain: 'Răn đe người có ý định vi phạm: "deter potential offenders".' },
      { left: 'enhance', right: 'mental well-being', wrongTrap: 'improve up mental well-being', explain: 'Cải thiện sức khỏe tinh thần: "enhance/boost mental well-being".' },
      { left: 'tackle', right: 'youth unemployment', wrongTrap: 'solve out youth unemployment', explain: 'Giải quyết thất nghiệp ở người trẻ: "tackle/combat youth unemployment".' },
      { left: 'stimulate', right: 'local economies', wrongTrap: 'encourage local economies', explain: 'Kích thích kinh tế địa phương: "stimulate local economies".' },
      { left: 'upgrade', right: 'public infrastructure', wrongTrap: 'update public infrastructure', explain: 'Nâng cấp hạ tầng công cộng dùng "upgrade" (phần mềm/tin tức mới dùng "update").' },
      { left: 'expand', right: 'public transit networks', wrongTrap: 'enlarge public transit networks', explain: 'Mở rộng mạng lưới giao thông công cộng: "expand public transit networks".' },
      { left: 'provide', right: 'equal access to healthcare', wrongTrap: 'give same access for healthcare', explain: 'Cung cấp quyền tiếp cận y tế bình đẳng: "provide equal access to".' },
      { left: 'bridge', right: 'the digital divide', wrongTrap: 'close down the digital divide', explain: 'Thu hẹp khoảng cách số giữa thành thị và nông thôn: "bridge the digital divide".' },
      { left: 'safeguard', right: 'personal privacy', wrongTrap: 'save personal privacy', explain: 'Bảo vệ quyền riêng tư cá nhân trên mạng: "safeguard/protect personal privacy".' },
      { left: 'verify', right: 'online information', wrongTrap: 'check true online information', explain: 'Kiểm chứng thông tin trực tuyến: "verify/fact-check online information".' },
      { left: 'spread', right: 'misinformation rapidly', wrongTrap: 'open misinformation rapidly', explain: 'Lan truyền thông tin sai lệch nhanh chóng: "spread misinformation".' },
      { left: 'cultivate', right: 'critical thinking', wrongTrap: 'plant critical thinking', explain: 'Nuôi dưỡng tư duy phản biện: "cultivate/develop critical thinking".' },
      { left: 'encourage', right: 'lifelong learning', wrongTrap: 'push lifelong learning', explain: 'Khuyến khích học tập suốt đời: "encourage/promote lifelong learning".' },
      { left: 'attract', right: 'foreign investment', wrongTrap: 'pull foreign investment', explain: 'Thu hút đầu tư nước ngoài: "attract foreign investment".' },
      { left: 'generate', right: 'stable revenue', wrongTrap: 'create stable revenue', explain: 'Tạo ra nguồn thu ổn định: "generate revenue/income".' },
      { left: 'allocate', right: 'scarce resources', wrongTrap: 'divide scarce resources', explain: 'Phân bổ nguồn lực khan hiếm: "allocate scarce resources".' },
      { left: 'undergo', right: 'rapid urbanization', wrongTrap: 'pass rapid urbanization', explain: 'Trải qua quá trình đô thị hóa nhanh: "undergo rapid urbanization".' },
      { left: 'strain', right: 'healthcare systems', wrongTrap: 'stress healthcare systems', explain: 'Gây quá tải cho hệ thống y tế: "strain/overburden healthcare systems".' },
      { left: 'minimize', right: 'environmental degradation', wrongTrap: 'small environmental degradation', explain: 'Giảm thiểu suy thoái môi trường: "minimize environmental degradation".' },
      { left: 'restore', right: 'damaged ecosystems', wrongTrap: 'repair damaged ecosystems', explain: 'Phục hồi hệ sinh thái bị tổn hại: "restore ecosystems" (không dùng "repair").' },
      { left: 'adopt', right: 'remote work policies', wrongTrap: 'accept remote work policies', explain: 'Áp dụng chính sách làm việc từ xa: "adopt remote work policies".' },
      { left: 'retain', right: 'skilled employees', wrongTrap: 'keep back skilled employees', explain: 'Giữ chân nhân sự lành nghề: "retain skilled employees/talent".' },
      { left: 'bridge', right: 'theory and practice', wrongTrap: 'link together theory and practice', explain: 'Gắn kết lý thuyết với thực tiễn: "bridge the gap between theory and practice".' },
      { left: 'achieve', right: 'financial independence', wrongTrap: 'arrive financial independence', explain: 'Đạt tự do/độc lập tài chính tuổi 20+: "achieve financial independence".' },
      { left: 'curtail', right: 'excessive consumption', wrongTrap: 'cut off excessive consumption', explain: 'Cắt giảm tiêu dùng quá mức: "curtail/curb excessive consumption".' },
      { left: 'trigger', right: 'a sharp decline', wrongTrap: 'cause up a sharp decline', explain: 'Kích hoạt sự sụt giảm mạnh (Task 1 & 2): "trigger a sharp decline".' },
      { left: 'witness', right: 'a steady upward trend', wrongTrap: 'see a steady upward trend', explain: 'Chứng kiến xu hướng tăng đều (Writing Task 1): "witness/experience a steady upward trend".' }
    ],

    // Chặng 3 (7.0–8.5+): +54 cặp (cùng 6 cặp gốc = 60 cặp) — sắc thái C1–C2 & bẫy gần nghĩa tinh vi
    advanced: [
      { left: 'alleviate', right: 'chronic poverty', wrongTrap: 'cure chronic poverty', explain: 'Giảm nhẹ nghèo đói kinh niên dùng "alleviate/eradicate poverty" ("cure" chỉ dùng cho bệnh tật).' },
      { left: 'impose', right: 'stringent safeguards', wrongTrap: 'put strict safeguards', explain: 'Áp đặt biện pháp bảo vệ nghiêm ngặt mức C1–C2: "impose stringent safeguards".' },
      { left: 'erode', right: 'public trust', wrongTrap: 'break down public trust', explain: 'Làm xói mòn niềm tin công chúng dần dần dùng "erode public trust" sắc nét hơn "break".' },
      { left: 'undermine', right: 'institutional credibility', wrongTrap: 'destroy under institutional credibility', explain: 'Làm suy yếu uy tín của tổ chức: "undermine institutional credibility".' },
      { left: 'bolster', right: 'economic resilience', wrongTrap: 'strong economic resilience', explain: 'Củng cố sức chống chịu kinh tế: "bolster/shore up economic resilience".' },
      { left: 'precipitate', right: 'a systemic crisis', wrongTrap: 'happen a systemic crisis', explain: 'Đẩy nhanh/làm bùng phát khủng hoảng hệ thống: "precipitate a systemic crisis".' },
      { left: 'ameliorate', right: 'working conditions', wrongTrap: 'better working conditions', explain: 'Cải thiện điều kiện làm việc mức học thuật cao: "ameliorate working conditions".' },
      { left: 'perpetuate', right: 'structural inequality', wrongTrap: 'continue structural inequality', explain: 'Kéo dài/làm bất bình đẳng cấu trúc tồn tại dai dẳng: "perpetuate structural inequality".' },
      { left: 'reconcile', right: 'competing priorities', wrongTrap: 'agree competing priorities', explain: 'Dung hòa các ưu tiên xung đột nhau: "reconcile competing priorities".' },
      { left: 'curb', right: 'algorithmic bias', wrongTrap: 'stop algorithmic bias', explain: 'Kiềm chế thiên kiến thuật toán AI: "curb/mitigate algorithmic bias".' },
      { left: 'scrutinize', right: 'empirical evidence', wrongTrap: 'look closely empirical evidence', explain: 'Soi xét kỹ lưỡng bằng chứng thực nghiệm: "scrutinize empirical evidence" (ngoại động từ, không cần "at").' },
      { left: 'corroborate', right: 'earlier findings', wrongTrap: 'support up earlier findings', explain: 'Củng cố/xác thực thêm kết quả nghiên cứu trước đó: "corroborate earlier findings".' },
      { left: 'dispel', right: 'widespread misconceptions', wrongTrap: 'remove away widespread misconceptions', explain: 'Xóa tan những ngộ nhận phổ biến: "dispel misconceptions/myths".' },
      { left: 'entrench', right: 'socioeconomic divides', wrongTrap: 'dig socioeconomic divides', explain: 'Làm sâu sắc và cố định hóa hố ngăn cách xã hội: "entrench socioeconomic divides".' },
      { left: 'spearhead', right: 'technological innovation', wrongTrap: 'lead front technological innovation', explain: 'Dẫn đầu/đi tiên phong đổi mới công nghệ: "spearhead innovation".' },
      { left: 'stifle', right: 'creative expression', wrongTrap: 'kill creative expression', explain: 'Bóp nghẹt sự sáng tạo (rất tự nhiên ở Band 8.0): "stifle creativity/innovation".' },
      { left: 'catalyze', right: 'structural reform', wrongTrap: 'start fast structural reform', explain: 'Tạo chất xúc tác cho cải cách cấu trúc: "catalyze structural reform".' },
      { left: 'outweigh', right: 'short-term drawbacks', wrongTrap: 'heavy more than short-term drawbacks', explain: 'Vượt trội hơn các nhược điểm ngắn hạn: "outweigh short-term drawbacks".' },
      { left: 'circumvent', right: 'regulatory oversight', wrongTrap: 'go around regulatory oversight', explain: 'Lách sự giám sát pháp lý: "circumvent regulatory oversight".' },
      { left: 'disseminate', right: 'verified knowledge', wrongTrap: 'give out verified knowledge', explain: 'Phổ biến tri thức đã kiểm chứng ở quy mô rộng: "disseminate knowledge/information".' },
      { left: 'jeopardize', right: 'long-term viability', wrongTrap: 'danger long-term viability', explain: 'Đe dọa tính khả thi dài hạn: "jeopardize long-term viability".' },
      { left: 'harness', right: 'collective intelligence', wrongTrap: 'use strongly collective intelligence', explain: 'Khai thác và điều hướng trí tuệ tập thể/năng lượng sạch: "harness collective intelligence".' },
      { left: 'curtail', right: 'unchecked urban sprawl', wrongTrap: 'short unchecked urban sprawl', explain: 'Kìm hãm sự bành trướng đô thị thiếu kiểm soát: "curtail urban sprawl".' },
      { left: 'incentivize', right: 'eco-conscious behavior', wrongTrap: 'encourage money eco-conscious behavior', explain: 'Tạo động lực (tài chính/chính sách) cho hành vi sống xanh: "incentivize eco-conscious behavior".' },
      { left: 'internalize', right: 'environmental costs', wrongTrap: 'put inside environmental costs', explain: 'Đưa chi phí môi trường vào giá thành sản phẩm (kinh tế học Band 8+): "internalize externalities/costs".' },
      { left: 'deplete', right: 'finite natural reserves', wrongTrap: 'empty out finite natural reserves', explain: 'Làm cạn kiệt nguồn dự trữ thiên nhiên hữu hạn: "deplete finite reserves".' },
      { left: 'buffer', right: 'vulnerable households', wrongTrap: 'shield against vulnerable households', explain: 'Tạo vùng đệm bảo vệ các hộ dễ tổn thương trước cú sốc giá: "buffer vulnerable households".' },
      { left: 'galvanize', right: 'civic engagement', wrongTrap: 'push up civic engagement', explain: 'Thúc đẩy mạnh mẽ sự tham gia của cộng đồng công dân: "galvanize civic engagement".' },
      { left: 'marginalize', right: 'rural communities', wrongTrap: 'push edge rural communities', explain: 'Đẩy cộng đồng nông thôn ra bên lề phát triển: "marginalize rural communities".' },
      { left: 'recalibrate', right: 'monetary policy', wrongTrap: 'reset again monetary policy', explain: 'Điều chỉnh tinh chỉnh chính sách tiền tệ: "recalibrate monetary policy".' },
      { left: 'augment', right: 'human judgment', wrongTrap: 'add up human judgment', explain: 'Bổ trợ và nâng tầm phán đoán của con người (chủ đề AI): "augment human judgment".' },
      { left: 'obfuscate', right: 'underlying motives', wrongTrap: 'hide cloudy underlying motives', explain: 'Làm mập mờ động cơ thực sự: "obfuscate underlying motives".' },
      { left: 'rectify', right: 'historical imbalances', wrongTrap: 'fix right historical imbalances', explain: 'Chấn chỉnh/khắc phục sự mất cân đối lịch sử: "rectify imbalances".' },
      { left: 'substantiate', right: 'sweeping assertions', wrongTrap: 'prove big assertions', explain: 'Chứng minh những khẳng định khái quát quá mức bằng dữ liệu: "substantiate sweeping assertions".' },
      { left: 'attenuate', right: 'adverse side effects', wrongTrap: 'small down adverse side effects', explain: 'Làm suy giảm mức độ nghiêm trọng của tác dụng phụ: "attenuate adverse effects".' },
      { left: 'proliferate', right: 'at an unprecedented pace', wrongTrap: 'grow fastly at an unprecedented pace', explain: 'Nhân rộng với tốc độ chưa từng có: "proliferate at an unprecedented pace" (không có "fastly").' },
      { left: 'underscore', right: 'the urgency of reform', wrongTrap: 'underline down the urgency', explain: 'Nhấn mạnh tính cấp bách của cải cách: "underscore the urgency of".' },
      { left: 'engender', right: 'widespread skepticism', wrongTrap: 'make born widespread skepticism', explain: 'Làm nảy sinh tâm lý hoài nghi rộng khắp: "engender skepticism/trust".' },
      { left: 'impede', right: 'upward social mobility', wrongTrap: 'block away upward social mobility', explain: 'Cản trở sự dịch chuyển đi lên trong xã hội: "impede upward mobility".' },
      { left: 'ameliorate', right: 'housing affordability', wrongTrap: 'cheapen housing affordability', explain: 'Cải thiện khả năng chi trả nhà ở đô thị: "ameliorate/improve housing affordability".' },
      { left: 'reap', right: 'long-term dividends', wrongTrap: 'harvest long-term money', explain: 'Gặt hái thành quả/lợi ích dài hạn từ đầu tư giáo dục: "reap long-term dividends".' },
      { left: 'overhaul', right: 'outdated curricula', wrongTrap: 'change completely outdated curricula', explain: 'Đại tu/cải tổ toàn diện chương trình học lỗi thời: "overhaul outdated curricula".' },
      { left: 'safeguard', right: 'intellectual property', wrongTrap: 'keep safe intellectual property', explain: 'Bảo hộ sở hữu trí tuệ trong kỷ nguyên AI: "safeguard intellectual property".' },
      { left: 'mitigate', right: 'systemic vulnerabilities', wrongTrap: 'lessen down systemic vulnerabilities', explain: 'Giảm thiểu các điểm yếu mang tính hệ thống: "mitigate systemic vulnerabilities".' },
      { left: 'foster', right: 'interdisciplinary collaboration', wrongTrap: 'build up interdisciplinary collaboration', explain: 'Thúc đẩy hợp tác liên ngành: "foster interdisciplinary collaboration".' },
      { left: 'exacerbate', right: 'demographic pressures', wrongTrap: 'worsen up demographic pressures', explain: 'Làm trầm trọng thêm áp lực nhân khẩu học (già hóa dân số): "exacerbate demographic pressures".' },
      { left: 'preserve', right: 'linguistic diversity', wrongTrap: 'save linguistic diversity', explain: 'Gìn giữ sự đa dạng ngôn ngữ: "preserve linguistic diversity".' },
      { left: 'curb', right: 'predatory lending', wrongTrap: 'control down predatory lending', explain: 'Ngăn chặn tín dụng đen/cho vay nặng lãi: "curb predatory lending".' },
      { left: 'bridge', right: 'ideological polarization', wrongTrap: 'connect ideological polarization', explain: 'Hàn gắn sự phân cực tư tưởng trên mạng xã hội: "bridge ideological polarization".' },
      { left: 'allocate', right: 'disproportionate funding', wrongTrap: 'give unfair funding', explain: 'Phân bổ ngân sách thiếu cân xứng: "allocate disproportionate funding".' },
      { left: 'dismantle', right: 'entrenched monopolies', wrongTrap: 'break off entrenched monopolies', explain: 'Phá vỡ các thế lực độc quyền cố hữu: "dismantle entrenched monopolies".' },
      { left: 'uphold', right: 'ethical standards', wrongTrap: 'hold up ethical standards', explain: 'Giữ vững các chuẩn mực đạo đức nghề nghiệp: "uphold ethical standards".' },
      { left: 'spur', right: 'grassroots initiatives', wrongTrap: 'kick grassroots initiatives', explain: 'Thúc đẩy các sáng kiến từ cộng đồng cơ sở: "spur grassroots initiatives".' },
      { left: 'reconcile', right: 'growth with sustainability', wrongTrap: 'mix growth with sustainability', explain: 'Cân bằng tăng trưởng kinh tế với phát triển bền vững: "reconcile growth with sustainability".' }
    ]
  };

  // ==================== 2. PARAPHRASE BANK (+106 CẶP → 170 TỔNG, PHÂN TẦNG 3 CHẶNG) ====================
  const PARAPHRASE_V100_EXTRA = [
    // ---------- CHẶNG 0 (starter: 45 cặp A2-B1 → B1+ dễ nhớ, ứng dụng ngay) ----------
    { stage: 'starter', cat: 'Nền tảng & Đời sống', q: 'very important', p: 'crucial / vital', vi: 'Rất quan trọng, thiết yếu' },
    { stage: 'starter', cat: 'Nền tảng & Đời sống', q: 'buy something', p: 'purchase / acquire', vi: 'Mua sắm, sở hữu' },
    { stage: 'starter', cat: 'Nền tảng & Đời sống', q: 'a lot of people', p: 'numerous individuals / a large number of people', vi: 'Rất nhiều người' },
    { stage: 'starter', cat: 'Nền tảng & Đời sống', q: 'very cheap', p: 'affordable / inexpensive', vi: 'Giá cả phải chăng' },
    { stage: 'starter', cat: 'Nền tảng & Đời sống', q: 'very expensive', p: 'costly / pricey', vi: 'Đắt đỏ, tốn kém' },
    { stage: 'starter', cat: 'Nền tảng & Đời sống', q: 'get better', p: 'improve / enhance', vi: 'Cải thiện, tốt hơn' },
    { stage: 'starter', cat: 'Nền tảng & Đời sống', q: 'start a business', p: 'launch a company / set up a venture', vi: 'Khởi nghiệp, mở công ty' },
    { stage: 'starter', cat: 'Nền tảng & Đời sống', q: 'finish a task', p: 'complete an assignment / accomplish a task', vi: 'Hoàn thành nhiệm vụ' },
    { stage: 'starter', cat: 'Nền tảng & Đời sống', q: 'help someone', p: 'assist / support someone', vi: 'Hỗ trợ, giúp đỡ ai đó' },
    { stage: 'starter', cat: 'Nền tảng & Đời sống', q: 'need something', p: 'require / call for', vi: 'Đòi hỏi, cần thiết' },
    { stage: 'starter', cat: 'Nền tảng & Đời sống', q: 'use technology', p: 'employ digital tools / adopt technology', vi: 'Áp dụng công nghệ' },
    { stage: 'starter', cat: 'Nền tảng & Đời sống', q: 'show clearly', p: 'demonstrate / illustrate', vi: 'Minh họa, chứng tỏ rõ ràng' },
    { stage: 'starter', cat: 'Nền tảng & Đời sống', q: 'think about', p: 'consider / reflect on', vi: 'Cân nhắc, suy ngẫm về' },
    { stage: 'starter', cat: 'Nền tảng & Đời sống', q: 'choose carefully', p: 'select / opt for', vi: 'Lựa chọn cẩn thận' },
    { stage: 'starter', cat: 'Nền tảng & Đời sống', q: 'give information', p: 'provide details / supply data', vi: 'Cung cấp thông tin' },
    { stage: 'starter', cat: 'Nền tảng & Đời sống', q: 'find out', p: 'discover / identify', vi: 'Phát hiện, xác định ra' },
    { stage: 'starter', cat: 'Nền tảng & Đời sống', q: 'look at closely', p: 'examine / inspect', vi: 'Xem xét kỹ lưỡng' },
    { stage: 'starter', cat: 'Nền tảng & Đời sống', q: 'change completely', p: 'transform / reshape', vi: 'Thay đổi hoàn toàn, định hình lại' },
    { stage: 'starter', cat: 'Nền tảng & Đời sống', q: 'keep going', p: 'maintain / sustain', vi: 'Duy trì ổn định' },
    { stage: 'starter', cat: 'Nền tảng & Đời sống', q: 'stop doing', p: 'cease / quit', vi: 'Ngừng lại, chấm dứt' },
    { stage: 'starter', cat: 'Học tập & Việc làm', q: 'young people', p: 'adolescents / young adults', vi: 'Thanh thiếu niên, người trẻ' },
    { stage: 'starter', cat: 'Học tập & Việc làm', q: 'old people', p: 'the elderly / senior citizens', vi: 'Người cao tuổi' },
    { stage: 'starter', cat: 'Học tập & Việc làm', q: 'learn new skills', p: 'acquire practical competencies', vi: 'Tiếp thu kỹ năng mới' },
    { stage: 'starter', cat: 'Học tập & Việc làm', q: 'get a good job', p: 'secure well-paid employment', vi: 'Tìm được việc làm lương tốt' },
    { stage: 'starter', cat: 'Học tập & Việc làm', q: 'free time', p: 'leisure time / spare hours', vi: 'Thời gian rảnh rỗi' },
    { stage: 'starter', cat: 'Học tập & Việc làm', q: 'hard work', p: 'diligence / sustained effort', vi: 'Sự chăm chỉ, nỗ lực bền bỉ' },
    { stage: 'starter', cat: 'Học tập & Việc làm', q: 'big city', p: 'metropolis / major urban center', vi: 'Đô thị lớn' },
    { stage: 'starter', cat: 'Học tập & Việc làm', q: 'countryside', p: 'rural areas / non-urban regions', vi: 'Vùng nông thôn' },
    { stage: 'starter', cat: 'Học tập & Việc làm', q: 'go to work every day', p: 'commute daily', vi: 'Di chuyển đi làm hằng ngày' },
    { stage: 'starter', cat: 'Học tập & Việc làm', q: 'live alone', p: 'reside independently / live solo', vi: 'Sống tự lập một mình' },
    { stage: 'starter', cat: 'Sức khỏe & Thói quen', q: 'healthy food', p: 'nutritious meals / wholesome diet', vi: 'Thực phẩm giàu dinh dưỡng' },
    { stage: 'starter', cat: 'Sức khỏe & Thói quen', q: 'junk food', p: 'processed snacks / ultra-processed food', vi: 'Đồ ăn vặt chế biến sẵn' },
    { stage: 'starter', cat: 'Sức khỏe & Thói quen', q: 'feel stressed', p: 'experience anxiety / feel overwhelmed', vi: 'Cảm thấy căng thẳng, quá tải' },
    { stage: 'starter', cat: 'Sức khỏe & Thói quen', q: 'sleep badly', p: 'suffer from poor sleep quality', vi: 'Ngủ kém, thiếu giấc' },
    { stage: 'starter', cat: 'Sức khỏe & Thói quen', q: 'do sport regularly', p: 'engage in regular physical activity', vi: 'Tham gia vận động thể chất đều đặn' },
    { stage: 'starter', cat: 'Xu hướng & Số liệu', q: 'go up slowly', p: 'rise gradually / climb steadily', vi: 'Tăng dần đều' },
    { stage: 'starter', cat: 'Xu hướng & Số liệu', q: 'go down slowly', p: 'decline moderately / fall gradually', vi: 'Giảm từ từ' },
    { stage: 'starter', cat: 'Xu hướng & Số liệu', q: 'the highest point', p: 'reach a peak / hit a record high', vi: 'Chạm mức đỉnh cao nhất' },
    { stage: 'starter', cat: 'Xu hướng & Số liệu', q: 'the lowest point', p: 'hit a trough / drop to a minimum', vi: 'Chạm đáy thấp nhất' },
    { stage: 'starter', cat: 'Xu hướng & Số liệu', q: 'about half', p: 'roughly fifty percent / nearly half', vi: 'Xấp xỉ một nửa' },
    { stage: 'starter', cat: 'Môi trường & Xã hội', q: 'dirty air', p: 'air pollution / poor air quality', vi: 'Ô nhiễm không khí' },
    { stage: 'starter', cat: 'Môi trường & Xã hội', q: 'throw away trash', p: 'dispose of waste / discard rubbish', vi: 'Vứt bỏ rác thải' },
    { stage: 'starter', cat: 'Môi trường & Xã hội', q: 'save energy', p: 'conserve electricity / cut power usage', vi: 'Tiết kiệm năng lượng' },
    { stage: 'starter', cat: 'Môi trường & Xã hội', q: 'good point', p: 'advantage / notable benefit', vi: 'Ưu điểm, lợi ích nổi bật' },
    { stage: 'starter', cat: 'Môi trường & Xã hội', q: 'bad point', p: 'drawback / shortcoming', vi: 'Nhược điểm, hạn chế' },

    // ---------- CHẶNG 1–2 (bridge: 31 cặp Band 5.5–7.0 cho Writing Task 1/2 & Reading) ----------
    { stage: 'bridge', cat: 'Xu hướng & Số liệu', q: 'account for a big share', p: 'constitute a substantial proportion / represent a major share', vi: 'Chiếm tỷ trọng đáng kể (Task 1)' },
    { stage: 'bridge', cat: 'Xu hướng & Số liệu', q: 'overtake in numbers', p: 'surpass / eclipse in figure', vi: 'Vượt mặt về số lượng (Task 1)' },
    { stage: 'bridge', cat: 'Xu hướng & Số liệu', q: 'recover after falling', p: 'rebound / bounce back', vi: 'Phục hồi sau giai đoạn giảm (Task 1)' },
    { stage: 'bridge', cat: 'Xu hướng & Số liệu', q: 'gap gets wider', p: 'disparity widens / divergence grows', vi: 'Khoảng cách chênh lệch nới rộng' },
    { stage: 'bridge', cat: 'Xu hướng & Số liệu', q: 'expected to grow', p: 'projected to expand / forecast to climb', vi: 'Được dự báo tăng trưởng (Task 1)' },
    { stage: 'bridge', cat: 'Giáo dục & Việc làm', q: 'university degree', p: 'tertiary qualification / academic credential', vi: 'Bằng cấp đại học' },
    { stage: 'bridge', cat: 'Giáo dục & Việc làm', q: 'job security', p: 'employment stability / career predictability', vi: 'Sự ổn định việc làm' },
    { stage: 'bridge', cat: 'Giáo dục & Việc làm', q: 'switch careers often', p: 'frequent job-hopping / high career mobility', vi: 'Nhảy việc thường xuyên' },
    { stage: 'bridge', cat: 'Giáo dục & Việc làm', q: 'learn by memorizing', p: 'rote learning / passive memorization', vi: 'Học vẹt, ghi nhớ máy móc' },
    { stage: 'bridge', cat: 'Giáo dục & Việc làm', q: 'practical training', p: 'vocational education / hands-on apprenticeship', vi: 'Đào tạo nghề thực hành' },
    { stage: 'bridge', cat: 'Công nghệ & Truyền thông', q: 'replace human workers', p: 'displace manual labor / automate routine jobs', vi: 'Thay thế lao động bằng tự động hóa' },
    { stage: 'bridge', cat: 'Công nghệ & Truyền thông', q: 'addicted to smartphones', p: 'compulsive screen use / digital dependency', vi: 'Nghiện điện thoại, lệ thuộc màn hình' },
    { stage: 'bridge', cat: 'Công nghệ & Truyền thông', q: 'online shopping', p: 'e-commerce / digital retail', vi: 'Thương mại điện tử, mua sắm trực tuyến' },
    { stage: 'bridge', cat: 'Công nghệ & Truyền thông', q: 'fake news online', p: 'fabricated headlines / viral disinformation', vi: 'Tin giả lan truyền trên mạng' },
    { stage: 'bridge', cat: 'Công nghệ & Truyền thông', q: 'protect user data', p: 'safeguard digital privacy / encrypt personal records', vi: 'Bảo vệ dữ liệu cá nhân người dùng' },
    { stage: 'bridge', cat: 'Đô thị & Môi trường', q: 'too many cars on roads', p: 'severe traffic congestion / vehicular gridlock', vi: 'Tắc nghẽn giao thông nghiêm trọng' },
    { stage: 'bridge', cat: 'Đô thị & Môi trường', q: 'high cost of living', p: 'escalating living expenses / housing affordability crunch', vi: 'Chi phí sinh hoạt leo thang' },
    { stage: 'bridge', cat: 'Đô thị & Môi trường', q: 'plant more trees in cities', p: 'expand urban green canopies / foster urban forestry', vi: 'Mở rộng mảng xanh đô thị' },
    { stage: 'bridge', cat: 'Đô thị & Môi trường', q: 'clean energy sources', p: 'renewable power / low-carbon energy alternatives', vi: 'Nguồn năng lượng tái tạo sạch' },
    { stage: 'bridge', cat: 'Đô thị & Môi trường', q: 'single-use plastics', p: 'disposable packaging / non-biodegradable plastics', vi: 'Nhựa dùng một lần khó phân hủy' },
    { stage: 'bridge', cat: 'Sức khỏe & Xã hội', q: 'aging population', p: 'demographic aging / rising share of senior citizens', vi: 'Già hóa dân số' },
    { stage: 'bridge', cat: 'Sức khỏe & Xã hội', q: 'gap between rich and poor', p: 'socioeconomic disparity / wealth inequality', vi: 'Khoảng cách giàu nghèo' },
    { stage: 'bridge', cat: 'Sức khỏe & Xã hội', q: 'prevent diseases early', p: 'preventive healthcare / early medical intervention', vi: 'Y tế dự phòng, can thiệp sớm' },
    { stage: 'bridge', cat: 'Sức khỏe & Xã hội', q: 'mental health support', p: 'psychological counseling / accessible mental care', vi: 'Hỗ trợ tâm lý và sức khỏe tinh thần' },
    { stage: 'bridge', cat: 'Sức khỏe & Xã hội', q: 'community spirit', p: 'neighborhood solidarity / civic cohesion', vi: 'Tinh thần gắn kết cộng đồng' },
    { stage: 'bridge', cat: 'Chính sách & Kinh tế', q: 'tax sugary drinks', p: 'levy a sugar tax / impose fiscal disincentives', vi: 'Đánh thuế đồ uống nhiều đường' },
    { stage: 'bridge', cat: 'Chính sách & Kinh tế', q: 'government funding', p: 'state subsidies / public-sector investment', vi: 'Ngân sách và trợ cấp nhà nước' },
    { stage: 'bridge', cat: 'Chính sách & Kinh tế', q: 'small local shops', p: 'independent retailers / neighborhood enterprises', vi: 'Cửa hàng bán lẻ độc lập tại địa phương' },
    { stage: 'bridge', cat: 'Chính sách & Kinh tế', q: 'strict penalties', p: 'stringent sanctions / hefty financial fines', vi: 'Chế tài xử phạt nghiêm khắc' },
    { stage: 'bridge', cat: 'Nguyên nhân & Tác động', q: 'have a mixed effect', p: 'yield ambivalent outcomes / act as a double-edged sword', vi: 'Mang lại tác động hai mặt' },
    { stage: 'bridge', cat: 'Nguyên nhân & Tác động', q: 'lead to lasting change', p: 'bring about enduring transformation / trigger structural shifts', vi: 'Tạo ra chuyển biến bền vững' },

    // ---------- CHẶNG 3 (advanced: 30 cặp C1–C2 sắc nét cho Band 7.5–8.5+) ----------
    { stage: 'advanced', cat: 'Nghiên cứu & Bằng chứng', q: 'sample too small to trust', p: 'underpowered sample / limited statistical generalizability', vi: 'Cỡ mẫu quá nhỏ, khó khái quát hóa' },
    { stage: 'advanced', cat: 'Nghiên cứu & Bằng chứng', q: 'correlation is not cause', p: 'association does not imply causation / confounding variables', vi: 'Tương quan không đồng nghĩa nhân quả' },
    { stage: 'advanced', cat: 'Nghiên cứu & Bằng chứng', q: 'long-term study over years', p: 'longitudinal investigation / multi-year cohort study', vi: 'Nghiên cứu theo dõi dọc nhiều năm' },
    { stage: 'advanced', cat: 'Nghiên cứu & Bằng chứng', q: 'confirm with new data', p: 'corroborate empirically / validate through replication', vi: 'Xác thực bằng dữ liệu lặp lại' },
    { stage: 'advanced', cat: 'Nghiên cứu & Bằng chứng', q: 'challenge old beliefs', p: 'overturn conventional wisdom / question entrenched assumptions', vi: 'Lật ngược quan điểm cố hữu' },
    { stage: 'advanced', cat: 'Nghiên cứu & Bằng chứng', q: 'hide real problems', p: 'mask underlying vulnerabilities / obscure structural flaws', vi: 'Che lấp lỗ hổng cấu trúc bên dưới' },
    { stage: 'advanced', cat: 'Chính sách & Quản trị', q: 'balance freedom and safety', p: 'reconcile civil liberties with public security', vi: 'Cân bằng tự do cá nhân và an ninh công cộng' },
    { stage: 'advanced', cat: 'Chính sách & Quản trị', q: 'rules that are too weak', p: 'lax oversight / toothless regulatory frameworks', vi: 'Khung giám sát lỏng lẻo, thiếu răng đe' },
    { stage: 'advanced', cat: 'Chính sách & Quản trị', q: 'policies with opposite effect', p: 'counterproductive measures / perverse incentives', vi: 'Chính sách phản tác dụng, tạo động cơ lệch lạc' },
    { stage: 'advanced', cat: 'Chính sách & Quản trị', q: 'short-term political thinking', p: 'electoral short-termism / myopic policymaking', vi: 'Tư duy chính sách thiển cận theo nhiệm kỳ' },
    { stage: 'advanced', cat: 'Chính sách & Quản trị', q: 'cooperation between countries', p: 'multilateral coordination / cross-border governance', vi: 'Điều phối đa phương xuyên biên giới' },
    { stage: 'advanced', cat: 'Chính sách & Quản trị', q: 'fair transition to green jobs', p: 'equitable decarbonization / just energy transition', vi: 'Chuyển dịch xanh công bằng cho người lao động' },
    { stage: 'advanced', cat: 'Kinh tế & Lao động', q: 'unstable freelance work', p: 'precarious gig employment / erosion of labor protections', vi: 'Việc làm tự do bấp bênh thiếu bảo vệ' },
    { stage: 'advanced', cat: 'Kinh tế & Lao động', q: 'rich get richer', p: 'wealth concentration / self-reinforcing inequality', vi: 'Tập trung tài sản và bất bình đẳng tự khuếch đại' },
    { stage: 'advanced', cat: 'Kinh tế & Lao động', q: 'benefits stop growing', p: 'diminishing marginal returns / saturation point', vi: 'Lợi ích cận biên giảm dần tới ngưỡng bão hòa' },
    { stage: 'advanced', cat: 'Kinh tế & Lao động', q: 'keep buying new things', p: 'conspicuous consumption / planned obsolescence cycle', vi: 'Tiêu dùng phô trương & vòng xoáy lỗi thời có chủ đích' },
    { stage: 'advanced', cat: 'Kinh tế & Lao động', q: 'rely too much on one industry', p: 'economic over-specialization / narrow revenue base', vi: 'Phụ thuộc quá mức vào một ngành đơn lẻ' },
    { stage: 'advanced', cat: 'Công nghệ & Xã hội', q: 'AI making unfair choices', p: 'opaque algorithmic bias / automated discrimination', vi: 'Thiên kiến thuật toán thiếu minh bạch' },
    { stage: 'advanced', cat: 'Công nghệ & Xã hội', q: 'people divided online', p: 'ideological polarization / algorithmic echo chambers', vi: 'Phân cực tư tưởng trong buồng vang thuật toán' },
    { stage: 'advanced', cat: 'Công nghệ & Xã hội', q: 'lose human touch', p: 'erosion of interpersonal empathy / social atomization', vi: 'Xói mòn sự thấu cảm và rời rạc hóa xã hội' },
    { stage: 'advanced', cat: 'Công nghệ & Xã hội', q: 'track people everywhere', p: 'ubiquitous surveillance / pervasive data harvesting', vi: 'Giám sát phổ biến và thu thập dữ liệu tràn lan' },
    { stage: 'advanced', cat: 'Công nghệ & Xã hội', q: 'copying styles with AI', p: 'uncompensated dataset scraping / copyright infringement', vi: 'Thu thập dữ liệu không đền bù & xâm phạm bản quyền' },
    { stage: 'advanced', cat: 'Môi trường & Đô thị', q: 'cities spreading too far', p: 'unchecked urban sprawl / car-centric suburbanization', vi: 'Đô thị hóa dàn trải lệ thuộc ô tô' },
    { stage: 'advanced', cat: 'Môi trường & Đô thị', q: 'pushing locals out by high rent', p: 'gentrification / residential displacement', vi: 'Đô thị hóa đẩy giá khiến cư dân bản địa phải rời đi' },
    { stage: 'advanced', cat: 'Môi trường & Đô thị', q: 'damage that cannot be fixed', p: 'irreversible ecological tipping points / permanent habitat loss', vi: 'Ngưỡng tổn hại sinh thái không thể đảo ngược' },
    { stage: 'advanced', cat: 'Môi trường & Đô thị', q: 'pretending to be eco-friendly', p: 'corporate greenwashing / superficial sustainability claims', vi: 'Tẩy xanh doanh nghiệp, quảng cáo xanh hình thức' },
    { stage: 'advanced', cat: 'Thái độ & Lập luận', q: 'not completely black or white', p: 'inherently nuanced / resists simplistic binary framing', vi: 'Đa chiều, không thể nhìn theo lối nhị phân đen–trắng' },
    { stage: 'advanced', cat: 'Thái độ & Lập luận', q: 'depend on the situation', p: 'context-dependent / contingent upon local conditions', vi: 'Phụ thuộc chặt chẽ vào bối cảnh cụ thể' },
    { stage: 'advanced', cat: 'Thái độ & Lập luận', q: 'overstate the benefits', p: 'inflate projected gains / paint an unduly rosy picture', vi: 'Thổi phồng lợi ích một cách thiếu thực tế' },
    { stage: 'advanced', cat: 'Thái độ & Lập luận', q: 'worthy of serious concern', p: 'warrants urgent scrutiny / raises legitimate red flags', vi: 'Đáng được xem xét khẩn trương và nghiêm túc' }
  ];

  // Classify legacy 64 PARAPHRASE_BANK entries cleanly into starter / bridge / advanced
  const STARTER_LEGACY_Q = new Set([
    'increase sharply', 'decrease rapidly', 'stay the same', 'go up and down',
    'the majority of', 'a very small number', 'double / twice as much',
    'not allowed / banned', 'free of charge', 'reduce / limit',
    'move to a new place', 'postpone / delay', 'study / research',
    'problem / weakness', 'first / early', 'cause / lead to',
    'make worse', 'harmful / damaging', 'depend on', 'work together',
    'agree completely', 'important / essential', 'dropped slightly', 'remained stable'
  ]);
  const ADVANCED_LEGACY_Q = new Set([
    'outnumber / exceed', 'disprove / contradict', 'unfair / skewed data',
    'new to science', 'inconclusive findings', 'unintended side effect',
    'unreliable / flawed data', 'relied on trial-and-error',
    'leave poor people out of banking', 'transparent record of money',
    'turn old traditions into products for tourists', 'reuse old historic buildings for new purposes',
    'force producers to recycle old electronics', 'social media feeds showing only what you agree with',
    'AI helping rather than replacing artists'
  ]);

  function classifyParaphraseStage(item) {
    if (item && (item.stage === 'starter' || item.stage === 'bridge' || item.stage === 'advanced')) {
      return item.stage;
    }
    const q = String((item && item.q) || '').trim();
    if (STARTER_LEGACY_Q.has(q)) return 'starter';
    if (ADVANCED_LEGACY_Q.has(q)) return 'advanced';
    return 'bridge';
  }

  function normKey(str) {
    return String(str || '').toLowerCase().replace(/\s+/g, ' ').trim();
  }

  function mergeCollocationsInto(matcher) {
    if (!matcher || typeof matcher !== 'object') return;
    const defaults = {
      starter: { title: 'Chặng 0 (<5.5): Collocation sống còn & Bẫy dịch Việt–Anh', pairs: [] },
      bridge: { title: 'Chặng 1–2 (5.5–7.0): Collocation Writing & Reading cốt lõi', pairs: [] },
      advanced: { title: 'Chặng 3 (7.0–8.5+): Collocation học thuật C1–C2 sắc thái cao', pairs: [] }
    };
    ['starter', 'bridge', 'advanced'].forEach(stageKey => {
      if (!matcher[stageKey]) matcher[stageKey] = Object.assign({}, defaults[stageKey], { pairs: [] });
      if (!Array.isArray(matcher[stageKey].pairs)) matcher[stageKey].pairs = [];
      const seen = new Set(matcher[stageKey].pairs.map(p => normKey(`${p && p.left} ${p && p.right}`)));
      (COLLOCATION_V100_EXTRA[stageKey] || []).forEach(pair => {
        const k = normKey(`${pair.left} ${pair.right}`);
        if (!seen.has(k)) {
          matcher[stageKey].pairs.push(Object.assign({}, pair));
          seen.add(k);
        }
      });
    });
  }

  function mergeParaphrasesInto(bank, extraBank) {
    if (!Array.isArray(bank)) return;
    // Tag all existing entries in both bank and extraBank
    bank.forEach(item => {
      if (item && typeof item === 'object') item.stage = classifyParaphraseStage(item);
    });
    if (Array.isArray(extraBank)) {
      extraBank.forEach(item => {
        if (item && typeof item === 'object') item.stage = classifyParaphraseStage(item);
      });
    }
    const seen = new Set(bank.map(x => normKey(x && x.q)));
    if (Array.isArray(extraBank)) {
      extraBank.forEach(x => { if (x && x.q) seen.add(normKey(x.q)); });
    }
    PARAPHRASE_V100_EXTRA.forEach(item => {
      const k = normKey(item.q);
      if (!seen.has(k)) {
        bank.push(Object.assign({}, item));
        seen.add(k);
      }
    });
  }

  function applyToVocabData(data) {
    if (!data || typeof data !== 'object') return data;
    if (!data.VOCAB_COLLOCATION_MATCHER) data.VOCAB_COLLOCATION_MATCHER = {};
    mergeCollocationsInto(data.VOCAB_COLLOCATION_MATCHER);
    if (Array.isArray(data.PARAPHRASE_BANK)) {
      mergeParaphrasesInto(data.PARAPHRASE_BANK, data.PARAPHRASE_BANK_V52_EXTRA);
    }
    return data;
  }

  function applyToWindow() {
    if (window.VOCAB_COLLOCATION_MATCHER) {
      mergeCollocationsInto(window.VOCAB_COLLOCATION_MATCHER);
    }
    if (Array.isArray(window.PARAPHRASE_BANK)) {
      mergeParaphrasesInto(window.PARAPHRASE_BANK, window.PARAPHRASE_BANK_V52_EXTRA);
    }
  }

  // Wrap __INLINE_SKILL_DATA__.vocab BEFORE legacy-runtime hydrates it
  if (window.__INLINE_SKILL_DATA__ && typeof window.__INLINE_SKILL_DATA__.vocab === 'function') {
    const origVocab = window.__INLINE_SKILL_DATA__.vocab;
    window.__INLINE_SKILL_DATA__.vocab = function () {
      const data = origVocab.apply(this, arguments);
      return applyToVocabData(data);
    };
  }

  // Also apply immediately if runtime globals already exist
  applyToWindow();

  window.IeltsGamesStageBankV100 = {
    version: '100.0',
    COLLOCATION_V100_EXTRA,
    PARAPHRASE_V100_EXTRA,
    classifyParaphraseStage,
    applyToVocabData,
    applyToWindow
  };
})();
