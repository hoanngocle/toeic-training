# Đối chiếu source và quyết định chuyển đổi TOEIC Training

Ngày khảo sát: 08/12/2026. Đây là bản lưu phân tích hiện tại; chưa triển khai chuyển đổi ứng dụng.

## 1. Các quyết định đã được người dùng chốt

- `toeic-training` là source chính, sử dụng Laravel for Rust.
- Chuyển giao diện, nội dung và chức năng từ `toeic-training-old` sang source chính.
- Chuyển cả đăng nhập, tài khoản và dữ liệu học tập ra khỏi Supabase, sang hệ thống Laravel for Rust.
- Chốt PostgreSQL làm kho dữ liệu, bao gồm nội dung bài học và dữ liệu người dùng. Đề xuất dùng JSON làm kho nội dung runtime trước đó đã được thay thế bởi quyết định này.
- JSON hiện có là nguồn nhập, đối chiếu và tái tạo nội dung. CSV chỉ cần cho nhu cầu nhập/xuất bảng; không phải định dạng runtime chính.
- Yêu cầu hiện tại là lưu phân tích và commit tài liệu trước. Chưa có yêu cầu triển khai code hoặc thay đổi database đang chạy.

## 2. Phạm vi và bằng chứng khảo sát

Đã đọc cấu trúc hai repository; manifest; routes/pages; layout, CSS và các component chính; các module chấm bài, lưu tiến độ, thành tích và EXP; API; SQL migrations; các bộ dữ liệu JSON; tài liệu vận hành và các test liên quan.

Đây là đối chiếu ở mức source, dữ liệu và test. Chưa chạy hai ứng dụng để so sánh ảnh chụp từng màn hình, chưa kiểm tra Supabase thật, chưa lấy snapshot tài khoản hoặc lịch sử production. Không coi nội dung README là bằng chứng rằng dịch vụ production đã được triển khai đầy đủ.

### Source chính: `toeic-training`

- Snapshot Git khảo sát: `b5d0e55` (`first commit`), nhánh `master`.
- `Cargo.lock` khóa `laravel-rust` ở `0.2.0`; `Cargo.toml` khai báo Rust `1.99`, edition `2024`, đã bật feature `database-postgres`.
- Frontend: Inertia `^3.8.0`, React `^19.3.0`, Tailwind `^4.3.3`, TypeScript, Vite Plus.
- `src/app.rs` đã nối routing, middleware Inertia và session authentication với model `User` mặc định.
- `src/routes/web.rs` chỉ có trang chào `/`; API ứng dụng hiện chỉ có `/api/version`, ngoài health route `/up`.
- `resources/js/pages/Welcome.tsx` là trang chào Laravel có hiệu ứng WebGPU; chưa có giao diện học TOEIC.
- `src/models/user.rs` dùng ID số nguyên; migrations hiện có `users`, `sessions`, cache và jobs. Chưa có schema nội dung hoặc tiến độ học.
- `src/testing.rs` dùng `refresh_database()`; mới có hai test welcome/API.

Tài liệu framework đã tham khảo từ bản cài đúng phiên bản:

`C:/Users/hoanc/.cargo/registry/src/index.crates.io-1949cf8c6b5b557f/laravel-rust-0.2.0/docs/`

Các phần đã đọc phục vụ thiết kế: mục lục, Inertia, authentication, hashing, passwords, routing, session, models, testing, processes và HTTP client. Khi thực thi phải đọc tiếp guide tương ứng với API cần dùng.

### Source cũ: `toeic-training-old`

- Snapshot Git khảo sát: `4597288` (`Improve lesson controls and count progress from correct answers`), cộng các thay đổi chưa commit được liệt kê ở cuối tài liệu.
- Thực tế là **Next.js `16.4.3` + React `19.3.0` + TypeScript**, không phải ứng dụng backend Rust.
- Frontend dùng App Router, React components, Heroicons, Tailwind và nhiều CSS theo domain.
- Nội dung runtime hiện lấy từ JSON; tài khoản và tiến độ runtime dùng Supabase Auth/PostgreSQL.
- Còn các module SQLite phục vụ hệ thống cũ, test và nhập dữ liệu legacy; không nhầm chúng với kho runtime hiện tại.
- Có `LOCAL_PREVIEW_MODE` ở các thay đổi chưa commit: chỉ hoạt động trong development, dùng dữ liệu giả và chặn ghi. Không chuyển cơ chế này thành đường bỏ qua đăng nhập production.

