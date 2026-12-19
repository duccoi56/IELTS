# IELTS Mastery Studio — Web App Học IELTS All-in-One (Web, iPad & iPhone)

Gói mã nguồn hoàn chỉnh để triển khai trực tiếp lên **GitHub Pages**, cài đặt thành **Web App (PWA) trên màn hình chính iPhone/iPad (iOS)** và chạy mượt trên máy tính với giao diện mô phỏng phòng thi **Computer-Delivered IELTS (CD-IELTS)**.

## Kho nội dung học thuật (Đã đồng bộ theo mã nguồn thực tế v79.0)
- **Chế độ Nền tảng (Mất gốc / <4.5) với Mastery Gate ≥ 80%:** Tự động kích hoạt khi chọn trình độ Mất gốc / `<4.5` ở Onboarding — ẩn 4 tab nâng cao (*Reading Academic, Writing, Speaking Part 2–3, Thi thử*; tab **Cẩm nang** luôn mở để xem bản đồ 0 → 8.0+), lọc gọn Ngữ pháp Chặng 0 + mở thẳng Micro-Dictation A0–A2 nội tuyến và gộp **Phonics → 44 âm IPA → Core 800 → Micro-Dictation → Graded Readers → Stage 0 Grammar → Sentence/Paragraph → 15 Bài Nói A0–A2** thành 1 đường ray tuần tự có cổng mở khóa ≥ 80% (ngưỡng qua bài Graded Readers thống nhất ≥ 66%).
- **Hệ sinh thái Tiền IELTS & Cầu nối B1 (A0 → B1):** **30 bài Phonics** (chỉ rõ bẫy phát âm người Việt), **44 âm IPA**, **60 câu Micro-Dictation nội tuyến**, **Sentence Builder**, **50 bài Graded Readers** (25 A1 + 25 A2, 65–125 từ), **6 bài Đọc Cầu nối B1 (`r-b1-7..12`, 230–270 từ)**, **12 bài Paragraph Lab** (50–120 từ) và **Lộ trình 12–28 tuần A0 → B1**.
- **1.939 mục Từ vựng & Collocations:** Gồm **800 từ cốt lõi (Core 800)**, **858 từ cầu nối B1–B2 AWL & Speaking Natural** (2.057 họ từ, mới bổ sung 40 trạng từ nền tảng B1 + 120 từ B1 Oxford 3000 + 60 cụm Speaking Natural B1–B2) và **281 Collocations học thuật** phân 4 chặng kèm **SM-2 SRS**, 35 câu điền từ ngữ cảnh + điền từ động, 40 câu Nâng Band, 45 bài Word Family, 20 bài Nominalization (chấm đủ cấu trúc câu + động từ), 20 câu Register Precision (tất cả đều lưu tiến độ vào `appState` và kết nối Sổ lỗi SM-2 + nút `+ Lưu SRS`), 9 cảnh báo Overuse Alerts, phòng Ghép Collocation và **52 cặp Paraphrase học thuật**.
- **39 chuyên đề Ngữ pháp** (360 bài tập + 48 câu Dịch ngược Việt → Anh có tab chuyển riêng cho Chặng 0, sắp xếp tăng tiến chuẩn Chặng 0 → 1 → 2 → 3 với `g16–g18` trước `g12–g15`, bổ sung 4 chuyên đề *Verb Patterns `V-ing/to V`, `So/Such/Too/Enough`, Past Perfect & Phối thì, Mixed Conditionals & Wish*, kèm **22 bài Nâng cấp câu** kiểm tra regex cấu trúc phủ đủ `g24–g27` & đảo ngữ, **10 đoạn Sửa lỗi đoạn văn Task 1/Task 2** lưu tiến độ vào `appState`, tự lưu nháp & nút Làm lại).
- **76 bài Reading** (gồm 49 bài nền tảng/cầu nối B1 & Academic 174–734 từ, 3 bài Mock 4 v68 và **24 bài Cambridge Full-Length dài 751–828 từ cho Mock 5–12** có 100% trích dẫn bằng chứng nguyên văn), giao diện chia đôi 50/50, thanh số câu + cờ Review, thanh Bôi vàng & Tra từ nổi tối ưu cho iPhone/iPad.
- **47 bài/section Listening ĐỘC LẬP** (gồm 23 bài luyện lẻ — trong đó **10 Hội thoại chậm A2 → B1** mới ở v79.0 — + **24 section thuộc 6 bộ Full Listening Test 40 câu độc lập**, hỗ trợ nạp MP3/M4A thật & tốc độ đồng bộ chuẩn `0.85x / 1.0x / 1.1x / 1.15x / 1.2x / 1.25x` trên cả bài lẻ, Kho Audio Bản Xứ, Full Listening Test và Mock Listening). *(Mock 1–6 có 6 bộ Listening 40 câu riêng biệt; Mock 7–12 xoay vòng Bộ 1–6).*
- **25 đề Writing** (13 Task 1 đủ dạng + 12 Task 2 chuẩn ≥ 255–285 từ, Logic Lab 10 bài, Band Ladders và Phòng so sánh 6.0 → 7.0 → 8.0+ đồng bộ bản đồ Meadowbrook), khung thi 50/50 chuẩn CD-IELTS, `Active Output Loop` lọc đúng chủ đề đề viết, tắt spellcheck, kiểm tra nhanh Offline và tùy chọn **Chấm AI chuyên sâu**.
- **52 bộ Speaking chuẩn 3 Part** (đủ 3–4 câu Part 3 chuẩn **Band 8.0–8.5 dài 48–75 từ/câu**, 100% bài mẫu Part 2 chuẩn **219–270 từ / 1,5–2 phút nói** sau khi mở rộng đồng đều `s13–s20`, kèm 10 bài Shadowing và Giám khảo AI hỏi vặn Part 3 đa lượt), ghi âm tương thích iOS (`audio/mp4` nhất quán ở mọi mô-đun).
- **Bài Đánh giá Năng lực Mở rộng (24 câu)** + **Test Tầng 1 (15 câu A0–A2)** với chữa bài chi tiết + mở Transcript và lưu lịch sử tiến bộ.
- **3 đường ray có cổng điểm thật (v79.0):** Nền tảng 8 chặng (0 → 4.5) → Cầu nối Pha 2A/2B/3 (cổng Reading & Listening ≥ 5.5 / ≥ 6.0) → **Đường ray Toàn phần 7 chặng (6.5 → 8.0+)**, cùng **Kế hoạch hôm nay**, **Hàng ôn tập thống nhất** và **Nhật ký Input ngoài app**.
- **Phòng Thi thử Full-Length 4 Kỹ năng (Mock Test Center):** **12 bộ đề thi thử** tích hợp trọn vẹn **Reading (60') · Listening (30') · Writing (60') · Speaking (14')** cùng Phiếu Báo Điểm TRF tính đủ 4 kỹ năng và lịch sử thi.
- **Tiện ích đi kèm:** 3 chế độ giao diện riêng biệt (**Web** mặc định / **iPad** / **iPhone**), Chuỗi ngày học (**Study Streak**), Daily XP tự reset mỗi ngày, Sổ lỗi sai SM-2, Mini Từ điển (Alt+D), Dark Mode đồng bộ biểu đồ & thanh trạng thái iOS, Firebase Cloud Sync tùy chọn và Cổng Quản trị viên.


## Phiên bản v87.1 (Vá triệt để hậu kiểm định độc lập: CSS/Dark Mode, Writing Audit, Cổng Cầu nối & i18n)
- **Chuẩn hóa CSS tĩnh & Dark Mode (`assets/theme.css`, `handbook-playbooks-v87.js`, `content-enrichment-v87.js`):** Thay thế toàn bộ class Tailwind không tồn tại bằng CSS thuần (`.v87-drawer-backdrop/panel`, `.v87-modal-backdrop/card`, `.v87-btn-playbook-dark`, `.v87-btn-audit-dark`) kèm bộ quy tắc `body.dark-mode` đầy đủ và tối ưu iPhone 375px (chuyển nút `💡 Chiến thuật` Speaking lên thanh tiêu đề để không ép `#speakingActionRowV799`).
- **Sửa lỗi quét bài Writing Offline (`#writingTextarea`):** Đọc đúng ô viết bài chính `#writingTextarea` (và `#mockWritingTextarea` khi đang ở phòng thi thử) thay vì nhầm sang `#customPromptInput`.
- **Sửa công thức quy đổi Cổng Cầu nối (`computeBridgeProgressV75`):** Quy đổi chính xác số câu đúng thô trong `readingScores` theo tổng số câu thực tế từng bài đọc sang thang Band IELTS trước khi xét ngưỡng 5.5 / 6.0.
- **Chuẩn hóa Collocations Core 800 & i18n EN:** Gỡ bỏ hoàn toàn chuỗi fallback máy móc, chỉ giữ cụm collocation chuẩn trích xuất từ ngữ cảnh và hiển thị trực tiếp lên thẻ Core 800; bổ sung chuỗi dịch tiếng Anh học thuật cho giao diện v87 trong `i18n-en-academic.js`.

## Phiên bản v87.0 (Chuẩn hóa Sư phạm Toàn diện — Cẩm nang Playbook, Lộ trình Xoắn ốc/Thích ứng & Kho nội dung)
- **Sprint 1 — Cẩm nang Thực chiến (`handbook-playbooks-v87.js`, `core-handbook-tiers.js`):** Xây dựng nguồn chân lý 6 Playbook (21 quy trình giải theo từng dạng đề, 12 bảng phân biệt bẫy, 18 lỗi người Việt, bảng tự chấm Band Descriptors 5.5–8.0 cho Writing & Speaking); vá mâu thuẫn thời lượng Khối 02/03 lịch 90'–60', tách đơn thuốc Listening Heatmap P2 theo ngưỡng `< 5.5` vs `≥ 5.5`, và thêm bộ lọc Cẩm nang theo tầng học (`🎯 Tầng của bạn` / `🗺️ Toàn bộ 0→8.0+`).
- **Sprint 2 — Đường ray Nền tảng 4 Cụm Xoắn ốc & Dọn lộ trình cũ:** Chuyển 8 chặng khóa tuyến tính sang 4 Cụm Xoắn ốc (A0 → A1 → A2 → B1) để người mới học đồng bộ Âm–Từ–Nghe–Đọc–Nói ngay tuần đầu; thống nhất mốc Core 400 (bắt buộc) / Core 800 (hoàn thiện) và ẩn triệt để lộ trình 4 tuần cũ (`#dashRoadmapMainCard`).
- **Sprint 3 — Lộ trình Thích ứng Spiky-Profile & 3 Pha Đếm ngược (`roadmap-today-v82.js`):** Hỗ trợ đặt tầng độc lập cho từng kỹ năng (`skillTiersV87 = { R, L, W, S }`), khấu trừ giờ đã học theo tiến độ thực, tự động chuyển 3 pha (*Xây nền >60d / Tăng tốc 30–60d / Nước rút <30d — tạm dừng nạp từ mới*); siết cổng điểm Reading Cầu nối (loại bài Starter ngắn) và chuyển 5 kỹ năng Tầng 3 sang 5 trục chạy song song.
- **Sprint 4 — Cẩm nang Ngữ cảnh (Contextual Drawer):** Gắn nút `💡 Chiến thuật` tại 4 phòng học (*Reading, Listening, Writing, Speaking*), tự nhận diện dạng đề/Part đang làm để mở đúng Playbook và Band Descriptors ngay tại chỗ (0 `MutationObserver` mới, hỗ trợ Dark Mode & Esc).
- **Sprint 5 — Làm dày Nội dung học thuật (`content-enrichment-v87.js`):** Bổ sung 4 bài Reading Academic (43 câu bù 4 dạng yếu: *Matching Information, Matching Features, YNNG, Diagram/Flowchart* với 100% trích dẫn bằng chứng nguyên văn), bổ sung `collocations` cho 800 từ Core 800, chuẩn hóa trường `example` cho 256 mục `VOCAB_DATA`, tích hợp công cụ **Soát 30 lỗi Vietlish & Tự chấm Writing Offline** và nhãn minh bạch cơ chế chấm STT Offline + mẫu luyện trọng âm/ngắt nhịp cho Speaking.

