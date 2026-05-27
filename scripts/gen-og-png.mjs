/**
 * Converts public/og/*.svg → public/og/*.png at 1200×630.
 * Run once: node scripts/gen-og-png.mjs
 * Requires: @resvg/resvg-js (dev dep)
 */
import { Resvg } from '@resvg/resvg-js';
import { readFileSync, writeFileSync, readdirSync } from 'fs';
import { join, basename, extname } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __dir = dirname(fileURLToPath(import.meta.url));
const ogDir = join(__dir, '..', 'public', 'og');

const svgFiles = readdirSync(ogDir).filter(f => extname(f) === '.svg');

for (const file of svgFiles) {
  const svgPath = join(ogDir, file);
  const pngPath = join(ogDir, basename(file, '.svg') + '.png');

  const svgBuffer = readFileSync(svgPath);

  const resvg = new Resvg(svgBuffer, {
    fitTo: { mode: 'width', value: 1200 },
    font: { loadSystemFonts: true },
  });

  const png = resvg.render().asPng();
  writeFileSync(pngPath, png);

  console.log(`✓ ${file} → ${basename(pngPath)}  (${png.length} bytes)`);
}
