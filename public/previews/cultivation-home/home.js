const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const content = {
  vocabulary: { title: 'Bí kíp từ vựng', rows: [
    ['Lesson 1', 'display case · purchase · switch off', '40 từ'],
    ['Lesson 2', 'computer system · technician · supermarket', '40 từ'],
    ['Lesson 3', 'seminar · bottom · road construction', '40 từ'],
  ] },
  grammar: { title: 'Bí kíp ngữ pháp', rows: [
    ['Danh từ', 'Số ít, số nhiều, danh từ ghép và sở hữu cách.', '13 bài học'],
    ['Tính từ', 'Hậu tố, so sánh và phân biệt -ed với -ing.', '6 bài học'],
    ['Động từ', 'Các thì và cách dùng to V, V-ing.', '14 bài học'],
  ] },
  ets: { title: 'Thử thách TOEIC 2024', rows: [
    ['Test 01', 'Listening & Reading', '200 câu hỏi'],
    ['Test 02', 'Listening & Reading', '200 câu hỏi'],
    ['Test 03', 'Listening & Reading', '200 câu hỏi'],
  ] },
};
let previewTrigger;
let journeyTrigger;
function reveal(element) {
  element.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
}
function closePreview(restoreFocus = true) {
  $('#lesson-preview').hidden = true;
  $$('[data-open]').forEach(button => button.setAttribute('aria-expanded', 'false'));
  if (restoreFocus) previewTrigger?.focus({ preventScroll: true });
}
$$('[data-open]').forEach(button => button.addEventListener('click', () => {
  const key = button.dataset.open;
  previewTrigger = button;
  $('#preview-title').textContent = content[key].title;
  $('.lesson-list').replaceChildren(...content[key].rows.map(([title, description, meta]) => {
    const li = document.createElement('li');
    const heading = document.createElement('h3');
    const text = document.createElement('p');
    const info = document.createElement('p');
    heading.textContent = title; text.textContent = description; info.textContent = meta;
    info.className = 'lesson-meta'; li.append(heading, text, info); return li;
  }));
  $('#lesson-preview').hidden = false;
  $$('[data-open]').forEach(item => item.setAttribute('aria-expanded', String(item.dataset.open === key)));
  $('#preview-title').focus({ preventScroll: true });
  reveal($('#lesson-preview'));
}));
$('[data-close-preview]').addEventListener('click', () => closePreview());
$$('[data-journey]').forEach(button => {
  button.setAttribute('aria-controls', 'journey-detail');
  button.setAttribute('aria-expanded', 'false');
  button.addEventListener('click', () => {
    journeyTrigger = button;
    $('#journey-detail').hidden = false;
    $$('[data-journey]').forEach(item => item.setAttribute('aria-expanded', 'true'));
    $('#journey-detail').focus({ preventScroll: true });
    reveal($('#journey-detail'));
  });
});
function closeJourney() {
  $('#journey-detail').hidden = true;
  $$('[data-journey]').forEach(button => button.setAttribute('aria-expanded', 'false'));
  journeyTrigger?.focus({ preventScroll: true });
}
$('[data-close-journey]').addEventListener('click', closeJourney);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    const previewOpen = !$('#lesson-preview').hidden;
    const journeyOpen = !$('#journey-detail').hidden;
    if (!previewOpen && !journeyOpen) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (previewOpen) closePreview();
    else closeJourney();
  }
}, { capture: true });