## Phiên bản v79.0-p15 (Hợp nhất thứ tự khôi phục tầng học Cloud Sync)
- **Khắc phục triệt để xung đột ghi đè trong `pullProgressFromCloud`:** Hợp nhất ưu tiên `data.appState.*` với các cờ `data.learningTier`, `data.foundationModeFlag`, `data.bridge2b`, `data.onboarded` để không bao giờ bị nhánh `else { localStorage.removeItem(...) }` xóa nhầm tầng học khi đồng bộ tài khoản cũ giữa điện thoại và máy tính.

## Phiên bản v79.0-p14 (Chuẩn hóa toàn diện hệ thống tính tiến độ & đồng bộ tầng học Cloud)
- **Chuẩn hóa thanh tổng tiến độ Đường ray Nền tảng (`0% → 100%`):** Quy đổi chặng đã đạt cổng ≥ 80% (gồm cả chặng miễn xếp lớp 0B & mở khóa sớm bằng Mini-Test) thành `100%` trên thanh tổng để `2/8` chặng hiển thị đúng `25%` và người học đạt đủ `100%` khi hoàn thành 8/8 chặng (khắc phục lỗi kẹt trần `95%` / `80%`).
- **Đồng bộ tầng học & Onboarding qua Firebase Cloud Sync:** Lưu và khôi phục đầy đủ `ielts_learning_tier_v75`, `ielts_bridge_2b_v75`, `ielts_v64_onboarded`, `ielts_foundation_mode_v728` giữa điện thoại và máy tính.
- **Chuẩn hóa cổng Ngữ pháp Chặng 0 (`≥ 80%` thực tế):** Tính theo tỷ lệ `số câu đúng / tổng số câu` của từng chuyên đề thay vì so cứng `>= 5` câu.
- **Khử trùng lặp mảng tiến độ Pre-IELTS & minh bạch chặng làm trước:** Bọc `new Set(...)` cho `v66IpaDone`, `v66DictationDone`, `v66BuilderDone` và gắn nhãn `+X chặng đã làm trước` ngay trên tiêu đề ngăn kéo chặng khóa nếu người học đã làm trước bài qua thanh đáy.
- **Siết chuẩn tiến độ Đường ray Toàn phần 6.5 → 8.0+:** `advVocab` chỉ đếm thẻ SRS đã ôn tối thiểu 1 lượt (`reps >= 1` hoặc `interval >= 1`) và `readDone` chỉ đếm bài Reading Academic/Full-Length (loại trừ bài nền tảng `r-b*`).

## Phiên bản v79.0-p13 (Sửa triệt để tab Lộ trình rỗng & 4 thẻ Thống kê bị ẩn + vá lỗi biên p12)
- **Khắc phục hoàn toàn lỗi tab `🗺 Lộ trình` bị trắng trơn & 4 thẻ mới ở `📊 Thống kê & Cài đặt` bị ẩn:** Vá xung đột độ ưu tiên CSS (`:not(#...)`) tại dòng 154 cho `body.dash-view-roadmap` và `body.dash-view-stats` để hiển thị đầy đủ *Trục lộ trình hợp nhất 0 → 8.0+*, *Đường ray theo đúng tầng đang học* (`foundationRailV728` / `bridgeRailV75` / `fullRailV79`), *Bản đồ điểm yếu Cross-Test*, *Check-in 2 tuần*, *Tổng kết tuần* và *Nhật ký Input ngoài app*.
- **Sửa bộ phân tích `firebaseConfig` khi có `databaseURL`:** Chỉ xóa comment `//` ở đầu dòng để không cắt nhầm `https://` bên trong chuỗi URL.
- **Đổi dự án Firebase ngay trong phiên:** Tự động hủy `firebase.apps[0]` cũ khi lưu `projectId` mới trong khung **⚙️ Cấu hình Firebase Cloud**.
- **Hoàn thiện Dark Mode & tài liệu:** Bổ sung quy tắc Dark Mode cho `#cloudFbConfigPanel`, `#adaptivePlacementModalV80`, `#cdBottomNavV80` và đồng bộ Bước 5 trong `FIREBASE_SETUP.md`.

## Phiên bản v79.0-p12 (Tự động kích hoạt Firebase `ielts-mastery-5e170` theo đúng tên miền)
- **Kích hoạt Firebase có kiểm soát theo tên miền:** Tự động nạp `firebaseConfig` của dự án `ielts-mastery-5e170` khi chạy trên `duccoi56.github.io`, `localhost` hoặc `127.0.0.1`; mọi tên miền khác vẫn giữ cấu hình trống để tránh đồng bộ nhầm dữ liệu khi tự host (vẫn có thể tự dán `firebaseConfig` riêng ngay trong khung **⚙️ Cấu hình Firebase Cloud** của cửa sổ đăng nhập).

## Phiên bản v79.0-p11 (Vá lỗi báo Offline sai ở Firebase Cloud Sync & 4 lỗi Mục 1)
- **Sửa lỗi báo Offline giả ở Tài khoản Cloud (Firebase):** Phân tách rõ 3 nguyên nhân (chưa cấu hình `firebaseConfig` vs. trình duyệt Offline vs. lỗi tải Firebase SDK) và bổ sung khung **⚙️ Cấu hình Firebase Cloud** ngay trong cửa sổ đăng nhập Cloud (hỗ trợ dán trực tiếp JSON hoặc đoạn `const firebaseConfig = {...}` từ Firebase Console, lưu bền vững vào `localStorage` để bật đồng bộ ngay mà không cần sửa mã nguồn).
- **CD-IELTS Bottom Navigator nhảy đúng mọi dạng câu hỏi:** Bổ sung selector `#mrtxt-<id>`, `#mrsel-<id>` và `[data-mrwb-q]` để bấm số câu nhảy thẳng tới cả câu Điền từ, Word Bank, Select lẫn Trắc nghiệm.
- **Bảo vệ Chế độ Nền tảng cho nút Luyện bù dạng yếu nhất:** Kiểm tra tầng đang học (`foundation`) trước khi mở tab Reading Academic đang khóa; tự động chuyển về Sổ lỗi kèm thông báo chính xác.
- **Sửa bộ lọc Reading trong Tìm kiếm nhanh (`Ctrl+K`):** Thay ID chết `#readingLevelFilter` bằng đúng 2 bộ lọc thật `#rFilterBandSelect` và `#rFilterTypeSelect`.
- **Chuẩn hóa tô sáng bằng chứng Reading ở Guided Mode:** Bỏ dấu ngắt cụm ` / ` khi so khớp chuỗi trong `highlightEvidenceV48` cho các bài nền tảng (`r-b1`, `r-b2`, `r-b4`).

## Phiên bản v79.0-p10 (Vá trọn bộ lỗi P0–P3 hậu kiểm định Phương án A)
- **Bản đồ điểm yếu Cross-Test (LT-3):** Lưu đầy đủ `typeStatsR` và `typeStatsL` vào `appState.mockHistory` khi chốt điểm Thi thử để biểu đồ tổng hợp chính xác tỷ lệ đúng/sai theo dạng câu hỏi từ các đề Mock, đồng thời nối nút **Luyện bù dạng yếu nhất →** điều hướng trực tiếp sang đúng phòng luyện (Reading Drills / Listening / Ngữ pháp / Từ vựng).
- **Cuộn & tô sáng bằng chứng Reading:** Nối sự kiện bấm trích dẫn vào đúng nút `[data-ev]` và khung `#readingPassageBody` thật để tự cuộn mượt và tạo hiệu ứng nháy sáng `.v80-ev-pulse` trên đoạn văn chứa đáp án.
- **CD-IELTS Bottom Navigator cập nhật live:** Lắng nghe sự kiện `input`/`change`/`click` ngay trong `#mockReadingQuestionsPane` để cập nhật tức thì số câu đã làm, phân biệt trạng thái chọn 1/2 (màu vàng) với đủ 2/2 (màu xanh) cho dạng **Choose TWO**, và cuộn chính xác tới thẻ câu hỏi vừa bấm.
- **Test phân nhánh 8 phút (LT-4B):** Xáo trộn đáp án bằng thuật toán Fisher-Yates cho mọi nhánh (khắc phục lỗi 5/6 và 4/6 đáp án rơi vào B), cập nhật trạng thái chọn tại chỗ không làm mất vị trí cuộn trên di động, đồng bộ `roadmapTrack` (`pre0a`/`pre0b`/`accelerate`/`mastery`) và giữ nguyên điểm Mock thật nếu học viên đã từng thi thử.
- **Giờ địa phương & Ngày thi mục tiêu:** Chuyển Check-in 2 tuần sang ngày địa phương (khắc phục lệch 1 ngày vào khung `00:00–06:59` UTC+7), cảnh báo khi chọn ngày thi quá khứ và tính số giờ học cần thiết động theo khoảng cách từ Band hiện tại tới Band mục tiêu.
- **Đồng bộ tài liệu & PWA Cache:** Đồng bộ số liệu `manifest.json`, `README.md` và cập nhật `sw.js` lên `v79.0-p10`.

## Phiên bản v79.0-p9 (Sửa khẩn lỗi mất Tailwind CSS / Icon trên iOS Safari & GitHub Pages)
- **Khắc phục triệt để lỗi vỡ giao diện trên iPhone/Safari:** Gỡ thuộc tính `crossorigin="anonymous"` và `<meta>` CSP gây chặn CORS với `cdn.tailwindcss.com` và `unpkg.com` (Lucide), đồng thời cho phép `sw.js` cache phản hồi opaque hợp lệ của CDN (`v79.0-p9-20261205`) và thêm `.sr-only` nội tuyến để tránh hiện chữ thừa khi mạng chậm.
- **Sửa độ chính xác CD-IELTS Bottom Navigator:** Ô số câu `1..40` tô xanh đúng theo ID từng câu đã trả lời thay vì theo tổng số câu.

