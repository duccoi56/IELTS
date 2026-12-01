# IELTS Mastery Studio v71.0 (Vite + TypeScript / ES Modules)

Kiến trúc hiện đại hóa P2 nâng cấp từ bản đơn khối 3,41 MB sang dự án **Vite + TypeScript + ES Modules** tải lười theo từng kỹ năng, tích hợp lưu trữ **IndexedDB + Đồng bộ Tài khoản** và vòng lặp **Active Output Loop** (từ vựng SRS yếu + Sổ lỗi tự động biến thành nhiệm vụ bắt buộc trong Writing & Speaking).

## Chạy và đóng gói nhanh
```bash
npm install
npm run dev        # Chạy môi trường phát triển Vite
npm run typecheck  # Kiểm tra kiểu TypeScript (tsc --noEmit)
npm run build      # Đóng gói bản sản xuất vào thư mục dist/
```

## Cấu trúc mô-đun chính
- `index.html` + `src/styles/app.css`: Vỏ giao diện nhẹ (~55 KB gzipped) cho thời gian tải ban đầu < 1,5 giây trên di động.
- `src/core/lazyLoader.ts` + `src/data/*.js`: Chia tách và nạp động (dynamic `import()`) dữ liệu theo đúng kỹ năng người học bấm chọn (`vocab`, `grammar`, `reading`, `listening`, `writing`, `speaking`, `mocktest`, `preielts`).
- `src/core/storageIdb.ts`: Lưu trữ đa bảng trên `IndexedDB` (`IeltsMasteryStudioDB`), tự động di trú dữ liệu từ `localStorage` cũ không mất mát, hỗ trợ hàng đợi đồng bộ Firebase Firestore theo dấu thời gian `updatedAt` và sao lưu/khôi phục JSON.
- `src/core/activeOutputLoop.ts`: Rút tự động từ yếu trong SRS và lỗi chưa vá trong Sổ lỗi thành nhiệm vụ bắt buộc khi viết Writing hoặc nói Speaking; kiểm tra trực tiếp theo thời gian thực và tự động thăng hạng SM-2 SRS / đánh dấu đã vá lỗi.
- `dist/`: Bản build tĩnh đã biên dịch sẵn, có thể đưa thẳng lên GitHub Pages, Netlify hoặc Vercel.
