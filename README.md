# Vietnamese Tech Report Skills

Bộ skill nghiên cứu, lập dàn bài và viết báo cáo kỹ thuật tiếng Việt cho sinh viên và kỹ sư ngành **Công nghệ thông tin (CNTT)** và **An toàn thông tin (ATTT)**: bóc bài toán từ trang trắng và research không bịa thông tin, dựng dàn bài chuẩn không chia vụn, chứng thực số liệu qua công cụ thật, chuẩn hóa văn phong khách quan, vẽ sơ đồ HTML/SVG ra PNG (không dùng Mermaid) và đóng gói tệp Word (`.docx`) sạch đẹp.

## 1. Cài đặt nhanh

Chạy bằng `npx skills` (hỗ trợ Antigravity, Claude Code, Cursor, Codex...):

- **Cài dùng chung cho toàn máy (thêm `-g`):**

```bash
npx skills add thanhnd2k5/vietnamese-report-skills -g
```

- **Chỉ cài vào một thư mục dự án (bỏ `-g`):**

```bash
cd <thu-muc-du-an>
npx skills add thanhnd2k5/vietnamese-report-skills
```

- **Chỉ cài skill viết và sửa văn phong** (nếu không cần tự động xuất Word):

```bash
npx skills add thanhnd2k5/vietnamese-report-skills --skill vietnamese-tech-report-writing -g
```

- **Chỉ cài skill research, lập dàn bài và chứng thực báo cáo:**

```bash
npx skills add thanhnd2k5/vietnamese-report-skills --skill vietnamese-tech-research-report -g
```

*(Tùy chọn: thêm `-a antigravity` hoặc `-a claude-code` để chỉ cài cho một công cụ; thêm `--copy` nếu muốn chép tệp trực tiếp thay vì symlink; hoặc `git clone` rồi copy thủ công các thư mục trong `skills/` vào `.agents/skills/` hay `.claude/skills/`.)*

## 2. Cách sử dụng với AI Agent

Sau khi cài xong, bạn không cần nhớ đường dẫn script — chỉ cần nhắn trực tiếp cho AI theo đúng nhu cầu:

- **Đi từ tên đề tài trống trơn tới dàn bài chuẩn:** *"Dùng skill `vietnamese-tech-research-report` ở chế độ Đầy đủ để phân tích đề tài này, liệt kê điểm mở, research nguồn chuẩn và lập `OUTLINE.md` cho báo cáo."*
- **Chỉ viết hoặc biên tập chữ:** *"Viết lại mục này theo skill `vietnamese-tech-report-writing`, bỏ văn phong AI và lỗi dịch máy."*
- **Làm báo cáo hoàn chỉnh và xuất Word:** *"Dùng bộ skill viết báo cáo (`vietnamese-tech-research-report`, `vietnamese-tech-report-writing`, `vietnamese-report-docx`) để research, lập dàn bài theo yêu cầu môn học này, tạo khung vào thư mục `bao-cao/` (tên thư mục tùy bạn chọn) và xuất file `.docx`."*

Cấu trúc chương mục **không cố định** (báo cáo lab ATTT, tiểu luận, nghiên cứu ML, đồ án phân tích thiết kế hay khóa luận đều chia tệp `00-bia.md`, `01-*.md`, `02-*.md`... theo đúng mẫu giảng viên yêu cầu hoặc nhánh đề tài phù hợp).

## 3. Ba skill trong repository

