// Copies resources/images/_source/<folder>/ to public/images/<folder>/ as
// WebP + AVIF (same file names, per image-plan.md). Writes alt-text.json and
// _todo.md for every image still missing. Run: npm run images
import { mkdirSync, readdirSync, writeFileSync, copyFileSync, existsSync, statSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.join(import.meta.dirname, "..");
const SRC = path.join(ROOT, "resources/images/_source");
const OUT = path.join(ROOT, "public/images");

const FOLDERS = ["brand", "doctor", "treatments", "textures", "blog"];
const SKIP = new Set(["old-reference"]); // never publish

// Planned but not yet delivered (image-plan.md "Still missing")
const CLINIC_SHOTS = ["reception", "consult-room", "treatment-room", "exterior", "signboard"];
const OTHER_MISSING = [
  ["doctor/signature.svg", "Dr. Saloni Sinha's real signature (vector needed)"],
  ["brand/logo.svg", "Logo redrawn as vector for approval"],
];

// Alt text, following rules in content/pages/global.md: describe the scene and
// mood, never imply a patient or an outcome. Model images say so.
const ALT = {
  "doctor/dr-saloni-cutout.webp":
    "Dr. Saloni Sinha in a white coat.",
  "doctor/dr-saloni-hero.webp":
    "Dr. Saloni Sinha standing in soft light, calm and welcoming.",
  "doctor/dr-saloni-desk.webp":
    "Dr. Saloni Sinha seated in a consulting room.",
  "doctor/dr-saloni-dermatoscope.webp":
    "Dr. Saloni looking closely at skin with a dermatoscope.",
  "doctor/consultation-planning.webp":
    "A doctor and a woman looking at a treatment plan together at a desk. The person shown is a model.",
  "doctor/dr-saloni-candid.webp":
    "Dr. Saloni in the clinic reception, in natural light.",
  "blog/skin-library-banner.webp":
    "Warm abstract banner for the skin library in ivory and wine tones.",
  "textures/wine.webp": "Dark wine texture.",
  "textures/ivory.webp": "Warm ivory texture.",
  "textures/bokeh.webp": "Soft blurred bokeh texture.",
  "textures/travertine.webp": "Travertine stone texture.",
  "treatments/pigmentation-melasma-abstract.webp": "Abstract warm-toned texture suggesting uneven skin tone.",
  "treatments/laser-hair-reduction-body.webp":
    "A woman's arm resting in soft light. The person shown is a model.",
};

const TREATMENT_ALT = (slug) =>
  `Illustrative photograph for the ${slug.replace(/-/g, " ")} page. The person shown is a model.`;

const altText = {};
const todo = [];
const written = [];

async function convert(srcPath, dest) {
  const outPath = path.join(OUT, dest);
  mkdirSync(path.dirname(outPath), { recursive: true });
  const ext = path.extname(srcPath).toLowerCase();
  const isLogo = dest.includes("logo");
  if (ext === ".webp") {
    copyFileSync(srcPath, outPath);
  } else {
    await sharp(srcPath).webp({ quality: isLogo ? 100 : 82 }).toFile(outPath);
  }
  await sharp(srcPath).avif({ quality: isLogo ? 95 : 60 }).toFile(outPath.replace(/\.webp$/, ".avif"));
  written.push(dest);
}

for (const folder of FOLDERS) {
  const dir = path.join(SRC, folder);
  if (!existsSync(dir)) continue;
  for (const file of readdirSync(dir)) {
    if (!statSync(path.join(dir, file)).isFile()) continue;
    const name = file.replace(/\.(png|jpe?g)$/i, ".webp");
    const dest = `${folder}/${name}`;
    await convert(path.join(dir, file), dest);
    altText["/images/" + dest] =
      ALT[dest] ?? (folder === "treatments" ? TREATMENT_ALT(name.replace(".webp", "")) : `${name} image`);
  }
}

for (const s of CLINIC_SHOTS)
  todo.push(`- \`clinic/${s}.webp\` — real photo shoot`);
for (const [dest, why] of OTHER_MISSING) todo.push(`- \`${dest}\` — ${why}`);

mkdirSync(OUT, { recursive: true });
writeFileSync(path.join(ROOT, "resources/images/alt-text.json"), JSON.stringify(altText, null, 2) + "\n");
writeFileSync(
  path.join(ROOT, "resources/images/_todo.md"),
  `# Images still needed\n\n${todo.join("\n")}\n`,
);

console.log(`Processed ${written.length} images -> public/images/`);
console.log(`Missing ${todo.length} images -> resources/images/_todo.md`);
