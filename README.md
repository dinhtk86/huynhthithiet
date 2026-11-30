# HUỲNH THỊ THIỆT — CỔNG HỌC TẬP & KHẢO THÍ TRẮC NGHIỆM EDTECH CHUẨN HÓA

> **Website giáo dục độc lập của Giảng viên Huỳnh Thị Thiệt**  
> Phục vụ sinh viên Khoa Quản trị - Kinh doanh, Trường Cao đẳng Kinh tế Thành phố Hồ Chí Minh.  
> Mã nguồn, cơ sở dữ liệu, bộ nhận diện thương hiệu hoàn toàn độc lập, tách biệt với mọi dự án khác.

---

## 1. TỔNG QUAN HỆ THỐNG & NHẬN DIỆN THƯƠNG HIỆU

Hệ thống được thiết kế theo phong cách EdTech hiện đại, ứng dụng hiệu ứng chiều sâu 3D, đổ bóng mềm và hiệu ứng ánh sáng tím học thuật tinh tế.

### 🎨 Bảng Màu Nhận Diện Tone Tím Hoàng Gia
- **Tím hoàng gia:** `#32105F` — Điểm nhấn học thuật uy nghiêm, nền chân trang (Footer), thanh tiêu đề quan trọng.
- **Tím chủ đạo:** `#6633A6` — Màu thương hiệu chính, nút tương tác, icon đại diện.
- **Tím sáng:** `#8B5CF6` — Điểm sáng gradient, trạng thái hover, particle 3D.
- **Tím pastel:** `#C4A7F5` — Đường viền chia tách, thanh cuộn, badge bổ trợ.
- **Tím nền (Canvas):** `#F1EAFE` — Nền trang dịu mắt, thẻ nổi, bề mặt glassmorphism.
- **Trắng tinh khiết:** `#FFFFFF` — Bề mặt nội dung, đảm bảo độ tương phản chữ >= 4.5:1.

---

## 2. CẤU TRÚC CHỨC NĂNG CHÍNH

### 🏠 1. Trang Chủ (Home)
- **Hero Banner 3D:** Khối tương tác ánh sáng tím Canvas, hạt node liên kết tri thức, slogan giáo dục hiện đại.
- **4 Thẻ Môn Học 3D Riêng Biệt:** Tích hợp biểu tượng isometric 3D chuyên biệt cho từng môn, thống kê số chương, số câu hỏi, nút "Vào học ngay" và "Luyện trắc nghiệm".
- **Thống Kê Khảo Thí:** 1.200 câu hỏi chuẩn hóa, 4 môn học, 19 chương, 4 mức độ nhận thức Bloom.
- **Cam Kết Sư Phạm & Bảo Mật:** Triết lý tôn trọng cá nhân hóa, không áp lực thi cử.

### 📚 2. Cổng Học Tập (Learning Hub)
- Danh mục chi tiết 4 môn học với mã học phần, số tín chỉ, mục tiêu chuẩn đầu ra kiến thức & kỹ năng.
- Liên kết học liệu gốc đồng bộ từ Google Drive.
- Lộ trình bài học theo từng chương bám sát khung giảng dạy chính quy.

### 🔍 3. Bốn Trang Môn Học Chi Tiết (Subject Hubs)
1. **Tâm lý học đại cương (MH-TLHDC - 010100120601):** 6 Chương · 300 câu hỏi
2. **Tâm lý học quản lý (MH-TLHQL - 0101000776):** 4 Chương · 300 câu hỏi
3. **Tâm lý khách hàng (MH-TLKH - MH12):** 5 Chương · 300 câu hỏi
4. **Đạo đức kinh doanh và văn hóa doanh nghiệp (MH-DDKD - MH27):** 4 Chương · 300 câu hỏi
- Tích hợp bộ duyệt câu hỏi học thuật: Cho phép xem câu hỏi, lật mở đáp án và đọc giải thích chi tiết có trích dẫn giáo trình.

### 🎯 4. Hệ Thống Luyện Trắc Nghiệm & Chấm Điểm
- **Tùy biến cấu hình đề:** Sinh viên tự chọn Môn học, Chương (tất cả hoặc từng chương), Số câu hỏi (10, 20, 30, 50), Thời gian (15p, 30p hoặc tự do), Mức độ nhận thức.
- **Giao diện làm bài chuyên nghiệp:** Đồng hồ đếm ngược, bảng ma trận câu hỏi (đã làm, chưa làm, đánh dấu xem lại), 4 đáp án A-B-C-D với kích thước chạm chuẩn >= 44x44px.
- **Phân tích kết quả tức thì:** Thang điểm 10, tỷ lệ phần trăm, phân bố năng lực theo 4 mức độ Bloom, bộ lọc xem "Chỉ câu sai" / "Chỉ câu đúng", lời giải thích cặn kẽ và trích dẫn học thuật.
- **Hiệu ứng chúc mừng:** Pháo hoa ăn mừng khi đạt điểm giỏi/xuất sắc.

