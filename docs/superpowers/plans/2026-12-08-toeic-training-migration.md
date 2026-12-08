# TOEIC Training PostgreSQL Migration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Chuyển giao diện, nội dung, chức năng, tài khoản và dữ liệu học từ Next.js/Supabase trong `toeic-training-old` sang Laravel for Rust/PostgreSQL trong `toeic-training`.

**Architecture:** PostgreSQL là kho runtime cho cả nội dung và dữ liệu người dùng; JSON cũ là nguồn import và đối chiếu. Laravel for Rust xử lý session auth, policies, chấm bài và transaction; React/Inertia render giao diện và giữ tương tác trình duyệt. Media phục vụ từ filesystem/object storage, database lưu metadata.

**Tech Stack:** Laravel for Rust 0.2.0, Rust edition 2024, PostgreSQL, Inertia 3, React 19, TypeScript, Tailwind 4, Vite Plus; Python Edge TTS cho chức năng phát âm hiện có.

**Spec:** [Phân tích và quyết định chuyển đổi](../specs/2026-12-08-source-migration-analysis.md).

**Trạng thái:** Bản lộ trình sơ bộ được lưu theo yêu cầu checkpoint ngày 08/12/2026. Quyết định PostgreSQL và native auth đã chốt; schema chi tiết, test fixtures và thao tác cutover thật còn phải hoàn thiện sau preflight. Chưa có task triển khai nào được thực hiện.

## Global Constraints

- `toeic-training` là source chính; không thay bằng một ứng dụng Rust độc lập hoặc một app Next.js mới.
- PostgreSQL lưu cả nội dung và dữ liệu người dùng. Sau cutover không phụ thuộc Supabase Auth, RPC hoặc JSON nguồn cho runtime.
- Giữ UUID tài khoản, lesson slug, word ID, unit/question ID, attempt ID và reward version hiện có.
- Giữ nội dung và hành vi hiện có trước; không thêm CMS, tính năng AI, module học mới hoặc đổi công thức EXP trong cùng đợt port.
- Migrations mới theo hướng forward-only; không sửa/xóa migration đã chạy ở môi trường dùng chung.
- Dữ liệu import chứa hash/password/session không được commit hoặc in vào log. Không cần mật khẩu plaintext của người dùng để lập kế hoạch/import hash tương thích.
- Nội dung trước khi chấm không được chứa đáp án/lời giải/transcript bị giới hạn trong props hoặc bundle client.
- Kế hoạch UI lấy nhận diện/layout hiện tại của source cũ làm mốc; phải nghiệm thu bằng trình duyệt ở lúc thực thi.
- Mọi ghi học tập đều xác thực owner, kiểm tra tài khoản hoạt động, chống ghi trùng và chạy trong transaction phù hợp.
- Giữ nguyên các thay đổi sẵn có của cả hai workspace; checkpoint chỉ commit tài liệu.

## Review Focus

1. Hash cũ thiếu/không tương thích hoặc password Unicode dài: tài khoản phải có đường khôi phục rõ ràng, không double-hash hoặc âm thầm thay mật khẩu. Kiểm chứng ở Task 3 và 9.
2. Nộp lại sau mất mạng, hai request đồng thời, account bị khóa giữa hai request: không nhân đôi lịch sử, counter hoặc EXP. Kiểm chứng ở Task 4, 5 và 7.
3. Shared Word Review/Word Families và grammar dùng chung engine: không nhân bản câu hoặc đổi ID làm lệch lịch sử. Kiểm chứng ở Task 2, 5 và 6.
4. Sát nửa đêm Việt Nam, mốc level/badge và lịch sử reward v1/v2: giữ ngày học, thứ tự sự kiện và snapshot cũ. Kiểm chứng ở Task 4 và 9.
5. Đổi origin, reload khi ETS hết giờ, audio thiếu hoặc Range không hợp lệ: giữ draft/pending đúng account và phản hồi lỗi có thể khôi phục. Kiểm chứng ở Task 7 và 10.

## Thứ tự thực hiện