## Phiên bản v79.0-p8 (Nâng cấp UI-1, UI-2 và LT-1, LT-2, LT-3, LT-4)
- **UI-1 (Di động & Trợ năng):** Bỏ lặp 2 nút thoát toàn màn hình ở Mock, thu gọn vị trí nút nổi TTS và toast trên iPhone 390px, chống tràn ngang nút `#v67OpenAiCfgBtn` / hàng nút Listening, thêm `<h1>` chuẩn và `tabindex="0"` cho khung bài đọc Mock.
- **UI-2 (Phòng thi CD-IELTS):** Bổ sung thanh điều hướng 40 câu cố định dưới đáy (`#cdBottomNavV80`) nhảy trực tiếp sang Passage tương ứng và tự cuộn/tô sáng `evidenceQuote` khi bấm vào trích dẫn bằng chứng.
- **LT-1 (Khớp Onboarding & Tự mở bài theo Band):** Đồng bộ `roadmapPrefs.cur` theo Band chọn ở Onboarding, sửa Checklist Ngày 1 không tự tích bước 1 khi bấm "Để sau", và tự chọn bài Reading phù hợp trình độ khi vào tab Reading.
- **LT-2 (Lộ trình hợp nhất & Ngày thi mục tiêu):** Thêm bộ chọn **Ngày thi mục tiêu** tính ngược số ngày/tuần và độ khả thi theo quỹ phút/ngày, đồng thời thu gọn Lộ trình 4 tuần cũ để giữ 1 bản đồ duy nhất.
- **LT-3 & LT-4 (Vá điểm yếu Cross-Test, Test phân nhánh 8 phút & Check-in 2 tuần):** Bổ sung bản đồ độ chính xác theo dạng câu hỏi (`#v80ErrorAnalyticsCard`), Test phân nhánh 2 tầng 8 phút (`openAdaptivePlacementV80`) và Check-in mốc 2 tuần kèm xu hướng Band (`#v80BiweeklyCheckinCard`).

## Phiên bản v79.0-p7 (Vá trọn bộ P0, P1, P2 từ báo cáo kiểm thử toàn diện)
- **P0 (Toàn vẹn dữ liệu, Offline & Quyền riêng tư):**
  - Tự động lưu & khôi phục đáp án Thi thử (Reading, Listening, Writing) theo `mockId` vào `localStorage` (`ielts_mock_drafts_v80`), chống mất bài khi F5 / iOS Safari tải lại tab.
  - Thêm `crossorigin="anonymous"` cho các thẻ CDN để Service Worker lưu được cache ngoại tuyến, kèm `<meta http-equiv="Content-Security-Policy">`.
  - Xóa cấu hình Firebase dự phòng viết cứng (`ielts-mastery-5e170`) để tránh gửi nhầm dữ liệu học viên khi tự host.
- **P1 (Đa tab & Khóa Mini-Test):**
  - Đồng bộ tiến độ giữa nhiều tab qua sự kiện `storage` (gộp XP, tiến độ bài làm và SRS, chống ghi đè).
  - Ghi nhận lượt trượt Mini-Test ngay lúc bấm **Nộp bài** (< 8/10) vào `localStorage`, chặn triệt để việc đóng `✕` mở lại để né khóa 24 giờ.
- **P2 & P3 (Chấm điểm, Bảo mật & Trợ năng):**
  - Đưa quy tắc `^r-b1-` lên trước regex `4.5` trong `getDifficultyBandPolicyV80` để 6 bài Cầu nối B1 đạt đúng trần 5.5 và được tính cho cổng Cầu nối.
  - Ẩn band giả định trên thanh trượt và hộp khuyến nghị khi người mới chưa đánh giá (`!hasAssessedBands`).
  - Chống lách lặp câu/từ ở chấm Writing offline (giới hạn ≤ Band 3.0), chặn thưởng XP khi nộp bài Reading/Listening trống (< 50% câu), sửa XSS ở `renderWritingRevisions()`, chuyển khóa Gemini từ `?key=` sang header `x-goog-api-key`, đóng 3 modal v79 bằng `Esc`, sửa `rb1-q4` ≤ 2 từ và bổ sung `aria-label` cho các `<select>`.

## Phiên bản v79.0-p6 (Sửa lỗi UI Dark Mode/Sub-tab & nối deep-link trỏ đúng bài/đề mục)
- **Giao diện & Dark Mode:** Khắc phục tương phản nút `▶ Bắt đầu ngay` ở Dark Mode (`#v80NextActionHero .bg-white`), nâng độ ưu tiên CSS để `#foundationRailV728` / `#bridgeRailV75` không bị hiện lặp trên tab `Hôm nay` và tự làm mới dữ liệu khi chuyển sang `Lộ trình` / `Thống kê`.
- **Deep-link Lộ trình & Đường ray Toàn phần:** Nâng cấp `executeRoadmapAction` + 16 nhiệm vụ lộ trình trỏ thẳng đúng bài đọc (Bridge / Full-Length chưa làm), đúng Section Listening, đúng Writing Task 1/Task 2 và đúng Speaking Part 1/2/3; các nút Đường ray Toàn phần mở thẳng **Upgrade Lab / Proofreading / Shadowing**.
- **Tìm kiếm nhanh (`Ctrl+K`):** Tự nạp lười chỉ mục Ngữ pháp/Reading/Writing khi mở lần đầu và tự đặt lại bộ lọc trình độ trước khi chọn bài để không bị trượt chọn ngầm.

## Phiên bản v79.0-p5 (Tái cấu trúc Dashboard 3 sub-tab, giữ nguyên bảng màu gốc)
- **🎯 Hôm nay (`dash-view-today`):** Đặt 1 thẻ **Việc tiếp theo ưu tiên nhất** (`#v80NextActionHero`, giữ nguyên dải màu `brand-700 → brand-600 → indigo-600` của app) lên trên nếp gấp, kèm Kế hoạch hôm nay và Hàng ôn tập (tự ẩn hoàn toàn khi 0 mục đến hạn).
- **🗺 Lộ trình (`dash-view-roadmap`):** Hiển thị **Trục lộ trình hợp nhất 0 → 8.0+ & Dự báo ngày đạt đích (ETA)** (`#v80UnifiedBackboneCard`) cùng đường ray chi tiết của tầng đang học (`foundationRailV728` / `bridgeRailV75` / `fullRailV79`).
- **📊 Thống kê & Cài đặt (`dash-view-stats`):** Gom biểu đồ Radar 4 kỹ năng, Thống kê dạng câu hỏi, **Tổng kết tuần** (`#weeklyReviewV80`) và **Nhật ký Input ngoài app** (`#inputLogV79`) về cùng một nơi.

## Phiên bản v79.0-p4 (Khắc phục triệt để nhóm lỗi hậu kiểm thử p3)
- **Speaking Mock cho cổng 8.0+:** Thêm nút **👨‍🏫 Nhập điểm GV Speaking** ngay trên Phiếu điểm TRF và nối `saveTeacherScoreV79` / `__setMockSpeakingScoreV76(band, src)` để lưu đúng nguồn `'teacher'` / `'ai'`, mở thông đường hợp lệ vượt cổng `Về đích 8.0+`.
- **Đồng hồ Thi thử an toàn khi đổi tab:** `switchTab()` tự động dừng và lưu lại giây còn lại (`stopMockTimer(true)`) khi rời tab `mocktest`, tránh chạy ngầm và tự nộp bài ngoài ý muốn.
- **Đồng bộ hiển thị Kế hoạch hôm nay:** Khối chưa đủ số phút ước tính hiển thị trạng thái `⏳ x/y phút` thay vì gạch ngang đánh dấu ✓ sớm.
- **Tương thích ngược điểm cũ (`practiceBandsFullV80`):** Tách cờ theo dõi riêng từng kỹ năng (`rTrackedV80`, `lTrackedV80`) để người học nâng cấp từ bản cũ không bị mất điểm Reading Academic khi làm bài Listening ngắn.
- **Tiếp cận (Accessibility):** Mở rộng Focus Trap cho toàn bộ các modal lõi và bổ sung `aria-label` cho `#exportProgressBtn`.

## Phiên bản v79.0-p3 (Khóa cổng điểm thật, bền vững hóa phòng thi & mở rộng Mini-Test)
- **Đợt 1 (P1 — Sư phạm & Phòng thi thử):**
  - Siết `getDifficultyBandPolicyV80` & `computeFullRailV79`: Reading B1 (`r-b1-*`) giới hạn trần Band 5.5 (chỉ tính cho Cầu nối, không tính vào `Reading 7.0`); `Listening 7.0` chỉ tính `Full Listening Test`; cổng `Về đích 8.0+` yêu cầu Speaking & Writing từ nguồn AI/giáo viên và 3 đề Mock có bộ Listening độc lập (không tính trùng vòng lặp Mock 7–12).
  - Bền vững hóa đồng hồ Thi thử (`ielts_mock_timers_v80` trong `localStorage`): giữ nguyên thời gian còn lại và trạng thái khóa hết giờ (`readOnly`) kể cả khi tải lại trang; bổ sung **Chế độ thi thật** (tự chạy giờ, không tạm dừng) có thể chuyển đổi với Chế độ luyện tập.
- **Đợt 2 (P2 — Dữ liệu & Trải nghiệm):**
  - Xóa gợi ý vị trí trong ngoặc ở 5 câu Map Labelling của `l-full5-s2` (chỉ giữ `A–E` đồng bộ với bản đồ SVG).
  - Kế hoạch hôm nay tính phút theo khối lượng bài làm thực tế trong ngày và tự chụp mốc đầu ngày ngay khi khởi chạy.
  - Tách trạng thái **Chưa đánh giá** (`hasAssessedBands: false`) cho hồ sơ mới để không hiển thị giả định Band 6.0 trước khi làm test đầu vào.
- **Đợt 3 (P3 — Chống học vẹt & Tài liệu):**
  - Mở rộng toàn bộ 10 ngân hàng `MINI_TEST_BANKS` lên **30 câu/ngân hàng (300 câu)**, rút ngẫu nhiên 10 câu mỗi lượt và lưu thời gian chờ 24 giờ sau 2 lần trượt vào `localStorage`.
  - Đồng bộ số liệu Reading trong `README.md` và cập nhật `BUILD_VERSION` trong `sw.js`.

## Phiên bản v79.0 (Kiểm định sư phạm: lộ trình tự học 0 → 8.0+ có cổng điểm thật)
- **Sửa luồng học cho người Mất gốc:**
  - Bấm "Để sau" ở Onboarding giờ vào đúng **Nền tảng** (không còn bị đẩy lên Cầu nối).
  - Chọn "Mất gốc" gán lộ trình `pre0a`; chọn 4.5–5.5 không còn tự bật Nền tảng.
  - Nhiệm vụ lộ trình không còn dẫn vào tab đang khóa: tự chuyển sang Graded Readers hoặc 15 Bài Nói A0–A2.
  - Tab **Cẩm nang** mở ở mọi chế độ.
  - XP và chuỗi ngày học tính theo **giờ địa phương**; 8/8 chặng Nền tảng đều cộng XP một lần.
  - "Đánh dấu xong" không cộng XP khi chưa làm bài.
  - Mini-Test mở khóa chỉ hiện đáp án khi đạt ≥ 8/10.
- **Listening, Thi thử và AI:**
  - Âm thanh TTS bị ngắt trên iPhone thì có nút **"Tiếp tục từ câu thoại đang dở"** (vẫn tính 1 lượt nghe), kèm tự phát hiện bị treo.
  - Lượt nghe được giữ lại khi tải lại trang.
  - Lọc giọng đọc "novelty" của Apple; mỗi người nói một giọng riêng.
  - Chế độ thi tối thiểu 1.0x.
  - Writing trong Thi thử: bản offline ghi rõ "ước lượng tối đa 6.5" và **không** kéo thấp lịch sử band. Có API key thì có nút **🤖 Chấm AI cả 2 Task** (trọng số T1 + 2×T2).
  - Phiếu điểm (TRF) ghi rõ nguồn điểm (AI / giáo viên / tự đánh giá) và cảnh báo khi chưa đủ 4 kỹ năng.
  - Hết giờ thì tự nộp Reading và Listening; Writing tự khóa ô viết.
