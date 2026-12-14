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
  - `svg_helpers.mjs` (`buildSvgDiagram`, `nodeBox`, `port`, `connect`, `connectBus`, `drawActor`, `drawUseCase`, `drawPackage`, `drawFlowRect`, `drawDiamond`, `drawGroupBox`, `drawIconCard`, `drawIconNode`, `drawCylinder`, `drawIcon`, `roundedPolyline`, `polyline`, `drawEdgeLabel`) cho sơ đồ Use Case, lưu đồ, cây quyết định, phân rã chức năng hoặc sơ đồ kiến trúc/mạng. Dùng sẵn lớp `.halo` (`paint-order: stroke; stroke: #FFFFFF`) trên chữ nhãn đè lên đường nối để giữ nét rõ mà không che đứt dây.
  - **Bắt buộc neo mũi tên theo hình học node (cấm gõ tọa độ số cứng rời rạc):** Khai báo kích thước/vị trí mỗi khối qua `nodeBox(x, y, w, h)` rồi nối dây bằng `connect(fromBox, toBox, ...)` hoặc `connectBus(sources, targets, busY, ...)` (và `port(box, side, ratio)` chia cổng đối xứng như `0.3`/`0.7` khi một cạnh có 2 dây). Không tự nhẩm số `x`/`y` rời rạc cho từng đầu mũi tên (rất dễ trượt ra ngoài mép hộp khi đổi kích thước thẻ), không ghép 2 đường `roundedPolyline` chồng nhau tại ngã ba chữ T (dùng `connectBus` để hai góc ngoài bo tròn đối xứng, các nhánh giữa gặp vuông góc đều nhau), tránh để đường ngang nhập vào trục thẳng tạo dấu `+` dễ nhầm giữa điểm nối và điểm cắt qua (tách đầu mũi tên riêng vào từng cạnh/cổng của đích; hai dây độc lập cắt thẳng vuông góc bình thường, không vẽ vòng nhảy cầu vống lên), đồng thời giữ quy ước mũi tên 1 chiều/2 chiều nhất quán giữa các sơ đồ cùng chủ đề (ví dụ HLD và HA Topology). Khi nhiều nguồn tầng trên (`≥ 2`) nối tới nhiều đích trung gian (`≥ 2`) (như nhiều dịch vụ đi qua cặp `DB Router`), tách thành 2 nhịp rõ qua một trục gom ở tâm (`bus gom → trục đứng ghi nhãn → bus rẽ đối xứng xuống dưới`) thay vì dồn tất cả vào chung một đường ngang sát mép khung nét đứt. Nhãn đường nối (`drawEdgeLabel`) đặt ở trung điểm đoạn thẳng trống dài nhất; riêng với ngã ba gom nhiều nhánh nguồn cùng giao thức về một trục đích chung (như `Transfer` + `Worker` → `Cụm Storage`), đặt nhãn ngay tại tâm ngã ba hoặc trên trục đứng chung ngay dưới ngã ba để thể hiện rõ mọi nhánh đều dùng giao thức đó.
  - Với sơ đồ bố cục bằng HTML/CSS Grid hoặc Flex nhiều hộp phức tạp, có thể dựng khối bằng HTML/CSS rồi dùng `<script>` đo `getBoundingClientRect()` trước khi vẽ đường `<path>` SVG nối chính xác vào cạnh từng hộp, giúp tránh lệch mũi tên khi đổi nội dung chữ.
