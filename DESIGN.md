---
name: PeakTOEIC Home
description: Hệ thống thị giác của Home hiện tại, theo hướng Bàn học cá nhân.
colors:
  green: "#216f52"
  green-hover: "#19563f"
  rail: "#153f33"
  hero: "#0c3325"
  mint: "#e5f0e9"
  light: "#e6f3ea"
  canvas: "#f4f7f6"
  surface: "#ffffff"
  ink: "#183c31"
  muted: "#61736b"
  line: "#dde6e0"
  focus: "#a36318"
  filter-tray: "#e9efeb"
  progress-track: "#e5ece7"
typography:
  headline:
    fontFamily: "Peak Sans, sans-serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "-0.035em"
  welcome:
    fontFamily: "Peak Sans, sans-serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Peak Sans, sans-serif"
    fontSize: "20px"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "-0.025em"
  card-title:
    fontFamily: "Peak Sans, sans-serif"
    fontSize: "17px"
    fontWeight: 600
    lineHeight: 1.65
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Peak Sans, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.65
  button:
    fontFamily: "Peak Sans, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.65
  label:
    fontFamily: "Peak Sans, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.65
rounded:
  filter: "5px"
  icon-button: "7px"
  control: "8px"
  thumbnail: "9px"
  compact-panel: "10px"
  preview: "12px"
  panel: "14px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "10px 18px"
  button-primary:
    backgroundColor: "{colors.green}"
    textColor: "{colors.surface}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "10px 18px"
  button-primary-hover:
    backgroundColor: "{colors.green-hover}"
  button-light:
    backgroundColor: "{colors.light}"
    textColor: "{colors.rail}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "10px 18px"
  search:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 10px"
    width: "232px"
  navigation-current:
    backgroundColor: "{colors.mint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.thumbnail}"
    padding: "10px 14px"
  filter-selected:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.filter}"
    padding: "5px 11px"
  course-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "14px"
  progress-panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "22px 20px"
  course-preview:
    backgroundColor: "{colors.mint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.preview}"
    padding: "20px"
---

# Design System: PeakTOEIC Home

## Overview

**Creative North Star: "Bàn học cá nhân"**

Home hiện tại có sắc xanh rừng làm điểm tựa, nền làm việc sáng hơi lạnh và các lớp bạc hà dịu. Chữ tiếng Việt rõ ràng, góc bo vừa phải và tương tác gọn tạo cảm giác tập trung, gần gũi với một không gian học thường ngày.

Tài liệu ghi nhận hệ thống đã triển khai trong Home, dựa trên `resources/css/home.css` và `resources/js/pages/Home.tsx`. Phạm vi này chưa xác lập hệ thống cho các màn hình khác hoặc thay thế mọi CSS cũ trong ứng dụng. Ảnh minh họa gốc được giữ dưới dạng asset cục bộ; các số liệu chưa kết nối vẫn có nhãn dữ liệu mẫu.

**Key Characteristics:**

- Xanh rừng, nền sáng hơi lạnh và điểm chọn bạc hà.
- Be Vietnam Pro tự lưu, chữ gọn và phân cấp rõ.
- Bề mặt phẳng, đường viền mảnh, góc bo vừa phải.
- Điều khiển có trạng thái bàn phím và thích ứng theo chiều rộng.

## Colors

Bảng màu giữ cảm giác dịu bằng các sắc xanh ít bão hòa, dùng tương phản sáng tối để phân vùng.

### Primary

- **Xanh lá học tập** (`green`): hành động chính, liên kết học và phần tiến độ đã đạt; bản đậm `green-hover` dành cho hover của nút chính.
- **Xanh rừng** (`rail`): nền điều hướng desktop; **xanh rừng sâu** (`hero`) làm nền khối chào.
- **Bạc hà** (`mint`): mục điều hướng đang chọn, thẻ nội dung đang mở, vùng xem trước và khối luyện đề.
- **Bạc hà sáng** (`light`): nút trên nền tối và chữ sáng trong rail.

### Neutral

- **Nền sương xanh** (`canvas`): nền vùng làm việc và thanh đầu trang.
- **Trắng bề mặt** (`surface`): thẻ, trường tìm kiếm, nút thường và bộ lọc được chọn.
- **Mực xanh** (`ink`): tiêu đề, nội dung chính; **xanh xám** (`muted`): chú thích và thông tin hỗ trợ.
- **Viền sương** (`line`): đường phân cách và biên thẻ; **khay lọc** (`filter-tray`) tách nhóm điều khiển; **rãnh tiến độ** (`progress-track`) diễn tả phần chưa đạt.

