# Eldoria Efsanesi

Tarayıcıda çalışan piksel sanatlı RPG. Kurulum gerekmez: `index.html` dosyasını aç (ya da `Eldoria.bat`).

## Dosya düzeni

```
index.html          sayfa iskeleti, paneller, betik sırası
css/game.css        temel arayüz stilleri
css/theme.css       tema, HUD, savaş ekranı ve panel görünümleri
js/data/            üretilmiş varlık listeleri — elle düzenlenmez
js/*.js             oyun kodu (aşağıdaki sırayla yüklenir)
assets/             görseller, sesler, müzik
```

Oyun kodu düz `<script>` dosyalarıdır; hepsi aynı global alanı paylaşır. Yükleme sırası önemlidir,
`index.html` içindeki sırayı koru.

| Dosya | İçerik |
|---|---|
| `core.js` | yardımcılar, denge eğrileri, elementler, durum etkileri, nadirlik, global durum `G` |
| `audio.js` | ses efektleri, müzik, bölge atmosferi |
| `gfx.js` | görsel yükleme, atlaslar, LPC karakter birleştirici, ikon çizimi |
| `ui.js` | panel altyapısı, ipuçları, karakter paneli, HUD, savaş arayüzü, harita, bildirimler, ayarlar |
| `characters.js` | sınıflar (`CLS`), yoldaşlar (`ALLY`), ruhlar, oyuncu statları (`recalc`), kayıt alanları (`SAVEF`), açılış ekranı ve karakter yaratma, gardırop |
| `skills.js` | **yetenek sistemi** — oyuncu sınıf yetenekleri burada tanımlanır (`CLASS_SKILLS`), bekleme süreleri, ipuçları, ikon ve efekt kuralları |
| `items.js` | eşyalar, silah/zırh tabloları, setler, güçlendirme, mücevherler, efsanevi etkiler, ganimet |
| `world.js` | bölgeler ve yaratık tabloları, harita üretimi, yol bulma, harita düşmanları, olaylar, hava/zaman, binekler, sandıklar |
| `render.js` | harita ve savaş sahnesi çizimi, efektler |
| `battle.js` | sıra tabanlı savaş motoru, hasar, düşman zekâsı, element tepkileri, boss mekanikleri |
| `towns.js` | şehir/köy yerleşimi, NPC'ler, dükkânlar, han, kervanlar, kilit ustası |
| `professions.js` | toplama, balıkçılık, aşçılık, zanaat, marangozluk, tarifler, mini oyunlar |
| `quests.js` | görevler, günlük görevler, ödül panosu, başarımlar, yaratık rehberi |
| `dungeons.js` | zindanlar ve Sonsuz Kule |
| `puzzles.js` | Kadim Mühürler ve dünya bulmacaları |
| `main.js` | oyun eylemleri (`act`), girdi, oyun döngüsü ve açılış — en son yüklenir |

## Yetenekler

Oyuncu yetenekleri yeniden tasarlanmak üzere tamamen kaldırıldı: alt sınıflar, uyanış, pasifler,
yetenek ağaçları, Yetenek Ustası ve limit/ulti yok. Savaşta şu an Saldır / Eşya / Savun / Kaç var.

Yeni yetenek eklemek için `js/skills.js` içindeki `CLASS_SKILLS` nesnesine sınıf başına liste ekle:

```js
CLASS_SKILLS.warrior=[
 S('w_strike','Güçlü Vuruş',1,12,'one',{pow:1.5,d:'Hedefe ağır bir darbe.'}),
];
```

Bir yetenek tanımlandığı anda savaş menüsünde görünür; yoldaş ve düşman yetenekleriyle aynı biçimi kullanır.
