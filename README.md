# Eldoria Efsanesi

Tarayıcı tabanlı, klasik JavaScript global script'leriyle çalışan oyun.

## Çalıştırma

- Windows: `Eldoria.bat` dosyasını çalıştır.
- Kaynak kontrolü: Node.js 20+ kurulu proje kökünde `npm run check`.
- Aynı kontrol: `npm test`.

Kontrol; HTML script yollarını, JavaScript sözdizimini, çalışma zamanı paket düzenini, CSS bağlantılarını ve CSS içindeki yerel görsel yollarını doğrular. Tarayıcıda gerçek oynanış testi yapmaz.

## Kaynak düzeni

Motorun ana parçaları ayrı ve adları işlevini anlatacak şekilde tutulur: `core.js`, `player.js`, `world.js`, `battle.js`, `render.js`, `ui.js`, veri ve varlık dosyaları.

Sonradan eklenen özellikler tek tek yama dosyaları olarak yüklenmez. Birbirini takip eden klasik script bölümleri, orijinal sıraları korunarak yedi çalışma zamanı paketinde toplanır:

- `core-gameplay-runtime.js`: hava, toplama, mücevher, yetenek temeli ve temel oyun uzantıları.
- `character-runtime.js`: karakter oluşturma, kayıt yuvaları, ayarlar ve gardırop.
- `gameplay-runtime.js`: balıkçılık, savaş sunumu, envanter, bulmacalar ve bölge durumları.
- `world-runtime.js`: karşılaşma dengesi, yerleşimler, saha bossları, zindanlar ve ikonlar.
- `progression-runtime.js`: savaşçı yetenek kuralları, kayıt/ilerleme, meslekler ve görev ödülü düzenlemeleri.
- `class-combat-runtime.js`: sınıf yolları, uzmanlıklar ve sınıfa özel savaş mekanikleri.
- `skill-tree-runtime.js`: el yazımı yetenek kataloğu, Codex ağacı, kayıt/savaş bağlantıları ve savaşçı basılı-tut arayüzü.

Paketlerin içindeki `MODULE:` başlıkları kaynak bölümünü gösterir. Bölümlerin sırası çalışma zamanı bağımlılığıdır. Bunları alfabetik sıralama, paketleri ES module'a çevirme veya non-strict paketlere üst düzey `'use strict'` ekleme. Yeni küçük yama dosyaları açmak yerine ilgili paketin doğru bölümünü güncelle.

## Stil dosyaları

- `css/game.css`: temel yerleşim ve bileşen stilleri.
- `css/theme.css`: aktif görsel tema; kaynak dosyası repoda bulunmadığı için şu anda doğrudan düzenlenen gerçek çalışma zamanı dosyasıdır.
- `css/eldoria_codex.css`: Codex yetenek ağacı.
- `css/warrior-ui-rework.css`: savaşçıya özel yetenek arayüzü.
- `css/experiments/`: çalışma zamanında yüklenmeyen eski tasarım denemeleri.

## Üretilmiş varlıklar

`manifest.js`, `lpcdl.js`, `lpcx.js`, ikon ve atlas tabloları çalışma zamanı verisidir. Bazılarının üretim betikleri/ara kaynakları bu depoda bulunmuyor; bu dosyaları el ile düzenlemek yerine üretim kaynağı geri eklendiğinde yeniden üretmek gerekir.

## Güvenli değişiklik kuralı

`index.html` içindeki script sırası bir bağımlılık sözleşmesidir. Kod düzenlemesinden sonra `npm run check` çalıştır; yetenek, kayıt, savaş veya dünya üretimi değiştiğinde hem yeni karakterle hem mevcut kayıtla oyunu ayrıca test et. `main` korunan daldır; geliştirme `class-rework` üzerinde yapılır.
