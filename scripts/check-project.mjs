import { readdirSync, readFileSync, existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { dirname, join, relative, resolve, sep } from "node:path";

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

const jsFiles = walk(join(root, "js")).filter((file) => file.endsWith(".js"));
for (const file of jsFiles) {
  const result = spawnSync(process.execPath, ["--check", file], { cwd: root, encoding: "utf8" });
  if (result.status !== 0) {
    failures.push(`JavaScript sözdizimi hatası: ${rel(file)}\n${result.stderr || result.stdout || result.error || "node --check başarısız"}`);
  }
}

const cssFiles = walk(join(root, "css")).filter((file) => file.endsWith(".css"));
const cssRefs = new Set();
for (const match of html.matchAll(/<link\b[^>]*href=["']([^"']+\.css)["']/gi)) cssRefs.add(match[1]);
for (const file of jsFiles) {
  const source = readFileSync(file, "utf8");
  for (const match of source.matchAll(/\.href\s*=\s*["']([^"']+\.css)["']/g)) cssRefs.add(match[1]);
}
for (const path of cssRefs) {
  if (!existsSync(resolve(root, path))) failures.push(`CSS yolu bulunamadı: ${path}`);
}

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