Sắc hổ phách `focus` dành cho outline bàn phím. Một số sắc phụ cục bộ của ảnh, nhãn hoặc hover được giữ trong mã nguồn; chúng không hình thành bảng màu thương hiệu riêng.

## Typography

**Display Font:** Be Vietnam Pro, đăng ký nội bộ với tên `Peak Sans`, dự phòng `sans-serif`.

**Body Font:** Cùng họ chữ. Bốn trọng lượng tự lưu là thường (400), vừa (500), đậm vừa (600) và đậm (700); không cần dịch vụ font ngoài.

Chữ có dấu tiếng Việt được ưu tiên bằng cỡ ổn định, khoảng dòng thoáng và nhãn viết theo câu. Không có họ chữ monospace hoặc display tách biệt trong Home.

### Hierarchy

- **Headline:** tiêu đề trang, đậm và hơi sít chữ; mobile nhỏ giảm xuống cỡ (24px), khoảng dòng (1.45).
- **Welcome:** tiêu đề trên nền xanh sâu; giảm còn (20px) ở vùng desktop hẹp, trở lại (22px) khi cột hỗ trợ chuyển xuống dưới và còn (18px) ở mobile nhỏ.
- **Title:** tiêu đề các phần; mobile nhỏ dùng (18px).
- **Card title:** tên nhóm nội dung; desktop hẹp dùng (15px), mobile nhỏ trở lại (17px), màn hình rất nhỏ dùng (16px).
- **Body:** nền chữ toàn trang theo token `body`; phần mô tả thực tế thường dùng (12–13px).
- **Button / Label:** nút chính dùng chữ đậm vừa; nhãn lọc dùng trọng lượng vừa. Nhãn “Dữ liệu mẫu” dùng (11px).

Các số EXP và streak dùng chữ số cùng bề rộng. Mô tả xem trước giới hạn (68ch); mô tả khối chào giới hạn (32ch), giảm còn (23ch) trên mobile nhỏ.

## Layout

Các kích thước dưới đây mô tả riêng Home hiện tại. Desktop có rail cố định (216px), thanh đầu trang sticky cao tối thiểu (76px) và vùng nội dung tối đa (1328px), padding ngang (36px). Vùng làm việc có cột chính co giãn, cột hỗ trợ (272px), khoảng cách (28px). Thư viện có hai cột thẻ; khối chào chia chữ và ảnh.

Ở chiều rộng từ (1600px), khoảng cách cột tăng lên (36px), padding trên nội dung (40px), padding ngang thanh đầu (48px). Từ (1320px) trở xuống, rail còn (190px), cột hỗ trợ (250px), padding ngang nội dung (24px), khoảng cách cột (20px).

Từ (1100px) trở xuống, rail còn (180px), cột hỗ trợ chuyển dưới nội dung thành lưới hai cột, vùng nội dung có padding (26px 28px 0). Từ (800px) trở xuống, rail ẩn, vùng làm việc bỏ lề trái, thanh đầu có logo và menu thu gọn, cao tối thiểu (68px).

Từ (560px) trở xuống, nội dung chính, thư viện, khối luyện đề và vùng hỗ trợ về một cột; bộ lọc và tìm kiếm xếp dọc. Nhãn “Bản xem trước” chuyển xuống dưới logo mobile, chữ (12px), trọng lượng (400), khoảng dòng (1.5). Padding ngang là (20px), tìm kiếm rộng toàn vùng, chữ nhập (16px), thẻ hỗ trợ padding (22px). Khối chào vẫn giữ ảnh cạnh chữ, ảnh chiếm (34%). Từ (360px) trở xuống, padding ngang còn (16px), ảnh khối chào chiếm (29%).

Nhịp khoảng cách lõi dùng các token `sm`, `md`, `lg`, `xl`; các khoảng (12px), (14px), (18px), (20px), (28px), (36px) là điều chỉnh theo thành phần đã có. Các đích cuộn chừa khoảng cho thanh đầu (88px).

## Elevation & Depth

Home không dùng box-shadow. Chiều sâu đến từ nền canvas, bề mặt trắng, sắc bạc hà và đường viền mảnh (1px). Rail cố định và thanh đầu sticky giữ vị trí bằng thứ tự lớp; trạng thái hover đổi sắc nền hoặc viền thay vì nâng thẻ.

## Shapes