- **Sửa nội dung học thuật:**
  - Speaking s9, s26, s41 (idiom dùng sai, dồn idiom).
  - Bài mẫu Task 1 tự suy diễn nguyên nhân (wt1-6, wt1-7, wt1-9, wt1-10).
  - Band Ladders, đề w1, đa dạng từ nối trong bài mẫu Task 2.
  - Câu hỏi Ngữ pháp có 2 đáp án đúng (g3-q4, g4-q9, g12-q3, g2-q7, g15-q4).
  - 5 câu T/F/NG dựa vào từ tuyệt đối; nhãn độ dài r18–r23.
  - Nghĩa và từ loại từ vựng; 800 câu ví dụ Core 800 được ghi cứng vào dữ liệu gốc.
  - Phonics ph-03, ph-24, ipa-g5; bảng quy đổi mini-quiz.
- **Nâng cấp sư phạm mới:**
  - **📅 Kế hoạch hôm nay** (đầu tab 🎯 Hôm nay, cả 3 chế độ):
    - Chọn quỹ 30/45/60/90/120 phút.
    - Tự chia ~20% ôn đến hạn • ~50% bài mới của chặng • ~20% nói/viết • ~10% input ngoài app.
    - Dấu ✓ tự bật khi app ghi nhận tiến độ.
    - Ở Nền tảng không bao giờ trỏ vào tab đang khóa.
  - **🔁 Hàng ôn tập thống nhất:**
    - Gộp từ vựng SRS và Sổ lỗi SRS.
    - Nút "Bắt đầu ôn" mở lần lượt từng phòng ôn.
    - Chỉ số "Ôn hôm nay" trên Tổng quan đếm đủ cả 2 nguồn.
  - **🌉 Cổng Cầu nối xét điểm thật:**
    - Mở Pha 2B khi trung bình 3 bài gần nhất Reading & Listening ≥ 5.5.
    - Lên Toàn phần khi R/L ≥ 6.0 và đã làm 2 Writing + 2 Speaking.
    - Người học cũ đã đạt mốc theo luật v78 được giữ nguyên quyền.
    - Mở sớm phải xác nhận cảnh báo.
  - **🏁 Đường ray Toàn phần 6.5 → 8.0+ (7 chặng):** Reading 7.0 → Listening 7.0 → Ngữ pháp & Từ vựng C1 → Writing 7.0 → Speaking 7.0 → Thi thử 7.5 → Về đích 8.0+ (3 đề liên tiếp ≥ 8.0, R/L ≥ 35/40). Mỗi chặng có nút "Học tiếp".
  - **📥 Nhật ký Input ngoài app:**
    - Ghi số phút nghe/đọc tiếng Anh thật.
    - Mục tiêu tuần: Nền tảng 120 • Cầu nối 210 • Toàn phần 300 phút.
    - 1 XP / 5 phút, tối đa 30 XP/ngày.
    - Kèm danh sách nguồn miễn phí theo trình độ và cách dùng.
  - **🐢 10 bài Hội thoại chậm A2 → B1** (`l-b1-1..10`, 2 giọng, mặc định 0.85x, 5 câu/bài có giải thích tiếng Việt). Có ở tab Listening, Pha 2A của Cầu nối, và từ Chặng 4 của Nền tảng.
  - **Phản hồi Writing/Speaking trên 6.5 khi chưa có API key:**
    - Hướng dẫn lấy key Gemini miễn phí (5 bước + lưu ý bảo mật).
    - 🧾 Phiếu tự chấm 4 tiêu chí (mốc 6/7/8 diễn giải tiếng Việt).
    - 📤 Xuất bài cho giáo viên/bạn học (.txt).
    - 📥 Nhập điểm giáo viên (ghi vào lịch sử band có nhãn nguồn).
  - **Xếp lớp 0B:** tự miễn Chặng 1–2 (Phonics/IPA), đường ray bắt đầu từ Core 800.
  - **Nhãn CEFR tham khảo** trên thẻ từ vựng (thay "Band X" từng từ), kèm chú thích "IELTS không chấm band từng từ".
- **Tài liệu:** `FIREBASE_SETUP.md` bổ sung Bước 5 (cấu hình Firebase dự phòng trong mã) và 6 lưu ý bảo mật.

## Phiên bản v78.0 (Mở Rộng Kho Sản Sinh Active Output + 40 Trạng Từ Nền B1)
- **Mở rộng Phòng Nâng Cấp Câu (`GRAMMAR_UPGRADE_LAB`: 6 → 22 bài):**
  - Bổ sung 16 bài nâng Band mới (`up7–up22`), phủ đủ toàn bộ **4 chuyên đề mới `g24–g27`** (2 bài `g24` *Verb Patterns*, 2 bài `g25` *So/Such/Too/Enough*, 2 bài `g26` *Past Perfect Task 1 Trends & Maps*, 2 bài `g27` *Mixed Conditionals & Wish*) cùng **Đảo ngữ điều kiện `g12`, `Only by` `g13`, Câu chẻ `g15`, Academic Hedging `g10`, Task 1 Multipliers `g11`, Mệnh đề danh từ `g19`, Dangling Participle `g22` & Bị động Process**.
  - Nâng cấp `UPGRADE_STRUCT_RULES_V78` kiểm tra regex cấu trúc cho đủ cả **22 bài**, kèm chẩn đoán lỗi cụ thể tiếng Việt, bộ lọc *Trọng điểm `g24–g27` / Band 8.0+ / Chưa đạt*, thanh tiến độ `X / 22`, thưởng `+5 XP` chống trùng và lưu bền vững vào `appState.grammarUpgradeDoneV78`.
- **Mở rộng Phòng Sửa Lỗi Đoạn Văn (`GRAMMAR_PROOFREADING_LAB`: 3 → 10 đoạn Task 1 & Task 2):**
  - Bổ sung 7 đoạn văn IELTS không bôi đỏ sẵn (`pr4–pr10`), phối hợp cân đối **3 đoạn Task 1** (Biểu đồ, Bản đồ `Map`, Quy trình `Process`) và **7 đoạn Task 2** thực chiến bẫy `g24–g27`, nội động từ bị động (`was happened / was remained`), Comma Splice, Parallelism và `are tend to`, mỗi đoạn gồm 4 lỗi đối chiếu + bản mẫu Band 8.0+.
  - Bổ sung bộ lọc *Task 1 / Task 2 / Chưa rà soát*, bộ đếm `X / 10`, thưởng `+5 XP` và lưu tiến độ vào `appState.grammarProofDoneV78`.
- **Bổ sung 40 Trạng từ nền tảng B1 (`adv`) vào Bridge (+40 → 858 mục Bridge · 1.939 mục Từ vựng · 2.057 họ từ):**
  - Thêm 40 trạng từ cốt lõi Task 1/Task 2/Speaking B1 (`significantly, slightly, sharply, rapidly, dramatically, primarily, largely, widely, relatively, particularly, effectively, efficiently, directly, frequently, occasionally, regularly, consistently, properly, carefully, clearly, simply, nearly, almost, mainly, mostly, typically, generally, especially, specifically, extremely, fairly, quite, highly, strongly, increasingly, initially, ultimately, therefore, meanwhile, consequently`) ở cuối `B1_B2_AWL_BRIDGE_V65` (giữ nguyên ID `b65-001..b65-818`, 0 từ trùng lặp) kèm bộ lọc nhanh `B1 Trạng từ nền tảng (40 adv)`.

## Phiên bản v77.0 (Vá Toàn Diện Hồi Quy v76.1 + Nâng Cấp Sư Phạm Ngữ pháp · Từ vựng · Speaking)
- **Vá triệt để lỗi kỹ thuật, âm thanh & giao diện:**
  - Sửa lỗi crash P0 `ReferenceError: pair is not defined` khi chọn sai cặp trong **Ghép Collocation** (`renderCollocMatcherV52`).
  - Sửa lỗi xung đột CSS chữ trắng trên nền trắng ở Light Mode trên thanh tốc độ Listening (`1.0x/1.15x/1.25x`) và tab Ngữ pháp Chặng 0.
  - Đồng bộ tốc độ `0.85x–1.25x` xuyên suốt cho Web Speech TTS & `<audio>` ở **Full Listening Test (`renderFlSection`)**, **Mock Listening (`renderMockListening`)**, và `#nativeAudioSpeedSelect`.
  - Thống nhất ngưỡng đậu **Graded Readers ≥ 66%** (`>= 2/3` câu) trên mọi màn hình và sửa khớp nguyên văn `evidenceQuote` tại `r34-q3`, `r43-q5` và `r25-q13`.
  - Tối ưu **Responsive Mobile (`390×844`)**: chống tràn nút hamburger trên Header, chống cắt nút `Tra từ điển Anh` trong `#dictModal`, thu gọn/ẩn nút nổi `🔊 Giọng: UK` khi mở modal và căn chỉnh Reading select / Handbook tabs.
  - Bổ sung fallback `audio/mp4` cho `MediaRecorder` ở mô-đun Pre-IELTS (`v66`) và Band 8+ Shadowing (`v68`), dọn sạch 2 selector chết (`#clStartTourBtnV756`, `#clOpenGuideBtnV756`), thoát HTML an toàn cho giải thích Ngữ pháp và đồng bộ phiên bản PWA `v77.0`.
- **Nâng cấp Ngữ pháp (+4 chuyên đề, 39 chuyên đề / 360 câu):**
  - Thêm 4 chuyên đề trọng điểm còn thiếu: `g24` (*Verb Patterns V-ing vs. to V*), `g25` (*So... that / Such... that / Too... to / Enough*), `g26` (*Past Perfect & Phối thì Task 1 / Speaking*), `g27` (*Mixed Conditionals & Wish / If only*).
  - Sắp xếp lại `g16–g18` (Stage 2) lên trước `g12–g15` (Stage 3) để độ khó tăng tiến tuyệt đối.
  - Nâng cấp chấm offline bằng kiểm tra **regex cấu trúc** cho **Sentence Upgrade Lab** (bắt lỗi thiếu đảo trợ động từ ở `Not only`, thiếu mệnh đề quan hệ/phân từ/lặp từ `that of`) và **Nominalization Lab** (bắt buộc viết trọn vẹn câu ≥ 6 từ có động từ chính).
- **Nâng cấp Từ vựng (+180 mục Bridge → 1.899 từ & Lưu tiến độ vĩnh viễn):**
  - Bổ sung **120 từ B1 Oxford 3000** và **60 cụm Speaking Natural (`NS`) B1–B2** vào `B1_B2_AWL_BRIDGE_V65` (tổng 818 từ gốc • 1.942 họ từ, 0 trùng lặp).
  - Lưu bền vững tiến độ **Word Family (45), Nominalization (20), Register Precision (20)** vào `appState.vocabLabProgressV77` (đồng bộ Cloud & JSON Backup), cộng `+5 XP`, ghi lỗi sai vào **Sổ lỗi SM-2** và gắn nút `＋ Lưu vào SRS`.
- **Nâng cấp Speaking Part 2 (52/52 đồng đều):** Mở rộng 8 bài mẫu Speaking Part 2 (`s13–s20`) từ 142–165 từ lên **231–243 từ**.

