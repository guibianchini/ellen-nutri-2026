import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const SOURCE = path.join(
  ROOT,
  "public/images/logo/ellen-logo-minimo.webp",
);
const BACKGROUND_COLOR = "#f7f1dd";
const TRANSPARENT = { r: 255, g: 255, b: 255, alpha: 0 };
const DEFAULT_LOGO_PADDING = 0.1;
const MASKABLE_LOGO_PADDING = 0.18;
const BORDER_RADIUS_RATIO = 0.24;

const pngTargets = [
  ["public/favicon-16x16.png", 16],
  ["public/favicon-32x32.png", 32],
  ["public/favicon-48x48.png", 48],
  ["public/favicon-96x96.png", 96],
  ["public/favicon-192x192.png", 192],
  ["public/apple-touch-icon.png", 180],
  ["public/apple-touch-icon-120x120.png", 120],
  ["public/apple-touch-icon-152x152.png", 152],
  ["public/apple-touch-icon-167x167.png", 167],
  ["public/apple-touch-icon-180x180.png", 180],
  ["public/apple-icon.png", 180],
  ["public/apple-icon-120x120.png", 120],
  ["public/apple-icon-152x152.png", 152],
  ["public/apple-icon-167x167.png", 167],
  ["public/apple-icon-180x180.png", 180],
  ["public/apple-icon-precomposed.png", 180],
  ["public/android-chrome-192x192.png", 192],
  ["public/android-chrome-512x512.png", 512],
  ["public/icon-maskable-192.png", 192, MASKABLE_LOGO_PADDING],
  ["public/icon-maskable-512.png", 512, MASKABLE_LOGO_PADDING],
  ["public/mstile-70x70.png", 70],
  ["public/mstile-144x144.png", 144],
  ["public/mstile-150x150.png", 150],
  ["public/mstile-310x310.png", 310],
  ["public/ms-icon-70x70.png", 70],
  ["public/ms-icon-144x144.png", 144],
  ["public/ms-icon-150x150.png", 150],
  ["public/ms-icon-310x310.png", 310],
];

const icoTargets = [
  ["app/favicon.ico", [16, 32, 48, 256]],
];

async function getLogoBuffer() {
  try {
    return await sharp(SOURCE)
      .trim({ background: { r: 0, g: 0, b: 0, alpha: 0 }, threshold: 10 })
      .png()
      .toBuffer();
  } catch {
    return sharp(SOURCE).png().toBuffer();
  }
}

function getRoundedBackground(size) {
  const radius = Math.round(size * BORDER_RADIUS_RATIO);

  return Buffer.from(`
    <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${size}" height="${size}" rx="${radius}" ry="${radius}" fill="${BACKGROUND_COLOR}"/>
    </svg>
  `);
}

async function renderIconBuffer(logoBuffer, size, padding = DEFAULT_LOGO_PADDING) {
  const logoSize = Math.round(size * (1 - padding * 2));
  const resizedLogo = await sharp(logoBuffer)
    .resize({
      width: logoSize,
      height: logoSize,
      fit: "inside",
      withoutEnlargement: false,
    })
    .png()
    .toBuffer();
  const metadata = await sharp(resizedLogo).metadata();
  const width = metadata.width || logoSize;
  const height = metadata.height || logoSize;

  return sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: TRANSPARENT,
    },
  })
    .composite([
      {
        input: getRoundedBackground(size),
      },
      {
        input: resizedLogo,
        left: Math.round((size - width) / 2),
        top: Math.round((size - height) / 2),
      },
    ])
    .png()
    .toBuffer();
}

async function writePng(logoBuffer, target, size, padding) {
  const output = path.join(ROOT, target);
  await fs.mkdir(path.dirname(output), { recursive: true });
  await fs.writeFile(output, await renderIconBuffer(logoBuffer, size, padding));
}

async function writeIco(logoBuffer, target, sizes) {
  const images = await Promise.all(
    sizes.map(async (size) => ({
      size,
      buffer: await renderIconBuffer(logoBuffer, size),
    })),
  );
  const headerSize = 6;
  const entrySize = 16;
  const directorySize = headerSize + images.length * entrySize;
  let imageOffset = directorySize;
  const entries = [];

  for (const image of images) {
    entries.push({ ...image, offset: imageOffset });
    imageOffset += image.buffer.length;
  }

  const header = Buffer.alloc(directorySize);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);

  entries.forEach((entry, index) => {
    const offset = headerSize + index * entrySize;
    header[offset] = entry.size >= 256 ? 0 : entry.size;
    header[offset + 1] = entry.size >= 256 ? 0 : entry.size;
    header[offset + 2] = 0;
    header[offset + 3] = 0;
    header.writeUInt16LE(1, offset + 4);
    header.writeUInt16LE(32, offset + 6);
    header.writeUInt32LE(entry.buffer.length, offset + 8);
    header.writeUInt32LE(entry.offset, offset + 12);
  });

  const output = path.join(ROOT, target);
  await fs.mkdir(path.dirname(output), { recursive: true });
  await fs.writeFile(output, Buffer.concat([header, ...images.map((i) => i.buffer)]));
}

const logoBuffer = await getLogoBuffer();

for (const [target, size, padding] of pngTargets) {
  await writePng(logoBuffer, target, size, padding);
  console.log(`generated ${target}`);
}

for (const [target, sizes] of icoTargets) {
  await writeIco(logoBuffer, target, sizes);
  console.log(`generated ${target}`);
}