| Skill | Phạm vi phụ trách | Điểm chính |
| --- | --- | --- |
| `vietnamese-tech-research-report` | Suy luận từ trang trắng, research & kiểm chứng | Phân tích 4 trục & chốt điểm mở (*Zero-to-Spec*), research nguồn thật (*Không công bố* khi thiếu dữ liệu), lập dàn bài chống chia vụn và cấm tiêu đề câu hỏi (3 nhánh CNTT / ATTT / Nghiên cứu–ML, 2 chế độ Gọn / Đầy đủ), bộ 3 `Công cụ – Điều kiện – Bằng chứng` + ảnh chụp công cụ, phản biện nội bộ trong chat (cấm ghi vào báo cáo) |
| `vietnamese-tech-report-writing` | Văn phong & biên tập nội dung | Giọng khách quan (bỏ *tôi, chúng tôi, em, mình*), lọc dấu hiệu văn AI (`anti-ai-patterns-vi.md`), khử dịch máy, giữ nguyên mã chuyên ngành (`FR`, `BR`, `ADR`, `TC`, `CVE`, `CWE`, `CVSS`, `OWASP`), tiêu đề *Sentence case*, chú thích bảng đặt **phía trên** bảng |
| `vietnamese-report-docx` | Cấu trúc báo cáo, vẽ sơ đồ & xuất `.docx` | Khởi tạo khung Markdown linh hoạt + `cover.json` (mặc định có sẵn logo trường PTIT và khung bìa), vẽ sơ đồ SVG→PNG `@2x` thay cho Mermaid (`activity_svg.mjs`, `erd_svg.mjs`, `svg_helpers.mjs`), xuất Word chuẩn A4 `Times New Roman` `12 pt`, bảng `TableGrid` đen–trắng nền trơn (không tô màu header), **Header/Footer sạch không kẻ vạch chia** |

## 4. Chạy thủ công bằng dòng lệnh (tùy chọn)

Nếu muốn tự chạy ngoài giao diện chat, trong thư mục dự án chạy lần lượt:

1. Khởi tạo khung báo cáo vào thư mục bất kỳ (ví dụ `.\report` hoặc `.\bao-cao`):

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File "<duong-dan-skill>\scripts\init_report.ps1" -TargetDir ".\bao-cao"
```

2. Mở `cover.json` trong thư mục vừa tạo để điền thông tin môn học, đề tài, giảng viên, thành viên (đặt `"group": ""` nếu làm cá nhân; muốn thêm logo khoa thứ hai thì đặt ảnh vào `assets/` và điền tên tệp vào `"facultyLogo"`).
3. Nếu cần vẽ sơ đồ PNG từ HTML/SVG, chép `diagrams_spec.example.mjs` thành `diagrams_spec.mjs`, chỉnh nội dung rồi chạy:

```powershell
node .\bao-cao\scripts\render_diagrams.mjs
```

4. Viết các tệp `00-bia.md`, `01-*.md`... (giữ chú thích `*Bảng X.Y. ...*` ở **phía trên** bảng), rồi chạy xuất Word:

```powershell
cd .\bao-cao
.\build.ps1
```

Tệp Word đầu ra nằm tại `build\bao-cao.docx` (hoặc dùng `bash ./build.sh` trên Git Bash / Linux).

## 5. Yêu cầu môi trường (chỉ cần khi tự render ảnh & build Word)

- **Docker** với image `pandoc/core:3.8` (dùng trong `build.ps1` / `build.sh`).
- **PowerShell** (Windows) để chạy `polish_docx.ps1`.
- **Microsoft Word** *(tùy chọn trên Windows)* để tự động cập nhật số trang Mục lục qua `update_toc_word.ps1`.
- **Node.js (>= 18) + Chrome/Chromium/Edge** *(tùy chọn)* để chạy `render_diagrams.mjs` hoặc `capture_ui.mjs`.

## 6. Giấy phép

Mã nguồn, kịch bản và tài liệu trong kho lưu trữ này được phát hành theo giấy phép [MIT](./LICENSE).

*(Lưu ý: Biểu trưng [logo_ptit.png](./skills/vietnamese-report-docx/resources/report-template/assets/logo_ptit.png) thuộc quyền sở hữu của Học viện Công nghệ Bưu chính Viễn thông và chỉ được đính kèm để minh họa mẫu trang bìa; vui lòng thay bằng biểu trưng phù hợp khi sử dụng cho đơn vị khác.)*
