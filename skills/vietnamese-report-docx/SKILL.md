---
name: vietnamese-report-docx
description: >-
  Guides end-to-end generation of Vietnamese IT and information security (ATTT)
  technical reports from Markdown chapters, crisp HTML/SVG PNG diagrams (no
  Mermaid), and Pandoc Word (.docx) post-processing. Use when scaffolding a
  `report/` directory, structuring PTIT-style survey/design/implementation/test
  chapters, rendering UML/ERD/architecture PNG diagrams, or exporting clean A4
  Times New Roman `.docx` reports without header/footer divider borders.
---

# Quy trình tạo báo cáo kỹ thuật và xuất Word chuẩn

Kỹ năng này hướng dẫn quy trình hoàn chỉnh để sinh một bộ báo cáo đồ án/bài tập lớn CNTT hoặc An toàn thông tin (ATTT) bằng tiếng Việt: từ khởi tạo bộ khung `report/`, lập dàn bài, vẽ sơ đồ HTML/SVG ra PNG, viết các chương Markdown đến đóng gói tệp Word (`.docx`) chuẩn trình bày học thuật Việt Nam.

Kết hợp kỹ năng này với `vietnamese-tech-report-writing`: `vietnamese-tech-report-writing` chuẩn hóa câu chữ và chống văn phong AI, còn `vietnamese-report-docx` phụ trách cấu trúc báo cáo, sinh sơ đồ và xuất `.docx`.

## 1. Quy trình 5 bước tạo báo cáo từ đầu

### Bước 1: Khởi tạo thư mục `report/`
Chạy tập lệnh khởi tạo để sao chép khung mẫu từ [resources/report-template/](./resources/report-template/) và các tập lệnh chạy từ [scripts/](./scripts/) vào dự án đích (không ghi đè chương `.md` hay `cover.json` đã có):

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File "<skill-dir>/scripts/init_report.ps1" -TargetDir "<project>/report"
```

### Bước 2: Cấu hình trang bìa trong `cover.json`
Mở `report/cover.json` và điền thông tin thật của môn học/nhóm thực hiện (`school`, `faculty`, `docType`, `courseTitleLines`, `topicTitle`, `lecturer`, `courseCode`, `group`, `members`, `locationYear`). Không sửa trực tiếp chuỗi thông tin cá nhân vào mã nguồn PowerShell.
- Nếu không dùng logo khoa/viện thứ hai, đặt `"facultyLogo": ""` để trang bìa tự căn giữa một logo chính (`logo_ptit.png`).
- Nếu đổi khoa/viện khác (ví dụ Khoa An toàn thông tin), thay tệp ảnh tương ứng trong `report/assets/` hoặc chỉ rõ tên tệp trong `facultyLogo`.

### Bước 3: Lập dàn bài và thiết kế sơ đồ PNG (không dùng Mermaid)
- Đọc [Cấu trúc chuẩn 4 phần báo cáo CNTT / ATTT](./references/report-structure.md) để chốt các mục, bảng biểu và danh sách hình vẽ trước khi viết dài.
- Không nhúng khối mã `mermaid` vào tệp Markdown báo cáo. Thiết kế sơ đồ bằng HTML/SVG qua `scripts/render_diagrams.mjs` (hỗ trợ sẵn `activity_svg.mjs` cho biểu đồ hoạt động UML và `erd_svg.mjs` cho sơ đồ thực thể liên kết ERD) để xuất ảnh PNG `@2x` vào `report/images/`.
- Nếu cần chụp ảnh giao diện hoặc minh chứng web tự động, dùng `scripts/capture_ui.mjs` kèm tệp cấu hình JSON riêng.

### Bước 4: Biên soạn các tệp Markdown theo quy chuẩn
Đọc [Quy chuẩn Markdown, sơ đồ và xuất Word](./references/diagram-and-word-rules.md) trước khi viết `00-bia.md`, `01-*.md`... Các điểm bắt buộc:
- Đặt chú thích bảng **phía trên** bảng (`*Bảng X.Y. Tên bảng*` ngay trước bảng).
- Đặt chú thích hình ngay trong alt text (`![Hình X.Y. Tên hình](images/ten-anh.png)`), không thêm dòng `*Hình X.Y.*` thứ hai bên dưới vì Pandoc tự sinh `ImageCaption` từ alt text.
- Dùng `<!--PTIT_COVER_PAGE-->`, `<!--PTIT_TOC_PLACEHOLDER-->`, `<!--PAGEBREAK-->` và `<!-- include: path/to/file.md -->` đúng vị trí.
- Không chèn đường kẻ ngang `---` giữa các mục trong nội dung chương (tránh Pandoc chuyển thành vạch ngang thừa trong Word).
- Rà soát toàn bộ câu chữ theo `vietnamese-tech-report-writing` (khách quan, không đại từ cá nhân, không gạch ngang dài `—`, không danh sách in đậm vụn, không dịch máy).

### Bước 5: Xuất file `.docx` và kiểm tra đầu ra
Chạy từ thư mục `report/` của dự án:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File ".\build.ps1"
```

(Hoặc `bash ./build.sh` trên môi trường Git Bash / Linux có Docker và Pandoc.)

Kiểm tra nhanh tệp `report/build/bao-cao.docx` sau khi build:
1. Trang bìa hiển thị đúng thông tin trong `cover.json`, không sót placeholder mẫu.
2. Mục lục đã cập nhật số trang; ngắt trang đúng đầu mỗi Phần/Chương lớn; không có trang trắng thừa ở cuối tài liệu.
3. **Header và Footer sạch:** không có đường kẻ ngang phân cách (`w:pBdr` hoặc `Shape`) ở đầu trang hay chân trang; phần nội dung chính chỉ đánh số trang gọn ở Footer.
4. Mọi chú thích bảng đều nằm **phía trên** và gắn liền với bảng tương ứng; không có hàng bảng bị cắt đôi qua trang; ảnh sơ đồ rõ nét và không bị cắt mép A4.

## 2. Yêu cầu môi trường build Word

- **Docker** với image `pandoc/core:3.8` (dùng trong `build.ps1` / `build.sh` để chuyển Markdown sang `.docx` chuẩn).
- **PowerShell** (Windows) để chạy `scripts/polish_docx.ps1` hậu xử lý XML OpenXML (bìa, bảng tự cân độ rộng, chống cắt trang, header/footer sạch).
- **Microsoft Word** (tùy chọn trên Windows): `scripts/update_toc_word.ps1` dùng COM Automation để cập nhật số trang cho Mục lục tự động; nếu máy không cài Word Desktop, bước này bỏ qua mà file `.docx` vẫn mở bình thường (Word sẽ hỏi cập nhật field khi mở lần đầu).
- **Node.js (>= 18) + Chrome/Chromium/Edge**: chỉ cần khi chạy `scripts/render_diagrams.mjs` hoặc `scripts/capture_ui.mjs` để xuất ảnh PNG mới.