## Phiên bản v76.0 (Nâng cấp Toàn diện Đợt 1 + Đợt 2 + Đợt 3 — Chuẩn hóa Sư phạm Mất gốc → 8.0+ IELTS)
- **Đợt 1 (Vá 100% lỗi mâu thuẫn nội dung & P0):**
  - Đồng bộ 100% địa lý bản đồ **Meadowbrook Town Center (2005 vs 2025)** giữa đề Task 1 `wt1-5` và Phòng So sánh Band Lab `bl_t1_map`.
  - Nâng cấp **`Active Output Loop` Writing Task 2** thành chế độ **khớp đúng chủ đề đề đang viết** (Education / Tech / Environment / Urban / Health / Universal) và đưa cụm sáo rỗng `raise public awareness` vào danh sách chặn `OVERUSE_BLOCKLIST`.
  - Mở rộng bài mẫu Writing Task 2 **`w11` (Smartphones & Social Life)** từ 248 → **279 từ** (đạt chuẩn ≥ 250 từ IELTS).
  - Đồng bộ 1 chuẩn duy nhất cho số liệu & lộ trình: sửa thang chọn trình độ Onboarding Bước 1 liên tục không trùng/khuyết (`<4.5` · `4.5–5.5` · `6.0–7.0` · `7.5+`), đổi `Gọn UI` → `Gọn giao diện`, cập nhật Chặng 0 thành **`12–28 tuần tùy quỹ giờ`** (khớp chuẩn CEFR trong Cẩm nang), và đồng bộ **B1 Gate** trong Cẩm nang trực tiếp từ Đường ray 8 chặng.
  - Chuẩn hóa **Web Speech STT** thành nhãn minh bạch `🎤 WEB SPEECH (CẦN MẠNG)` kèm cảnh báo phạm vi A0–A2, nâng cấp thuật toán so khớp giữ thứ tự tuần tự (order-preserving), và vá chuẩn hóa `cannot / can not`, `8am / 8 a.m.` cùng đáp án `tr_g0a_4` trong 48 câu Dịch ngược Chặng 0.
- **Đợt 2 (Tối ưu UX/UI Chế độ Nền tảng Desktop & iPhone):**
  - **Gộp CTA trùng trên Dashboard Ngày 1:** Loại bỏ 3 nút Học Bài 1 chồng lặp và các nút Tour lặp trong Checklist, giữ **1 nút hành động chính duy nhất** kèm lối tắt nhanh *Graded Readers / 15 Bài Nói A0–A2 / Micro-Dictation*.
  - **Tối ưu trên nếp gấp (Above-the-Fold) iPhone (390×844):** Thu gọn thanh sub-bar phụ trên di động ở Chế độ Nền tảng và đẩy Toast lên mép trên để nút *▶ Bắt đầu Bài 1 ngay* hiện trọn vẹn ngay màn hình đầu.
  - **Progressive Disclosure đồng nhất cho Ngữ pháp, Từ vựng & Nghe–Nói Nền tảng:** Khóa mặc định **12 chuyên đề Chặng 0** trong tab Ngữ pháp (ẩn Chặng 1–3 & Đề trộn 12 bẫy), thêm **2 tab con rõ ràng (`1. Trắc nghiệm` | `2. Dịch ngược Việt → Anh`)** đưa 48 câu dịch ngược lên đầu khung; mở thẳng **60 câu Micro-Dictation A0–A2 nội tuyến** khi vào tab `Nghe–Nói` (đồng bộ tên tab Desktop với iPhone); hiển thị KPI Từ vựng Nền tảng `X / 500 từ mốc` thay vì `1.719`; tự đóng modal Onboarding an toàn khi chuyển tab.
- **Đợt 3 (Phá trần Band 8.0+ Thực sự):**
  - **Nâng cấp 100% bài mẫu Speaking Part 3 (52/52 bộ đề • 188 câu trả lời):** Mở rộng toàn bộ Part 3 từ ~20 từ lên chuẩn **Band 8.0–8.5 (50–75 từ/câu, 3–4 câu phân tích cơ chế & đối chiếu)**, mở rộng `s21–s52` lên đủ **4 câu Part 3/bộ** và thay thế 4 câu trùng lặp ở `s2, s3, s9, s11`.
  - **Tích hợp `Speaking (14')` trực tiếp vào Phòng Thi thử (Mock Test Center):** Mỗi đề Mock `#1–#12` có bộ đề Speaking 3-Part cố định, giọng Giám khảo TTS, ghi âm & nghe lại, bảng chấm 4 tiêu chí (`FC, LR, GRA, PR`) lưu thẳng vào **Phiếu điểm TRF 4 kỹ năng**.
  - **Cân bằng dạng câu hỏi "sát thủ" cho 8 bộ Reading Mock 5–12 (320 câu):** Bổ sung `24` câu *Summary Completion (Word Bank)*, `8` câu *Matching Information*, `8` câu *Short Answer* và `4` câu *Multiple Choice (Choose TWO)* có 100% trích dẫn bằng chứng nguyên văn, kèm **6 bài Đọc Cầu nối B1 mới (`r-b1-7..12`)**.
  - **Bổ sung 2 bộ Full Listening Authentic mới (Full Test 5 & Full Test 6 = +8 section, +80 câu hỏi, ~3.684 từ thoại):** Nâng kho lên **37 bài/section Listening hoàn toàn độc lập** (6 bộ Full Test riêng biệt cho Mock 1–6) kèm thanh **Luyện tốc độ áp lực Band 8.0+ (`1.0x / 1.15x / 1.25x`)**.


## Phiên bản v75.7 (Đợt 3 — Phá trần Band 8.0+, Chấm phát âm STT Offline & Dịch ngược Chặng 0)
- **4 Bộ Reading Killer Drills Band 7.5–8.5+ (`#readingV757KillerBar`):** Bổ sung trực tiếp trong *Reading → Luyện chuyên đề (Drills)* với 4 dạng câu hỏi gác cổng 8.0+:
  - *6. Matching Information (5 bài • 20 đoạn học thuật)* kèm phân tích bẫy paraphrase.
  - *7. Diagram / Flowchart Completion (2 sơ đồ SVG trực quan: Khử mặn Thẩm thấu ngược & Thủy điện Tích năng • 8 câu `NO MORE THAN TWO WORDS`)*.
  - *8. Short Answer Questions (6 câu)* kèm bộ đếm cảnh báo đỏ tức thì nếu vượt giới hạn từ.
  - *9. Multiple Choice — Choose TWO (5 bộ • 10 đáp án)* tự giới hạn chọn tối đa 2 đáp án và phân tích từng phương án nhiễu.
  - Tích hợp `+15 XP`, thanh tiến độ `X / 4 bộ đạt ≥ 80%` và nút `+ Lưu vào Sổ lỗi SRS` ngay trên câu sai.
- **Chấm phát âm Offline bằng Web Speech STT (`PronunciationSttV757`):** Tích hợp trực tiếp trong **30 Bài Phonics** và **15 Bài Nói Sinh tồn A0–A2** (không cần API key): tự tô màu từng từ (xanh = chuẩn, vàng = gần đúng, đỏ = cần sửa — chạm để nghe mẫu chậm `0.75x`), phát hiện bẫy rơi âm cuối tiếng Việt (`-s/-z/-t/-d`), tính % độ khớp và thưởng XP.
- **Phòng So sánh Writing Trực diện `Band 6.0 → 7.0 → 8.0+` (`#writingLeftPaneBandLab`):** Tab thứ 5 ngay trong khung 50/50 của Writing với 4 bộ đề chuẩn (2 Task 2 + 2 Task 1), chuyển đổi giữa **Band 6.0 / 7.0 / 8.0+** và **Ma trận nâng cấp từng câu 6.0 vs 8.0+**, kèm mổ xẻ 4 tiêu chí giám khảo và nút chép khung tư duy sang ô viết.
- **48 câu Dịch ngược Việt → Anh có Dẫn dắt cho 12 chuyên đề Ngữ pháp Chặng 0 (`#grammarStage0TransBoxV757`):** Hiển thị tự động trên mọi bài `stage0` (`g0e..g0l`, `g0a..g0d`) kèm chip gợi ý từ khóa, chấm đa đáp án chuẩn ngữ pháp, nghe câu mẫu TTS và lưu lỗi vào Sổ lỗi SRS.
- **Đồng bộ tài khoản cũ & vá thêm 3 lỗi nền:** Chuẩn hóa di trú `v757ReadDrills`, `v757GramTrans`, `v757SttDone`, `v757BandLabSeen` trong `loadState()` và Smart Reset 3 chế độ; vá đọc đúng `dailyXp.xp` & `streak.count` trên thanh Tuần 1; sửa tự đóng modal `preIeltsV70Modal` khi chuyển tab; lọc đáp án trắc nghiệm Reading/Listening không tràn vào `Active Output Loop` của Writing/Speaking.

## Phiên bản v75.6 (Tối ưu Người mới bắt đầu, Đặt lại thông minh 3 chế độ, Tour 6 bước & Hướng dẫn Web)
- **Đặt lại tiến độ thông minh 3 chế độ (`#smartResetModalV756`):** Thay thế hoàn toàn hộp thoại xóa mù `window.confirm` bằng bảng chọn 3 chế độ an toàn kèm nút **Tải sao lưu `.json`** trước khi xóa & xác nhận nội tuyến 2 bước:
  - *Chế độ A (Học lại từ đầu):* Xóa toàn bộ tiến độ, gỡ cờ Onboarding và mở lại ngay **Bảng chọn lộ trình 3 bước**.
  - *Chế độ B (Reset điểm & bài luyện):* Xóa điểm bài tập/Mock/XP nhưng **giữ nguyên 100% Từ vựng SRS, từ tự thêm & Sổ lỗi sai**.
  - *Chế độ C (Chỉ thu gọn về Nền tảng `<4.5`):* Không xóa dữ liệu nào, bật giao diện 5 tab tối giản & Checklist Ngày 1.
- **Giao diện Ngày 1 tập trung (`#foundationDay1HeroV756`) & Thu gọn chặng khóa:** Người mới bắt đầu thấy ngay 1 thẻ lớn *Bài học đầu tiên (3 phút)* và Chặng 1 đang mở; 7 chặng khóa sau được gom gọn vào ngăn kéo đóng/mở (`#frailLockedStepsDetailsV756`).
- **Tour chỉ dẫn tương tác 6 bước Spotlight (`startGuidedTourV756`) & Checklist Ngày 1 (`#day1ChecklistBannerV756`):** Chiếu spotlight chính xác từng khu vực (Thanh 3 Tầng → Đường ray/Nhiệm vụ → Phòng học/Thanh đáy iPhone → Cloud Sync → Từ điển & Cài đặt AI → Nút `❓ Hướng dẫn`), hỗ trợ phím mũi tên/`Esc`, kích hoạt ngay từ Onboarding Bước 3 hoặc nút `❓` trên thanh tiêu đề; kèm Checklist 4 bước tự động tích xanh.
- **Trung tâm Hướng dẫn sử dụng Web 6 mục (`#webUserGuideModalV756`):** Gồm *Bắt đầu nhanh*, *Bản đồ 3 Tầng & 10 Phòng*, *Lịch tự học mẫu 30–90 phút*, *Lưu tiến độ / Cloud / Reset*, *Chấm AI / Giọng đọc / Phím tắt* và *Hỏi đáp sự cố có ô tìm kiếm trực tiếp*.
- **Thanh tiến độ tối giản Tuần 1 (`#week1MiniKpiBarV756`):** Ở Chế độ Nền tảng (`<100 XP`), thay 4 thẻ KPI kỹ thuật bằng 1 thanh mục tiêu nhẹ nhàng *15 phút / 50 XP mỗi ngày*, có nút mở lại đủ 4 thẻ Band KPI bất kỳ lúc nào.

