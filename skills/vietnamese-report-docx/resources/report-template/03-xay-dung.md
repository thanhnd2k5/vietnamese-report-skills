# PHẦN III. XÂY DỰNG, PHÁT TRIỂN HỆ THỐNG

## I. MÔ TẢ CÔNG NGHỆ SỬ DỤNG

Hệ thống triển khai trên các nền tảng mã nguồn mở và thư viện kỹ thuật tổng hợp tại Bảng 3.1.

*Bảng 3.1. Công nghệ và nền tảng xây dựng hệ thống*

| Nhóm công nghệ | Thành phần lựa chọn | Phiên bản | Vai trò trong hệ thống |
| --- | --- | --- | --- |
| Kiến trúc hệ thống | [Microservices / Modular Monolith] | | [Tổ chức mô-đun và đóng gói container] |
| Nền tảng Back-end | [Java Spring Boot / Python FastAPI] | [Phiên bản] | [Xử lý nghiệp vụ, giao dịch và API] |
| Hệ quản trị CSDL | [PostgreSQL] | [Phiên bản] | [Lưu trữ dữ liệu bền vững] |
| Nền tảng Web Application | [React / TypeScript] | [Phiên bản] | [Giao diện thao tác cho người dùng] |
| Nền tảng Mobile / Responsive | [Giao diện đáp ứng] | | [Truy cập trên thiết bị di động] |

## II. MÔ TẢ GIAO DIỆN VÀ THÀNH PHẦN TRIỂN KHAI

### 2.1. Giao diện vận hành chính

Trình bày luồng thao tác, dữ liệu hiển thị và cơ chế đồng bộ trạng thái kèm ảnh chụp thực tế từ hệ thống đang chạy.

<!-- Chèn ảnh chụp màn hình sau khi chạy capture_ui.mjs hoặc chụp thủ công vào report/images/:
![Hình 3.1. Ảnh chụp giao diện vận hành chính của hệ thống](images/hinh-3-1-giao-dien.png)
-->
