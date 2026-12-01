import { readdirSync, readFileSync, existsSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { spawnSync } from "node:child_process";

const root = process.cwd();
const failures = [];
const walk = (dir) => {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
};
const rel = (file) => relative(root, file).split(sep).join("/");
const indexPath = join(root, "index.html");

if (!existsSync(indexPath)) {
  console.error("FAIL: index.html bulunamadı. Kontrolü proje kök dizininde çalıştır.");
  process.exit(1);
}

const html = readFileSync(indexPath, "utf8");
const scripts = [...html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["'][^>]*>\s*<\/script>/gi)].map((m) => m[1]);
const duplicateScripts = scripts.filter((path, i) => scripts.indexOf(path) !== i);
for (const path of new Set(duplicateScripts)) failures.push(`index.html aynı script'i birden fazla yüklüyor: ${path}`);
for (const path of scripts) {
  if (!existsSync(resolve(root, path))) failures.push(`index.html script yolu bulunamadı: ${path}`);
}
if (/js\/systems\d*\.js/.test(html)) failures.push("index.html içinde numaralı systems script yolu kaldı.");
if (/id=["']pSkills["']|data-act=["']skills["']/.test(html)) failures.push("Oyuncu sınıf yetenek sayfası HTML içinde hâlâ bulunuyor.");
if (/js\/features\/(class-combat-runtime|skill-tree-runtime)\.js/.test(html)) failures.push("Eski sınıf yetenek/ağaç paketi hâlâ yükleniyor.");
if (scripts.some((path) => path.startsWith("js/experiments/"))) {
  failures.push("Deneysel JavaScript dosyası çalışma zamanında yükleniyor.");
}

const allowedFeatureBundles = new Set([
  "js/features/core-gameplay-runtime.js",
  "js/features/character-runtime.js",
  "js/features/gameplay-runtime.js",
  "js/features/world-runtime.js",
  "js/features/progression-runtime.js",
]);
for (const path of scripts.filter((p) => p.startsWith("js/features/"))) {
  if (!allowedFeatureBundles.has(path)) failures.push(`Dağınık feature script'i bulundu; ilgili çalışma zamanı paketine taşı: ${path}`);
}
for (const path of allowedFeatureBundles) {
  if (!scripts.includes(path)) failures.push(`Zorunlu çalışma zamanı paketi yüklenmiyor: ${path}`);
}

const jsFiles = walk(join(root, "js")).filter((file) => file.endsWith(".js"));
for (const file of jsFiles) {
  const result = spawnSync(process.execPath, ["--check", file], { cwd: root, encoding: "utf8" });
  if (result.status !== 0) {
    failures.push(`JavaScript sözdizimi hatası: ${rel(file)}\n${result.stderr || result.stdout || result.error || "node --check başarısız"}`);
  }
}

const retiredSkillFiles = [
  "js/features/class-combat-runtime.js",
  "js/features/skill-tree-runtime.js",
  "js/experiments/legacy-skill-constellation.js",
  "js/experiments/warrior-poe2-layout.js",
  "css/eldoria_codex.css",
  "css/warrior-ui-rework.css",
  "css/experiments/constellation.css",
  "css/experiments/warrior-poe2-layout.css",
];
for (const path of retiredSkillFiles) {
  if (existsSync(resolve(root, path))) failures.push(`Kaldırılmış sınıf yetenek/ağaç dosyası geri dönmüş: ${path}`);
}
const classData = readFileSync(join(root, "js/data_classes.js"), "utf8");
if (!/const SKX=\{\},SK=\{\},PSX=\{\};/.test(classData)) failures.push("Oyuncu sınıf yetenek katalogları temiz başlangıç durumunda değil.");
if (/function defSk\s*\(|function defPs\s*\(|const (SUBSK|NEWSK|T9|CTAL|TALN)\b/.test(classData)) {
  failures.push("Eski oyuncu sınıf yetenek/uzmanlık/ağaç tanımı data_classes.js içinde kaldı.");
}

const cssRefs = new Set();
for (const match of html.matchAll(/<link\b[^>]*href=["']([^"']+\.css)["']/gi)) cssRefs.add(match[1]);
for (const file of jsFiles) {
  const source = readFileSync(file, "utf8");
  for (const match of source.matchAll(/\.href\s*=\s*["']([^"']+\.css)["']/g)) cssRefs.add(match[1]);
}
for (const path of cssRefs) {
  if (!existsSync(resolve(root, path))) failures.push(`CSS yolu bulunamadı: ${path}`);
}

const cssFiles = walk(join(root, "css")).filter((file) => file.endsWith(".css"));
for (const file of cssFiles) {
  const source = readFileSync(file, "utf8");
  for (const match of source.matchAll(/url\(\s*(["']?)(.*?)\1\s*\)/gi)) {
    const value = match[2].trim();
    if (!value || /^(data:|https?:|#|var\()/i.test(value)) continue;
    const local = value.split(/[?#]/, 1)[0];
    if (!existsSync(resolve(dirname(file), local))) failures.push(`CSS görsel yolu bulunamadı: ${rel(file)} -> ${value}`);
  }
}

if (failures.length) {
  console.error(`FAIL: ${failures.length} kontrol hatası bulundu.\n`);
  for (const failure of failures) console.error("- " + failure);
  process.exit(1);
}

console.log(`PASS: ${scripts.length} HTML script referansı, ${jsFiles.length} JavaScript sözdizimi kontrolü, ${cssRefs.size} CSS bağlantısı ve yerel CSS görsel yolları doğrulandı.`);