## Phiên bản v75.5 (Sửa lỗi chí mạng Tài khoản cũ / Tải lại trang & Chống kẹt `focus-stage0`)
- **Sửa tận gốc lỗi `TypeError: Cannot read properties of undefined (reading 'title')` trong `renderRoadmap()`:** Khắc phục triệt để lỗi sập `initApp()` khiến mọi tài khoản phiên bản cũ (`t0`, `starter`, `pre0a`, `pre0b`) hoặc học viên Band `< 5.0` tải lại trang bị tê liệt toàn bộ nhóm tính năng sau khởi động (*Hình đám mây Cloud Sync*, *Quiz nhanh 10 câu*, *Nhiệm vụ hôm nay*, *Onboarding*, *Sổ lỗi SRS*).
- **Chuẩn hóa di trú dữ liệu tài khoản cũ (`loadState`):** Tự động ánh xạ `t0 → starter`, `t1 → foundation`, `t2 → accelerate`, `t3 → mastery`, lọc sạch giá trị `null`/sai kiểu ở mọi mảng & bản đồ tiến độ (`completedItems`, `errorLog`, `vocabSrs`, `practiceBands`, `grammarScores`, `v70A0`, `v67Drafts`...) và cô lập lỗi khởi động `safeInitApp()`.
- **Dọn sạch lớp `body.focus-stage0` khi lên Cầu nối / Toàn phần:** Khắc phục lỗi tài khoản `< 5.0` chuyển lên chế độ Cầu nối hoặc Toàn phần vẫn bị ẩn mất nút *Cầu nối B1–B2 & AWL*, *Word Family*, *Nâng cấp câu* và *Sửa lỗi đoạn văn*.
- **Đồng bộ nút Nhiệm vụ 30 phút `#step2ActionBtn` & xóa tham chiếu ID thừa cuối cùng (`#vocabModeIpaBtn`):** Không còn trỏ vào tab Reading/Writing đang khóa ở Chế độ Nền tảng/Cầu nối 2A; toàn bộ mã nguồn đạt `0` ID chết.

## Phiên bản v75.4 (Kiểm định & Vá lỗi Runtime/Logic Toàn diện)
- **Sửa lỗi tab `🔤 Ngữ âm (IPA)` trong Từ vựng bật đè popup toàn màn hình:** Hiện thanh chọn nội tuyến *30 Bài Phonics* / *44 Âm IPA* và phòng IPA nội tuyến thay vì tự bung modal `#preIeltsHubModalV66` che màn hình.
- **Tự động đóng mọi modal toàn màn hình khi chuyển tab (`switchTab`) & hỗ trợ phím `Esc`:** Ngăn tuyệt đối tình trạng modal cũ kẹt che thao tác ở tab mới.
- **Xáo trộn đáp án Mini-Test 10 câu (Fisher-Yates):** Khắc phục lỗi 39/52 câu gốc đều nằm ở đáp án B khiến người học có thể bấm B hàng loạt để vượt cổng 8/10.
- **Đồng bộ ngưỡng đạt Graded Readers 3 câu về `≥ 66%` (2/3 câu):** Sửa sự lệch chuẩn `≥ 80%` (ép đúng 3/3 = 100%) ở cả Đường ray Nền tảng lẫn dấu tích hoàn thành trong `pre-ielts-v70-ui.js`.
- **Đồng bộ trực tiếp & chống XSS cho Phiên học tập trung 10 từ Core 800:** Escape HTML toàn bộ trường động và cập nhật tức thì bảng từ `#core800Grid` cùng bộ đếm SRS khi lưu từ.

## Phiên bản v75.3 (Đợt 2 — Nâng cấp Nội dung, Trực quan Task 1 & Tinh gọn UI)
- **Viết lại liền mạch 3 bài mẫu Speaking Part 2 (`s0`, `s1`, `s7`):** Loại bỏ hoàn toàn lỗi chắp đoạn lặp `"All in all"` 2 lần, giữ trọn idioms mục tiêu và độ dài chuẩn 1,5–2 phút (~245 từ).
- **Nhãn Ngữ pháp động theo đúng Chặng (`stage0` → `stage3`):** Không còn gắn nhãn *"Band 7.5–8.5"* cho câu A1 ở Chặng 0; hiển thị đúng cấp độ từ *Câu đúng ngữ pháp nền tảng (A0–A2)* đến *Cấu trúc ăn điểm Band 7.5–8.5+*.
- **Lọc ngữ cảnh thông minh cho `Active Output Loop`:** Tự tách bộ từ mô tả số liệu/bản đồ cho **Writing Task 1**, loại bỏ nhóm từ hay bị lạm dụng (`mitigate`, `double-edged sword`, `nowadays`...) và chỉ rút từ sắc thái tự nhiên cho **Speaking**.
- **Vẽ sơ đồ SVG thật cho Writing Task 1 (`wt1-4`, `wt1-5`, `wt1-8`, `wt1-13`):** Bản đồ Meadowbrook Town Center 2005 vs 2025 kèm la bàn `N/E/S/W`, mặt cắt nhà máy địa nhiệt, chu trình vòng tròn đời cá hồi và lưu đồ tái chế PET 6 bước.
- **Tinh gọn giao diện Từ vựng, Listening, KPI & Cẩm nang:** Thêm **Phiên học tập trung 10 từ/lượt** đầu Core 800 (thu gọn danh sách 800 từ để giảm tải nút trên Chế độ Nền tảng); ẩn 2 thanh thừa ở Listening Nền tảng và đồng bộ số liệu **37 bài Listening** / **1.719 từ gốc**; sửa KPI Ưu tiên Nền tảng và chống cắt chữ biểu đồ Cẩm nang.

## Phiên bản v75.2 (Vá lỗi P0 Sư phạm & Khởi động Mất gốc)
- **Khôi phục Đường ray 8 chặng Nền tảng & Đường ray Cầu nối trên `🎯 Hôm nay`:** Sửa lỗi xung đột CSS specificity từng ẩn `#foundationRailV728` và `#bridgeRailV75`, tự động đưa người mới vào `🎯 Hôm nay` sau Onboarding và ẩn các thẻ lặp cũ.
- **Chuyển màn hình nhập mật khẩu mở khóa AI vào `Trung tâm Cài đặt API AI`:** Bỏ hoàn toàn màn hình chặn AES-256 khi mở app lần đầu; tự động vào chế độ học tập ngay và chỉ mở Cài đặt AI (có sẵn ô nhập mật khẩu Thành viên trực tiếp ngay trong modal) khi người dùng bấm **Chấm bài bằng AI**.
- **Nâng cấp Onboarding Bước 1 cho người mất gốc:** Tích hợp **Test Tầng 1 A0–A2 (15 câu • 8 phút)** song song bài 24 câu (Band 5.0–8.0), đồng bộ nhãn 8 chặng và thang Band liên tục `4.5–6.0`.
- **Tự động bật thanh đáy 4 nút trên mọi màn hình di động (`≤ 768px`):** Không còn yêu cầu bật thủ công chế độ iPhone; đồng thời dời toast di động lên trên thanh đáy để không che thanh công cụ.
- **Thống nhất 1 thanh chuyển tầng v75 duy nhất & khóa lỗ hổng vượt Mini-Test:** Ẩn nút nổi góc dưới trái và nút Học Tập Trung thừa kế cũ, định tuyến mọi nút mở khóa sớm qua **Mini-Test 10 câu (≥ 8/10)**.

## Phiên bản v75.0 (Nâng cấp Sư phạm & Tối ưu Giao diện Mất gốc → 8.0+)
- **Nâng chuẩn cổng Chặng 3 (Core 800):** Tăng mục tiêu từ 200 lên **500 từ** (cổng 80% = **400 từ**) để tránh sốc từ vựng khi chuyển sang bài đọc học thuật.
- **Chế độ Cầu nối (Band 4.5–6.5):** Bổ sung tầng chuyển cấp mở dần **Reading & Listening Academic** (Pha 2A) trước **Writing & Speaking** (Pha 2B) và **Phòng Thi thử 180 phút** (Pha 3).
- **Mini-Test 10 câu mở khóa sớm:** Mọi yêu cầu mở khóa sớm từng chặng Nền tảng hoặc nhảy tầng Cầu nối/Toàn phần đều yêu cầu vượt qua bài kiểm tra 10 câu (**≥ 8/10 = 80%**).
- **Gom 4 tab con gọn gàng cho Listening & Từ vựng:** Thu gọn 65 nút Listening và 61 nút Từ vựng vào 4 tab con rõ ràng kèm ngăn thu gọn tùy chỉnh âm thanh.
- **Thanh đáy iPhone 4 nút ở Chế độ Nền tảng:** Hiển thị trực tiếp 4 nút **Lộ trình · Từ vựng · Ngữ pháp · Nghe–Nói** (tích hợp chuyển nhanh giữa Micro-Dictation và 15 bài Nói A0–A2).

## Phiên bản v73.0 (Release — Mất gốc đến 8.0+ & Vá lỗi toàn diện)
- **Chế độ Nền tảng (<4.5 / Mất gốc):** Tự động bật từ Onboarding, ẩn 5 tab nâng cao (Reading Academic, Writing, Speaking, Thi thử, Cẩm nang) và gộp Phonics → IPA → Core 800 → Micro-Dictation → Graded Readers → Stage 0 Grammar vào 1 đường ray tuần tự có cổng mở khóa **Mastery Gate ≥ 80%**.
- **Chuẩn hóa 32 bài mẫu Speaking Part 2 (s21–s52):** Mở rộng từ ~83 từ lên **230–255 từ** (đủ 1,5–2 phút nói thực tế), lồng ghép tự nhiên các idioms mục tiêu.
- **Minh bạch Mock Listening & đồng bộ chặng Từ vựng:** Gắn nhãn rõ `[dùng chung Audio Bộ 1–4]` cho Mock 5–12 và tự động khớp `activeVocabLevel` theo lộ trình/điểm hiện tại (`currentBands`).
- **Vá toàn bộ 7 lỗi kiểm định kỹ thuật:** Sửa khóa đọc tiến độ `v70A0.phonicsDone`, `v70A0.readersDone` (`scorePct >= 66`), `vocabSrs` + `vocabMastery`, Stage 0 Grammar (`grammarDone`/`completedItems`/`grammarScores`), sửa selector `data-gstage="stage0"`, loại bỏ race condition khởi động bằng sự kiện `ielts:runtime-ready`, chống rò rỉ `ObjectURL` ở Test Audio TTS và đồng bộ tắt `focus-stage0` khi mở đủ 10 tab.

## Cấu trúc thư mục
- `index.html`: Toàn bộ ứng dụng IELTS Mastery Studio (`v79.0-p15`).
- `manifest.json`: Tệp cấu hình PWA chuẩn cho iOS, Android và máy tính.
- `sw.js`: Service Worker (`v79.0-p10`, tự động cập nhật hash bằng `node bump-cache.js v79.0-p15`) hỗ trợ lưu bộ đệm ngoại tuyến cả mã nguồn lẫn thư viện giao diện/biểu đồ.
- `icons/`: Bộ biểu tượng ứng dụng chuẩn (`apple-touch-icon.png` 180x180 cho iOS, `icon-192.png`, `icon-512.png`, `icon.svg`).
- `bump-cache.js`: Công cụ CLI tự động tính hash SHA-256 và nâng phiên bản cache trong `sw.js`.