## 3. Đối chiếu giao diện và chức năng

| Khu vực | Source cũ | Source chính hiện tại | Việc cần chuyển |
| --- | --- | --- | --- |
| Đăng nhập | `/login`, email/mật khẩu, hiện/ẩn mật khẩu, xử lý lỗi, quay lại deep link an toàn | Chỉ có model/guard nền, chưa có trang hoặc luồng đăng nhập | Inertia form, Laravel session auth, rate limit, CSRF, trạng thái khóa tài khoản |
| Layout | English Space, sidebar, breadcrumb, menu tài khoản, skip link | Trang chào Laravel | Layout React dùng chung; giữ nhận diện, điều hướng và hành vi responsive |
| Trang chủ `/` | Hero, liên kết từ vựng/ngữ pháp/ETS, thẻ progression | Welcome/WebGPU | Thay bằng trang chủ học tập, dữ liệu từ PostgreSQL |
| Thư viện từ `/tu-vung` | Tìm không dấu, lọc Part 1/Part 2/600 TOEIC, nhóm bài, trạng thái hoàn thành | Chưa có | Trang thư viện và truy vấn danh mục/tiến độ |
| Bài từ `/tu-vung/{slug}` | Danh sách từ, IPA, nghĩa, ví dụ song ngữ, phát âm, sắp xếp theo mức nhớ, bài trước/sau | Chưa có | Chuyển component React và dữ liệu đã nhập |
| Luyện từ | Flash Card, Writing hai chiều, Test trắc nghiệm/typing, lịch sử, ôn câu sai; thêm Word Families cho Writing/Test | Chưa có | Chấm phía Rust, lưu lượt học/tiến độ/EXP trong transaction |
| Essential | Words in Context, Word Families, Reading, Listening, Word Review | Chưa có | Nội dung, bài tập, hình/trang nguồn, audio, transcript, kết quả và retry |
| Ngữ pháp | `/ngu-phap`, category, lesson; lý thuyết, bảng, ví dụ, bài tập và chuyển bài | Chưa có | Đọc PostgreSQL, render Inertia, tái dùng engine bài tập |
| ETS | `/ets-2024`, chi tiết đề, practice toàn đề hoặc `?part=1..7`, phiếu trả lời, đánh dấu, timer, kết quả/lịch sử | Chưa có | Nội dung đề, engine chấm, draft trình duyệt, audio stream, lưu lịch sử riêng |
| Thành tích | `/achievements`, lịch ngày học, streak, 43 huy hiệu, bộ lọc, EXP/level/cảnh giới | Chưa có | Port quy tắc, ledger, aggregation và giao diện |
| Quản trị | `/admin/users`, danh sách phân trang, tạo learner, khóa/mở khóa, đặt mật khẩu | Chưa có | Laravel policies, handlers theo resource, form và truy vấn native |
| TTS | `/api/tts` gọi Python Edge TTS, cache, timeout, giới hạn đồng thời | Chưa có | Service Rust gọi script Python, giữ hành vi và kiểm thử bằng process fake |
| Trạng thái UI | Loading/deferred tabs, lỗi và thử lại, empty state, bàn phím, giữ trạng thái khi đổi tab | Chưa có ngoài Error page | Chuyển cùng chức năng; không chỉ chuyển màn hình tĩnh |

### Các chi tiết giao diện cần giữ theo source hiện tại

- Font tiếng Việt Be Vietnam Pro, tiếng Anh có `lang="en"` dùng Georgia; font được lưu cục bộ trong `public/fonts`.
- Palette sáng nền kem/xanh và palette tối; khởi tạo theme đọc `english-space-theme` hoặc theo hệ điều hành.
- Có CSS cho nút đổi theme nhưng trong layout/menu hiện đọc chưa có control tương ứng. Không ghi nhận một nút chuyển theme đang hoạt động nếu chưa kiểm tra thực tế.
- CSS `components/layout/app-shell.css` ghi đè `app/globals.css`: sidebar thực tế có width 88px, 70px dưới 800px và 62px dưới 520px. Không lấy riêng rule mobile cũ trong globals để tái tạo sai layout.
- Các tab chỉ tải component khi cần và giữ trạng thái khi ẩn; audio dừng khi đổi tab; có loading/error/retry.
- Thư viện tìm kiếm có thể bỏ dấu; chấm đáp án tiếng Việt vẫn phân biệt dấu. Đây là hai quy tắc khác nhau.
- Metadata trang chủ còn mô tả bốn kỹ năng, trong khi UI hiện có ba lối vào từ vựng, ngữ pháp và ETS. Khi chuyển phải rà copy theo tính năng thực tế, không tự thêm module nói/nghe mới.

