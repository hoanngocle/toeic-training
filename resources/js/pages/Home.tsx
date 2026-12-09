import { useEffect, useRef, useState } from 'react';
import type { ReactNode, RefObject } from 'react';

import '../../css/home.css';
import heroImage from '../../images/peak-toeic-hero.jpg';
import realmImage from '../../images/peak-toeic-realm.jpg';
import vocabularyImage from '../../images/peak-toeic-vocabulary.jpg';
import grammarImage from '../../images/peak-toeic-grammar.jpg';
import listeningImage from '../../images/peak-toeic-listening.jpg';
import readingImage from '../../images/peak-toeic-reading.jpg';
import readAloudImage from '../../images/peak-toeic-read-aloud.jpg';
import speakingImage from '../../images/peak-toeic-speaking.jpg';
import etsImage from '../../images/peak-toeic-ets.jpg';
import footerImage from '../../images/peak-toeic-footer.png';

type IconName =
    | 'home'
    | 'book'
    | 'exam'
    | 'compass'
    | 'arrow'
    | 'search'
    | 'close'
    | 'menu'
    | 'flame'
    | 'help'
    | 'user'
    | 'chevron';
type Group = 'all' | 'knowledge' | 'skills';
type Course = {
    id: string;
    title: string;
    detail: string;
    description: string;
    image: string;
    imageAlt: string;
    group: Exclude<Group, 'all'>;
};

const courses: Course[] = [
    {
        id: 'tu-vung',
        title: 'Từ vựng',
        detail: '600+ từ cốt lõi',
        description:
            '600+ từ vựng TOEIC thiết yếu theo 15 chủ đề công sở, kèm thẻ ghi nhớ, phiên âm và ví dụ ngữ cảnh.',
        image: vocabularyImage,
        imageAlt: 'Học từ vựng TOEIC theo chủ đề',
        group: 'knowledge',
    },
    {
        id: 'ngu-phap',
        title: 'Ngữ pháp',
        detail: 'Part 5–6',
        description:
            '12 chuyên đề ngữ pháp cốt lõi cho Part 5–6: từ loại, thì động từ, mệnh đề quan hệ và cấu trúc đảo ngữ.',
        image: grammarImage,
        imageAlt: 'Hệ thống ngữ pháp TOEIC trọng tâm',
        group: 'knowledge',
    },
    {
        id: 'luyen-nghe',
        title: 'Luyện nghe',
        detail: 'Part 1–4',
        description:
            'Rèn phản xạ nghe Part 1–4 với giọng đọc đa quốc gia, kèm transcript song ngữ và mẹo tránh bẫy âm tương đồng.',
        image: listeningImage,
        imageAlt: 'Luyện nghe TOEIC Part 1 đến 4',
        group: 'skills',
    },
    {
        id: 'doc-hieu',
        title: 'Đọc hiểu',
        detail: 'Part 7',
        description:
            'Chiến lược xử lý đoạn đơn, đoạn kép và đoạn ba trong Part 7 giúp tìm thông tin chính xác và tiết kiệm thời gian.',
        image: readingImage,
        imageAlt: 'Đọc hiểu văn bản TOEIC Part 7',
        group: 'skills',
    },
    {
        id: 'luyen-doc',
        title: 'Luyện đọc',
        detail: 'Trọng âm & ngữ điệu',
        description:
            'Thực hành đọc thành tiếng từng đoạn thông báo và email công sở, chuẩn hóa trọng âm, nối âm và ngắt nghỉ tự nhiên.',
        image: readAloudImage,
        imageAlt: 'Luyện đọc thành tiếng và ngữ điệu',
        group: 'skills',
    },
    {
        id: 'luyen-noi',
        title: 'Luyện nói',
        detail: 'TOEIC Speaking',
        description:
            'Luyện phản xạ trả lời theo tình huống mô tả tranh, hỏi đáp và trình bày quan điểm sát cấu trúc TOEIC Speaking.',
        image: speakingImage,
        imageAlt: 'Luyện nói TOEIC Speaking',
        group: 'skills',
    },
];
const exam: Course = {
    id: 'ets-2024',
    title: 'Thi thử ETS 2024',
    detail: '200 câu · 120 phút',
    description: 'Trải nghiệm bộ đề TOEIC ETS 2024 với đồng hồ bấm giờ và giao diện làm bài trực quan.',
    image: etsImage,
    imageAlt: 'Bộ đề thi thử TOEIC ETS 2024',
    group: 'skills',
};
const filters: { id: Group; label: string }[] = [
    { id: 'all', label: 'Tất cả' },
    { id: 'knowledge', label: 'Kiến thức' },
    { id: 'skills', label: 'Kỹ năng' },
];
const realms = ['Phàm Nhân', 'Luyện Khí', 'Trúc Cơ', 'Kim Đan', 'Nguyên Anh', 'Hóa Thần'];
const days = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

