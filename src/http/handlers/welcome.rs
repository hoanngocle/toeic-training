use laravel::head::{self, Head};
use laravel::inertia::{self, Page, props};

pub async fn show() -> Page {
    head::merge(
        Head::new()
            .exact_title("PeakTOEIC — Nền tảng học và luyện thi TOEIC theo chặng")
            .description("Học theo từng chặng, bứt phá điểm TOEIC cùng PeakTOEIC."),
    );

    inertia::render("Home", props! {})
}