## 4. Kiểm kê nội dung từ file thực tế

| Nội dung | Số lượng đã đếm | Nguồn |
| --- | --- | --- |
| Từ vựng thường | 24 bài, 1.070 mục từ | `data/vocabulary/lessons.json`, ví dụ ở `examples.json` |
| Essential vocabulary | 50 bài, 600 mục từ chính | `data/essential/book.json` |
| Tổng thư viện từ | 74 bài, 1.670 mục từ chính | Hai nguồn trên; không khẳng định là 1.670 từ khác nhau toàn cục |
| Word Families | 891 dòng tham chiếu | Các section families trong `book.json`; không cộng thẳng vào số từ chính hoặc coi mọi dòng là từ bổ sung duy nhất |
| Essential exercises | 460 unit duy nhất, 1.940 câu chấm điểm duy nhất | `book.json`; cần deduplicate bằng `unit.id` |
| Ngữ pháp | 9 hạng mục, 87 bài, 45 unit bài tập, 112 câu | `data/grammar/book.json` |
| ETS 2024 | 10 đề, 7 Part mỗi đề, 2.000 câu | `data/ets-2024/tests.json` |
| Progression | 200 level, 42 cảnh giới | `data/progression/nova-level-realms.v1.json` |
| Huy hiệu | 7 nhóm, tổng 43 mốc | `lib/achievements/collection.ts` |

Phân rã Essential: 600 câu Context, 700 Reading, 450 Listening và 190 Word Review duy nhất. Mỗi Word Review dùng chung cho nhóm năm bài; cộng section trực tiếp sẽ đếm Word Review năm lần. Word Families là bảng tham chiếu, không có bài tập chấm điểm riêng; tùy chọn luyện từ mở rộng là chức năng khác.

### Tài nguyên media

- Có 573 file dưới `public/`, tổng khoảng 222,5 MiB: 25 file ở `public/audio`, 433 file ở `public/essential`, 110 hình ETS và 5 file font/giấy phép.
- `public/essential` hiện có 358 trang hình, 50 hình Listening và 25 audio. Kết hợp `public/audio/600TOEIC` thành 50 track audio Essential.
- Cả 200 unit Listening Essential hiện có `audioSrc` và transcript. README cũ nói chỉ dùng giọng tổng hợp đã không còn phản ánh đầy đủ dữ liệu hiện tại.
- Đã kiểm tra 498 đường dẫn media tham chiếu trong các bộ dữ liệu runtime chính: không thấy file thiếu dưới `public/`. Điều này chỉ chứng minh file tồn tại, chưa chứng minh nội dung âm thanh/hình ảnh chính xác.
- **Audio ETS ngoài public đang thiếu:** `lib/ets/audio.ts` tìm `ETS 2024/AUDIO - ETS 2024/`, nhưng thư mục này không có trong checkout khảo sát. Không thể nghiệm thu chức năng Listening ETS đầy đủ chỉ bằng các file hiện có.
- Media giữ ở filesystem hoặc object storage; PostgreSQL lưu metadata, đường dẫn và time range, không cần đưa toàn bộ MP3/hình thành binary trong database.

## 5. Kiến trúc đích: Laravel for Rust + PostgreSQL

### Nội dung