## 1. Cách đưa lên GitHub Pages (3 bước)
1. Tạo một repository mới (chế độ **Public**) trên [GitHub](https://github.com/new), ví dụ tên `ielts-mastery`.
2. Giải nén tệp ZIP này, chọn **Add file → Upload files** trên GitHub rồi kéo thả **toàn bộ các tệp và thư mục `icons/`** (đảm bảo `index.html` nằm ở thư mục gốc của repo) → bấm **Commit changes**.
3. Vào **Settings → Pages → Build and deployment → Branch**: chọn `main` và `/ (root)` → bấm **Save**. Sau 1–2 phút, truy cập link `https://<ten-github-cua-ban>.github.io/ielts-mastery/`.

## 2. Cách cài thành App trên iPhone / iPad (iOS)
1. Mở đường dẫn GitHub Pages của bạn bằng trình duyệt **Safari**.
2. Bấm nút **Chia sẻ (Share)** ở thanh dưới cùng → chọn **Thêm vào MH chính (Add to Home Screen)**.
3. Mở ứng dụng từ màn hình chính và chọn chế độ **iPhone** hoặc **iPad** ở thanh trên cùng (hoặc trong menu di động) để chia đôi khung đề bài và câu hỏi tối ưu theo thiết bị.

## 3. Thông tin Cổng Quản trị viên
- Bấm biểu tượng chiếc khiên ở góc trên phải của ứng dụng.
- Sử dụng tài khoản & mật khẩu quản trị riêng của bạn (đã ẩn khỏi tài liệu công khai để bảo mật).


## Nâng cấp Reading v48 (Từ dưới Band 5.0 lên Band 8.5+)
- **Vá toàn bộ 3 lỗi kỹ thuật P0:** Khôi phục toàn bộ 13 câu hỏi Reading 22 (`r21`), sửa lỗi AI tách cấu trúc câu bị cắt 42 ký tự, sửa bộ đếm `Word-Limit Guard` và nâng cấp tô sáng chính xác từng câu dẫn chứng.
- **4 Phòng luyện Reading chuyên biệt:** *Phòng thi CD-IELTS*, *Đọc có dẫn dắt (<5.0)* (ngắt cụm `/`, chạm từ xem nghĩa ngữ cảnh offline), *Luyện chuyên đề (Micro-Drills)* (False vs Not Given, Paraphrase 7.0–8.5+, Bẫy từ rào đón), và *Hậu kiểm & Thống kê 12 dạng bài* (kèm phân loại nguyên nhân sai và tốc độ WPM).
- **Kho nội dung mở rộng lên 29 bài đọc (~240 câu hỏi) & 3 bộ Mock Test 40 câu:** Bổ sung 4 bài cầu nối dưới Band 5.0, lấp đầy 4 dạng câu hỏi mới (*Summary Completion Word Bank*, *Multiple Choice Chọn 2*, *Table/Note Completion*, *Matching Sentence Endings*), nâng cấp `r21` lên >800 từ kèm sơ đồ SVG, và thêm 2 bài Full-Length Band 7.5–8.5+ (`r22`, `r23`) lập thành **Mock Test 3 (40 câu, >2.500 từ)**.
- **Nâng cấp thao tác thi máy Web / iPad / iPhone:** Bút nhớ 3 màu (Vàng / Xanh lá / Xanh dương) tự lưu vào `localStorage`, chạm trực tiếp vào chữ đã bôi để xóa riêng lẻ, phím tắt `Alt+H`, nút đổi tỷ lệ khung chia màn hình (50/50, 60/40, 40/60), và Bảng giải mã Paraphrase + Bẫy gây nhiễu sau khi nộp bài.

### Bản cập nhật tối ưu v49 (Reading Mastery)
- **Thu gọn bố cục phía trên khung đọc:** Gom 11 nút lọc thành 2 dropdown gọn (*Trình độ* + *Dạng câu hỏi*) và gom công cụ phụ vào menu `⚙ Tiện ích`, giải phóng diện tích đọc tối đa trên laptop & iPhone.
- **Đồng bộ Dark Mode** cho phòng Guided, hộp từ điển chạm offline, nút Word Bank và bản dịch ý đoạn.
- **Mở rộng nội dung chuẩn thi thật:** 32 bài đọc (241 câu hỏi), tăng 6 bài cầu nối `<5.0–5.5`, thêm bài `r-m2` có sơ đồ SVG + Word Bank + Sentence Endings + Chọn 2, mở rộng **Mock Test 3 lên chuẩn ~2.460 từ / 40 câu**, bổ sung 2 chuyên đề Micro-Drills mới (*Đại từ quy chiếu* & *Từ nối đảo chiều*), thêm **Gợi ý 2 bước** trong Guided Mode và **Dịch ý đoạn** ngoại tuyến.

### Bản cập nhật hoàn thiện v50 (Reading Mastery Full Suite)
- **Hoàn thiện UX & iOS:** Tự động đóng menu `⚙ Tiện ích` khi bấm thao tác hoặc chạm ra ngoài (chống tràn mép trên iPhone 375px); bổ sung **Bút bôi vàng từ khóa** trực tiếp trong phòng thi thử **Mock Reading 60 phút**; thêm nút **Gợi ý luyện ngay dạng yếu nhất** trong Phòng 4 Thống kê.
- **Tạo bài đọc IELTS mới không giới hạn bằng AI:** Tích hợp bộ tạo bài đọc theo Band mục tiêu (`4.5 → 8.5+`), chủ đề và dạng câu hỏi yếu ngay trong Phòng 3 (dùng Gemini API Key sẵn có, tự lưu vào `localStorage`).
- **Phủ dữ liệu hậu kiểm 100% & Chuẩn hóa toàn bộ 3 Mock Test:** Đủ tóm tắt nghĩa tiếng Việt theo đoạn (`viSummaries`) cho cả 12 bài Starter & Foundation (`r-b1..r-b6`, `r0..r7`), thêm bài cầu nối trung cấp 430 từ (`r-br1`), mở rộng **Mock Test 2 lên >2.300 từ** (cả 3 Mock Test đều đạt chuẩn IELTS Academic), và phủ **100% `evidenceQuote`, `paraphraseMap` và `distractorNote`** cho toàn bộ 247 câu hỏi Reading.

### Bản cập nhật v51 (Nâng cấp toàn diện Ngữ pháp <5.0 → 8.5+)
- **4 Phòng luyện Ngữ pháp chuyên biệt:** *Học chuyên đề (27 chuyên đề • 256 bài tập)*, *Phòng Nâng cấp câu (Sentence Combining 5.0 → 8.0+)*, *Phòng Sửa lỗi đoạn văn không bôi đỏ sẵn (Proofreading)*, và *Tiến độ 4 chặng & Gợi ý chuyên đề yếu*.
- **Bổ sung Chặng 0 (<5.0 — Xây gốc) & Chặng 3 (7.5–8.5+):** Thêm 4 chuyên đề mất gốc (*Từ loại N–V–Adj–Adv*, *5 mẫu câu đơn tránh dịch Word-by-Word*, *6 thì cốt lõi*, *Liên từ cơ bản*) và 3 chuyên đề chuyên sâu (*Lượng từ học thuật*, *Tránh lỗi Dangling Modifiers*, *Thay thế & Quy chiếu `that of / do so`*).
- **Nâng cấp trải nghiệm học:** Khung Công thức nhanh + Ứng dụng Writing/Speaking + Cảnh báo lạm dụng Band 8.0+ cho cả 27/27 chuyên đề; chế độ **Chấm ngay từng câu** cho người `<5.0`; tự thu gọn lý thuyết trên iPhone; và hộp **Tự đặt câu áp dụng (AI chấm & nâng Band 8.0+)**.

### Bản cập nhật v52 (Nâng cấp toàn diện Từ vựng <5.0 → 8.5+)
- **Mở rộng kho lên 286 Collocations (4 Chặng + My Deck) & 52 Cặp Paraphrase:** Bổ sung 16 cụm cốt lõi **Chặng 0 (<5.0)**, 10 cụm **Speaking Natural 7.5–8.0 & Writing 8.5+**, và 12 cặp Paraphrase học thuật mới.
- **Liên thông My Deck SRS:** Toàn bộ từ bấm `+ SRS` từ Reading tự động nạp vào bộ Flashcards SRS (có bộ lọc riêng `⭐ Từ tôi lưu`) kèm ô tự thêm thẻ từ cá nhân.
- **Tối ưu giao diện & học chủ động:** Thu gọn 14 chủ đề thành thanh cuộn ngang 1 dòng mượt trên iPhone; thêm chiều thẻ **Việt → Anh**; thêm nút **🔊 Nghe cả câu Band 8.0+**; thêm **Điền từ động** từ toàn bộ 286 thẻ; thêm nút **👁 Ẩn cột Paraphrase** để tự kiểm tra; và mở phòng thứ 6 **🧩 Ghép Collocation** (18 cặp 3 mức Band).

### Bản cập nhật v53 (Nâng cấp toàn diện Lộ trình học <5.0 → 8.5+)
- **Thêm trọn bộ Chặng 0 (`<5.0 → 5.5` — Xây gốc 4 Tuần):** Nâng tổng lên **4 Gói Lộ trình** (64 cột mốc), dẫn dắt liền mạch qua toàn bộ tính năng mới ở Reading (Guided Mode, Micro-Drills), Ngữ pháp (`g0a–g0d`, `g21–g23`, Nâng cấp câu, Sửa lỗi đoạn văn) và Từ vựng (Chặng 0, Ghép Collocation, 52 cặp Paraphrase).
- **Cá nhân hóa tiến độ & Chống ngợp trên iPhone:** Thêm **Bộ tính Lộ trình & Đếm ngược Ngày thi** theo Band hiện tại, Band mục tiêu và số phút học/ngày; thêm khối **3 Nhiệm vụ ưu tiên hôm nay** có nút nhảy sâu trực tiếp; và tự động thu gọn các tuần phụ thành dạng Accordion trên màn hình điện thoại.

### Bản chốt hoàn thiện v54 (QA & Đồng bộ toàn ứng dụng)
- Vá bộ chấm **Điền từ động (286 thẻ)** để chấm chính xác theo câu sinh động thay vì mảng 35 câu cũ.
- Vá nút **`+ SRS` trên thanh chọn nổi iOS** đọc toàn văn cụm từ (không cắt 42 ký tự) và đồng bộ thẳng vào **My Deck SRS**.
- Đồng bộ sạch toàn bộ số liệu hiển thị (286 cụm từ, 52 cặp Paraphrase) và hoàn thiện tương phản Dark Mode cho cả 5 phòng luyện mới.

### Bản vá lỗi & hoàn thiện v55 (QA Bug-Fix Release)
- **Vá P0 Mock Test 3 Reading & Mock Test 2 Writing:** Bổ sung dựng giao diện, bắt sự kiện và chấm điểm cho 2 dạng `checkbox` (Choose TWO) và `wordbank` trong `renderMockReading()`; vá lỗi `.trim()` trên mảng ở thanh điều hướng câu; sửa lỗi `type: 'mixed'` làm crash Chart.js và hiển thị đầy đủ bảng số liệu cho đề Mixed Chart (`wt1-11`).
- **Vá P1 Mock Writing Task 2, AI Reading & Guided Highlight:** Cập nhật 3 cặp đề Writing Task 1 & Task 2 riêng biệt, hợp lệ cho cả 3 Mock Test (`wt1-1/w2`, `wt1-11/w6`, `wt1-12/w12`); sửa lỗi ánh xạ `evidenceId` trong bộ tạo bài đọc AI; nâng cấp `highlightEvidenceV48` hỗ trợ tô sáng câu dẫn chứng xuyên qua thẻ `<span>` ở Guided Mode.
- **Vá P2 Giao diện & Nội dung:** Thêm tương phản Dark Mode cho `.evidence-highlight`; sửa vỡ lưới 2 cột khi đổi tỷ lệ 60/40–40/60 trên iPad; gỡ 7 đáp án bị lộ trong `VOCAB_FILL_DRILLS` (`vf26`–`vf35`), xóa 5 Collocation trùng lặp trong `VOCAB_DATA` (còn 281 cụm chuẩn), và đồng bộ 7 `evidenceQuote` khớp nguyên văn đoạn văn.
- **Đồng bộ P3:** Cập nhật thống nhất số liệu trên toàn bộ UI, `manifest.json`, `README.md`, dọn mã DOM thừa và nâng bộ đệm `sw.js` lên `ielts-mastery-v55`.

### Bản nâng cấp v64 (Writing/Speaking +1.0 Band & Checklist Offline, Onboarding 3 bước, SRS Sổ lỗi & Ngữ pháp)
- **Nâng cấp phản hồi Writing & Speaking (Offline + AI):**
  - *Chế độ Offline:* Bổ sung **Checklist tự chấm theo 4 tiêu chí IELTS** (TA/TR, CC, LR, GRA cho cả Task 1 & Task 2; FC, LR, GRA, PR cho Speaking) kèm **ví dụ đối chiếu trực tiếp Band 5.5 → 6.5 → 7.5** để người học tự soi bài thay vì chỉ xem điểm ước lượng, và nút lưu thẳng tiêu chí chưa đạt vào Sổ lỗi SRS.
  - *Chế độ AI:* Thêm tùy chọn **Nâng cấp theo nấc `+1.0 Band` (vừa sức, dễ thấm)** song song với mức chuẩn Band 8.5+ cho cả Writing và Speaking.
- **Khóa luồng bắt đầu (Onboarding 3 bước + Gọn giao diện theo trình độ):**
  - Người mới vào lần đầu (hoặc bấm *Thiết lập lộ trình* trên Dashboard) đi qua đúng 3 bước: *1) Làm bài Test đầu vào 24 câu (hoặc chọn nhanh Band) → 2) Tự động chọn Chặng lộ trình & bật Gọn giao diện ẩn bớt phòng nâng cao cho `<5.5` → 3) Đưa thẳng vào màn hình "3 Nhiệm vụ hôm nay"*.
