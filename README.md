# Eldoria Efsanesi

Tarayıcı tabanlı, klasik JavaScript global script'leriyle çalışan oyun.

## Çalıştırma

- Windows: `Eldoria.bat` dosyasını çalıştır.
- Kaynak kontrolü: Node.js 20+ kurulu proje kökünde `npm run check`.
- Aynı kontrol: `npm test`.

Kontrol; HTML script yollarını, JavaScript sözdizimini, çalışma zamanı paket düzenini, CSS bağlantılarını ve CSS içindeki yerel görsel yollarını doğrular. Tarayıcıda gerçek oynanış testi yapmaz.

## Kaynak düzeni

Motorun ana parçaları ayrı ve adları işlevini anlatacak şekilde tutulur: `core.js`, `player.js`, `world.js`, `battle.js`, `render.js`, `ui.js`, veri ve varlık dosyaları.

Sonradan eklenen özellikler tek tek yama dosyaları olarak yüklenmez. Birbirini takip eden klasik script bölümleri, orijinal sıraları korunarak beş çalışma zamanı paketinde toplanır:

- `core-gameplay-runtime.js`: hava, toplama, mücevher ve temel oyun uzantıları.
- `character-runtime.js`: karakter oluşturma, kayıt yuvaları, ayarlar ve gardırop.
- `gameplay-runtime.js`: balıkçılık, savaş sunumu, envanter, bulmacalar ve bölge durumları.
- `world-runtime.js`: karşılaşma dengesi, yerleşimler, saha bossları, zindanlar ve ikonlar.
- `progression-runtime.js`: kayıt/ilerleme, meslekler ve görev ödülü düzenlemeleri.

Yüklenebilir oyuncu sınıf yetenekleri, pasif katalogları, alt sınıf/uyanış sistemi, yetenek ustası ve tüm sınıf yetenek ağaçları kaldırıldı. Yoldaş/düşman savaş becerileri ortak savaş motorunda bırakıldı. Seviye atlamak şu an yalnızca 3 nitelik puanı verir; oyuncu yetenek puanı sistemi henüz yoktur. Yeni oyuncu yeteneği veya ağaç eklenmedi; ilk yeniden tasarım bu temiz başlangıç üzerinde yalnızca Savaşçı için yapılacak.

Paketlerin içindeki `MODULE:` başlıkları kaynak bölümünü gösterir. Bölümlerin sırası çalışma zamanı bağımlılığıdır. Bunları alfabetik sıralama, paketleri ES module'a çevirme veya non-strict paketlere üst düzey `'use strict'` ekleme. Yeni küçük yama dosyaları açmak yerine ilgili paketin doğru bölümünü güncelle.

## Stil dosyaları

- `css/game.css`: temel yerleşim ve bileşen stilleri.
- `css/theme.css`: aktif görsel tema; kaynak dosyası repoda bulunmadığı için şu anda doğrudan düzenlenen gerçek çalışma zamanı dosyasıdır.

## Üretilmiş varlıklar

`manifest.js`, `lpcdl.js`, `lpcx.js`, ikon ve atlas tabloları çalışma zamanı verisidir. Bazılarının üretim betikleri/ara kaynakları bu depoda bulunmuyor; bu dosyaları el ile düzenlemek yerine üretim kaynağı geri eklendiğinde yeniden üretmek gerekir.

## Güvenli değişiklik kuralı

`index.html` içindeki script sırası bir bağımlılık sözleşmesidir. Kod düzenlemesinden sonra `npm run check` çalıştır; yetenek, kayıt, savaş veya dünya üretimi değiştiğinde hem yeni karakterle hem mevcut kayıtla oyunu ayrıca test et. `main` korunan daldır; geliştirme `class-rework` üzerinde yapılır.