- PostgreSQL là nguồn runtime chính: danh mục, bài học, từ vựng, ví dụ, câu hỏi, đáp án, bài đọc, transcript và cấu hình progression/huy hiệu.
- Dùng cột/bảng quan hệ cho danh tính, slug, thứ tự, khóa ngoại và các trường cần tìm kiếm. Dùng JSONB cho block lý thuyết, bảng, cấu trúc passage hoặc metadata không đồng nhất. JSONB vẫn là dữ liệu trong PostgreSQL.
- JSON nguồn và correction/audit/OCR được giữ để đối chiếu, tái tạo và nhập dữ liệu có version; không để request handler tiếp tục đọc JSON nguồn như kho chính sau cutover.
- Import từ bộ JSON runtime đã được lắp ghép (`book.json`, `tests.json`, examples...), tránh áp dụng correction lần thứ hai. Các file authoring/correction là bằng chứng và nguồn tái tạo.
- Giữ nguyên slug, `wordId`, `unitId`, question ID/number và ID các dạng Word Families. Nội dung thay đổi sau này phải có version; lịch sử đã chấm không bị tính lại theo đáp án mới.
- Đáp án, lời giải và transcript bị giới hạn phải được chọn trường rõ ràng khi tạo DTO công khai. Không serialize nguyên model/database record vào Inertia props.
- Cache danh mục/nội dung đã xuất bản theo content version khi cần. Không có cơ sở đo đạc để khẳng định JSON luôn nhanh hơn database hoặc ngược lại.
- Chưa đưa thêm CMS/biên tập bài trực tiếp vào phạm vi; đó là tính năng mới, tách khỏi việc chuyển tương đương source cũ.

### Tài khoản và dữ liệu học

- Laravel session auth, PostgreSQL native, phân quyền admin/learner, kiểm tra disabled ở mỗi request bảo vệ.
- Giữ UUID của tài khoản Supabase để liên kết mọi lịch sử, tiến độ và draft ETS. Không đổi chúng thành ID số nguyên rồi làm mất mapping.
- Tránh xung đột tên `sessions`: Supabase dùng tên này cho lượt học, Laravel dùng cho phiên đăng nhập. Đề xuất bảng đích `learning_sessions` và `web_sessions` riêng biệt.
- Đề xuất migration mới tạo `accounts` UUID và map model `User` vào bảng này, thay vì sửa phá migration `users` starter đã có thể chạy. Bảng starter giữ lại cho đến khi xác nhận môi trường và có nhu cầu dọn riêng.
- Nếu dùng database session driver: tạo `web_sessions.user_id` kiểu UUID và cấu hình `SESSION_TABLE=web_sessions`; không tái dùng cột bigint của bảng starter cho UUID.
- Port các transaction/RPC Supabase thành actions Rust dùng transaction PostgreSQL. Policies và truy vấn theo owner thay cho sự phụ thuộc vào `auth.uid()`/role `authenticated` của Supabase.
- Khóa hàng tài khoản cùng cơ chế unique constraints để phối hợp việc lưu đồng thời, khóa tài khoản và replay request.

### Mapping dữ liệu người dùng dự kiến

| Nguồn Supabase | PostgreSQL đích đề xuất | Quy tắc |
| --- | --- | --- |
| Auth user + `profiles` | `accounts` | Giữ UUID, email, role, disabled, timestamps và trạng thái credential |
| `sessions` | `learning_sessions` | Giữ attempt ID, lesson, mode, request/result snapshot, thứ tự lịch sử |
| `progress` | `word_progress` | Unique `(user_id, lesson_slug, word_id)` |
| `essential_sessions` | `exercise_sessions` | Giữ unit ID và retry linkage; bao gồm bài tập ngữ pháp dùng chung engine |
| `activity_days` | `activity_days` | Unique user/ngày Việt Nam |
| `achievement_awards` | `achievement_awards` | Giữ huy hiệu và ngày đạt; không mất khi ôn lại sai |
| `learning_exp_ledger` | `learning_exp_ledger` | Giữ amount, source type/ID, version và calculation snapshot |
| `legacy_imports`, `progression_backfills` | Bảng audit tương ứng | Giữ dấu vết nhập/backfill; không phát lại thành lượt học mới |
| `ets_sessions` | `ets_sessions` | Lịch sử riêng; không tự cộng EXP, streak hoặc activity |

Đây là tên bảng đề xuất, chưa phải schema đã triển khai. Với các khóa nghiệp vụ nhiều cột, có thể dùng primary key nội bộ và unique constraint tương ứng để phù hợp ORM; ID trong giao thức và dữ liệu cũ phải giữ nguyên.

## 6. Di chuyển mật khẩu và dữ liệu thật

Không thể đọc ra mật khẩu gốc từ hash. Cần snapshot Auth có hash mật khẩu, lấy bằng cơ chế export được cấp quyền; snapshot profile thông thường chưa đủ. Workspace hiện chưa có snapshot này và chưa kiểm tra định dạng hash thực tế.