const paths: Record<IconName, ReactNode> = {
    home: <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z" />,
    book: <path d="M12 5c-3-2-6-2-9-1v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6-1-9 1Zm0 0v15" />,
    exam: (
        <>
            <rect x="5" y="3" width="14" height="18" rx="2" />
            <path d="M9 8h6M9 12h6M9 16h3" />
        </>
    ),
    compass: (
        <>
            <circle cx="12" cy="12" r="9" />
            <path d="m16 8-2 6-6 2 2-6Z" />
        </>
    ),
    arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
    chevron: <path d="m9 5 7 7-7 7" />,
    search: (
        <>
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="m16 16 4.5 4.5" />
        </>
    ),
    close: <path d="m6 6 12 12M6 18 18 6" />,
    menu: <path d="M4 6h16M4 12h16M4 18h16" />,
    flame: (
        <path d="M13 3c1 5-4 5-4 9 0 2 1 3 3 3 3 0 4-3 3-5 3 2 5 5 3 8a7 7 0 0 1-12 0c-3-5 1-8 3-10-1 3 1 3 1 3 0-4 3-4 3-8Z" />
    ),
    help: (
        <>
            <circle cx="12" cy="12" r="9" />
            <path d="M9.5 9a2.5 2.5 0 1 1 4 2c-1.5 1-1.5 1-1.5 2M12 17h.01" />
        </>
    ),
    user: (
        <>
            <circle cx="12" cy="8" r="3.5" />
            <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
        </>
    ),
};

