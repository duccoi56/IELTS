# Hướng dẫn tạo & gắn 47 file Audio thật cho IELTS Listening (v90.18)

Thư mục `tools/` chứa bộ công cụ giúp bạn tạo trọn bộ **47 file MP3 đa giọng (UK / AU / US)** từ **546 lượt thoại** có sẵn trong ứng dụng, sau đó nạp trực tiếp vào **Kho Audio** để nghe hoàn toàn Offline (IndexedDB) hoặc host trên Cloudflare R2 / GitHub Pages.

## 1. Thành phần đi kèm
- `audio-manifest.sample.json` (ở thư mục gốc): File mẫu ánh xạ đủ 47 ID (`l-full-s1`…`l-full6-s4` và `l0-sec1f`…`l-b1-10`).
- `tools/listening-scripts-47-v90.json`: Toàn bộ kịch bản 47 bài (546 lượt thoại) đã tự động gắn nhãn vai giọng (`female_uk`, `male_uk`, `female_au`, `male_au`, `female_us`, `male_us`).
- `tools/generate-listening-audio.py`: Script Python dùng **Edge-TTS** (miễn phí, giọng Neural chuẩn UK/AU/US) để ghép nhiều giọng nói tự nhiên trong cùng 1 bài.

## 2. Cách tạo MP3 hàng loạt trên máy tính

```bash
# Bước 1: Xem trước phân vai giọng đọc cho 47 bài (không cần cài thư viện)
python3 tools/generate-listening-audio.py --dry-run

# Bước 2: Cài edge-tts (khuyên cài thêm ffmpeg để có khoảng nghỉ 450ms tự nhiên giữa các lượt thoại)
pip install edge-tts

# Bước 3: Thử render trước 2 bài mẫu
python3 tools/generate-listening-audio.py --tracks l-full-s1,l0-sec1f --out ./audio

# Bước 4: Render đủ 47 bài
python3 tools/generate-listening-audio.py --out ./audio
```

## 3. Cách đưa Audio vào ứng dụng
- **Cách A — Lưu Offline ngay trên trình duyệt (Không cần server):**
  Mở tab **Listening → 📦 Kho Audio → 📂 Chọn nhiều file MP3/M4A**, quét chọn các file trong thư mục `./audio/`. Ứng dụng tự khớp tên file theo ID và lưu bền vững vào IndexedDB (không mất sau khi tải lại trang).
- **Cách B — Host trên GitHub Pages / Cloudflare R2:**
  Tải thư mục `audio/` lên hosting, mở **📦 Kho Audio**, dán đường dẫn (vd: `https://your-cdn.example/audio`) vào mục **Base URL** hoặc nạp file `audio/audio-manifest.json` vừa sinh ra.
