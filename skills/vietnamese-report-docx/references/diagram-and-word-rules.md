# Quy chuẩn Markdown, vẽ sơ đồ và xuất Word sạch

Tài liệu này liệt kê các quy tắc kỹ thuật khi soạn thảo `.md` và viết kịch bản dựng `.docx` để tránh các lỗi trình bày phổ biến của AI khi xuất Microsoft Word.

## 1. Quy ước đánh dấu trong Markdown

| Cú pháp / Quy ước | Cách dùng đúng | Lưu ý khi Pandoc xử lý |
| --- | --- | --- |
| `<!--PTIT_COVER_PAGE-->` | Đặt trên một dòng riêng ở đầu `00-bia.md` | `ptit-layout.lua` đổi thành marker để `polish_docx.ps1` chèn trang bìa từ `cover.json` |
| `<!--PTIT_TOC_PLACEHOLDER-->` | Đặt trên một dòng riêng ở vị trí muốn chèn Mục lục | `polish_docx.ps1` thay bằng trường `TOC \o "1-3"` của Word |
| `<!--PAGEBREAK-->` | Đặt trên một dòng riêng tại điểm cần sang trang | `fit-images.lua` đổi thành `<w:br w:type="page"/>` trong Word và ẩn khi xem trên GitHub |
| `<!-- include: generated/csdl.md -->` | Đặt trên một dòng riêng để nhúng tệp Markdown sinh tự động | `build.ps1` / `build.sh` gộp nội dung tệp đó trước khi gọi Pandoc |
| Chú thích bảng (**phía trên**) | Đặt `*Bảng X.Y. Tên bảng*` ở dòng ngay trước bảng Markdown (cách 1 dòng trống phía trên bảng nếu cần, không đặt thêm chữ khác chen giữa) | `ptit-layout.lua` gắn style `Table Caption`, `polish_docx.ps1` gắn `keepNext` để tiêu đề bảng luôn đi cùng bảng ở bên dưới |
| Chú thích hình (**phía dưới**) | Viết `![Hình X.Y. Tên hình](images/ten-anh.png)` đứng thành một đoạn riêng | Pandoc tự tạo đoạn `ImageCaption` nằm dưới ảnh từ phần alt text. Không viết thêm dòng `*Hình X.Y.*` thứ hai bên dưới ảnh |

## 2. Các lỗi trình bày Word cần chặn ngay từ đầu

### 2.1. Tuyệt đối không tạo gạch chia ở Header và Footer
Khi sinh `.docx` bằng code hoặc AI, mô hình rất hay tự thêm đường viền dưới cho Header (`<w:pBdr><w:bottom .../></w:pBdr>`) hoặc đường viền trên cho Footer (`<w:pBdr><w:top .../></w:pBdr>`), hoặc gắn viền vào style `Header`/`Footer` trong `styles.xml`. Người dùng Word thông thường bấm `Delete` trong Header/Footer không xóa được đường kẻ này.

**Quy chuẩn bắt buộc cho script xuất Word:**
- Header các trang nội dung dùng XML trống hoàn toàn (`<w:hdr><w:p><w:pPr><w:pStyle w:val="Header"/></w:pPr></w:p></w:hdr>`), không `w:pBdr`, không `Shape`/`Horizontal Line`.
- Footer chỉ chứa trường số trang (`PAGE`), căn giữa, không `w:pBdr` phía trên.
- Trong `styles.xml`, không gán `w:pBdr` cho style `Header` hoặc `Footer`.

### 2.2. Không dùng `---` làm đường chia mục trong Markdown
Trong Markdown chuẩn Pandoc, một dòng chỉ gồm `---` (ngăn cách đoạn văn) được chuyển thành đường kẻ ngang (`Horizontal Rule`) trong Word. Trong báo cáo kỹ thuật, **không đặt `---` giữa các phần hoặc chương**; dùng tiêu đề cấp mục và `<!--PAGEBREAK-->` (hoặc `pageBreakBefore` trên `Heading1`) để phân tách rõ ràng.

