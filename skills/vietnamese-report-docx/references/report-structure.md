# Cấu trúc chuẩn báo cáo phân tích, thiết kế và xây dựng hệ thống (CNTT & ATTT)

Khung dưới đây tổng hợp từ cấu trúc bốn phần của báo cáo Phân tích Thiết kế Phần mềm / Đồ án chuyên ngành CNTT, đồng thời ghi chú điểm điều chỉnh tự nhiên cho đề tài An toàn thông tin (ATTT). Có thể giữ cấu trúc 4 phần (`PHẦN I`–`PHẦN IV`) hoặc chuyển thành `CHƯƠNG 1`–`CHƯƠNG 4` tùy yêu cầu của giảng viên hướng dẫn.

## 1. Bố cục các tệp Markdown đầu vào

Tất cả tệp chương đặt tên có tiền tố hai chữ số (`00-`, `01-`, ...) để `build.ps1` / `build.sh` tự động ghép theo đúng thứ tự:

| Tệp | Vai trò | Nội dung chính |
| --- | --- | --- |
| `00-bia.md` | Bìa, phân công và danh mục | Marker `<!--PTIT_COVER_PAGE-->`, bảng phân công thành viên (tùy chọn), `<!--PTIT_TOC_PLACEHOLDER-->`, danh mục từ viết tắt, quy ước trạng thái/ký hiệu, lời mở đầu |
| `01-khao-sat.md` | Phần I. Khảo sát yêu cầu | Hiện trạng đơn vị/hệ thống, bài toán & điểm nghẽn, khảo sát giải pháp/tiêu chuẩn liên quan (~1 trang), kết luận & mục tiêu đề tài |
| `02-phan-tich-thiet-ke.md` | Phần II. Phân tích & thiết kế | Kiến trúc tổng quan (`HLD`), Use Case tổng quát, bảng danh sách chức năng/cơ chế, thiết kế chi tiết từng giao dịch/luồng xử lý kèm Activity Diagram, thiết kế CSDL & sơ đồ ERD |
| `03-xay-dung.md` | Phần III. Xây dựng hệ thống | Công nghệ/nền tảng sử dụng (Backend, DBMS, Web/Mobile, công cụ bảo mật/triển khai), mô tả giao diện hoặc thành phần thực thi kèm ảnh chụp thực tế |
| `04-kiem-thu.md` | Phần IV. Thử nghiệm & đánh giá | Kịch bản kiểm thử chức năng/chịu lỗi/bảo mật, mục đích, công cụ, môi trường, bảng tổng hợp kết quả kiểm thử và đo tải/hiệu năng, kết luận |

## 2. Chi tiết từng phần

### Tệp `00-bia.md`
1. Đặt `<!--PTIT_COVER_PAGE-->` trên dòng riêng đầu tệp (được `ptit-layout.lua` + `polish_docx.ps1` thay bằng trang bìa chuẩn từ `cover.json`).
2. Nếu có **Bảng phân công nhiệm vụ nhóm**: đặt tiêu đề `# BẢNG PHÂN CÔNG NHIỆM VỤ`, đoạn dẫn ngắn, bảng 3 cột (`Thành viên | Mã SV | Nhiệm vụ chuyên môn chính`), sau đó đặt `<!--PAGEBREAK-->`.
3. Đặt `<!--PTIT_TOC_PLACEHOLDER-->` trên dòng riêng, theo sau bởi `<!--PAGEBREAK-->`.
4. **Danh mục từ viết tắt** (và **Bảng quy ước mã trạng thái / ký hiệu** nếu có): trình bày dạng bảng, đặt chú thích `*Bảng 0.1. ...*` **phía trên** bảng.
5. **Lời mở đầu** (nếu cần), sau đó kết thúc hoặc để `# PHẦN I.` ở tệp tiếp theo tự ngắt trang mới.

### Phần I. Nghiên cứu, khảo sát yêu cầu (`01-khao-sat.md`)
- **I. Hiện trạng đơn vị / Bối cảnh bài toán:** Mô tả quy trình hoặc mô hình vận hành hiện tại, chỉ ra rõ các điểm nghẽn (xử lý đồng thời, mất kết nối, độ trễ đồng bộ, hoặc bề mặt tấn công/lỗ hổng đối với đề tài ATTT). Minh họa bằng *Hình 1.1*.
- **II. Hiện trạng thị trường / Giải pháp trong và ngoài nước (hoặc Chuẩn/Giải pháp đối chiếu):** Khảo sát gọn (~1 trang), chốt bằng bảng đối chiếu theo 4–5 tiêu chí trực tiếp của bài toán (*Bảng 1.1*).
- **III. Kết luận:** Tổng hợp khoảng trống từ khảo sát làm căn cứ xác định phạm vi và mục tiêu định lượng cho giải pháp đề xuất. Nêu danh mục tài liệu tham khảo (hoặc gom về cuối báo cáo nếu mẫu yêu cầu).

