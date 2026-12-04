// Kullanım: node tests/run.js [ad ...]  — tests/<ad>.test.js dosyalarını çalıştırır (ad yoksa hepsi)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const h = require('./helpers');
const root = path.resolve(__dirname, '..');
(async () => {
  const want = process.argv.slice(2);
  const files = fs.readdirSync(__dirname).filter(f => f.endsWith('.test.js'))
    .filter(f => !want.length || want.includes(f.replace('.test.js', ''))).sort();
  if (want.length && files.length < want.length) { console.log('BULUNAMADI:', want.join(' ')); process.exit(1); }
  const browser = await chromium.launch();
  let fail = 0;
  for (const f of files) {
    const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
    const errs = [];
    page.on('pageerror', e => errs.push(e.message));
    const t0 = Date.now();
    try {
      await page.goto('file://' + root + '/index.html');
      await require(path.join(__dirname, f))(page, h);
      if (errs.length) throw new Error('sayfa hatası: ' + errs.join(' | '));
      console.log('GEÇTİ  ', f, (Date.now() - t0) + 'ms');
    } catch (e) {
      fail++; console.log('KALDI  ', f, '\n   ', String(e.message || e).split('\n').slice(0, 6).join('\n    '));
    }
    await page.close();
  }
  await browser.close();
  console.log(fail ? fail + ' dosya başarısız' : 'hepsi geçti');
  process.exit(fail ? 1 : 0);
})();
