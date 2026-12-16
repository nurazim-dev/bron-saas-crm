import { writeFileSync } from 'node:fs';
import sharp from 'sharp';

const blue = '#2454ff',
  ink = '#101318',
  white = '#ffffff';
const brand = 'frontend/public/brand/',
  icons = 'frontend/public/icons/';
const svg = (w, h, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="Zapis KG">${body}</svg>\n`;
const place = (body, x, y, scale = 1) =>
  `<g transform="translate(${x} ${y}) scale(${scale})">${body}</g>`;
const tile = (body, fill = blue, r = 16) =>
  `<rect width="64" height="64" rx="${r}" fill="${fill}"/>${body}`;
const z = '<path fill="white" d="M13 14H51V21L28 41H36L44 50H13V43L36 23H13Z"/>';
const tick = (color) => `<path fill="${color}" d="M35 36L40 31L45 36L54 27L59 32L45 46Z"/>`;
const mark = tile(z + tick('#a6f5de'));
const cells = tile(
  '<path fill="white" d="M13 13h11v11H13zm15 0h23v9L22 51h-9v-9l20-20h-5zM40 40h11v11H40z"/>',
);
const dial = tile(
  '<path fill="none" stroke="white" stroke-width="7" stroke-linecap="round" d="M49 22a20 20 0 1 0 2 16M32 21v12l9 5"/><circle fill="#a6f5de" cx="51" cy="14" r="5"/>',
);
// Letter outlines keep the wordmark independent of system fonts.
const word = (
  color,
  accent,
) => `<g fill="none" stroke="${color}" stroke-width="6.3" stroke-linejoin="round">
<path d="M1 15H20L3 35H22"/><circle cx="36" cy="25" r="10"/><path d="M46 12V38M56 12V48"/><circle cx="66" cy="25" r="10"/>
<path d="M86 12V38M114 18C111 13 98 13 98 19C98 26 113 22 113 30C113 37 100 37 95 32"/>
<circle cx="86" cy="4" r="3.7" stroke="none" fill="${color}"/>
<g stroke="${accent}"><path d="M134 1V38M152 13L135 27M141 22L153 37M179 12V35Q179 46 168 46Q161 46 158 42"/><circle cx="169" cy="25" r="10"/></g></g>`;
const horizontal = (theme) =>
  (theme === 'mono' ? tile(z + tick(white), ink) : mark) +
  place(
    word(
      theme === 'dark' ? white : ink,
      theme === 'mono' ? ink : theme === 'dark' ? '#93b5ff' : blue,
    ),
    81,
    7,
  );
const save = (path, body) => writeFileSync(path, body);
const raster = (body, w) =>
  sharp(Buffer.from(body), {
    density: Math.ceil((72 * w) / Number(body.match(/width="(\d+)"/)[1])),
  })
    .resize(w)
    .png()
    .toBuffer();
for (const theme of ['light', 'dark', 'mono'])
  save(brand + 'horizontal-' + theme + '.svg', svg(265, 64, horizontal(theme)));
save(brand + 'wordmark.svg', svg(184, 52, place(word(ink, blue), 1, 1)));
save(
  brand + 'primary.svg',
  svg(192, 174, place(mark, 48, 0, 1.5) + place(word(ink, blue), 5, 119)),
);
save(brand + 'symbol.svg', svg(64, 64, mark));
save(icons + 'icon.svg', svg(64, 64, mark));
const sheet = svg(
  660,
  200,
  '<rect width="660" height="200" fill="#f7f8fa"/>' +
    [cells, dial, mark]
      .map((v, i) => place(v, i * 220 + 50, 22, 1.875) + place(v, i * 220 + 102, 163, 0.25))
      .join(''),
);
save('docs/brand/directions.svg', sheet);
for (const [file, size] of [
  ['apple-touch-icon', 180],
  ['icon-192', 192],
  ['icon-512', 512],
  ['icon-512-maskable', 512],
]) {
  const safe = file.includes('maskable');
  const body = safe
    ? tile(place(mark, 8, 8, 0.75), blue, 0)
    : file.startsWith('apple')
      ? tile(mark, blue, 0)
      : mark;
  save(icons + file + '.png', await raster(svg(64, 64, body), size));
}
save(
  brand + 'avatar.png',
  await raster(svg(64, 64, tile(place(mark, 7, 7, 0.78125), blue, 0)), 512),
);
const sizes = [16, 32, 48, 64];
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
const buffers = [header];
let offset = header.length;
for (const [i, size] of sizes.entries()) {
  const png = await raster(svg(64, 64, mark), size);
  const n = 6 + 16 * i;
  header[n] = header[n + 1] = size;
  header.writeUInt16LE(1, n + 4);
  header.writeUInt16LE(32, n + 6);
  header.writeUInt32LE(png.length, n + 8);
  header.writeUInt32LE(offset, n + 12);
  offset += png.length;
  buffers.push(png);
}
save('frontend/src/app/favicon.ico', Buffer.concat(buffers));
function banner(height) {
  const y = height / 2;
  const slots = [0, 1, 2, 3, 4]
    .map(
      (i) =>
        `<rect x="${770 + i * 90}" y="${y - 160 + i * 49}" width="78" height="128" rx="14" fill="${i === 2 ? blue : '#dbe5ff'}"/>`,
    )
    .join('');
  return svg(
    1200,
    height,
    `<rect width="1200" height="${height}" fill="#f5f8ff"/><g transform="rotate(-18 975 ${y})">${slots}${place(tick('#a6f5de'), 843, y - 110, 3.15)}</g>` +
      place(horizontal('light'), 80, y - 84, 2) +
      `<text x="84" y="${y + 110}" font-family="Arial, sans-serif" font-size="30" font-weight="500" fill="#35405b">Онлайн-запись и управление бизнесом</text>`,
  );
}
save('docs/assets/readme-hero.svg', banner(360));
save('frontend/src/app/opengraph-image.png', await raster(banner(630), 1200));

save(brand + 'wordmark-dark.svg', svg(184, 52, place(word(white, '#93b5ff'), 1, 1)));
