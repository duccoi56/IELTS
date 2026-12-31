# Hướng dẫn triển khai Edge-TTS Proxy (Miễn phí trên Cloudflare Workers)

App **IELTS Mastery Studio** đã được tích hợp sẵn bộ định tuyến TTS 4 tầng (`assets/modules/tts-router-v92.js`):

1. **IndexedDB Cache** (`ielts_tts_cache_v92`, giới hạn LRU 40 MB / 600 clip) — phát ngay 0 ms, dùng hoàn toàn offline sau lần nghe đầu tiên.
2. **Edge-TTS Proxy** (giọng Microsoft Neural: `en-GB-SoniaNeural`, `en-GB-RyanNeural`, `en-US-JennyNeural`, `en-AU-NatashaNeural`...) — mặc định khi online và đã cấu hình URL, có **Circuit Breaker** tự chuyển sang Piper trong 0 ms nếu lỗi 2 lần liên tiếp.
3. **Piper TTS Offline (WASM Web Worker)** — tầng dự phòng neural chạy nền trên Web Worker không đơ UI, không cần Internet.
4. **System Web Speech API** — lưới an toàn cuối cùng.

> **Lưu ý:** Toàn bộ file MP3 offline trong `audio/` (Listening) luôn được phát trực tiếp từ file cục bộ như cũ và không đi qua TTS.

## Cách tạo Edge-TTS Proxy miễn phí (2 phút)

1. Đăng nhập [Cloudflare Workers](https://dash.cloudflare.com/) (gói Free: **100.000 lượt/ngày**).
2. Chọn **Workers & Pages → Create Worker**, đặt tên (ví dụ `ielts-edge-tts`), bấm **Deploy**.
3. Bấm **Edit code**, xóa toàn bộ mã mặc định, dán toàn bộ nội dung file `tools/edge-tts-worker.mjs` vào và bấm **Deploy**.
4. *(Khuyến nghị bảo mật)* Trong **Settings → Variables and Secrets**, thêm biến môi trường:
   - `ALLOWED_ORIGINS`: danh sách domain app của bạn, cách nhau bởi dấu phẩy (ví dụ `https://your-ielts-app.pages.dev,http://localhost:8080`). Nếu để trống, Worker cho phép `*` để dễ thử nghiệm.
5. Copy URL của Worker (ví dụ `https://ielts-edge-tts.<subdomain>.workers.dev/tts`).
6. Mở app IELTS Mastery Studio → bấm nút **Giọng đọc** ở góc dưới màn hình → dán URL vào ô **Edge-TTS Proxy URL** → bấm **Lưu** → bấm **▶ Thử giọng**.

## Edge Cache tự động
Worker sử dụng `caches.default` với khóa SHA-256 chuẩn hóa cho cả `GET` và `POST`, giúp cùng một từ vựng hoặc câu ví dụ trả về trong ~20 ms (`X-TTS-Cache: HIT`) mà không phải mở lại WebSocket tới Microsoft.
