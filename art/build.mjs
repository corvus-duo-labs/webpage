// Renders every site image except the raven from the C sources in this folder (macOS, needs clang).
// node art/build.mjs            all images
// node art/build.mjs project-iam one image
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import sharp from "sharp";

const tmp = mkdtempSync(join(tmpdir(), "corvus-art-"));
const only = process.argv[2];
// Rendered at the first size, saved at the output width.
const jobs = [
  ["approach-feathers", "feathers", "closeup", 3200, 2600, 1600],
  ["project-iam", "scenes", "rings", 1400, 1120, 1400],
  ["project-stackerup", "scenes", "plates", 1400, 1120, 1400],
  ["contact-mountains", "scenes", "mountains", 2560, 900, 2560],
];

for (const bin of ["feathers", "scenes"])
  execFileSync("clang", ["-O3", "-ffast-math", "-w", `art/${bin}.c`, "-o", join(tmp, bin)]);

for (const [name, bin, scene, w, h, out] of jobs) {
  if (only && only !== name) continue;
  const file = join(tmp, `${name}.ppm`);
  execFileSync(join(tmp, bin), [scene, String(w), String(h), file]);
  const data = readFileSync(file);
  const header = `P6 ${w} ${h} 255\n`.length;
  await sharp(data.subarray(header), { raw: { width: w, height: h, channels: 3 } })
    .resize({ width: out }).webp({ quality: 90 }).toFile(`src/images/${name}.webp`);
  console.log(name);
}
rmSync(tmp, { recursive: true });

// Hero raven: supplied artwork, sized for large screens. Anything darker than the
// page is raised to the page colour so no edge shows.
await sharp({ create: { width: 2010, height: 1761, channels: 3, background: "#050A12" } })
  .composite([{ input: await sharp("design/raven-original.webp").resize(2010, 1761, { kernel: "lanczos3" }).png().toBuffer(), blend: "lighten" }])
  .webp({ quality: 90 }).toFile("src/images/hero-raven.webp");

// Social preview: raven plus the real logo.
const raven = await sharp("src/images/hero-raven.webp").resize({ height: 700 }).extract({ left: 0, top: 30, width: 720, height: 630 }).toBuffer();
const logo = await sharp("public/brand/logo-white.svg").resize({ width: 400 }).png().toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#050A12" } })
  .composite([{ input: raven, left: 480, top: 0 }, { input: logo, left: 72, top: 242 }])
  .png({ palette: true, quality: 90 }).toFile("src/app/opengraph-image.png");