| Đợt | Task | Kết quả có thể nghiệm thu |
| --- | --- | --- |
| Chuẩn bị | 1 | Baseline, snapshot contract, môi trường PostgreSQL test và bản đồ media |
| Nội dung | 2 | Import được toàn bộ kho nội dung vào PostgreSQL, đối chiếu đủ số lượng/ID |
| Nền ứng dụng | 3 | Layout + đăng nhập Laravel bằng tài khoản native, phân quyền hoạt động |
| Engine học | 4–5 | Chấm/lưu từ vựng, Essential/ngữ pháp, tiến độ, EXP, retry đúng |
| Màn hình học | 6 | Trang chủ, thư viện, bài từ, Essential và ngữ pháp chạy từ PostgreSQL |
| Luyện đề | 7 | ETS có timer/draft/history; audio đầy đủ khi bổ sung nguồn |
| Thành tích/quản trị | 8 | Thành tích, level, huy hiệu và quản lý tài khoản tương đương |
| Dữ liệu thật | 9 | Dry-run import toàn bộ tài khoản/lịch sử, báo cáo đối chiếu đạt |
| Nghiệm thu/cutover | 10 | Browser + test/build đạt; chuyển traffic và mở ghi có kiểm soát |

## Task 1: Khóa baseline và chuẩn bị chuyển đổi

**Files:** cập nhật tài liệu khảo sát; tạo `docs/migrations/content-manifest.json` và `docs/migrations/cutover.md` khi triển khai. Fixtures dùng dữ liệu giả ở `tests/fixtures/migration/`. Không lưu snapshot thật trong Git.

**Interfaces:** Manifest có version, source commit, domain, số record, ID và checksum. Snapshot người dùng có version/fingerprint, metadata export và từng bảng; không chứa secret trong báo cáo tổng kết.

- [ ] Ghi lại source commit và diff được dùng làm mốc; chụp UI hiện tại ở desktop/mobile và light/dark, bao gồm kết quả/lỗi/loading.
- [ ] Xác nhận PostgreSQL dev/test tách dữ liệu thật; hoàn tất dependency cache và chạy baseline Rust trước khi thay code.
- [ ] Định nghĩa snapshot thống nhất cho Auth/profile, history, progress, awards, ledger và audit; kiểm tra khả năng export hash được cấp quyền.
- [ ] Lập manifest của JSON runtime và media, phân biệt source authoring/OCR/correction. Ghi audio ETS đang thiếu và nơi sẽ cung cấp.
- [ ] Tạo fixture hồi quy từ các test cũ cho grading, reward và state; fixture chứa input/expected cố định, không sao chép đáp án fixture vào code xử lý.

**Đạt khi:** có baseline tái lập, biết nguồn mỗi domain và đầu vào nào còn thiếu; chưa sửa live database.

## Task 2: Schema và importer nội dung PostgreSQL

**Files dự kiến:**

- `database/migrations/2026_12_08_000001_create_learning_content.rs` (tách thêm migration nếu cần để review rõ).
- `src/models/vocabulary.rs`, `exercise.rs`, `grammar.rs`, `ets.rs`, `progression.rs` và re-export `src/models/mod.rs`.
- `src/console/import_content.rs`, `src/actions/content_import.rs`, `src/console/mod.rs`.
- `tests/content_import.rs`, `tests/content_catalog.rs`.

**Interfaces:** Lệnh dự kiến `cargo run -- content:import --source <old-root> --dry-run`; chỉ ghi khi có `--apply`. Import trả báo cáo count, duplicate, missing reference và checksum theo version; chạy lại version giống hệt không tạo trùng. Đường dẫn là argument, không hardcode đường dẫn máy của tác giả.

- [ ] Thiết kế bảng vocabulary lessons/words/examples/families; grammar categories/lessons/blocks; exercise units/questions và liên kết unit-bài; ETS tests/parts/groups/questions/choices; progression levels/realms/badge milestones. Dùng JSONB cho block/table/media metadata phù hợp.
- [ ] Viết test import giữ 74 bài/1.670 mục từ chính; 891 dòng family; 460 unit Essential/1.940 câu duy nhất; 9 category/87 bài/112 câu grammar; 10 đề/2.000 câu ETS; 200 level/42 realm/43 badge.
- [ ] Deduplicate Word Review theo unit ID; giữ thứ tự và quy tắc tạo practice ID Word Families. Import compiled data cùng examples; không áp correction lần hai.
- [ ] Thêm content version, các unique constraint/foreign key và thứ tự ổn định. Giữ nguồn/trang/correction note để truy vết; lịch sử có snapshot độc lập.
- [ ] Tạo truy vấn/model projection công khai chỉ trả trường được xem; test không lộ answer, explanation, private transcript. Nội dung ETS Parts 1–2 giữ quy tắc ẩn phần lời nói.
- [ ] Chạy import dry-run/apply trên PostgreSQL kiểm thử, chạy lại để xác nhận idempotency và so sánh nội dung/ID với nguồn, không chỉ so count.

