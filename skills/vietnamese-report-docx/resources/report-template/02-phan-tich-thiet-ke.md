# PHẦN II. NGHIÊN CỨU, PHÂN TÍCH THIẾT KẾ HỆ THỐNG

## I. MÔ HÌNH KIẾN TRÚC TỔNG QUAN (HLD)

### 1.1. Kiến trúc tổng thể và luồng xử lý chính

Trình bày kiến trúc các thành phần, cơ chế giao tiếp (REST, Message Broker hoặc giao thức bảo mật) và ranh giới dữ liệu. Thành phần chính trong kiến trúc được liệt kê tại Bảng 2.1.

<!-- Chèn sơ đồ HLD sau khi kết xuất ảnh vào report/images/:
![Hình 2.1. Mô hình kiến trúc tổng quan của hệ thống](images/hinh-2-1-mo-hinh-hld.png)
-->

*Bảng 2.1. Danh mục thành phần trong kiến trúc tổng quan*

| STT | Thành phần | Vai trò chính | Công nghệ / Giao thức |
| --- | --- | --- | --- |
| 1 | [Thành phần A] | [Mô tả trách nhiệm] | [REST / SQL / Kafka...] |
| 2 | [Thành phần B] | [Mô tả trách nhiệm] | [REST / SQL / TLS...] |

## II. DANH SÁCH CHỨC NĂNG PHẦN MỀM

### 2.1. Sơ đồ Use Case tổng quát

Nêu các nhóm tác nhân chính và ranh giới chức năng của hệ thống trước khi liệt kê chi tiết ở Bảng 2.2.

<!-- Chèn sơ đồ Use Case sau khi kết xuất ảnh vào report/images/:
![Hình 2.2. Sơ đồ Use Case tổng quát của hệ thống](images/hinh-2-2-use-case-tong-quat.png)
-->

### 2.2. Bảng danh sách chức năng phần mềm

Toàn bộ chức năng được phân rã theo module, Use Case và giao dịch trong Bảng 2.2.

*Bảng 2.2. Danh sách chức năng phần mềm theo module và giao dịch*

| STT | Module | Use Case | Giao dịch | Tác nhân chính |
| --- | --- | --- | --- | --- |
| 1 | [Module 1] | [Tên Use Case] | [Tên giao dịch] | [Tác nhân] |

## III. THIẾT KẾ CHỨC NĂNG PHẦN MỀM

### 3.1. Giao dịch mẫu

Trình bày chi tiết luồng xử lý, điều kiện tiền/hậu và ràng buộc phi chức năng của từng giao dịch kèm biểu đồ hoạt động (Hình 2.3).

*Bảng 2.3. Đặc tả Use Case giao dịch mẫu*

| Thuộc tính | Nội dung đặc tả |
| --- | --- |
| Tên Use Case | [Tên giao dịch] |
| Mô tả | [Tác nhân thực hiện hành động gì] |
| Tác nhân chính | [Tác nhân chính] |
| Tác nhân phụ | [Tác nhân phụ hoặc Không có] |
| Điều kiện bắt đầu | [Trạng thái hệ thống trước khi thực thi] |
| Điều kiện kết thúc | [Trạng thái dữ liệu sau khi hoàn tất] |
| Trình tự các sự kiện | 1. [Bước 1] 2. [Bước 2] 3. [Bước 3] |
| Yêu cầu phi chức năng | [Giới hạn thời gian phản hồi, kiểm soát đồng thời hoặc bảo mật] |

![Hình 2.3. Biểu đồ hoạt động của giao dịch mẫu](images/hinh-2-3-hoat-dong-mau.png)

## IV. THIẾT KẾ CƠ SỞ DỮ LIỆU

### 4.1. Các cơ sở dữ liệu của hệ thống

Hệ thống tổ chức lưu trữ theo danh mục tại Bảng 2.4 và lược đồ tổng quan tại Hình 2.4.

*Bảng 2.4. Danh mục các cơ sở dữ liệu trong hệ thống*

| STT | Tên cơ sở dữ liệu | Phạm vi lưu trữ và ghi chú |
| --- | --- | --- |
| 1 | [main_db] | [Dữ liệu nghiệp vụ chính] |

![Hình 2.4. Sơ đồ thực thể liên kết của cơ sở dữ liệu mẫu](images/hinh-2-4-erd-mau.png)

### 4.2. Thiết kế chi tiết các bảng dữ liệu

Chi tiết cấu trúc cột của từng bảng được trình bày theo sáu thuộc tính chuẩn như ví dụ tại Bảng 2.5 (hoặc nhúng tự động qua `<!-- include: generated/csdl.md -->`).

*Bảng 2.5. Cấu trúc bảng dữ liệu mẫu*

| Field | Type | Null | Key | Default | Extra |
| --- | --- | --- | --- | --- | --- |
| `id` | `uuid` | NO | PRI | `gen_random_uuid()` | Khóa chính |
| `status` | `varchar(32)` | NO | | `'PENDING'` | Trạng thái xử lý |
