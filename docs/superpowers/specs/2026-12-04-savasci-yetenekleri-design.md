# Savaşçı yetenek sistemi — tasarım

Proje 1 / 9 (yol haritası en altta). Durum: onay bekliyor.

## Amaç

Yetenekler sıfırdan yeniden tasarlanıyor. Hedef, 1 saat de oynasan 10.000 saat de oynasan deneyecek yeni bir kombo bulunması. Oyuncu yetenekleri açıklamalarını okuyarak ya da savaşta deneyerek keşfeder, kendi zincirini kurar: "önce şununla zayıflatayım, sonra şununla vurayım, üstüne şunu bırakayım".

Önce Savaşçı yapılır. Oturan kalıp sonra diğer 9 sınıfa uygulanır.

## Hedefler

- Savaşçının **10 yetenek ağacı** var. Her ağaç, sıra tabanlı savaşta başka hiçbir yerde olmayan **kendi kuralı** etrafında döner.
- Ağaç başına yaklaşık **8 aktif ve 10 pasif** yetenek, bunlardan biri ağacın **imza** yeteneği. Savaşçı başına yaklaşık 180 yetenek.
- Her yeteneğin kendine özgü adı, ikonu, davranışı ve görsel efekti var. Düz "+%10 hasar" yok; pasifler kuralı değiştirir.
- Yeteneklerin çoğu aynı ağaçtaki başka yeteneklerle kombo kurar. İkinci ağaçtan alınan düğümler iki kuralı birbirine bağlayan **köprüler** olur.
- Oyuncu bir ağacı tamamen doldurur, ikinci bir ağaçtan birkaç düğüm alır. Seçim karakterin kimliğidir; altınla sıfırlanabilir.
- Savaşta **8 aktif yuva** vardır. Açılan aktiflerden 8'i takılır, savaş dışında değiştirilir. Pasifler öğrenildiği an kalıcı olarak çalışır.
- Tamamen PvE: güçlü hissettirmeli ama oyunu kırmamalı.

## Hedef olmayanlar

- Diğer 9 sınıfın yetenekleri (proje 7).
- Genel zorluk eğrisi, XP, altın ve düşürme oranları (proje 8). Bu projede yalnızca yeni yetenekleri test edecek kadar düşman ayarı yapılır.
- Bütün panellerin yeni görsel dile geçmesi (proje 2). Bu projede yalnızca yetenek ekranı, diziliş ekranı ve savaş çubuğu yeni dille yapılır.

## Kesinlikle istenmeyenler

- Birbirinin sayı farklı kopyası yetenekler ("Keskin Kenar +10, Sivri Uç +15").
- Hep aynı "bu durum varsa ekstra hasar" kalıbına düşen yetenekler.
- Tek ekrana sıkıştırılmış, okunmaz yetenek sayfası.
- Açıklaması ile gerçek davranışı birbirini tutmayan yetenekler.

## Kısıtlar

- Oyun düz `<script>` dosyalarıyla çalışır; yetenek kodu `js/skills.js`, savaş motoru `js/battle.js` içindedir.
- Görseller (ikonlar, efektler, arayüz parçaları) elle çizilmez, internetteki açık paketlerden alınır. Bu ortam dosyayı doğrudan indiremediği için paketler kullanıcının bilgisayarındaki tarayıcıdan indirilip buraya eklenir. Kaynaklar Emeği Geçenler'e yazılır.
- Eski kayıtlar açılmaya devam etmeli; eski yetenek alanları yok sayılır.

## Yaklaşımlar

- **A. Her yetenek kendi kodu.** Sınırsız serbestlik, ama 180 ayrı kod parçası demek; dengelemek ve diğer sınıflara taşımak zor.
- **B. Tamamen parça sözlüğü.** Her yetenek ortak mekanik parçalarından bir veri tarifi. Dengeleme kolay, ama sözlüğe sığmayan tuhaf fikirler yapılamaz.
- **C. Sözlük ve kaçış kapısı — seçilen.** Yeteneklerin çoğu veri tarifi; sözlüğe sığmayan az sayıdaki imza yetenek kısa bir özel kod taşır. Açıklama metni tariften otomatik üretilir, böylece okunan ile olan hep aynıdır. Kullanıcı C'yi seçti.