**Đạt khi:** ứng dụng có thể lấy từng bài từ PostgreSQL, không đọc source JSON trong request; mọi nội dung/ID và tài nguyên tham chiếu đối chiếu được.

## Task 3: Tài khoản UUID, auth native và layout chung

**Files dự kiến:** `database/migrations/2026_12_08_000002_create_learning_accounts.rs`; `src/models/user.rs`; `src/http/handlers/auth.rs`; `src/http/middleware/active_account.rs`; `src/app.rs`; `src/routes/web.rs`; `src/http/middleware/handle_inertia_requests.rs`; `resources/views/app.html`; `resources/css/app.css`; `resources/js/layouts/AppLayout.tsx`; `resources/js/pages/Auth/Login.tsx`; `resources/js/types/auth.ts`; `tests/auth.rs`.

**Interfaces:** `User` dùng UUID, table `accounts`, email, role, disabled, hash, remember token, trạng thái credential và timestamps. Shared prop `auth.user` chỉ có id/email/name/role. Session auth dùng `Authenticated<User>`; password/hash/token không serialize. Giữ `/login` và deep link an toàn; form dùng Inertia.

- [ ] Tạo migration mới, map model User sang bảng UUID và đăng ký một session guard. Dùng `web_sessions` với UUID user_id nếu chọn database driver; cấu hình bảng phiên riêng.
- [ ] Viết HTTP test đăng nhập thành công/thất bại, logout, guest redirect, deep link, account disabled ở request kế tiếp, learner không vào admin và rate limiting đăng nhập.
- [ ] Test nhập hash giả bcrypt các prefix hỗ trợ, xác thực mật khẩu cũ và bảo đảm không hash lại chuỗi hash khi import. Kiểm tra Unicode/>72-byte trước khi chốt luồng credential legacy.
- [ ] Port font/palette/layout/menu/breadcrumb/skip link, đổi Next Link/navigation sang Inertia. Dùng `lang="vi"` ở root; giữ English typography và theme initialization.
- [ ] Chuyển login/logout sang form có CSRF; không thêm đăng ký công khai hoặc tự động dùng lại token Supabase.

**Đạt khi:** người dùng kiểm thử đăng nhập bằng Laravel, role/disabled có hiệu lực và layout hoạt động trên cả mobile/desktop.

## Task 4: Engine từ vựng, tiến độ, EXP và huy hiệu

**Files dự kiến:** `src/actions/vocabulary.rs`, `src/actions/progression.rs`, `src/actions/achievements.rs`; `src/models/learning.rs`; `src/http/handlers/learning_sessions.rs`; `database/migrations/2026_12_08_000003_create_learning_records.rs`; `tests/vocabulary_grading.rs`, `tests/learning_sessions.rs`, `tests/progression.rs`, `tests/achievements.rs`.

**Interfaces:** Giữ cấu trúc JSON request/result của `lib/learning/types.ts` và `lib/progression/types.ts`; `user_id` luôn lấy từ session. Route JSON cùng origin dự kiến `GET/POST /api/learning` đặt trong web middleware/session/CSRF, không mặc nhiên đặt vào stateless `src/routes/api.rs`.

- [ ] Port normalize/grade, meanings/aliases, family scope, fullTest eligibility theo fixture của source cũ; test tiếng Việt có dấu và hai hướng.
- [ ] Tạo `learning_sessions`, `word_progress`, `activity_days`, `achievement_awards`, `learning_exp_ledger`; unique theo owner/attempt và owner/source type/source ID. Giữ nghiệp vụ ID của request dù model có primary key nội bộ.
- [ ] Port reward v1/v2, bonus bằng số nguyên, mốc 80%, learned/reset, 200 level/42 realm và 43 badge; phân biệt current progress với ever-mastered.
- [ ] Action lưu khóa account, kiểm tra active/pending, tìm duplicate/conflict, xác thực parent retry, tính huy hiệu có trước lượt, chấm/tính thưởng và ghi tất cả trong một transaction.
- [ ] Test replay không tăng counter/EXP, payload khác trả 409, hai request đồng thời, owner isolation, rollover ngày Việt Nam và backfill pending trả lỗi giữ bài để retry.