- **Mở rộng SRS (SM-2) sang Sổ lỗi sai & Ngữ pháp:**
  - Áp dụng thuật toán lặp lại ngắt quãng theo chu kỳ **1 ngày → 3 ngày → 7 ngày → 14 ngày → 30 ngày** cho toàn bộ lỗi Ngữ pháp, Reading, Listening, Writing và Speaking trong Sổ lỗi; bổ sung giao diện **Flashcard Active-Recall ôn lỗi đến hạn hôm nay**, bộ lọc theo kỹ năng, biểu mẫu tự thêm lỗi mới và huy hiệu nhắc lịch ôn ngay trên Dashboard.

### Bản nâng cấp v65.0 (Từ vựng Toàn diện: Core 800 Câu chuẩn, Cầu nối B1–B2 & AWL 1.500+ họ từ, Word Family & Register 8.0+)
- **Viết lại 100% câu ví dụ cho `CORE_800_WORDS_V58` (800/800 từ):** Xóa bỏ hoàn toàn các câu mẫu lặp rập khuôn; thay bằng 800 câu giao tiếp/học thuật ngắn tự nhiên, bôi đậm cụm từ đi kèm (collocation), kèm bản dịch tiếng Việt (`exVi`) và nút **🔊 Nghe câu**.
- **Kho từ vựng Cầu nối B1–B2 & Academic Word List (`data-vocab-v65.js`):** Bổ sung **638 từ gốc (~1.507 hình thái họ từ Word Family)** chia theo **16 chủ đề IELTS cốt lõi**, phân tầng rõ `B1 / B2 / AWL / C1`, lọc theo sắc thái (`Formal Writing / Natural Speaking / Trung tính / Tránh lạm dụng`), Quiz nhanh 10 câu và nút `+ SRS` liên thông trực tiếp với Flashcards SM-2.
- **Phòng luyện Word Family, Nominalization & Sắc thái Band 8.0+:** Gồm 3 phòng bài tập thực hành: **45 bài Chuyển đổi Từ loại (`N ↔ V ↔ Adj ↔ Adv`)**, **20 bài Nâng cấp câu bằng Danh từ hóa (Nominalization 6.0 → 8.0+)** và **20 tình huống Sắc thái & Tránh lạm dụng (Register Precision 7.5 → 8.5+)**; đồng thời bổ sung bộ lọc `⚠️ Tránh lạm dụng (8.0+)` và khung cảnh báo sắc thái ngay trên Flashcards SRS.
- **Tối ưu hiệu năng & Offline PWA:** Tách toàn bộ kho dữ liệu v65.0 ra tệp mô-đun `data-vocab-v65.js` (~400 KB) và đăng ký vào bộ đệm ngoại tuyến `sw.js` (`ielts-mastery-v65.0`).

### Bản nâng cấp v66.0 (Bộ Pre-IELTS Mất gốc 0 → 4.5 & Test Đầu vào Đa tầng)
- **Test Đầu vào Đa tầng (Adaptive 2 tầng):** Thêm **Tầng 1 (15 câu A0–A2)** gồm 3 câu Nghe âm/chép chính tả, 4 câu Ngữ pháp câu đơn, 3 câu Từ vựng Core 800, 3 câu Đọc hiểu đoạn 105 từ, 1 bài Viết ngắn 25–40 từ và 1 bài Nói 20 giây. Tự động dừng sớm để tránh khoanh bừa: `<50%` → Chặng 0A (0 → 3.0), `50–79%` → Chặng 0B (3.0 → 4.5), `≥80%` → mở khóa Tầng 2 (`DIAGNOSTIC_QUESTIONS` 24 câu Band 5.5–8.0).
- **Mở rộng Ngữ pháp Chặng 0 lên 12 chuyên đề (35 chuyên đề • 320 bài tập toàn app):** Bổ sung 8 chuyên đề sinh tồn (`g0e–g0l`, 64 câu MCQ/Fill/Fix có giải thích): *To be vs Động từ thường, Phủ định & Câu hỏi Do/Does/Did, Danh từ đếm được & Lượng từ, Giới từ in/on/at, Đại từ & Sở hữu, So sánh hơn/nhất, Động từ khuyết thiếu, Mệnh đề Thời gian & Điều kiện*.
- **Phòng luyện Pre-IELTS 0 → 4.5 tích hợp:** **60 bài Nghe–Chép chính tả vi mô (Micro-Dictation)** chia 3 bậc có chấm diff từng từ + lưu Sổ lỗi SM-2; **24 bài Xây câu & Viết đoạn 5 câu** (12 bài ghép câu 0A + 12 bài viết đoạn 0B kèm bài mẫu); **IPA 2.0 (6 cụm lỗi người Việt)** có hướng dẫn khẩu hình & ghi âm; **Lộ trình 12 tuần chia Chặng 0A/0B** kèm **2 Cổng kiểm định qua chặng (Mastery Gates)**.
- **Đóng gói mô-đun & Offline PWA:** Tách dữ liệu ra `data-pre-ielts-v66.js` + giao diện `pre-ielts-v66-ui.js` và đăng ký vào `sw.js` (`ielts-mastery-v66.0`).

### Bản nâng cấp v67.1 (Vòng lặp Sửa bài Writing Hybrid AI + Offline, Gợi ý tăng dần & Đối chiếu Draft 1 → Draft 2)
- **Kiến trúc Hybrid AI Examiner + Offline thông minh (`writing-revision-v67.js`):** Khi có API Key (Gemini/OpenAI), bấm **Khóa Draft 1 & Chấm AI** để chấm 4 tiêu chí (`TA/TR, CC, LR, GRA`) và trích 4 lỗi đích danh trong chính bài viết; khi chưa có Key, dùng bộ quét Offline minh bạch trần 6.5.
- **Gợi ý tăng dần (Progressive Scaffolding):** Mặc định ẩn đáp án sửa chuẩn sau nút `👁 Xem gợi ý sửa`, chỉ hiện nhãn tiêu chí + cụm sai + lý do trừ điểm để ép học viên tự động não sửa trước.
- **Chống sửa đối phó (Anti-Gaming Gate):** Chỉ mở khóa nút Nộp Draft 2 khi học viên vừa xử lý ≥3 lỗi vừa có mức thay đổi thực chất ≥10% (hoặc ≥15 từ).
- **AI Đối chiếu Draft 1 vs Draft 2:** Gửi đồng thời Draft 1 + danh sách lỗi + Draft 2 để AI kiểm chứng từng lỗi (`Đã sửa tốt / Sửa chưa tới / Chưa sửa`), cảnh báo lỗi mới phát sinh (regression), chấm lại Band Delta 4 tiêu chí, hiển thị Word-Level LCS Diff và đồng bộ thẳng vào Sổ lỗi SM-2.

### Bản nâng cấp toàn diện v68.0 (Hoàn tất trọn bộ 3 gói P0 – P1 – P2 từ Mất gốc lên IELTS 8.0+)
- **Gói P0 (Listening Authentic chuẩn thi thật):** Thay thế hoàn toàn các đề Listening sinh lặp khuôn ở Full Test 03 (Mock Test 3) và Full Test 04 bằng **8 section biên soạn tay độc lập (~5.048 từ, 80 câu hỏi)**, nhân vật – bối cảnh – bẫy distractor hoàn toàn khác biệt, độ dài ~600–750 từ/section.
- **Gói P1 (Bứt phá Band 7.0 → 8.5+):** Bổ sung **Mock Test 4 Full-Length** (3 bài Reading Academic mới `r24–r26` ~2.124 từ / 40 câu đủ dạng khó `YNNG`, `Matching Headings`, `Matching Features`, `Word Bank`, `Choose TWO`, `Matching Sentence Endings`), **8 chủ đề Speaking 3-Part mới (`s13–s20`, nâng tổng lên 20 bộ)**, **Giám khảo AI Đối thoại Đa lượt Part 3 (3 lượt hỏi vặn bám sát ý)**, **10 bài Shadowing nhấn nhịp Band 7.5–8.5**, **Active SRS Production Gate**, và **10 tình huống Writing Idea & Logic Lab Band 8.0+**.
- **Gói P2 (Phân tích lỗi hệ thống & Kiến trúc mô-đun):** Thêm **Bản đồ nhiệt lỗi hệ thống & Đơn thuốc vá lỗ hổng tự động**, tách sạch toàn bộ nâng cấp thành 6 tệp mô-đun độc lập đăng ký trong `sw.js` (`ielts-mastery-v68.0`).