Framework `0.2.0` dùng bcrypt. Đã kiểm tra source hashing cài đặt: nhận prefix `$2a$`, `$2b$`, `$2y$`; `PasswordHash` có thể chứa hash có sẵn. Khi nhập phải truyền hash dưới kiểu `PasswordHash`, tránh coi chuỗi hash là mật khẩu plaintext rồi băm thêm lần nữa.

Quy trình cần thực hiện:

1. Export Auth/profile và các bảng học tập trong một mốc nhất quán; lưu ngoài Git, không in hash/token/mật khẩu ra log hoặc tài liệu.
2. Audit số user, UUID, email trùng sau chuẩn hóa, role, disabled, bảng thiếu, khóa ngoại, lịch sử và trạng thái backfill.
3. Kiểm chứng định dạng hash bằng test dữ liệu giả và một tài khoản kiểm thử có mật khẩu đã biết. Hash tương thích được nhập nguyên vẹn, không bắt tất cả người dùng đổi mật khẩu.
4. Tài khoản thiếu/hash không tương thích phải được đánh dấu và phục hồi qua admin đặt lại mật khẩu; không tự tạo mật khẩu mặc định chung hoặc giả định mật khẩu cũ dùng được.
5. Kiểm tra mật khẩu Unicode/dài: code cũ cho phép đến 256 ký tự; bcrypt/framework đặt giới hạn byte khác nhau giữa kiểm tra hash cũ và tạo mật khẩu mới. Chốt cách xử lý sau test tương thích; không âm thầm truncate mật khẩu mới.
6. Dry-run import vào PostgreSQL kiểm thử: báo count/diff, orphan, tổng EXP và fingerprint; không ghi đè production.
7. Apply theo transaction/đợt có thể tiếp tục, lưu fingerprint. Chạy lại cùng snapshot không nhân đôi; snapshot khác hoặc dữ liệu đích xung đột phải báo rõ, không ghi đè âm thầm.
8. Giữ nguyên request/result JSONB, retry liên quan, chronology và reward v1/v2; không tự chấm lại lịch sử, cộng EXP lần nữa hoặc backfill trên mỗi lần mở trang.
9. Cắt chuyển cuối: khóa mọi đường ghi nguồn, gồm học tập, quản trị tài khoản, đổi mật khẩu và các script/dashboard liên quan; export lại snapshot đầy đủ, nhất quán rồi import vào database đích mới chưa mở ghi, đối chiếu trước khi chuyển traffic. Không mặc định dùng delta theo `created_at`: profile khóa/mở khóa, credential, progress và xóa/cascade là thay đổi tại chỗ có thể bị bỏ sót. Rehearsal dùng database riêng; không ghi đè snapshot mới lên đích rehearsal đã có dữ liệu. Cookie/token Supabase cũ không được mặc nhiên coi là phiên Laravel; người dùng đăng nhập lại.
10. Rollback trước khi mở ghi có thể chuyển lại bản cũ. Sau khi app mới có dữ liệu mới, mặc định chuyển app mới sang chỉ đọc và sửa tiến để khôi phục, không mở ghi lại Supabase. Chỉ rollback về nguồn nếu đã có và kiểm thử quy trình đồng bộ ngược cả tài khoản mới, hash/đổi mật khẩu, khóa tài khoản, lịch sử và dữ liệu học; không đổi traffic ngược rồi bỏ mất thay đổi mới.

Giữ bản nguồn/backup cho tới khi đối chiếu và nghiệm thu; không sửa hoặc xóa dữ liệu Supabase trong giai đoạn khảo sát.

## 7. Quy tắc nghiệp vụ phải giữ