### 🔒 5. Lịch Sử Cá Nhân (Bảo Mật Tuyệt Đối)
- **Quy tắc bảo mật:** TUYỆT ĐỐI không hiển thị danh sách sinh viên, không bảng vàng, không bảng xếp hạng ganh đua, không lộ điểm của người khác.
- Lưu trữ lịch sử rèn luyện an toàn trên thiết bị cá nhân (Local Storage / IndexedDB).

### 🛡️ 6. Trang Quản Trị Giảng Viên (Admin Portal)
- Đăng nhập bảo mật (Mật khẩu mặc định: `htt2026`).
- Quản lý ngân hàng câu hỏi: Tìm kiếm, lọc theo môn/chương/mức độ, xóa câu hỏi, xuất file JSON.
- **Phê duyệt AI (AI Draft Review & Approval):** Tạo câu hỏi nháp bằng AI theo đề cương; giảng viên có toàn quyền thẩm định, chỉnh sửa, duyệt xuất bản (Publish) hoặc loại bỏ (Reject) trước khi đưa vào ngân hàng chính thức!
- Quản lý tài nguyên liên kết Google Drive.

---

## 3. NGÂN HÀNG 1.200 CÂU HỎI HỌC THUẬT CHUẨN HÓA

| Môn Học | Mã Môn | Số Chương | Số Câu Hỏi | Tỷ Lệ Nhận Thức Bloom |
| :--- | :---: | :---: | :---: | :--- |
| **Tâm lý học đại cương** | 010100120601 | 6 Chương | **300 câu** | Nhận biết (76), Thông hiểu (76), Vận dụng (74), Vận dụng cao (74) |
| **Tâm lý học quản lý** | 0101000776 | 4 Chương | **300 câu** | Nhận biết (76), Thông hiểu (76), Vận dụng (74), Vận dụng cao (74) |
| **Tâm lý khách hàng** | MH12 | 5 Chương | **300 câu** | Nhận biết (76), Thông hiểu (76), Vận dụng (74), Vận dụng cao (74) |
| **Đạo đức kinh doanh & VHDN** | MH27 | 4 Chương | **300 câu** | Nhận biết (76), Thông hiểu (76), Vận dụng (74), Vận dụng cao (74) |
| **TỔNG CỘNG** | — | **19 Chương** | **1.200 CÂU** | **100% có giải thích & trích dẫn** |

---

## 4. CÔNG NGHỆ & HƯỚNG DẪN TRIỂN KHAI

### 🛠️ Công Nghệ Lựa Chọn
- **Frontend:** React 19, Vite, Tailwind CSS, Lucide React, Canvas Confetti.
- **Backend Serverless:** Cloudflare Pages Functions (`functions/api/`).
- **Database (Khi mở rộng):** Cloudflare D1 (Serverless SQLite) với file định nghĩa `schema.sql`.
- **Bảo mật:** API Key / Secret chỉ lưu trong biến môi trường backend (Cloudflare Pages Secrets), không đưa vào client frontend.

### 🚀 Hướng Dẫn Chạy Cục Bộ (Local Development)
```bash
# 1. Cài đặt dependencies (đã cài sẵn)
npm install

# 2. Chạy môi trường phát triển
npm run dev

# 3. Biên dịch bản sản xuất
npm run build

# 4. Kiểm thử toàn vẹn 1.200 câu hỏi
node scripts/test_integrity.js
```

### ☁️ Triển Khai Lên Cloudflare Pages
1. Đẩy mã nguồn lên repository GitHub mới (ví dụ: `https://github.com/<your-account>/huynhthithiet-edtech`).
2. Truy cập [Cloudflare Dashboard](https://dash.cloudflare.com/) -> **Compute (Workers & Pages)** -> **Create Application** -> **Pages** -> **Connect to Git**.
3. Cấu hình build:
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. (Tùy chọn khi bật D1 / AI live):
   - Tạo D1 database: `npx wrangler d1 create htt_edtech_db`
   - Khởi tạo bảng: `npx wrangler d1 execute htt_edtech_db --file=./schema.sql`
   - Thêm secret trong Cloudflare Pages Settings -> Environment variables: `GEMINI_API_KEY`.

---

## 5. THÔNG TIN QUẢN TRỊ DỰ ÁN
- **Chủ nhiệm học phần:** ThS. Huỳnh Thị Thiệt
- **Email quản lý dự án:** `dinhtk@kthcm.edu.vn` *(Sử dụng khi đã được cấp quyền quản lý theo quy định dự án)*
- **Bản quyền:** © 2026 Huỳnh Thị Thiệt. Mọi quyền được bảo lưu.
