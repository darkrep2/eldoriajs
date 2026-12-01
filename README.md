# Eldoria Efsanesi

Tarayıcı tabanlı, klasik JavaScript dosyalarıyla çalışan oyun.

## Çalıştırma

- Windows: `Eldoria.bat` dosyasını çalıştır.
- Kaynak kontrolleri: Node.js 20+ kurulu kök dizinde `npm run check` veya `npm test`.

Kontrol komutu bağımlılık kurmaz. HTML'in yüklediği tüm script yollarını, dinamik CSS bağlantılarını, CSS içindeki yerel görsel yollarını ve JavaScript sözdizimini denetler. Oyunu tarayıcıda başlatıp oynanışın görsel/işlevsel testini yapmaz.

## Kaynak düzeni

`index.html` çalışma zamanı giriş noktasıdır. `js/` kökündeki dosyalar motorun temel parçalarıdır (çekirdek durum, sınıflar, oyuncu, dünya, savaş, çizim, arayüz ve oyun eylemleri).

Sonradan eklenen özellikler `js/features/` altında konuya göre tutulur:

- `combat/`: savaş sunumu, denge ve ganimet etkileri.
- `character/`: karakter oluşturma, kayıt yuvaları, ayarlar ve gardırop.
- `items/`: envanter, ekonomi ve yemek.
- `player/`: kayıt ve ilerleme uyumluluğu.
- `professions/`: zanaat ve meslekler.
- `quests/`: görev ödülü düzenlemeleri.
- `skills/`: yetenek ağacı, sınıf uzmanlıkları ve savaşçı arayüzü.
- `ui/`: ikon sunumu.
- `world/`: hava, yerleşimler, keşif, bulmacalar, zindanlar ve toplama animasyonları.

Numaralı `systems.js` dosyaları konu adlarıyla yeniden adlandırıldı. Dosya içerikleri taşınırken değiştirilmedi; böylece global değişkenler ve fonksiyonlar arasındaki mevcut bağımlılıklar korunur.

## Yükleme sırası önemli

Bu proje ES module kullanmaz. Script'ler global kapsamda ve senkron yüklenir. `index.html` içindeki sıra bir bağımlılık sözleşmesidir: `async`, `defer` veya `type="module"` ekleme; özellik script'lerini alfabetik sıralama.

Yetenek sistemi yine birden fazla sorumluluk dosyasına ayrılır; ancak artık iki ayrı sınıf ağacı aynı anda üretilmez. Aktif akış: temel yetenek verisi ve kayıt uyumluluğu → sınıf yolları/savaş bağlayıcıları → küçük kaynak-iadesi uyumluluk kancası → el yazımı katalog → Codex v2 ağacı ve savaş bağlayıcıları → savaşçıya özel basılı-tut arayüzü. Eski 200 aktif + 200 pasif düğümlü constellation üreticisi `js/experiments/legacy-skill-constellation.js` içine alındı ve çalışma zamanından çıkarıldı; ondan gerekli kalan kaynak-iadesi davranışı `resource-return-compatibility.js` içinde tutulur.

`js/experiments/` altındaki eski constellation ve PoE2 yerleşim denemeleri çalışma zamanında yüklenmez.

## Değişiklik kuralı

Davranış değişikliği yaparken önce ilgili çekirdek modülün ve onu saran özelliklerin yükleme sırasını incele. Dosya taşıma/yeniden adlandırma yapıldığında `npm run check` çalıştır. Yetenek, savaş, kayıt veya dünya üretimi gibi sistemlerde görsel kontrolün yanında yeni karakter ve mevcut kayıtla ayrı smoke test yap.