- Writing hỗ trợ Anh → Việt và Việt → Anh; chuẩn hóa NFC, chữ hoa/thường, khoảng trắng, dấu câu cuối, nghĩa được liệt kê và dạng Word Families đồng nghĩa theo logic cũ; tiếng Việt vẫn có dấu.
- Test từ vựng tối đa 20 từ khác nhau; giữ cả multiple-choice và typing, cân bằng hai hướng và tránh distractor đồng nghĩa.
- Flashcard remembered hoặc ba câu đúng liên tiếp đưa từ sang learned; trả lời sai đưa về learning. Counter đúng/sai của Writing/Test không bị cộng như Flashcard.
- Hoàn thành bài dựa trên ít nhất 80% từ chính ở trạng thái learned. Thanh tiến độ số từ đã từng trả lời đúng là chỉ số khác. Word Families không làm tăng mẫu số từ chính.
- Retry chỉ dùng câu sai của lượt đã lưu thuộc đúng user và đúng scope. Gửi lại cùng attempt ID giữ nguyên kết quả; đổi payload cùng ID trả conflict.
- Essential/grammar chỉ trả đáp án, giải thích và bản dịch bị giới hạn sau chấm; giữ các source-key correction.
- EXP base 16 mỗi câu; Việt → Anh có hệ số 1,15; các mốc hệ số kết quả 0/0,5/0,7/1,5/2; làm tròn đúng thời điểm. Flashcard không có EXP.
- Badge bonus theo từng bậc 0,5%, cộng mọi bậc đã mở, hiện tối đa 77% với 43 huy hiệu. Huy hiệu mới có hiệu lực từ lượt tiếp theo; snapshot cũ không được tính lại.
- Ngày học/streak theo `Asia/Ho_Chi_Minh`. Hai domain vocabulary/essential có thể có cùng attempt ID mà vẫn là nguồn ledger khác nhau.
- ETS toàn đề 120 phút, tự nộp hết giờ; Part không giới hạn thời gian; bỏ trống tính sai. Giữ draft theo account/test/Part và payload pending để thử lại.
- ETS không phát EXP hoặc ngày học theo SQL/source hiện tại; không tự đổi chính sách trong lúc port. Không thêm quy đổi 990 hoặc transcript chưa kiểm chứng.
- Admin cấp tài khoản; không có đăng ký công khai. Learner không được sửa role hoặc tác động tài khoản admin; khóa/mở khóa giữ lịch sử.

## 8. Các điểm cần xác minh khi bắt đầu triển khai

- Snapshot tài khoản/hash và dữ liệu người dùng thật; số lượng thực tế chưa biết.
- Trạng thái triển khai 5 migration Supabase: `docs/ets-2024.md` ghi ETS migration từng chưa áp dụng ở remote, không đủ để kết luận trạng thái hiện nay.
- Vị trí/bộ audio gốc ETS đang thiếu; time range trong dữ liệu còn đó nhưng cần file tương ứng.
- PostgreSQL đích cho dev/test/production, nơi deploy và phương án phục vụ media/TTS Python.
- Khả năng giữ nguyên origin khi cutover: draft ETS/theme/tab đang ở localStorage của origin cũ; đổi hostname/protocol/port không tự mang dữ liệu này sang.
- So sánh giao diện thật ở desktop/mobile, light/dark và các trạng thái loading/lỗi/kết quả; chưa làm trong khảo sát này.

## 9. Kiểm chứng đã thực hiện

| Kiểm tra | Kết quả ngày 08/12/2026 | Giới hạn |
| --- | --- | --- |
| Source cũ: `npm test` | 112 pass, 0 fail, 0 skip; exit 0 | 32 file `tests/*.test.ts`; không bao gồm `tests/tts.test.mjs` và test nằm cạnh component |
| Source chính: `npm run types:check` | Đạt, exit 0 | Không chứng minh Rust build hoặc tính năng TOEIC đã có |
| Kiểm kê JSON/media | Số lượng như mục 4; 498 đường dẫn public tham chiếu tồn tại | Chưa nghe/đọc từng tài nguyên |
| Cargo metadata offline | Chưa lấy được đầy đủ do cache thiếu `addr2line v0.27.1` | Không coi là lỗi code hoặc kết luận build Rust thất bại; chưa chạy test/clippy/build Rust |
| Live Auth/database/browser | Chưa thực hiện | Cần môi trường kiểm thử và dữ liệu được phép dùng |

Không chạy live Supabase test vì đó không phải yêu cầu của giai đoạn khảo sát.

## 10. Trạng thái workspace phải bảo toàn

- Source chính có thay đổi sẵn ở `vite.config.ts`: `detectTls` và host thành `toeic-training.test`.
- Source cũ có thay đổi sẵn ở `app/(learning)/page.tsx`, `app/(learning)/achievements/page.tsx`, `app/(learning)/tu-vung/page.tsx`, `lib/auth-server.ts`, `proxy.ts` và file mới `lib/local-preview.ts`.
- Những thay đổi trên không thuộc commit tài liệu phân tích. Không reset, sửa hoặc gộp chúng vào commit này.

Lộ trình sơ bộ được lưu tại [kế hoạch chuyển đổi](../plans/2026-12-08-toeic-training-migration.md).