**Đạt khi:** HTTP save/read đúng schema cũ; mọi side effect nhất quán và tính thưởng tương đương fixture đã đối chiếu.

## Task 5: Engine bài tập Essential và ngữ pháp

**Files dự kiến:** `src/actions/exercises.rs`; `src/http/handlers/exercise_sessions.rs`; bổ sung `src/models/learning.rs`; `tests/exercise_sessions.rs`, `tests/exercise_public.rs`.

**Interfaces:** Giữ `ExerciseRequest`, `ExerciseResult` và `PublicBookUnit` từ `lib/essential/types.ts`. `GET/POST /api/essential` tương thích là phương án giảm thay đổi frontend; route chạy web/session/CSRF như Task 4. Unit đọc từ PostgreSQL, không dùng JS server catalog.

- [ ] Test đủ câu/scope, alternatives đáp án được phép, unknown IDs, input rỗng và boundary thời gian.
- [ ] Chỉ cho retry câu sai từ parent của đúng user/unit; giữ parent link khi save lỗi.
- [ ] Dùng chung unit engine cho Essential/grammar; ghi result, activity, ledger và reward trong transaction như Task 4.
- [ ] Test Context/Reading translation/explanation trả sau chấm, public projection trước chấm không lộ trường private.
- [ ] Kiểm tra shared Word Review không tạo history/EXP sai do nhân bản unit.

**Đạt khi:** bài tập Essential và grammar chấm/lưu/đọc lại/retry đúng; giao thức đủ cho component cũ đã port.

## Task 6: Các màn hình học, loading và phát âm

**Files dự kiến:** `src/http/handlers/home.rs`, `vocabulary.rs`, `grammar.rs`; `resources/js/pages/Home.tsx`, `Vocabulary/Index.tsx`, `Vocabulary/Show.tsx`, `Grammar/Index.tsx`, `Grammar/Category.tsx`, `Grammar/Show.tsx`; `resources/js/components/vocabulary/`, `grammar/`, `ui/`; `src/services/pronunciation.rs`; `src/http/handlers/pronunciations.rs`; `src/config/services.rs`; `scripts/tts.py`; `requirements.txt`; `tests/learning_pages.rs`, `tests/pronunciations.rs`; cập nhật `tests/welcome.rs` khi thay trang chào.

**Interfaces:** Giữ URL nguồn, public DTO từ Tasks 2/4/5 và API result tương thích. Backend render Inertia theo trang, chỉ gửi bài đang mở. TTS giữ `/api/tts?text=...` và response audio/error hiện có.

- [ ] Port trang chủ/thư viện/detail; tìm không dấu, filter, source groups, ví dụ song ngữ, thứ tự từ theo nhớ và điều hướng bài.
- [ ] Port Flash Card, Writing, Test hai dạng, family option, history và ôn câu sai; đổi Next dynamic thành React lazy/Suspense khi phù hợp.
- [ ] Port năm section Essential, lý thuyết/bảng ngữ pháp và workspace dùng engine chung; bảo toàn trạng thái khi đổi tab, timer tính thời gian active và dừng audio.
- [ ] Tất cả mutation JSON gửi CSRF và xử lý 401/409/419/422/503; lưu nguyên payload pending khi thử lại. Form tài khoản/auth dùng Inertia Form/useForm.
- [ ] Port TTS bằng process arguments riêng, không shell; giữ text tối đa 200 ký tự, timeout 20 giây, cache 100 mục, tối đa 4 yêu cầu tạo khác nhau đồng thời, response private cache. Test bằng process fake, không gọi dịch vụ thật trong suite.
- [ ] Nghiệm thu loading/lỗi/rỗng, bàn phím, screen reader labels, desktop/mobile/light/dark. Không lấy README audio lỗi thời làm nguồn quyết định hành vi.

**Đạt khi:** toàn bộ đường đi từ trang chủ đến bài học chạy từ PostgreSQL, học/lưu/reload được, không còn Next import hoặc server-only data lọt vào bundle.

## Task 7: ETS 2024 và audio

**Files dự kiến:** `src/http/handlers/ets_tests.rs`, `ets_practice.rs`, `ets_sessions.rs`, `ets_audio.rs`; `src/actions/ets.rs`; `src/models/ets.rs`; `resources/js/pages/Ets/Index.tsx`, `Ets/Show.tsx`, `Ets/Practice.tsx`; `resources/js/components/ets/`; `tests/ets.rs`, `tests/ets_audio.rs`.

