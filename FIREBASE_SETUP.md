# Hướng dẫn kích hoạt Đăng nhập & Lưu tiến độ Online bằng Firebase (Miễn phí 100%)

## Bước 1: Tạo dự án Firebase (2 phút)
1. Truy cập https://console.firebase.google.com/ và bấm **Create a project** (tắt Google Analytics cho gọn).
2. Vào **Authentication** -> **Get started** -> tab **Sign-in method** -> bật **Email/Password** -> bấm **Save**.
   *(Ứng dụng tự chuyển ngầm tên đăng nhập `ten_cua_ban` thành `ten_cua_ban@ielts-studio.local`, người học chỉ cần gõ Tên đăng nhập + Mật khẩu).*

## Bước 2: Tạo Firestore Database & Bảo mật dữ liệu
1. Vào **Firestore Database** -> **Create database** -> chọn khu vực gần Việt Nam (ví dụ `asia-southeast1` - Singapore) -> **Start in production mode**.
2. Chuyển sang tab **Rules** và dán đoạn quy tắc sau rồi bấm **Publish**:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## Bước 3: Lấy `firebaseConfig` & Dán vào ứng dụng
1. Vào **Project Settings** (biểu tượng bánh răng) -> kéo xuống **Your apps** -> bấm biểu tượng Web (`</>`) -> đặt tên app -> **Register app**.
2. Copy khối `const firebaseConfig = { ... };`.
3. Mở `index.html`, tìm `window.DEFAULT_FIREBASE_CONFIG` ở ngay phần đầu tệp (khoảng dòng 25), điền các giá trị từ `firebaseConfig` của bạn vào đó (hoặc dán trực tiếp trong mục Cài đặt Cloud ☁ trên giao diện ứng dụng), rồi chạy `node bump-cache.js` và đẩy lên GitHub Pages.

## Bước 4 (Tùy chọn): Bật quyền xem tiến độ học viên trong Cổng Quản trị
1. Đăng nhập tài khoản Firebase Cloud của bạn (giáo viên/admin) trong biểu tượng **☁**.
2. Mở **Cổng Quản trị viên** (biểu tượng lá chắn) -> đăng nhập Quản trị -> tab **☁ Tiến độ Học viên (Firestore)** -> bấm **Sao chép UID**.
3. Cập nhật tab **Rules** trong Firestore Database (thay `YOUR_ADMIN_UID` bằng UID vừa sao chép) rồi bấm **Publish**:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read: if request.auth != null && (
        request.auth.uid == userId ||
        request.auth.uid == "YOUR_ADMIN_UID"
      );
      allow write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## Bước 5 (Bắt buộc nếu bạn tự host bản riêng): Thay cả cấu hình Firebase dự phòng
Ngoài `window.DEFAULT_FIREBASE_CONFIG` ở đầu `index.html`, mã runtime (gói `app-runtime.js` được nhúng trong khối `window.__INLINE_LEGACY_SCRIPTS__` của `index.html`) còn có **một cấu hình dự phòng viết cứng** `const DEFAULT_FIREBASE_CONFIG = { apiKey: ..., projectId: 'ielts-mastery-5e170', ... }`.
- Nếu bạn tạo dự án Firebase riêng, hãy tìm chuỗi `ielts-mastery-5e170` trong `index.html` và thay **mọi chỗ** bằng cấu hình của bạn. Nếu không, khi cấu hình chính trống, app sẽ âm thầm đồng bộ về dự án của tác giả gốc.
- Sau khi sửa, chạy `node bump-cache.js` để Service Worker tải bản mới.

## Lưu ý bảo mật (v79.0)
1. **API key web của Firebase không phải mật khẩu**, nhưng vẫn nên vào Google Cloud Console → *APIs & Services → Credentials* để giới hạn key theo **HTTP referrer** (chỉ tên miền GitHub Pages của bạn).
2. **Bật Firebase App Check** (reCAPTCHA v3 hoặc Enterprise) cho Firestore để chặn script lạ ghi dữ liệu bằng key của bạn.
3. **Giới hạn dữ liệu trong Rules**: ngoài điều kiện `request.auth.uid == userId`, nên chỉ cho phép đúng các trường app dùng (ví dụ `request.resource.data.keys().hasOnly([...])`) để một tài khoản không thể đẩy tài liệu rác rất lớn.
4. **Khóa AI mặc định (ENCRYPTED_AI_VAULT)**: bản gốc có kèm một API key Gemini được mã hóa và mở bằng "mật khẩu Thành viên". Mật khẩu này nằm trong trình duyệt nên **không phải bảo mật thật**: ai có mật khẩu (hoặc đọc mã nguồn) đều dùng được key, và key sau khi giải mã được lưu dạng chữ thường trong `localStorage`. Nếu bạn phát hành bản riêng: giới hạn key theo HTTP referrer, chỉ bật *Generative Language API*, đặt hạn mức (quota) theo ngày và **đổi key định kỳ**. Cách an toàn nhất là để mỗi học viên tự tạo key Gemini miễn phí của mình (xem hướng dẫn trong Trung tâm Cài đặt AI).
5. **Cổng Quản trị** so khớp mật khẩu bằng mã băm SHA-256 ngay trên trình duyệt — chỉ là lớp che giao diện. Quyền xem dữ liệu học viên thật sự được bảo vệ bởi **Firestore Rules** (Bước 4).
6. **Chưa có chức năng khôi phục mật khẩu Cloud**: hãy dặn học viên ghi lại mật khẩu và định kỳ bấm *Sao lưu JSON* trong Cài đặt. Nếu học viên quên mật khẩu, quản trị viên có thể xóa tài khoản trong Firebase Console → Authentication rồi để học viên đăng ký lại và nhập file sao lưu.