### 2.3. Bảng dùng `TableGrid` đen–trắng nền trơn, chống vỡ hàng và trôi tiêu đề
- Dùng style `TableGrid` (`Table Grid` mặc định của Word) với viền đơn đen `#000000`, nền trắng, hàng tiêu đề chữ đen in đậm — **không tự ý tô màu nền header (xanh, xám) hay kẻ sọc xen kẽ** trừ khi mẫu biểu quy định riêng.
- Mọi hàng bảng gắn `<w:cantSplit/>` để một hàng không bị xé đôi sang trang sau.
- Hàng tiêu đề đầu tiên (`ri = 0`) gắn `<w:tblHeader/>` (tự lặp lại khi bảng dài sang trang mới) và `<w:keepNext/>`.
- Chú thích bảng đặt **phía trên** bảng luôn giữ `<w:keepNext/>` để không bị kẹt đơn độc ở cuối trang trong khi bảng nhảy sang trang kế tiếp.
- Nếu cuối tài liệu kết thúc ngay bằng một bảng (trước `<w:sectPr>`), chèn một đoạn trống cỡ `1pt` (`line="20" lineRule="exact"`, `sz="2"`) để Word không tự sinh thêm một trang trắng thừa ở cuối báo cáo.

### 2.4. Tự co kích thước hình ảnh theo vùng in A4
- `fit-images.lua` tự đặt chiều cao tối đa `21cm` cho ảnh dọc (`height > 1.3 * width`).
- `polish_docx.ps1` giới hạn kích thước hiển thị ảnh inline trong vùng in A4 (chiều rộng tối đa `5544000 EMU` ≈ `15,4 cm`, chiều cao tối đa `7200000 EMU` ≈ `20,0 cm`) và gắn `keepNext` để hình luôn đi cùng dòng chú thích bên dưới.

## 3. Quy tắc vẽ sơ đồ bằng HTML/SVG thay cho Mermaid

- Không đặt khối ` ```mermaid ` trong các tệp chương báo cáo (Pandoc không tự render Mermaid ra ảnh khi build `.docx` ngoại tuyến, và khối Mermaid dễ vỡ bố cục khi dài).
- Định nghĩa sơ đồ trong `diagrams_spec.mjs` bằng HTML/SVG (hoặc dùng các bộ dựng trắng–đen có sẵn trong `scripts/`):
  - `buildActivityDiagram(...)` trong `scripts/activity_svg.mjs` cho biểu đồ hoạt động UML.
  - `buildErdDiagram(...)` trong `scripts/erd_svg.mjs` cho sơ đồ thực thể liên kết ERD.
  - `svg_helpers.mjs` (`buildSvgDiagram`, `drawActor`, `drawUseCase`, `drawPackage`, `drawFlowRect`, `drawDiamond`, `drawNodeCard`, `drawCylinder`, `drawIcon`, `polyline`, `drawEdgeLabel`) cho sơ đồ Use Case, lưu đồ, cây quyết định, phân rã chức năng hoặc sơ đồ kiến trúc/mạng. Dùng sẵn lớp `.halo` (`paint-order: stroke; stroke: #FFFFFF`) trên chữ nhãn đè lên đường nối để giữ nét rõ mà không che đứt dây.
  - Với sơ đồ bố cục bằng HTML/CSS Grid hoặc Flex nhiều hộp phức tạp, có thể dựng khối bằng HTML/CSS rồi dùng `<script>` đo `getBoundingClientRect()` trước khi vẽ đường `<path>` SVG nối chính xác vào cạnh từng hộp, giúp tránh lệch mũi tên khi đổi nội dung chữ.
