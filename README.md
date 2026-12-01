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

Özellikle yetenek sistemi tek bir dosyadan ibaret değildir. Sınıf/yetenek temel kayıtları ve eski kayıt uyumluluğu, sınıf yolları, yetenek kataloğu, Codex ağacı/savaş bağlayıcıları ve savaşçıya özel basılı-tut etkileşimi sırayla birbirini genişletir. Şimdilik bu katmanlar silinmedi veya yeniden sıralanmadı; bazıları artık ana arayüz tarafından kullanılmayan eski ağaç üreticilerini de içeriyor, bazıları ise savaş/kayıt uyumluluğu sağlıyor. Bunları ayırmak için önce her katmanın gerçek çalışma zamanı etkisini test etmek gerekir.

`js/experiments/warrior-poe2-layout.js` deneysel bir tasarım denemesidir ve `index.html` tarafından yüklenmez.

## Değişiklik kuralı

Davranış değişikliği yaparken önce ilgili çekirdek modülün ve onu saran özelliklerin yükleme sırasını incele. Dosya taşıma/yeniden adlandırma yapıldığında `npm run check` çalıştır. Yetenek, savaş, kayıt veya dünya üretimi gibi sistemlerde görsel kontrolün yanında yeni karakter ve mevcut kayıtla ayrı smoke test yap.
