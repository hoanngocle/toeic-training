# PeakTOEIC

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Người học TOEIC sử dụng giao diện tiếng Việt. Người dùng đã xác nhận Home ưu tiên người đang học: giúp chọn bài và tiếp tục học; tiến độ/cảnh giới là thông tin hỗ trợ.

## Product Purpose

Cung cấp không gian chọn nội dung và luyện TOEIC theo chặng, gồm từ vựng, ngữ pháp và luyện đề; giao diện mẫu cũng có các mục nghe, đọc hiểu, đọc thành tiếng và nói.

## Operating Context

Source chính là Laravel for Rust 0.2.0 với React 19, Inertia 3, TypeScript và Tailwind 4. Source cũ nằm tại `../toeic-training-old`, sử dụng Next.js và Supabase. Người dùng đã chốt PostgreSQL và đăng nhập native cho đợt chuyển dữ liệu sau này.

## Capabilities and Constraints

- Công việc hiện tại chỉ thiết kế lại Home tại `/`, không thực hiện kế hoạch chuyển database/tài khoản.
- Trang hiện là giao diện mẫu: chưa nối login, bài học, tiến độ, EXP hoặc lịch sử thật.
- Không giả định đã có bài học đang dở, tên tài khoản, điểm thi hoặc ngày học thực tế.
- Giữ nội dung và chức năng trong phạm vi được yêu cầu; không tự bổ sung lời chứng thực, số người dùng hoặc cam kết điểm số.
- Home mới phải dùng React/Inertia trong source hiện có và hoạt động trên desktop/mobile.

## Brand Commitments

Tên trên trang hiện tại là PeakTOEIC. Bộ ảnh minh họa gốc do người dùng cung cấp qua `code.html` đã được khôi phục thành asset cục bộ; giữ chúng trong thiết kế lại. Cảnh giới, EXP và chuỗi ngày học là thuật ngữ đã có trên trang.

## Evidence on Hand

- `resources/js/pages/Home.tsx`: nội dung mẫu, sáu nhóm kỹ năng, thẻ ETS, trạng thái level 1/0 EXP và streak 0.
- `resources/images/peak-toeic-*`: mười ảnh gốc đã lưu cục bộ, không còn cần đăng nhập Google để hiển thị.
- `docs/superpowers/specs/2026-12-08-source-migration-analysis.md`: đối chiếu nội dung source cũ; không coi copy quảng bá trong HTML là tính năng đã triển khai.
- Chưa có dữ liệu người dùng thật cho Home; biểu diễn tiến độ phải được nhận diện là dữ liệu mẫu.

## Product Principles

- Đưa hành động học và việc tìm nội dung lên trước phần giới thiệu.
- Thể hiện trung thực trạng thái chưa kết nối dữ liệu.
- Giữ ảnh trong source để trang hoạt động độc lập với phiên đăng nhập dịch vụ ngoài.
- Dùng điều hướng và điều khiển quen thuộc, hỗ trợ bàn phím và responsive.

## Open Decisions

- Nội dung và cơ chế nối tới từng module sẽ được triển khai ở đợt chuyển đổi sau.
- Chưa có yêu cầu mở rộng sang CMS hoặc xây tính năng học mới trong lần thiết kế Home này.
