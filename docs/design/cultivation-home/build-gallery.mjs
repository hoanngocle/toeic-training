import fs from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '../../..');
const { assets } = JSON.parse(await fs.readFile(path.join(import.meta.dirname, 'assets.json'), 'utf8'));
const labels = {
  'page-background':'Nền trang · mây núi', 'hero-landscape':'Phong cảnh hero', 'hero-character':'Nhân vật và pháp thuật',
  'sidebar-landscape':'Nền sidebar', 'logo-pavilion':'Logo đình các', 'button-jade':'Nút ngọc · không chữ',
  'panel-frame':'Khung thẻ kỹ năng', 'realm-emblem':'Huy hiệu cảnh giới', 'skill-vocabulary':'Bí kíp từ vựng',
  'skill-grammar':'Cuộn ngữ pháp', 'skill-portal':'Cổng luyện đề', 'icon-home':'Icon trang chủ',
  'icon-book':'Icon từ vựng', 'icon-trophy':'Icon thành tích', 'icon-grammar':'Icon ngữ pháp',
  'icon-exam':'Icon luyện đề', 'icon-arrow':'Mũi tên', 'icon-headphones':'Icon nghe',
  'icon-layers':'Icon số lượng', 'icon-flask':'Icon luyện tập', 'ornament-cloud':'Họa tiết mây',
  'progress-panel':'Khung tiến độ', 'hero-frame':'Viền hero · rỗng giữa',
};
const html = `<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>23 asset ImageGen — E. SPACE</title><style>
*{box-sizing:border-box}body{margin:0;background:#f4f3ed;color:#1d4233;font:15px/1.6 system-ui,sans-serif}main{max-width:1360px;padding:35px 25px 55px;margin:auto}h1{font:600 32px/1.3 Georgia,serif;margin:18px 0 10px}p{max-width:75ch;color:#4b6356}a{color:inherit;text-underline-offset:4px}a:focus-visible{outline:3px solid #a88c43;outline-offset:4px}.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px;margin-top:28px}article{background:#fff;border:1px solid #d4dfd6;border-radius:12px;overflow:hidden}.image{height:190px;padding:16px;display:flex;align-items:center;justify-content:center;background-color:#d4ddd4;background-image:linear-gradient(45deg,#e8eee8 25%,transparent 25%),linear-gradient(-45deg,#e8eee8 25%,transparent 25%),linear-gradient(45deg,transparent 75%,#e8eee8 75%),linear-gradient(-45deg,transparent 75%,#e8eee8 75%);background-size:20px 20px;background-position:0 0,0 10px,10px -10px,-10px 0}.image img{max-width:100%;max-height:100%;object-fit:contain}.copy{padding:14px 16px 16px}h2{font-size:14px;margin:0 0 5px}code{font-size:11px;overflow-wrap:anywhere;color:#4b6356}.meta{font-size:11px;color:#607466;margin:5px 0 10px}.links{display:flex;gap:18px;font-size:12px}@media(max-width:1000px){.grid{grid-template-columns:repeat(3,minmax(0,1fr))}}@media(max-width:700px){.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.image{height:160px}h1{font-size:27px}main{padding-inline:16px}}@media(max-width:370px){.grid{grid-template-columns:1fr}}
</style></head><body><main><a href="index.html">← Về Home tiên hiệp</a><h1>23 asset, từng lớp riêng biệt.</h1><p>Tái tạo bằng ImageGen từ ảnh mẫu của bạn. Nền, nhân vật, khung, nút, huy hiệu và icon đều là file độc lập. Ô caro biểu diễn vùng trong suốt; chữ và dữ liệu trên Home được dựng bằng HTML.</p><div class="grid">${assets.map(asset => `<article><div class="image"><img src="assets/${asset.webp}" alt="${labels[asset.name]}" loading="lazy"></div><div class="copy"><h2>${labels[asset.name]}</h2><code>${asset.png}</code><p class="meta">${asset.width} × ${asset.height} · ${asset.hasAlpha ? 'Có alpha trong suốt' : 'Nền liền'}</p><div class="links"><a href="assets/${asset.png}" download>Tải PNG</a><a href="assets/${asset.webp}" download>Tải WebP</a></div></div></article>`).join('\n')}</div></main></body></html>`;
await fs.writeFile(path.join(root,'public/previews/cultivation-home/asset-gallery.html'), html);
console.log(`Gallery: ${assets.length} individually downloadable assets.`);