**Interfaces:** Giữ URL `/ets-2024`, `/{testId}`, `/{testId}/practice?part=...`, API result và `draftKey = ets-2024:{userId}:{testId}:{part}`. Giữ user UUID để draft cùng origin còn có thể đọc.

- [ ] Test nội dung đủ 10×200 câu, Part scope, không lộ đáp án/transcript/lời nói Part 1–2 trước chấm, blanks tính sai và không quy đổi điểm 990.
- [ ] Port timer deadline 7.200.000ms toàn đề; Part không deadline, đánh dấu câu, chuyển group/phiếu trả lời, submit confirmation, autosubmit và pending replay sau reload.
- [ ] Lưu `ets_sessions` owner-scoped, idempotent/conflict-safe; không ghi reward, activity hoặc streak.
- [ ] Bổ sung media gốc ETS từ nguồn đã xác minh; database lưu path/time range. Route audio phải xác thực, hỗ trợ 200/206/416 và Range/suffix, không cho path traversal, không buffer cả file lớn.
- [ ] Nếu thay origin, thêm bước export/import draft phía trình duyệt hoặc hoàn tất/nộp draft trên origin cũ trước cutover; không hứa tự chuyển localStorage bằng server importer.

**Đạt khi:** làm toàn đề/từng Part, nghe/seek audio, reload/draft/nộp lại và đọc history hoạt động. Thiếu audio gốc thì phần audio của task chưa đạt, không nghiệm thu full ETS.

## Task 8: Thành tích và quản lý tài khoản

**Files dự kiến:** `src/http/handlers/achievements.rs`, `admin/users.rs`, `admin/disabled_users.rs`, `admin/user_passwords.rs`; `resources/js/pages/Achievements/Index.tsx`, `Admin/Users/Index.tsx`; `resources/js/components/achievements/`, `progression/`; bổ sung policy/factory cùng `src/models/user.rs`; `tests/admin_users.rs`.

**Interfaces:** DTO achievements/progression giữ shape nguồn; admin resource handlers dùng index/store/update và subresource store/destroy thay vì gom custom verbs. Native hash/session thay Supabase Admin API.

- [ ] Port lịch hoạt động, streak, mốc huy hiệu, ngày đạt, bộ lọc, level card và reward popup; ngày hiển thị do server cấp để tránh SSR lệch.
- [ ] Giữ phân trang ổn định và tổng chính xác, không dùng truy vấn bị giới hạn mặc định làm cắt lịch sử/EXP.
- [ ] Tạo/khóa/mở khóa/đặt mật khẩu learner; cấm learner/admin UI thay role hoặc sửa chính account admin. Password mới theo chính sách byte đã chốt ở Task 3, hiển thị giới hạn rõ ràng.
- [ ] Test đổi mật khẩu thu hồi phiên native phù hợp; account thiếu credential có thể được admin phục hồi, không cần thêm SMTP hoặc đăng ký công khai.

**Đạt khi:** dữ liệu thành tích tương đương source và mọi thao tác admin được authorization phía server.

## Task 9: Import tài khoản, mật khẩu và lịch sử thật

**Files dự kiến:** `src/console/import_legacy_accounts.rs`, `src/console/import_legacy_learning.rs`; `src/actions/legacy_import.rs`; migration audit; `tests/legacy_import.rs`; cập nhật `docs/migrations/cutover.md`.

**Interfaces:** Lệnh import mặc định dry-run, chỉ ghi với `--apply`; input snapshot có fingerprint/version, báo cáo không chứa secret. Tách dry-run credentials/content/history nhưng apply theo thứ tự tài khoản → lịch sử → progress/awards/ledger/audit với FK/transaction nhất quán.