## Savaşçının 10 ağacı

| Ağaç | Kural |
|---|---|
| Yara Haritacısı | Vuruşlar düşmanın baş, kol, bacak ya da gövdesine yara açar. Aynı bölgeye üçüncü yara o bölgeyi kırar: kol kırıksa düşmanın hasarı düşer, bacak kırıksa sırası geriye kayar, baş kırıksa yetenek kullanamaz. Dört bölge kırılınca infaz açılır. |
| Yankı Çeliği | Her yetenek bir yankı bırakır, bir sonraki turda yarı güçle kendini tekrarlar. Yetenekler yankıyı geciktirir, iki yankıyı birleştirir ya da başka hedefe kaydırır. |
| Kıyamet Saati | Düşmanlara geri sayan hüküm sayaçları konur; sıfırda büyük bir etki patlar. Yetenekler saati hızlandırır, geri sarar, başka düşmana devreder. |
| Kan Borcu | Hasar şimdi değil sonra alınır, yani borçlanılır. Borç büyüdükçe güçlenirsin; öldürmeler borcu öder. Ödeyemezsen hepsi tek seferde gelir. |
| Yemin Taşıyıcısı | Tur başında yemin edilir ("bu tur savunmayacağım", "önce en güçlüyü düşüreceğim"). Tutulursa ödül, bozulursa bedel. Yeminler zincirlenir. |
| Düşmüşlerin Sancağı | Ölen her düşman bir ruh bırakır. Ruhlar harcanarak, son kullanılan yeteneği taklit eden hayalet savaşçılar çağrılır. |
| Yerçekimi Çekici | Düşmanlar ön ve arka sıra arasında itilip çekilir. Birbirine çarptırılınca çarpışma hasarı doğar; üst üste yığılanlar birlikte ezilir. |
| Savaş Demircisi | Vuruşlarla düşmandan parça koparılır (ateş özü, buz kıymığı, kemik). Parçalar savaş içinde geçici bir silaha dövülür, özellikleri birleşir. |
| Lanet Yutucu | Düşmanın ve takımın kötü etkileri oyuncuya çekilir. Ne kadar lanetliysen o kadar güçlüsün. Lanetler çoğaltılıp geri dağıtılır. |
| Niyet Okuyucu | Düşmanın bir sonraki hamlesi görünür. Yetenekler o niyete karşılık verir: saldırıyı karşılar, büyüyü böler, kaçışı keser. |

Köprü örneği: Yara Haritacısı dolu, Kıyamet Saati'nden 4 düğüm alınmış. Kırılan her bölge o düşmanın saatini bir tur hızlandırır.

Her ağacın yetenek listesi (isimler, etkiler, kombolar) bu belgenin ekinde, uygulama sırasında yazılır ve oynanarak ayarlanır.

## Puanlar ve ağaç düzeni (başlangıç değerleri, oynanarak ayarlanacak)

- Seviye 2'den 100'e her seviyede **1 puan**, toplam 99.
- Düğümler kademelidir ve kademe yükseldikçe pahalılaşır: 1. kademe 2 puan, 2. kademe 3, 3. kademe 4, 4. kademe 5, imza 8.
- Bir kademeyi açmak için o ağaca belirli bir puan harcanmış olmalı: 2. kademe 4, 3. kademe 12, 4. kademe 24, imza 40 puan. Bir kademedeki düğümlerin hepsini almak zorunlu değildir; oyuncu işine yaramayanı atlayabilir.
- Bir ağacın tamamı yaklaşık 68 puan tutar. Kalan 30 civarı puan ikinci ağaçta 1. ve 2. kademeden birkaç düğüme yeter.
- Sıfırlama altınla yapılır; bedel harcanan puanla artar.

## Mekanik sözlüğü (motora eklenecek)

