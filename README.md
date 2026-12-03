# Vietnamese Tech Report Skills

Bộ skill và bộ khung tạo báo cáo kỹ thuật tiếng Việt cho đồ án, bài tập lớn và khóa luận ngành **Công nghệ thông tin (CNTT)** và **An toàn thông tin (ATTT)**: từ viết nội dung Markdown chuẩn văn phong kỹ thuật, vẽ sơ đồ HTML/SVG ra PNG, đến đóng gói tệp Word (`.docx`) sạch đẹp.

## Thành phần trong repository

```text
skills/
├── vietnamese-tech-report-writing/   # Văn phong kỹ thuật tiếng Việt, chống văn AI, khử dịch máy
└── vietnamese-report-docx/           # Quy trình gen báo cáo, sơ đồ SVG->PNG và pipeline xuất Word (.docx)
```

### 1. `vietnamese-tech-report-writing`
- Chuẩn hóa giọng văn kỹ thuật khách quan (loại bỏ đại từ *tôi, chúng tôi, em, mình*).
- Loại bỏ các dấu hiệu văn AI (`anti-ai-patterns-vi.md`) và lỗi dịch máy (*"một cách..."*, *"việc..."* thừa, bị động *"được/bị ... bởi"*, chêm tiếng Anh thừa).
- Quy chuẩn đồ án Việt Nam: tiêu đề tiểu mục viết *Sentence case*, chú thích bảng đặt **phía trên** bảng (`*Bảng X.Y. ...*`), chú thích hình đặt **phía dưới** hình, giữ nguyên mã chuyên ngành (`FR`, `BR`, `ADR`, `TC`, `CVE`, `CWE`, `CVSS`).

### 2. `vietnamese-report-docx`
- Bộ khung khởi tạo nhanh thư mục `report/` (`scripts/init_report.ps1`) kèm `cover.json` cấu hình trang bìa (tên trường, khoa/viện, học phần, đề tài, giảng viên hướng dẫn, nhóm, danh sách sinh viên, tùy chọn logo/khung bìa).
- Bộ dựng sơ đồ trắng–đen học thuật bằng HTML/SVG xuất PNG `@2x` qua Chromium (`render_diagrams.mjs`, `activity_svg.mjs`, `erd_svg.mjs`, `svg_helpers.mjs`, `capture_ui.mjs`), thay thế cho Mermaid.
- Pipeline xuất Word qua Pandoc (`pandoc/core:3.8` trong Docker) + Lua filters (`fit-images.lua`, `ptit-layout.lua`) + hậu xử lý OpenXML (`polish_docx.ps1`) + cập nhật Mục lục (`update_toc_word.ps1`):
  - Khổ A4, font `Times New Roman`, căn bảng tự động theo nội dung, chống xé hàng qua trang (`cantSplit`), lặp dòng tiêu đề (`tblHeader`).
  - Chú thích bảng **phía trên** bảng luôn gắn `keepNext` với bảng bên dưới.
  - **Header/Footer sạch:** không chèn viền ngang `w:pBdr` hay đường kẻ chia ở đầu/chân trang.

## Cài đặt nhanh qua Skills CLI

Cài đặt global cả hai skill cho Antigravity, Claude Code, Cursor, Codex...:

```bash
npx skills add thanhnd2k5/vietnamese-report-skills -g
```

Hoặc chỉ cài riêng phần viết văn phong (nếu không cần xuất Word):

```bash
npx skills add thanhnd2k5/vietnamese-report-skills@vietnamese-tech-report-writing -g
```

Hoặc sao chép trực tiếp hai thư mục trong `skills/` vào `.agents/skills/` (Antigravity) hay `.claude/skills/` (Claude Code) của dự án.

## Khởi tạo và xuất báo cáo trong một dự án mới

1. Khởi tạo thư mục `report/` từ template:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File "<path-to-skill>\scripts\init_report.ps1" -TargetDir ".\report"
```

2. Sửa `report\cover.json` theo thông tin môn học/nhóm thực hiện (hoặc đặt `"facultyLogo": ""` nếu chỉ dùng một logo).
3. Nếu cần vẽ sơ đồ PNG từ HTML/SVG, sao chép `diagrams_spec.example.mjs` thành `diagrams_spec.mjs`, định nghĩa sơ đồ và chạy:

```powershell
node .\report\scripts\render_diagrams.mjs
```

4. Biên soạn các tệp nội dung đánh số (`00-bia.md`, `01-noi-dung.md`, `02-*.md`...) theo cấu trúc môn học của bạn rồi xuất Word:

```powershell
cd report
.\build.ps1
```

Tệp kết quả nằm tại `report\build\bao-cao.docx`.

## Yêu cầu môi trường (chỉ cần khi dựng ảnh & xuất Word)

- **Docker** (dùng image `pandoc/core:3.8` trong `build.ps1` / `build.sh`).
- **PowerShell** (Windows) để chạy `polish_docx.ps1`.
- **Microsoft Word** (tùy chọn trên Windows) để tự động cập nhật số trang Mục lục qua `update_toc_word.ps1`.
- **Node.js (>= 18) + Chrome/Chromium/Edge** (tùy chọn) để chạy `render_diagrams.mjs` / `capture_ui.mjs`.