- Chạy `node report/scripts/render_diagrams.mjs` để Chromium kết xuất ra tệp `.png` độ phân giải `@2x` vào `report/images/`.
- Quy ước màu sơ đồ học thuật: **ưu tiên nền trắng thuần `#ffffff`, nét đen `#000000`, biểu diễn rõ khối dữ liệu (hình trụ `drawCylinder` cho CSDL/lưu trữ) và phân tầng bằng khung viền đứt nét mảnh kèm nhãn `.halo` không nền xám**. Tuyệt đối tránh lạm dụng nhiều hộp hoặc khung nền xám lồng nhau (*"hộp xám trong hộp xám"*) khiến sơ đồ rối và khó đọc khi in đen trắng.
- **Dùng biểu tượng đơn sắc đúng chỗ (`drawIcon` / `drawNodeCard`):**
  - Với sơ đồ **HLD, triển khai hạ tầng (Topology), sơ đồ mạng/ATTT hoặc tổng quan hệ thống**, nên dùng `drawNodeCard` kèm bộ icon nét mảnh đơn sắc có sẵn trong `svg_helpers.mjs` (`browser`, `user`, `gateway`, `api`, `transfer`, `worker`, `storage`, `database`, `shield`, `lock`, `file`, `cloud`) để phân biệt nhanh vai trò khối mà không phải viết nhiều chữ giải thích. Tuyệt đối **không trộn** icon 3D isometric, hình hoạt hình hay emoji nhiều màu chung với nét đơn sắc.
  - Với **ERD**, **Activity Diagram chuẩn UML** và **biểu đồ số liệu**, giữ nguyên ký pháp hình học chuẩn, không chèn icon trang trí.
- **Nguyên tắc 5 giây, không lặp lại nội dung Bảng và định mức chữ theo loại sơ đồ:**
  - Hình vẽ chỉ thể hiện *thành phần, ranh giới tầng và chiều luồng*; mọi danh sách chức năng chi tiết, tham số cấu hình (`YAML`, pragma, biến boolean), hàm SQL, tên struct nội bộ hay đường dẫn thư mục tạm đều đẩy ra bảng đặc tả hoặc văn bản (chỉ ERD dùng tên bảng/cột và biểu đồ số liệu dùng tên đối tượng đo). Một sơ đồ kiến trúc không nên vượt quá ~`15` khối hoạt động (nếu lớn hơn cần tách góc nhìn).

| Loại sơ đồ | Nội dung trong mỗi khối | Định mức chữ tối đa | Nhãn trên mũi tên |
|---|---|---|---|
| **HLD / Triển khai (Topology)** | Tên thành phần + vai trò/công nghệ | `1` tiêu đề + tối đa `1` dòng phụ (`3–6` từ), không liệt kê nhiều ý | `1–3` từ chỉ giao thức/luồng (`HTTPS`, `JSON`, `gRPC`, `SQL`, `WAL`) |
| **Tuần tự / Hoạt động (Sequence / Activity)** | Tên tác nhân (trái → phải); tên bước | `3–7` từ mỗi bước; gom nhánh bằng khung `alt`/`loop`; tối đa ~`15–20` bước | Động từ ngắn + số bước (`1. Mở phiên`) hoặc điều kiện (`Có`, `Không`) |
| **Khái niệm / Vòng đời / Đối chiếu** | Tiêu đề bước + 1 ý trọng tâm | `1` tiêu đề + tối đa `1` dòng ngắn (`≤ 8–10` từ), không ghép nhiều mệnh đề | Điều kiện rẽ nhánh ngắn (bỏ nhãn nếu luồng tự rõ) |
| **ERD** | Tên bảng + cột khóa/đại diện (`PK`, `FK`, `UNI`) | Không nhồi câu giải thích vào thân thực thể | Động từ quan hệ (`1–2` từ) + bản số (`1`, `N`, `0..1`) |

- **Cỡ chữ đọc tốt khi in A4 và kiểm tra trực quan PNG:** Để chữ trên giấy đạt tối thiểu `8–10 pt` khi co bề rộng ảnh về vùng in A4 (`15,4 cm`), dùng cỡ chữ SVG **`13–14px` cho tiêu đề khối** và **`≥ 12px` cho nhãn phụ/đường nối** trên khung rộng `~1000–1100px`, dùng ký hiệu chuẩn (`→`, `≤`) thay cho `->`, `<=`. Sau khi chạy `render_diagrams.mjs`, bắt buộc mở kiểm tra từng tệp `.png` để xác nhận đường nối không cắt ngang chữ hoặc đâm xuyên hộp, không có nhánh rẽ thiếu mũi tên đi vào, và các nhãn mũi tên đúng chiều ngữ nghĩa (ví dụ phân biệt mũi tên định tuyến truy vấn tới cụm CSDL với mũi tên đồng bộ giữa các nút CSDL).
