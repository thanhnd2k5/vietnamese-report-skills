# PHẦN IV. THỬ NGHIỆM VÀ ĐÁNH GIÁ HỆ THỐNG

## I. KỊCH BẢN KIỂM THỬ

Quá trình thử nghiệm kiểm chứng các ca nghiệp vụ cốt lõi và khả năng chịu lỗi hoặc kiểm soát an toàn của hệ thống. Danh mục kịch bản chức năng tổng hợp ở Bảng 4.1.

*Bảng 4.1. Kịch bản kiểm thử chức năng và kỹ thuật trọng tâm*

| Mã ca | Kịch bản kiểm thử | Điều kiện và thao tác thực hiện | Kết quả mong đợi | Trạng thái |
| --- | --- | --- | --- | --- |
| KT-01 | [Tên ca kiểm thử] | [Thao tác đầu vào] | [Trạng thái đầu ra kỳ vọng] | Đạt |

## II. BÁO CÁO TỔNG HỢP KẾT QUẢ KIỂM THỬ

### 2.1. Mục đích kiểm thử

Xác minh tính đúng đắn chức năng, độ tin cậy khi vận hành đồng thời (hoặc khả năng phát hiện/ngăn chặn tấn công với bài toán ATTT) và mức đáp ứng hiệu năng trên mô hình thử nghiệm.

<!-- Chèn sơ đồ môi trường thử nghiệm sau khi kết xuất ảnh vào report/images/:
![Hình 4.1. Mô hình môi trường triển khai và kiểm thử hệ thống](images/hinh-4-1-mo-hinh-kiem-thu.png)
-->

### 2.2. Công cụ kiểm thử

Các công cụ sử dụng trong quá trình kiểm thử tự động và đo tải được liệt kê trong Bảng 4.2.

*Bảng 4.2. Công cụ sử dụng trong quá trình kiểm thử*

| Hoạt động | Công cụ / Trình duyệt | Nhà cung cấp | Phiên bản |
| --- | --- | --- | --- |
| Kiểm thử chức năng & tích hợp | [Pytest / JUnit / Vitest] | [Nguồn mở] | [Phiên bản] |
| Kiểm thử hiệu năng | [Apache JMeter] | Apache Software Foundation | [5.6.3] |

### 2.3. Môi trường kiểm thử

Thông số phần cứng và phần mềm của môi trường chạy kiểm thử tổng hợp tại Bảng 4.3.

*Bảng 4.3. Thông số môi trường triển khai và kiểm thử*

| Hệ thống | Hostname | Địa chỉ IP | Cấu hình | Phần mềm cài đặt |
| --- | --- | --- | --- | --- |
| Máy chủ thử nghiệm | `localhost` | `127.0.0.1` | [CPU / RAM] | [OS, Docker, DBMS] |

### 2.4. Kết quả kiểm thử, đánh giá

Kết quả thực thi bộ kiểm thử chức năng tổng hợp trong Bảng 4.4 và kết quả đo hiệu năng chịu tải tổng hợp trong Bảng 4.5.

*Bảng 4.4. Tổng hợp kết quả kiểm thử chức năng*

| STT | Hạng mục kiểm thử | Thành công | Lỗi | Không kiểm thử được | Tổng số |
| --- | --- | --- | --- | --- | --- |
| 1 | [Bộ kiểm thử tích hợp] | [10] | 0 | 0 | [10] |

*Bảng 4.5. Kết quả kiểm thử hiệu năng tổng hợp*

| Chức năng | Số mẫu | Trung bình (ms) | Thấp nhất (ms) | Cao nhất (ms) | Tỷ lệ lỗi | Thông lượng (req/s) |
| --- | --- | --- | --- | --- | --- | --- |
| [API tạo giao dịch] | [1.000] | [45] | [12] | [180] | `0,00%` | [120,5] |
