# Home · Bàn học cá nhân

Target: `resources/js/pages/Home.tsx`; related: `resources/css/home.css`, `resources/views/app.html`.
Mode: Operate. Người dùng chọn Home cho người đang học và bố cục điều hướng trái, chọn nội dung giữa, tiến độ phải; mobile một cột.

## Direction contract

**THESIS:** Home là nơi bắt đầu học, không phải trang quảng bá. Nội dung học xuất hiện ở màn hình đầu; cảnh giới hỗ trợ việc quay lại học.

**OWN-WORLD:** Bàn học cá nhân: rail xanh rừng, vùng làm việc sáng hơi lạnh, sắc bạc hà cho lựa chọn; Be Vietnam Pro tự lưu trong source, cỡ chữ cố định và ảnh gốc thu về kích thước phù hợp với app.

**STORY:** Người học nhận biết các nhóm nội dung, tìm/lọc, mở xem trước mô tả rồi chọn chặng. Bản hiện tại ghi rõ chưa mở bài học; EXP và streak có nhãn dữ liệu mẫu. Điều hướng cuộn đến vùng thật, không dẫn tới route giả.

**FIRST VIEWPORT:** Desktop rail 216px; vùng giữa có tiêu đề 28px, khối bắt đầu cao khoảng 232px ở viewport 1440px và đầu thư viện. Cột phải 272px có cảnh giới, EXP và streak. Hành động chính dẫn tới thư viện; mobile thanh đầu và menu thu gọn, nội dung một cột. Tìm kiếm và xem trước inline là tương tác đặc trưng.

**FORM:** Bàn học cá nhân, do người dùng chọn từ ba bố cục. Công cụ seed/context không khả dụng do thiếu engine; không có seed đã chạy. Thiết kế code-first vì đây là màn hình Operate; không tạo comp ảnh và không ghi nhận một lựa chọn build-path toàn cục chưa được hỏi.

**FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.

## Verification

Launcher không chạy được ở lần đầu; không thử lại hoặc cài engine. Dùng CUA để xem bản render và kiểm tra tương tác ở desktop, mobile và chiều rộng trình duyệt thực tế của người dùng. Ghi nhận các bước detector/seed không thực hiện được thay vì giả mạo kết quả.

Đã kiểm tra render tại 1440×1000, 743×881 và 390×844; không tràn ngang. Tìm không dấu, lọc 4 nội dung kỹ năng/6 nội dung tổng, trạng thái rỗng và đặt lại, mở/đóng mô tả với trả focus, menu mobile và Escape, thông báo từ cuối trang đều hoạt động. Cả 10 ảnh dùng asset cục bộ; nguồn được nhúng trong metadata và ghi ở `.impeccable/assets.json` mà không đổi dữ liệu ảnh đã mã hóa.

Rà soát độc lập yêu cầu giữ nhãn bản xem trước trên mobile và trung tính hóa alt ảnh cuối trang. Verdict sau sửa: `ship` cho hai điểm đã chấm, không ghi nhận hồi quy từ hai sửa đổi. `npm run check`, `npm run build` và `git diff --check` đạt. Đăng nhập, bài học và tiến độ thật chưa kết nối; đây là phạm vi dựng Home, chưa chuyển đổi database.