function Icon({ name, className = '' }: { name: IconName; className?: string }) {
    return (
        <svg
            className={`study-icon ${className}`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            {paths[name]}
        </svg>
    );
}
function normalize(text: string) {
    return text
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd')
        .trim();
}

export default function Home() {
    const [query, setQuery] = useState('');
    const [group, setGroup] = useState<Group>('all');
    const [selected, setSelected] = useState<Course | null>(null);
    const [notice, setNotice] = useState('');
    const [menuOpen, setMenuOpen] = useState(false);
    const previewHeading = useRef<HTMLHeadingElement>(null);
    const menuButton = useRef<HTMLButtonElement>(null);
    const noticeBox = useRef<HTMLDivElement>(null);
    const noticeTrigger = useRef<HTMLElement | null>(null);
    const visible = courses.filter(
        (course) =>
            (group === 'all' || course.group === group) &&
            normalize(`${course.title} ${course.detail} ${course.description}`).includes(normalize(query)),
    );

    useEffect(() => {
        if (!selected) return;
        previewHeading.current?.focus({ preventScroll: true });
        previewHeading.current?.scrollIntoView({
            block: 'nearest',
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        });
    }, [selected]);

    useEffect(() => {
        if (!notice) return;
        noticeBox.current?.focus({ preventScroll: true });
        noticeBox.current?.scrollIntoView({ block: 'nearest' });
    }, [notice]);

    function showNotice(message: string) {
        noticeTrigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        setNotice(message);
        setMenuOpen(false);
    }
    function dismissNotice() {
        setNotice('');
        noticeTrigger.current?.focus();
    }
    function closePreview() {
        const id = selected?.id;
        setSelected(null);
        if (id) document.getElementById(`open-${id}`)?.focus({ preventScroll: true });
    }
    const nav = (
        <>
            <a className="study-nav-link is-current" href="#top" aria-current="page" onClick={() => setMenuOpen(false)}>
                <Icon name="home" />
                Tổng quan
            </a>
            <a className="study-nav-link" href="#noi-dung" onClick={() => setMenuOpen(false)}>
                <Icon name="book" />
                Nội dung học
            </a>
            <a className="study-nav-link" href="#luyen-de" onClick={() => setMenuOpen(false)}>
                <Icon name="exam" />
                Luyện đề ETS
            </a>
            <a className="study-nav-link" href="#hanh-trinh" onClick={() => setMenuOpen(false)}>
                <Icon name="compass" />
                Hành trình
            </a>
        </>
    );

    return (
        <div className="study-home" id="top">
            <a href="#main" className="study-skip">
                Đến nội dung chính
            </a>
            <aside className="study-rail" aria-label="Thanh bên">
                <a href="#top" className="study-brand">
                    PeakTOEIC<span>.</span>
                    <small>Không gian học TOEIC</small>
                </a>
                <nav aria-label="Điều hướng chính">{nav}</nav>
                <div className="study-rail-bottom">
                    <p>
                        Mỗi ngày,
                        <br />
                        <strong>một bước tiến.</strong>
                    </p>
                    <button
                        onClick={() =>
                            showNotice(
                                'Chọn nội dung học, dùng bộ lọc hoặc tìm kiếm để tìm phần bạn muốn luyện. Các bài học sẽ được kết nối ở bước tiếp theo.',
                            )
                        }
                    >
                        <Icon name="help" />
                        Hướng dẫn sử dụng
                    </button>
                </div>
            </aside>
            <div className="study-workspace">
                <header
                    className="study-topbar"
                    onKeyDown={(event) => {
                        if (event.key === 'Escape' && menuOpen) {
                            setMenuOpen(false);
                            menuButton.current?.focus();
                        }
                    }}
                >
                    <a href="#top" className="study-mobile-brand">
                        PeakTOEIC<span>.</span>
                        <small className="study-mobile-preview">Bản xem trước</small>
                    </a>
                    <div className="study-breadcrumb">
                        Không gian học tập
                        <Icon name="chevron" />
                        <span>Tổng quan</span>
                    </div>
                    <div className="study-topbar-actions">
                        <span className="study-preview-label">Bản xem trước</span>
                        <button
                            className="study-button study-login"
                            onClick={() =>
                                showNotice(
                                    'Bản xem trước chưa hỗ trợ đăng nhập. Tài khoản và tiến độ thật sẽ được kết nối trong bước tiếp theo.',
                                )
                            }
                        >
                            <Icon name="user" />
                            <span>Đăng nhập</span>
                        </button>
                        <button
                            ref={menuButton}
                            className="study-icon-button study-menu-button"
                            aria-label={menuOpen ? 'Đóng điều hướng' : 'Mở điều hướng'}
                            aria-controls={menuOpen ? 'mobile-navigation' : undefined}
                            aria-expanded={menuOpen}
                            onClick={() => setMenuOpen(!menuOpen)}
                        >
                            <Icon name={menuOpen ? 'close' : 'menu'} />
                        </button>
                    </div>
                    {menuOpen && (
                        <nav className="study-mobile-nav" id="mobile-navigation" aria-label="Điều hướng mobile">
                            {nav}
                        </nav>
                    )}
                </header>
                {notice && (
                    <div className="study-notice" role="status" ref={noticeBox} tabIndex={-1}>
                        <Icon name="help" />
                        <p>{notice}</p>
                        <button className="study-icon-button" aria-label="Đóng thông báo" onClick={dismissNotice}>
                            <Icon name="close" />
                        </button>
                    </div>
                )}
                <div className="study-layout">
                    <main id="main" className="study-main" tabIndex={-1}>
                        <div className="study-page-heading">
                            <h1>Hôm nay, mình học gì?</h1>
                            <p>Một chút tập trung hôm nay. Một bước gần hơn tới mục tiêu.</p>
                        </div>
                        <section className="study-welcome" aria-labelledby="welcome-heading">
                            <div className="study-welcome-copy">
                                <h2 id="welcome-heading">
                                    Học theo từng chặng,
                                    <br />
                                    <span>tiến bộ theo cách của bạn.</span>
                                </h2>
                                <p>Chọn một nội dung phù hợp và bắt đầu chặng học mới.</p>
                                <a className="study-button study-button-light" href="#noi-dung">
                                    Chọn nội dung học
                                    <Icon name="arrow" />
                                </a>
                            </div>
                            <img
                                src={heroImage}
                                alt="Minh họa học viên luyện thi TOEIC với tai nghe và tài liệu trực tuyến"
                                className="study-welcome-image"
                                fetchPriority="high"
                                decoding="async"
                            />
                        </section>
                        <section id="noi-dung" className="study-library" aria-labelledby="library-heading">
                            <div className="study-section-heading">
                                <h2 id="library-heading">Nội dung học</h2>
                                <span>6 kỹ năng trọng tâm</span>
                            </div>
                            <div className="study-library-tools">
                                <div className="study-filters" role="group" aria-label="Lọc nội dung học">
                                    {filters.map((filter) => (
                                        <button
                                            key={filter.id}
                                            aria-pressed={group === filter.id}
                                            onClick={() => {
                                                setGroup(filter.id);
                                                setSelected(null);
                                            }}
                                        >
                                            {filter.label}
                                        </button>
                                    ))}
                                </div>
                                <div className="study-search">
                                    <Icon name="search" />
                                    <input
                                        type="search"
                                        aria-label="Tìm nội dung học"
                                        placeholder="Bạn muốn học gì?"
                                        value={query}
                                        onChange={(event) => {
                                            setQuery(event.target.value);
                                            setSelected(null);
                                        }}
                                    />
                                    {query && (
                                        <button
                                            className="study-icon-button"
                                            aria-label="Xóa tìm kiếm"
                                            onClick={() => setQuery('')}
                                        >
                                            <Icon name="close" />
                                        </button>
                                    )}
                                </div>
                            </div>
                            <p className="study-result-count" role="status">
                                {visible.length} nội dung{group !== 'all' || query ? ' phù hợp' : ' để bắt đầu'}
                            </p>
                            {selected && selected.id !== exam.id && (
                                <CoursePreview course={selected} headingRef={previewHeading} onClose={closePreview} />
                            )}
                            {visible.length ? (
                                <div className="study-course-grid">
                                    {visible.map((course) => (
                                        <button
                                            className={`study-course${selected?.id === course.id ? ' is-selected' : ''}`}
                                            key={course.id}
                                            id={`open-${course.id}`}
                                            aria-expanded={selected?.id === course.id}
                                            aria-controls={selected?.id === course.id ? 'course-preview' : undefined}
                                            onClick={() => setSelected(selected?.id === course.id ? null : course)}
                                        >
                                            <img
                                                src={course.image}
                                                alt={course.imageAlt}
                                                loading="lazy"
                                                decoding="async"
                                            />
                                            <span className="study-course-copy">
                                                <strong>{course.title}</strong>
                                                <span>{course.detail}</span>
                                                <span className="study-course-action">
                                                    Xem nội dung
                                                    <Icon name="arrow" />
                                                </span>
                                            </span>
                                        </button>
                                    ))}
                                </div>
                            ) : (
                                <div className="study-empty">
                                    <Icon name="search" />
                                    <h3>Chưa tìm thấy nội dung phù hợp</h3>
                                    <p>Thử từ khóa khác hoặc xem lại tất cả nội dung học.</p>
                                    <button
                                        className="study-button study-button-primary"
                                        onClick={() => {
                                            setQuery('');
                                            setGroup('all');
                                        }}
                                    >
                                        Xem tất cả nội dung
                                    </button>
                                </div>
                            )}
                        </section>
                        <section id="luyen-de" className="study-exam-section" aria-labelledby="exam-heading">
                            <div className="study-section-heading">
                                <h2 id="exam-heading">Sẵn sàng thử sức?</h2>
                                <span>Luyện đề TOEIC</span>
                            </div>
                            <div className="study-exam">
                                <img src={etsImage} alt={exam.imageAlt} loading="lazy" decoding="async" />
                                <div className="study-exam-copy">
                                    <h3>Thi thử ETS 2024</h3>
                                    <p>Đưa những gì đã học vào một bài thi trọn vẹn.</p>
                                    <ul aria-label="Thông tin bài thi">
                                        <li>200 câu</li>
                                        <li>120 phút</li>
                                        <li>Listening & Reading</li>
                                    </ul>
                                    <button
                                        id="open-ets-2024"
                                        className="study-button study-button-primary"
                                        aria-expanded={selected?.id === exam.id}
                                        onClick={() => setSelected(selected?.id === exam.id ? null : exam)}
                                    >
                                        Xem bộ đề
                                        <Icon name="arrow" />
                                    </button>
                                </div>
                            </div>
                            {selected?.id === exam.id && (
                                <CoursePreview course={exam} headingRef={previewHeading} onClose={closePreview} />
                            )}
                        </section>
                        <footer className="study-footer">
                            <span>© 2026 PeakTOEIC</span>
                            <div>
                                <button
                                    onClick={() =>
                                        showNotice('Điều khoản sử dụng chưa được cung cấp trong bản xem trước.')
                                    }
                                >
                                    Điều khoản sử dụng
                                </button>
                                <button
                                    onClick={() =>
                                        showNotice('Chính sách bảo mật dữ liệu chưa được cung cấp trong bản xem trước.')
                                    }
                                >
                                    Chính sách bảo mật
                                </button>
                            </div>
                        </footer>
                    </main>
                    <aside className="study-support" id="hanh-trinh" aria-label="Tiến độ học tập">
                        <section className="study-progress" aria-labelledby="progress-heading">
                            <div className="study-panel-heading">
                                <h2 id="progress-heading">Hành trình của bạn</h2>
                                <span>Dữ liệu mẫu</span>
                            </div>
                            <div className="study-realm">
                                <img
                                    src={realmImage}
                                    alt="Nhân vật tu tiên tọa thiền tu luyện TOEIC"
                                    loading="lazy"
                                    decoding="async"
                                />
                                <div>
                                    <strong>Phàm Nhân</strong>
                                    <span>Level 1</span>
                                </div>
                            </div>
                            <div className="study-exp-label">
                                <strong>
                                    0 <span>EXP</span>
                                </strong>
                                <span>/ 281 EXP</span>
                            </div>
                            <progress max={281} value={0} aria-label="EXP level 1" />
                            <p className="study-exp-next">Còn 281 EXP đến level 2</p>
                            <ol className="study-realm-steps" aria-label="Các cảnh giới">
                                {realms.map((realm, index) => (
                                    <li
                                        className={index === 0 ? 'is-current' : ''}
                                        key={realm}
                                        aria-current={index === 0 ? 'step' : undefined}
                                    >
                                        <span aria-hidden="true" />
                                        {realm}
                                    </li>
                                ))}
                            </ol>
                            <div className="study-total-exp">
                                <span>Tổng tích lũy</span>
                                <strong>0 EXP</strong>
                            </div>
                        </section>
                        <section className="study-streak" aria-labelledby="streak-heading">
                            <div className="study-streak-title">
                                <Icon name="flame" />
                                <h2 id="streak-heading">Giữ nhịp học mỗi ngày</h2>
                            </div>
                            <p className="study-streak-value">
                                <strong>0</strong> ngày liên tiếp
                            </p>
                            <div className="study-week" aria-label="Tuần học mẫu chưa có hoạt động">
                                {days.map((day) => (
                                    <div key={day}>
                                        <span>{day}</span>
                                        <span className="study-week-mark" aria-hidden="true" />
                                    </div>
                                ))}
                            </div>
                            <p>Hoàn thành một bài học mỗi ngày để nối dài chuỗi ngày học.</p>
                            <span className="study-sample-note">Dữ liệu mẫu</span>
                        </section>
                        <section className="study-encouragement" aria-labelledby="encouragement-heading">
                            <img
                                src={footerImage}
                                alt="Minh họa học viên PeakTOEIC với tài liệu học tập"
                                loading="lazy"
                                decoding="async"
                            />
                            <h2 id="encouragement-heading">
                                Từng bước nhỏ,
                                <br />
                                một hành trình dài.
                            </h2>
                            <p>
                                Không cần học tất cả hôm nay.
                                <br />
                                Chỉ cần bắt đầu từ một nội dung.
                            </p>
                            <a href="#noi-dung">
                                Bắt đầu học ngay
                                <Icon name="arrow" />
                            </a>
                        </section>
                    </aside>
                </div>
            </div>
        </div>
    );
}

function CoursePreview({
    course,
    headingRef,
    onClose,
}: {
    course: Course;
    headingRef: RefObject<HTMLHeadingElement | null>;
    onClose: () => void;
}) {
    return (
        <section className="study-course-preview" id="course-preview" aria-labelledby="course-preview-heading">
            <div>
                <h3 id="course-preview-heading" ref={headingRef} tabIndex={-1}>
                    {course.title}
                </h3>
                <p>{course.description}</p>
                <span>Bài học chưa mở trong bản xem trước.</span>
            </div>
            <button className="study-icon-button" aria-label="Đóng xem trước" onClick={onClose}>
                <Icon name="close" />
            </button>
        </section>
    );
}