- [ ] Audit snapshot nhất quán, giữ UUID và typed `PasswordHash`; tài khoản thiếu/hash không phù hợp được đưa vào báo cáo credential remediation, không bị bỏ qua.
- [ ] Import request/result, retry linkage, source sequence/timestamp, word status/counters, ngày học, badge earned date, ledger/calculation v1/v2, ETS và dấu vết legacy/backfill.
- [ ] Unique owner/attempt/source constraints bảo vệ replay. Giữ thứ tự ở các timestamp bằng nhau và điều chỉnh sequence đích sau import nếu dùng identity.
- [ ] Test snapshot chạy lại không nhân đôi; lỗi giữa đợt rollback/resume an toàn; conflict không ghi đè dữ liệu mới; unknown lesson/unit không được bỏ âm thầm.
- [ ] Đối chiếu từng account: count history theo domain, trạng thái từ, activity dates, badges, tổng ledger EXP và sample kết quả. Test đăng nhập account kiểm thử với hash thật được cung cấp an toàn.
- [ ] Legacy SQLite chỉ nhập khi có file thật chưa được đưa vào snapshot Supabase và xác minh đích/mapping rõ; không nhập trùng dữ liệu đã chuyển trước đó.
- [ ] Tách database rehearsal và database final. Bản final nhập từ snapshot đầy đủ sau khi khóa mọi đường ghi nguồn; không dùng conflict handling của replay để ghi đè dữ liệu rehearsal bằng snapshot mới. Nếu cần delta phải thiết kế change capture cho cả insert/update/delete trước, không suy ra chỉ từ `created_at`.

**Đạt khi:** dry-run và rehearsal PostgreSQL khớp dữ liệu; có danh sách account credential cần xử lý và phương án cho từng nhóm trước cutover.

## Task 10: Kiểm chứng, phát hành và chuyển lưu lượng

**Files:** hoàn thiện `docs/migrations/cutover.md`, `.env.example`/cấu hình deploy và test hồi quy của các task tương ứng; snapshot/backup thật nằm ngoài Git.

- [ ] Chạy `cargo fmt --check`, `cargo clippy --all-targets`, `cargo test`, `npm run types:check`, `npm run check`, `npm run build`; chỉ chạy `npm run build:ssr` nếu deploy bật SSR.
- [ ] Chạy browser hai account + admin: đăng nhập, học/lưu/reload/retry, owner isolation, khóa tài khoản, đổi mật khẩu, thành tích và ETS; desktop/mobile, sáng/tối, mạng lỗi và session hết hạn.
- [ ] Kiểm tra 100% nội dung/ID/media references và các câu có correction; kiểm tra response/bundle không lộ private answers. Đo trang danh mục/bài/ETS với PostgreSQL trước khi thêm cache; không dùng cảm tính về tốc độ JSON/DB.
- [ ] Cấu hình native app/session/database/media/TTS Python, backup, health check và log không chứa secret. Không còn biến Supabase cần thiết cho runtime sau chuyển đổi.
- [ ] Backup nguồn/đích; khóa học tập, admin account/password và các script/dashboard ghi nguồn; export lại snapshot đầy đủ nhất quán, import vào database final mới chưa mở ghi, reconcile và smoke test rồi mới chuyển traffic/mở ghi. Profile chỉ có `created_at` nên delta thời gian không đủ để bắt update/delete/credential. Giữ URL cũ hoặc xử lý redirect/draft origin có chủ đích.
- [ ] Ghi rõ rollback trước khi mở ghi. Sau khi đã có dữ liệu mới, mặc định app mới chỉ đọc và sửa tiến để khôi phục, nguồn Supabase vẫn khóa ghi. Chỉ trở lại nguồn nếu đã kiểm thử đồng bộ ngược cả account/hash/password/disabled và dữ liệu học; giữ backup và source cũ đến khi nghiệm thu.

**Đạt khi:** check/build/test và nghiệp vụ thật có bằng chứng, dữ liệu đối chiếu khớp, media đầy đủ và có quy trình khôi phục có thể thực hiện.

## Baseline đã thực hiện ở checkpoint

- Source cũ: `npm test` đạt 112/112, exit 0; chưa chạy TTS `.mjs` và các test cạnh component.
- Source chính: `npm run types:check` đạt, exit 0.
- Chưa chạy Rust test/clippy/build; metadata offline thiếu cache `addr2line v0.27.1`.
- Chưa import hoặc sửa PostgreSQL/Supabase, chưa triển khai UI và chưa nghiệm thu browser.

## Những đầu vào chưa có

1. Snapshot Auth chứa hash được export hợp lệ cùng snapshot dữ liệu học nhất quán; chưa biết số lượng account/lịch sử thật.
2. Audio ETS gốc đang thiếu trong checkout.
3. PostgreSQL đích, cấu hình deploy/media và quyết định giữ/đổi origin production.

Các đầu vào này không cản việc lưu/commit phân tích hoặc chuẩn bị schema/test fixture; chúng cần được giải quyết trước khi nghiệm thu dữ liệu thật và cutover.
