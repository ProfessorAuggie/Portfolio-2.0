import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const outDir = path.join(root, "public", "images");
fs.mkdirSync(outDir, { recursive: true });

async function run() {
  const proSrc = path.join(root, "Professional Picture.png");
  const coolSrc = path.join(root, "Cool Pic.jpg");

  // Professional headshot (1086x1448, 3:4 portrait)
  await sharp(proSrc)
    .rotate()
    .resize({ width: 720, height: 960, fit: "cover", position: "top" })
    .webp({ quality: 82 })
    .toFile(path.join(outDir, "vaibhav-portrait.webp"));

  await sharp(proSrc)
    .rotate()
    .resize({ width: 720, height: 960, fit: "cover", position: "top" })
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(path.join(outDir, "vaibhav-portrait.jpg"));

  // Compact square avatar for ID card / header / PDF
  await sharp(proSrc)
    .rotate()
    .resize({ width: 320, height: 320, fit: "cover", position: "attention" })
    .webp({ quality: 82 })
    .toFile(path.join(outDir, "vaibhav-avatar.webp"));

  // Outdoor portrait (1832x4096) — crop tightly around subject (exclude dog in bottom-right & excessive empty sky)
  const coolMeta = await sharp(coolSrc).metadata();
  const w = coolMeta.width || 1832;
  const h = coolMeta.height || 4096;
  const cropTop = Math.round(h * 0.34);
  const cropHeight = Math.round(h * 0.48);
  const cropLeft = Math.round(w * 0.08);
  const cropWidth = Math.round(w * 0.80);

  await sharp(coolSrc)
    .rotate()
    .extract({ left: cropLeft, top: cropTop, width: cropWidth, height: cropHeight })
    .resize({ width: 900, height: 1200, fit: "cover", position: "top" })
    .webp({ quality: 82 })
    .toFile(path.join(outDir, "vaibhav-field.webp"));

  await sharp(coolSrc)
    .rotate()
    .extract({ left: cropLeft, top: cropTop, width: cropWidth, height: cropHeight })
    .resize({ width: 900, height: 1200, fit: "cover", position: "top" })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(outDir, "vaibhav-field.jpg"));

  const files = fs.readdirSync(outDir);
  for (const file of files) {
    const stat = fs.statSync(path.join(outDir, file));
    console.log(`${file}: ${(stat.size / 1024).toFixed(1)} KB`);
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
