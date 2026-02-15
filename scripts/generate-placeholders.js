const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const BASE = path.join(__dirname, '..', 'public', 'images');

// Dark background with earth-tone accent text overlay via SVG
function createPlaceholder(width, height, label) {
  const bg = '#111111';
  const accent = '#8B6F47';
  const fontSize = Math.max(14, Math.min(32, Math.floor(width / 20)));
  // Escape XML entities in label
  const safeLabel = label.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const svg = `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="${bg}"/>
  <rect x="${width*0.1}" y="${height*0.4}" width="${width*0.8}" height="2" fill="${accent}" opacity="0.5"/>
  <rect x="${width*0.1}" y="${height*0.6}" width="${width*0.8}" height="2" fill="${accent}" opacity="0.5"/>
  <text x="50%" y="50%" font-family="sans-serif" font-size="${fontSize}" fill="${accent}"
        text-anchor="middle" dominant-baseline="central">${safeLabel}</text>
  <rect x="0" y="0" width="100%" height="100%" fill="none" stroke="${accent}" stroke-width="2" opacity="0.3"/>
</svg>`;

  return sharp(Buffer.from(svg))
    .jpeg({ quality: 80 })
    .toBuffer();
}

const images = [
  // Hero
  { path: 'hero.jpg', w: 1920, h: 1080, label: 'JEEVAM — Hero' },

  // Stories covers and thumbs
  { path: 'stories/silent-stripes-cover.jpg', w: 1200, h: 800, label: 'Silent Stripes — Cover' },
  { path: 'stories/silent-stripes-thumb.jpg', w: 600, h: 400, label: 'Silent Stripes — Thumb' },
  { path: 'stories/giants-cover.jpg', w: 1200, h: 800, label: 'Giants — Cover' },
  { path: 'stories/giants-thumb.jpg', w: 600, h: 400, label: 'Giants — Thumb' },
  { path: 'stories/wings-cover.jpg', w: 1200, h: 800, label: 'Wings — Cover' },
  { path: 'stories/wings-thumb.jpg', w: 600, h: 400, label: 'Wings — Thumb' },

  // About
  { path: 'about-portrait.jpg', w: 800, h: 1000, label: 'About Portrait' },

  // Gallery
  { path: 'gallery/tiger-morning.jpg', w: 1200, h: 800, label: 'Tiger at Morning' },
  { path: 'gallery/elephant-dust.jpg', w: 1200, h: 800, label: 'Elephant in Dust' },
  { path: 'gallery/kingfisher-dive.jpg', w: 800, h: 1000, label: 'Kingfisher Dive' },
  { path: 'gallery/leopard-tree.jpg', w: 1000, h: 800, label: 'Leopard in Tree' },
  { path: 'gallery/deer-fog.jpg', w: 1200, h: 800, label: 'Deer in Fog' },
  { path: 'gallery/owl-night.jpg', w: 800, h: 1000, label: 'Owl at Night' },
  { path: 'gallery/flamingo-lake.jpg', w: 1200, h: 800, label: 'Flamingo Lake' },
  { path: 'gallery/rhino-grassland.jpg', w: 1200, h: 800, label: 'Rhino Grassland' },
  { path: 'gallery/cobra-hood.jpg', w: 800, h: 1000, label: 'Cobra Hood' },
  { path: 'gallery/eagle-flight.jpg', w: 1200, h: 800, label: 'Eagle in Flight' },
  { path: 'gallery/bison-herd.jpg', w: 1200, h: 800, label: 'Bison Herd' },
  { path: 'gallery/butterfly-macro.jpg', w: 800, h: 800, label: 'Butterfly Macro' },

  // Videos thumbnails
  { path: 'videos/kaziranga-thumb.jpg', w: 640, h: 360, label: 'Kaziranga — Video' },
  { path: 'videos/leopard-thumb.jpg', w: 640, h: 360, label: 'Leopard — Video' },
  { path: 'videos/ghats-thumb.jpg', w: 640, h: 360, label: 'Western Ghats — Video' },
  { path: 'videos/rivers-thumb.jpg', w: 640, h: 360, label: 'Rivers — Video' },
];

async function main() {
  console.log(`Generating ${images.length} placeholder images...\n`);

  for (const img of images) {
    const filePath = path.join(BASE, img.path);
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    const buffer = await createPlaceholder(img.w, img.h, img.label);
    fs.writeFileSync(filePath, buffer);
    const kb = (buffer.length / 1024).toFixed(1);
    console.log(`  ✓ ${img.path}  (${img.w}x${img.h}, ${kb} KB)`);
  }

  console.log(`\nDone. All ${images.length} placeholder JPEGs created in public/images/`);
}

main().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