Thẻ và khối lớn dùng góc bo `panel`; xem trước dùng `preview`. Điều khiển dùng `control`, nút biểu tượng dùng `icon-button`, hình thu nhỏ và mục điều hướng dùng `thumbnail`, khay lọc chứa các nút góc bo `filter`. Viền và vùng cắt ảnh theo hình chữ nhật bo góc; chấm cảnh giới là hình tròn nhỏ (6px).

## Components

### Buttons

Nút gọn, chắc và dễ nhận biết: nút thường nền trắng, nút chính xanh lá, nút sáng dành cho nền tối. Chiều cao tối thiểu thông thường (44px), khoảng cách biểu tượng (12px). Hover nút thường đổi sang nền xanh rất nhạt và viền rõ hơn; nút chính đậm hơn; nút sáng trở về trắng. Nút biểu tượng có khung (36px), nền trong suốt và hover bạc hà. Disabled giảm opacity còn (0.55), đổi con trỏ.

### Inputs / Fields

Tìm kiếm nằm trong khung trắng có viền mảnh, biểu tượng kính lúp và nút xóa khi có từ khóa. Khung desktop cao tối thiểu (42px); mobile nhỏ cao tối thiểu (44px). Focus-within có outline hổ phách (3px), cách khung (3px); input bên trong bỏ outline để không tạo hai vòng focus.

### Navigation

Mục rail có biểu tượng, chữ (13px), chiều cao tối thiểu (46px). Mục hiện tại nền bạc hà, chữ mực xanh, trọng lượng (600); hover mục khác có nền xanh sáng hơn rail và chữ trắng. Menu mobile dùng nền trang, chữ phụ; mục hiện tại và hover dùng xanh lá, hover có nền bạc hà. Liên kết cuộn tới vùng có thật trên Home.

### Filters

Nhóm nút chọn nằm trên khay xanh xám, cách nhau (4px); nút đang chọn nền trắng. `aria-pressed` diễn tả lựa chọn. Chiều cao tối thiểu (34px), mobile nhỏ tăng lên (36px). Tìm kiếm và bộ lọc cập nhật danh sách ngay trong trang, số kết quả dùng vùng status.

### Cards / Containers

Thẻ nội dung là một nút chứa ảnh gốc và phần chữ; không có bóng. Hover đổi nền rất nhạt và viền xanh, mũi tên dịch ngang (3px); thẻ đang mở có nền bạc hà, viền xanh lá. Khung ảnh desktop mặc định (94px × 112px), thay đổi theo breakpoint. Giữ alt mô tả ảnh khi dùng trong ứng dụng.

### Progress / Preview

Panel tiến độ và streak có nền trắng, viền mảnh. Tiến độ dùng phần tử HTML `progress` thật, cao (6px), sắc xanh lá trên rãnh xanh nhạt; trạng thái mẫu hiện tại là (0/281 EXP). Nhãn “Dữ liệu mẫu” phải đi cùng các số liệu chưa kết nối.

Xem trước mở inline trên nền bạc hà, có nút đóng và lời giải thích bài học chưa mở trong bản xem trước. Focus chuyển tới tiêu đề khi mở và quay về nút gốc khi đóng. Thông báo cũng dùng vùng status có thể nhận focus.

Chuyển trạng thái nút, điều hướng và bộ lọc dùng (170ms); thẻ và xem trước dùng (180ms), cùng đường cong `cubic-bezier(0.16, 1, 0.3, 1)`. Xem trước chỉ chuyển sắc nền, không dịch vị trí. Khi người dùng yêu cầu giảm chuyển động, animation tắt, thời gian transition về (0ms) và cuộn dùng hành vi tức thời. Focus chung có outline hổ phách (3px), cách phần tử (4px).

## Do's and Don'ts

### Do:

- **Do** dùng các token của Home cho phần mở rộng thuộc cùng màn hình.
- **Do** giữ font tự lưu, ảnh gốc cục bộ và mô tả ảnh có ý nghĩa.
- **Do** giữ trạng thái chọn, focus bàn phím và hỗ trợ giảm chuyển động.
- **Do** giữ nhãn “Dữ liệu mẫu” và lời giải thích giới hạn của bản xem trước.

### Don't:

- **Don't** biểu diễn EXP, streak hoặc tài khoản mẫu thành dữ liệu người học thật.
- **Don't** thêm bóng nổi vào các thẻ phẳng của Home khi chưa có quyết định thiết kế mới.
- **Don't** coi bố cục riêng của Home là quy tắc bắt buộc cho mọi màn hình khác.
- **Don't** dùng CSS cũ ngoài Home làm nguồn thay thế cho các token đã ghi nhận ở đây.