### Phần II. Nghiên cứu, phân tích thiết kế hệ thống (`02-phan-tich-thiet-ke.md`)
- **I. Mô hình kiến trúc tổng quan (`HLD`):** Giải thích luồng dữ liệu, ranh giới dịch vụ/tin cậy và giao thức trao đổi. Kèm *Hình 2.1* và bảng liệt kê thành phần/giao diện trao đổi.
- **II. Danh sách chức năng phần mềm:**
  - *Sơ đồ Use Case tổng quát* (*Hình 2.2*) mô tả rõ các nhóm tác nhân và ranh giới hệ thống.
  - *Bảng danh sách chức năng phần mềm* gồm 5 cột chuẩn: `STT | Module | Use Case | Giao dịch / Chức năng | Tác nhân chính`.
- **III. Thiết kế chức năng (hoặc Thiết kế cơ chế xử lý / bảo mật):**
  - Mỗi giao dịch trình bày đủ các trường: Tên Use Case, Mô tả (`tác nhân + hành động`), Tác nhân chính, Tác nhân phụ, Điều kiện bắt đầu, Điều kiện kết thúc, Trình tự các sự kiện, Yêu cầu phi chức năng, và Biểu đồ hoạt động (hoặc biểu đồ tuần tự/luồng giao thức cho bài toán ATTT).
- **IV. Thiết kế cơ sở dữ liệu:**
  - Bảng danh mục các CSDL (`STT | Tên CSDL | Mô tả / Phạm vi`).
  - Sơ đồ CSDL tổng quát và từng sơ đồ ERD chi tiết (render PNG, không dùng Mermaid).
  - Bảng danh mục các bảng dữ liệu, sau đó là chi tiết từng bảng với 6 cột chuẩn: `Field | Type | Null | Key | Default | Extra` (có thể sinh tự động vào tệp `generated/csdl.md` rồi nhúng bằng `<!-- include: generated/csdl.md -->`).

### Phần III. Xây dựng, phát triển hệ thống (`03-xay-dung.md`)
- **I. Mô tả công nghệ sử dụng:** Phân nhóm rõ ràng (Kiến trúc hệ thống, Nền tảng Back-end, Hệ quản trị CSDL, Nền tảng Web/Mobile, và Công cụ/Thư viện bảo mật hoặc triển khai nếu có).
- **II. Mô tả giao diện / thành phần triển khai thực tế:** Mỗi màn hình hoặc giao diện vận hành chính gồm đoạn mô tả thao tác/trạng thái kèm ảnh chụp thực tế (`report/images/`) được dẫn tên trực tiếp. Với đề tài ATTT không nặng giao diện web, mục này có thể trình bày giao diện công cụ giám sát/quản trị hoặc cấu trúc module phòng thủ/triển khai lab kèm ảnh chụp kết quả chạy thực tế.

### Phần IV. Thử nghiệm và đánh giá hệ thống (`04-kiem-thu.md`)
- **I. Kịch bản kiểm thử:** Chia bảng gọn theo nhóm chức năng nghiệp vụ và nhóm tính chất phân tán / chịu lỗi / phục hồi (hoặc kịch bản kiểm thử xâm nhập / phát hiện / ngăn chặn tấn công với đề tài ATTT).
- **II. Báo cáo tổng hợp kết quả kiểm thử:**
  - *2.1. Mục đích kiểm thử:* Nêu rõ phạm vi kiểm chứng (chức năng, phân tán/chịu lỗi, hiệu năng hoặc an toàn thông tin) kèm sơ đồ mô hình môi trường thử nghiệm (*Hình 4.1*).
  - *2.2. Công cụ kiểm thử:* Bảng `Hoạt động | Công cụ / Trình duyệt | Nhà cung cấp | Phiên bản`.
  - *2.3. Môi trường kiểm thử:* Bảng thông số máy chủ/container/mạng thử nghiệm (`Hệ thống | Hostname | Địa chỉ IP | Cấu hình | Phần mềm cài đặt`).
  - *2.4. Kết quả kiểm thử, đánh giá:*
    - Đánh giá chức năng / an toàn: bảng tổng hợp (`Thành công | Lỗi | Không kiểm thử được | Tổng số`).
    - Đánh giá hiệu năng: bảng các chức năng đưa vào đo tải, bảng thông số kịch bản tải đồng thời và bảng kết quả tổng hợp (`Số mẫu | Trung bình | Thấp nhất | Cao nhất | Tỷ lệ lỗi | Thông lượng`).
  - *III. Kết luận (nếu đặt cuối Phần IV):* Đối chiếu thẳng kết quả triển khai và đo kiểm với mục tiêu đặt ra ở Phần I.
