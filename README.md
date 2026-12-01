# Eldoria Efsanesi

Tarayıcı üzerinde çalışan, JavaScript tabanlı 2D RPG projesi.

## Çalıştırma

- Windows'ta `Eldoria.bat` dosyasını çalıştır. Oyun Microsoft Edge uygulama penceresinde açılır.
- Alternatif olarak `index.html` dosyasını Edge veya Chromium tabanlı bir tarayıcıda açabilirsin.
- Projede ayrı bir paket kurulum veya derleme adımı bulunmaz.

## Proje yapısı

- `index.html`: Oyunun arayüz iskeleti ve JavaScript modüllerinin yüklenme sırası.
- `js/manifest.js`: Görsel ve sprite kaynaklarının manifest verileri.
- `js/data_classes.js`: Sınıflar, alt sınıflar ve yoldaş verileri.
- `js/data_world.js`: Dünya ve bölge verileri.
- `js/player.js`: Oyuncu durumu, karakter oluşturma ve kayıt işlemleri.
- `js/battle.js`: Savaş ve birim davranışları.
- `js/render.js`, `js/gfx.js`, `js/ui.js`: Çizim, grafik yardımcıları ve arayüz.
- `js/systems*.js`: Ana sistemleri genişleten oyun modülleri.
- `assets/`: Karakter, yaratık, çevre, arayüz ve ses kaynakları.
- `css/`: Oyun ve tema stilleri.

JavaScript dosyaları `index.html` içinde sıralı olarak yüklenir. Özellikle sistem uzantıları birbirlerinin fonksiyonlarını genişletebildiği veya değiştirebildiği için yüklenme sırasını değiştirmeden önce bağımlılıkları kontrol et.

## Kayıtlar

Karakter yuvaları tarayıcının `localStorage` alanında saklanır. Farklı tarayıcı profilleri veya farklı bilgisayarlardaki kayıtlar otomatik olarak ortak değildir. Tarayıcı verilerini temizlemek kayıtları da silebilir.