- Chạy `node report/scripts/render_diagrams.mjs` để Chromium kết xuất ra tệp `.png` độ phân giải `@2x` vào `report/images/`.
- Quy ước màu sơ đồ học thuật: **ưu tiên nền trắng thuần `#ffffff`, nét đen/xám than `#000000`/`#111827`, phân tầng bằng khung viền đứt nét mảnh (`drawGroupBox`) kèm nhãn `.halo` không nền xám**. Tuyệt đối tránh lạm dụng nhiều hộp hoặc khung nền xám lồng nhau (*"hộp xám trong hộp xám"*) khiến sơ đồ rối và khó đọc khi in đen trắng.
- **Nhất quán một ngôn ngữ hình ảnh trong mỗi sơ đồ (không pha trộn nửa icon nửa hộp trơn):**
  - Với **sơ đồ kiến trúc/hạ tầng chuẩn** mà 100% nút là thành phần hệ thống tiêu chuẩn (`HLD`, `Topology`, `Mạng/ATTT` gồm Client, Load Balancer, Ingress, API/Service, Worker, DB, Storage, Firewall...), chọn **đúng một** trong ba phong cách thống nhất từ bộ icon Lucide (`ISC`) có sẵn trong `svg_helpers.mjs`:
    1. **Thẻ đồng nhất có ô icon nổi (`drawIconCard` + `roundedPolyline`, kiểu `Eraser` đơn sắc — khuyến nghị cho sơ đồ đông nút/cụm HA):** 100% thành phần (kể cả CSDL và Storage) dùng cùng kiểu thẻ bo tròn `rx=10` với ô icon âm bản đậm `#111827` + nét trắng; khung nét đứt chỉ làm ranh giới tầng.
    2. **Icon đứng độc lập (`drawIconNode` + `roundedPolyline`, kiểu `AWS/CNCF` đơn sắc — hợp sơ đồ ít nút `≤ 10`):** Bỏ hoàn toàn hộp chữ nhật quanh thành phần; mọi thành phần là icon Lucide cỡ lớn (`40–44px`) kèm tên/phụ đề phía dưới, hộp nét đứt chỉ làm ranh giới tầng.
    3. **Thuần hình học học thuật (`drawFlowRect` + `drawCylinder`, kiểu `IEEE/ACM`):** Không dùng icon; mọi dịch vụ dùng hộp chữ nhật sạch và chỉ CSDL/Storage dùng hình trụ cổ điển.
  - **Cấm pha trộn** trong cùng một hình (ví dụ: không để nút trên là icon trần còn nút giữa là hộp chữ nhật, không nhét icon nhỏ viền xám mờ vào hộp chữ nhật to hoặc chèn icon thừa vào bên trong hình trụ CSDL, không trộn icon 3D/emoji màu).
  - Với **sơ đồ nội dung custom, khái niệm trừu tượng, luồng xử lý và đặc tả dữ liệu** (Đặt vấn đề, `Sequence`, `Activity` UML, Cơ chế/Vòng đời, `ERD`, Biểu đồ số liệu): **bắt buộc dùng thuần hình học/ký pháp chuẩn, không gắn icon trang trí**.
- **Nguyên tắc 5 giây, không lặp lại nội dung Bảng và định mức chữ theo loại sơ đồ:**
  - Hình vẽ chỉ thể hiện *thành phần, ranh giới tầng và chiều luồng*; mọi danh sách chức năng chi tiết, tham số cấu hình (`YAML`, pragma, biến boolean), hàm SQL, tên struct nội bộ hay đường dẫn thư mục tạm đều đẩy ra bảng đặc tả hoặc văn bản (chỉ ERD dùng tên bảng/cột và biểu đồ số liệu dùng tên đối tượng đo). Một sơ đồ kiến trúc không nên vượt quá ~`15` khối hoạt động (nếu lớn hơn cần tách góc nhìn).

| Loại sơ đồ | Nội dung trong mỗi khối | Định mức chữ tối đa | Nhãn trên mũi tên |
|---|---|---|---|
| **HLD / Triển khai (Topology)** | Tên thành phần + vai trò/công nghệ | `1` tiêu đề + tối đa `1` dòng phụ (`3–6` từ), không liệt kê nhiều ý | `1–3` từ chỉ giao thức/luồng (`HTTPS`, `JSON`, `gRPC`, `SQL`, `WAL`) |
| **Tuần tự / Hoạt động (Sequence / Activity)** | Tên tác nhân (trái → phải); tên bước | `3–7` từ mỗi bước; gom nhánh bằng khung `alt`/`loop`; tối đa ~`15–20` bước | Động từ ngắn + số bước (`1. Mở phiên`) hoặc điều kiện (`Có`, `Không`) |
| **Khái niệm / Vòng đời / Đối chiếu** | Tiêu đề bước + 1 ý trọng tâm | `1` tiêu đề + tối đa `1` dòng ngắn (`≤ 8–10` từ), không ghép nhiều mệnh đề | Điều kiện rẽ nhánh ngắn (bỏ nhãn nếu luồng tự rõ) |
| **ERD** | Tên bảng + cột khóa/đại diện (`PK`, `FK`, `UNI`) | Không nhồi câu giải thích vào thân thực thể | Động từ quan hệ (`1–2` từ) + bản số (`1`, `N`, `0..1`) |

- **Cỡ chữ đọc tốt khi in A4 và kiểm tra trực quan PNG:** Để chữ trên giấy đạt tối thiểu `8–10 pt` khi co bề rộng ảnh về vùng in A4 (`15,4 cm`), dùng cỡ chữ SVG **`13–14px` cho tiêu đề khối** và **`≥ 12px` cho nhãn phụ/đường nối** trên khung rộng `~1000–1100px`, dùng ký hiệu chuẩn (`→`, `≤`) thay cho `->`, `<=`. Sau khi chạy `render_diagrams.mjs`, bắt buộc mở kiểm tra từng tệp `.png` để xác nhận đường nối không cắt ngang chữ hoặc đâm xuyên hộp, không có nhánh rẽ thiếu mũi tên đi vào, và các nhãn mũi tên đúng chiều ngữ nghĩa (ví dụ phân biệt mũi tên định tuyến truy vấn tới cụm CSDL với mũi tên đồng bộ giữa các nút CSDL).