- **Tetikleyiciler:** vurunca, kritik vurunca, öldürünce, hasar alınca, blok yapınca, tur başı, tur sonu, savaş başı, bir durum uygulanınca, bir durum bitince.
- **Koşullar:** hedefte belirli bir durum ya da sayaç var mı, bölge kırık mı, can eşiği, sıra, yankı var mı, borç miktarı, yemin tutuldu mu, ruh sayısı, düşmanın niyeti.
- **Etkiler:** hasar, durum uygula ya da kaldır, sayaç ekle/çıkar/aktar, gecikmiş etki (yankı ve hüküm), it/çek (sıra değiştir), düşmanın sırasını kaydır, niyeti boz, kaynak (Öfke) kazan ya da harca, çağır, iyileştir, kalkan.
- **Sayaçlar:** her birimin üstünde genel sayaç kutusu. Yaralar (bölge başına), hüküm, borç, ruh, parça ve lanet hep bu kutuyu kullanır.
- **Kaçış kapısı:** sözlüğe sığmayan imza yetenekler, motorun belirli noktalarında çağrılan kısa özel kod taşır.

## Düşmana gereken yeni özellikler

- **Vücut bölgeleri:** her düşmanın 4 bölgesi var. Bosslar ve tuhaf yaratıklar kendi bölgelerini tanımlayabilir (kanat, kuyruk, kalkan).
- **Niyet:** düşman sırası gelmeden ne yapacağını belli eder; savaş ekranında küçük bir ikonla görünür. Bu, Niyet Okuyucu dışında da savaşı daha okunur yapar.
- **Ön ve arka sıra:** düşmanlar iki sırada durur. Arka sıradakiler yakın dövüşle zor erişilir.

## Arayüz

Görsel dil: **Rün Gecesi.** Bu projede yalnızca aşağıdaki ekranlar yapılır; diğer paneller proje 2'de aynı dile geçer.

- **Renkler:** zemin `#0f1326`, panel `#1c2340`, koyu panel `#161c36`, çizgi `#3a4670`, rün turkuazı `#3ff0c8` (aktif), mor `#b07aff` (pasif ve köprü), uyarı pembesi `#ff4a8a`, metin `#c8d2ff`.
- **Yazı:** başlıklar Silkscreen, metin VT323.
- **Yetenek sayfası:** tam ekran ve aşağı doğru kaydırılır. Üstte sabit bir şerit: 10 ağacın sekmeleri ve kalan puan. Altında seçili ağaç; kademeler yukarıdan aşağı sıralı, düğümler arası bağlantı çizgileri görünür, her kademede açılma koşulu yazılı. Bir düğüme tıklayınca sağdan detay paneli açılır: ikon, ad, maliyet, açıklama, kombo ve köprü notları, öğren düğmesi. Ağacın başında kuralını anlatan kısa bir giriş ve örnek bir kombo zinciri var.
- **Diziliş ekranı:** 8 yuva ve açılan aktifler. Sürükle-bırak ya da tıkla-yerleştir.
- **Savaş:** altta 1–8 tuşlu yetenek çubuğu, bekleme süresi göstergeleri ve Öfke. Düşmanların üstünde mekanik göstergeleri: bölge yaraları, hüküm saati, niyet ikonu.

## Varlıklar

İkonlar, yetenek efektleri ve arayüz parçaları açık piksel paketlerinden seçilir; tarz birliği için tek bir ana ikon seti ve tek bir efekt seti tercih edilir. Her paketin adı ve neden seçildiği kullanıcıya söylenir, kaynaklar Emeği Geçenler'e eklenir.

## Bu projede yapılacak denge

Yalnızca yeni yetenekleri sınamaya yetecek kadar: yetenek güç değerleri, bekleme süreleri, Öfke maliyetleri ve düşmanların yeni özelliklerinin varsayılan değerleri. Genel denge proje 8'de.

## Uygulayıcıya kalanlar

Her ağacın yetenek isimleri ve sayıları, düğüm yerleşimi, bekleme süreleri ve güç değerleri, efekt seçimi, Öfke kazanım kuralları ve hangi paketlerin kullanılacağı.

## Yol haritası

1. **Yetenek sistemi ve Savaşçı** (bu belge)
2. Arayüz: bütün paneller Rün Gecesi diline
3. Zindanlar ve bosslar
4. Dünya, yerleşimler ve NPC'ler
5. Meslekler
6. Dünya bulmacaları
7. Diğer 9 sınıf
8. Genel denge
9. Görevler, hikâye ve diyaloglar
