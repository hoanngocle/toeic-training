import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(new URL('../../../../toeic-training-old/package.json', import.meta.url));
const sharp = require('sharp');
const root = path.resolve(import.meta.dirname, '../../..');
const manifest = JSON.parse(await fs.readFile(path.join(import.meta.dirname, 'generation-manifest.json'), 'utf8'));
const assetDir = path.join(root, 'public/previews/cultivation-home/assets');
await fs.mkdir(assetDir, { recursive: true });
const deliveries = [];

for (const entry of manifest.assets) {
  const source = sharp(entry.generatedPath);
  const meta = await source.metadata();
  const isBackground = ['page-background', 'hero-landscape', 'sidebar-landscape'].includes(entry.name);
  let image = source;
  let crop = null;

  if (!isBackground && meta.hasAlpha) {
    const { data, info } = await source.clone().ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    let left = info.width, top = info.height, right = -1, bottom = -1;
    for (let y = 0; y < info.height; y++) {
      for (let x = 0; x < info.width; x++) {
        if (data[(y * info.width + x) * 4 + 3] > 24) {
          left = Math.min(left, x); top = Math.min(top, y);
          right = Math.max(right, x); bottom = Math.max(bottom, y);
        }
      }
    }
    if (right < left) throw new Error(`Empty alpha for ${entry.name}`);
    left = Math.max(0, left - 8); top = Math.max(0, top - 8);
    right = Math.min(info.width - 1, right + 8); bottom = Math.min(info.height - 1, bottom + 8);
    crop = { left, top, width: right - left + 1, height: bottom - top + 1 };
    image = image.extract(crop);
  }

  const maxEdge = entry.name.startsWith('icon-') ? 256 : entry.name === 'ornament-cloud' ? 384 : 2200;
  const escapedPrompt = entry.prompt.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  const xmp = `<x:xmpmeta xmlns:x="adobe:ns:meta/"><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"><rdf:Description rdf:about="" xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:description><rdf:Alt><rdf:li xml:lang="x-default">${escapedPrompt}</rdf:li></rdf:Alt></dc:description></rdf:Description></rdf:RDF></x:xmpmeta>`;
  const pngPath = path.join(assetDir, `${entry.name}.png`);
  await image.clone().resize({ width: maxEdge, height: maxEdge, fit: 'inside', withoutEnlargement: true })
    .withMetadata({ exif: { IFD0: { ImageDescription: entry.prompt, Software: 'OpenAI built-in image_gen; delivery alpha trim and encoding via sharp' } } })
    .withXmp(xmp)
    .png({ compressionLevel: 9 }).toFile(pngPath);
  const webpPath = path.join(assetDir, `${entry.name}.webp`);
  await sharp(pngPath).withMetadata().withXmp(xmp).webp({ quality: 90, alphaQuality: 100, effort: 5 }).toFile(webpPath);
  const delivered = await sharp(pngPath).metadata();
  if (!isBackground && !delivered.hasAlpha) throw new Error(`Transparency lost for ${entry.name}`);
  deliveries.push({ name: entry.name, png: `${entry.name}.png`, webp: `${entry.name}.webp`, width: delivered.width, height: delivered.height, hasAlpha: delivered.hasAlpha, sourceWidth: meta.width, sourceHeight: meta.height, crop, prompt: entry.prompt, processing: 'ImageGen artwork retained; transparent padding trimmed; size/format optimized.' });
  console.log(`${entry.name}: ${delivered.width}x${delivered.height}; alpha=${delivered.hasAlpha}`);
}

await fs.writeFile(path.join(import.meta.dirname, 'assets.json'), JSON.stringify({ generator: manifest.generator, assets: deliveries }, null, 2) + '\n');
console.log(`Prepared ${deliveries.length} individual assets.`);
