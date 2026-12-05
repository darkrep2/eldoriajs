# Savaşçı yetenek ağaçları

Oyundaki verilerden üretildi (js/trees/warrior.js, warrior2.js). Aktifler 5 seviyeye çıkar, her seviye hasarı %15 artırır; 1, 2 ve 3. seviyede birer dal seçilir. Açıklamalar 1. seviye içindir.

## Yara Haritacısı

Vuruşların düşmanın başına, koluna, bacağına ya da gövdesine yara açar. Aynı bölgeye üçüncü yara o bölgeyi kırar: kolu kırık düşman zayıf vurur, bacağı kırık olan sırasını kaçırır, başı kırık olan yetenek kullanamaz. Dört bölge kırılınca infaz açılır.

**Örnek zincir:** Topal Bırak ile bacağı kır, sıra ona gelmeden Kemik Haritası ile yaraları yay, dört köşe kırılınca Dört Köşe Hükmü ile bitir.

### I. kademe

- **Neşter Darbesi** (aktif · 15 Öfke): ×1 hasar; en çok yaralı bölgeye 1 yara.
  - Dal 1: Keskin Ağız — Hasar +30% · Hafif El — Öfke bedeli -5
  - Dal 2: Derin Kesik — +1 yara · Kanatan Uç — %60 şansla Kanama (3 tur)
  - Dal 3: Çift Neşter — 2 kez vurur · Soğuk Hesap — +8 Öfke
- **Bölge Okuması** (aktif · 20 Öfke): ×0.8 hasar; en az yaralı bölgeye 2 yara.
  - Dal 1: Uzman Göz — Hasar +30% · Hızlı Okuma — Öfke bedeli -6
  - Dal 2: Zayıf Nokta — Savunma- (2 tur) · Ayrıntılı Harita — +1 yara
  - Dal 3: Ders Kitabı — Hasar -30%, bütün düşmanlara vurur · Sezgi — Kendine Keskinlik (2 tur)
- **Kesik Defteri** (pasif): Vurduğunda: vurulan bölgeye 1 yara.
- **Soğukkanlı Cerrah** (pasif): Bir bölge kırıldığında: +8 Öfke.

### II. kademe

- **Kemik Haritası** (aktif · 30 Öfke · 1 tur bekleme): ×1.3 hasar; en çok yaralı bölgeye 2 yara.
  - Dal 1: Ağır Kemik — Hasar +30% · Hızlı Harita — Bekleme -1 tur
  - Dal 2: Kırık Yankısı — +1 yara · Sersemletici — %30 şansla Sersem (1 tur)
  - Dal 3: Kıymık Yağmuru — Tüm düşmanlara ×0.35 hasar · Kemik Kırıcı — Hedefin kırık bir bölgesi varsa: ×0.6 hasar
- **Topal Bırak** (aktif · 25 Öfke · 2 tur bekleme): ×0.9 hasar; Bacak bölgesine 2 yara.
  - Dal 1: Sert Tekme — Hasar +30% · Ucuz Hamle — Öfke bedeli -6
  - Dal 2: Diz Kapağı — +1 yara · Ağır Adım — Yavaş (2 tur)
  - Dal 3: Ayak Bağı — Hedefin sırasını 1 geri iter · Çifte Tekme — 2 kez vurur
- **Sinir Düğümü** (pasif): Bir bölge kırıldığında: %50 şansla Sersem (1 tur).
- **Açık Yara** (pasif): Vurduğunda, hedefin kırık bir bölgesi varsa: %60 şansla Kanama (3 tur).

### III. kademe

- **Silahsızlandır** (aktif · 40 Öfke · 3 tur bekleme): ×0.7 hasar; Kol bölgesine 3 yara.
  - Dal 1: Bilek Kırıcı — Hasar +40% · Çabuk El — Bekleme -1 tur
  - Dal 2: Güçsüz Bırak — Güç- (3 tur) · Kalkan Delen — Savunma- (2 tur)
  - Dal 3: Silah Çal — +15 Öfke · İkinci Kol — En az yaralı bölgeye 1 yara
- **Yarayı Deş** (aktif · 35 Öfke · 2 tur bekleme): Açık bölgelerdeki her yara için ×0.3 hasar vurur ve o yaraları siler; kırık bölgeler kalır.
  - Dal 1: Derin Deşme — Hasar +40% · Ucuz Bıçak — Öfke bedeli -8
  - Dal 2: Kan Gölü — Kanama (3 tur) · Yarayı Koru — Hasar -35%, → açık bölgelerdeki her yara için ×0.3 hasar vurur, yaralar yerinde kalır
  - Dal 3: Hasat — Canının %8'i kadar iyileşir · Zincirleme — Hasar -25%, bütün düşmanlara vurur
- **Cerrahın Sabrı** (pasif): Bir düşman öldürdüğünde: ölen düşmanın yaralarının yarısı en yakın düşmana geçer.
- **Kanlı Atlas** (pasif): Kritik vurduğunda: en az yaralı bölgeye 2 yara.
- **Göğüs Kafesi** (pasif): Bir bölge kırıldığında, hedefin Gövde bölgesi kırıksa: Savunma- (3 tur).

### IV. kademe

- **Dört Köşe Hükmü** (aktif · 60 Öfke · 4 tur bekleme): Dört bölgesi de kırık hedefi anında öldürür (bosslarda canlarının %25 oranında hasar); aksi halde ×1 hasar.
  - Dal 1: Kesin Hüküm — Hasar +50% · Sabırsız Hüküm — Bekleme -1 tur
  - Dal 2: Üç Köşe — → 3 bölgesi kırık hedefi anında öldürür (bosslarda canlarının %25 oranında hasar); aksi halde ×1 hasar · Bedel İndirimi — Öfke bedeli -15
  - Dal 3: Boss Avcısı — → dört bölgesi de kırık hedefi anında öldürür (bosslarda canlarının %40 oranında hasar); aksi halde ×1 hasar · Ağır Darbe — Hasar +80%
- **Anatomi Dersi** (aktif · 45 Öfke · 3 tur bekleme · alan): Tüm düşmanlara: ×0.6 hasar; en az yaralı bölgeye 1 yara.
  - Dal 1: Kürsü — Hasar +25% · Kısa Ders — Öfke bedeli -10
  - Dal 2: Uygulamalı — +1 yara · Sınav — Savunma- (2 tur)
  - Dal 3: Tekrar — 2 kez vurur · Dikkat Dağıt — Yavaş (2 tur)
- **Yara Mührü** (pasif): Vurduğunda: hedefin her kırık bölgesi için ×0.15 ek hasar.
- **Kesik Hafızası** (pasif): Savaş başında: her düşmanın en az yaralı bölgesine 1 yara.

### İmza

- **Anatomi Ustası** (pasif): Bir bölge kırıldığında: kırılan her bölge, o düşmanın bu savaş boyunca aldığı bütün hasarı %12 artırır.

## Yankı Çeliği

Her yetenek bir yankı bırakır ve bir sonraki turda yarı güçle kendini tekrarlar. Yankıyı geciktirebilir, iki yankıyı birleştirebilir ya da başka hedefe kaydırabilirsin.

**Örnek zincir:** Yankılı Kesik ve Uğultu ile yankı biriktir, Yankı Kaydırma ile hepsini tek hedefe çevir, sonra Sessizlik ile hepsini bir anda patlat.

### I. kademe

- **Yankılı Kesik** (aktif · 15 Öfke): ×1 hasar; sonraki turunda %50 güçle kendini tekrarlar.
  - Dal 1: Keskin Çınlama — Hasar +30% · Hafif Tını — Öfke bedeli -5
  - Dal 2: Güçlü Yankı — → sonraki turunda %70 güçle kendini tekrarlar · Sağır Eden — %25 şansla Sersem (1 tur)
  - Dal 3: Çift Kesik — 2 kez vurur · Geç Yankı — → 2 tur sonra %80 güçle kendini tekrarlar
- **Çift Ses** (aktif · 20 Öfke): ×0.7 hasar; sonraki turunda %40 güçle kendini tekrarlar; 2 tur sonra %40 güçle kendini tekrarlar.
  - Dal 1: Net Ses — Hasar +30% · Ucuz Ses — Öfke bedeli -6
  - Dal 2: Kulak Çınlaması — Savunma- (2 tur) · Titreşim — +6 Öfke
  - Dal 3: Üç Ses — 3 tur sonra %40 güçle kendini tekrarlar · Gür Ses — Hasar +50%
- **Çınlama** (pasif): Bir yankın patladığında: +6 Öfke.
- **Uzayan Ses** (pasif): Savaş başında: yankıların %20 daha güçlü.

### II. kademe

- **Gecikmiş Darbe** (aktif · 25 Öfke · 2 tur bekleme): ×0.4 hasar; 2 tur sonra: ×2 hasar.
  - Dal 1: Ağır Bekleyiş — Hasar +30% · Sabırsız — Bekleme -1 tur
  - Dal 2: Erken Gelen — Hasar -25%, → 1 tur sonra: ×2 hasar · Sarsıntı — %40 şansla Sersem (1 tur)
  - Dal 3: Çifte Bekleyiş — 3 tur sonra: ×1 hasar · Yankılı Bekleyiş — Sonraki turunda %50 güçle kendini tekrarlar
- **Yankı Çağrısı** (aktif · 25 Öfke · 2 tur bekleme): ×0.5 hasar; bekleyen bütün yankıların hemen patlar.
  - Dal 1: Yüksek Çağrı — Hasar +40% · Kısa Çağrı — Öfke bedeli -8
  - Dal 2: Yankı Tohumu — Sonraki turunda %50 güçle kendini tekrarlar · Korkutan Ses — Güç- (2 tur)
  - Dal 3: Çağrı Ödülü — +10 Öfke · Hazır Çağrı — Bekleme -1 tur
- **Yankı Kalkanı** (pasif): Bir yankın patladığında: kendine 1 tur kalkan.
- **Rezonans** (pasif): Vurduğunda, sende en az 2 yankı varsa: ×0.25 ek hasar.

### III. kademe

- **Yankı Kaydırma** (aktif · 35 Öfke · 2 tur bekleme): ×0.8 hasar; bekleyen yankıların bu hedefe yönelir.
  - Dal 1: Odaklı Ses — Hasar +30% · Kolay Kayma — Öfke bedeli -8
  - Dal 2: Sağırlaştır — Kör (2 tur) · Yankı Ekle — Sonraki turunda %50 güçle kendini tekrarlar
  - Dal 3: Rezonans Darbesi — Sende en az 1 yankı varsa: ×0.6 ek hasar · Çifte Kayma — 2 kez vurur
- **Uğultu** (aktif · 40 Öfke · 3 tur bekleme · alan): Tüm düşmanlara: ×0.6 hasar; sonraki turunda %50 güçle kendini tekrarlar.
  - Dal 1: Derin Uğultu — Hasar +30% · Hafif Uğultu — Öfke bedeli -10
  - Dal 2: Sersemletici — %20 şansla Sersem (1 tur) · Yavaşlatan — Yavaş (2 tur)
  - Dal 3: Uzun Uğultu — → sonraki turunda %75 güçle kendini tekrarlar · Kükreme — +12 Öfke
- **Yankı Birleşimi** (pasif): Savaş başında: aynı anda patlayan her yankı bir sonrakini %20 güçlendirir.
- **Kristal Kulak** (pasif): Bir yankın patladığında: kendine Keskinlik (1 tur).
- **Son Tını** (pasif): Bir düşman öldürdüğünde: bekleyen bütün yankıların hemen patlar.

### IV. kademe

- **Sonsuz Yankı** (aktif · 45 Öfke · 3 tur bekleme): ×1.2 hasar; sonraki turunda %50 güçle kendini tekrarlar (yankısı da yankılanır).
  - Dal 1: Ölümsüz Ses — Hasar +40% · Hızlı Döngü — Bekleme -1 tur
  - Dal 2: Güçlü Döngü — → sonraki turunda %65 güçle kendini tekrarlar (yankısı da yankılanır) · Delici Ses — Savunma- (3 tur)
  - Dal 3: İkili Döngü — 2 kez vurur · Ucuz Döngü — Öfke bedeli -12
- **Sessizlik** (aktif · 60 Öfke · 4 tur bekleme): Bekleyen bütün yankılarını yutar, toplam güçlerinin ×1.5 katı kadar tek seferde vurur.
  - Dal 1: Derin Sessizlik — → bekleyen bütün yankılarını yutar, toplam güçlerinin ×1.9 katı kadar tek seferde vurur · Kısa Sessizlik — Öfke bedeli -15
  - Dal 2: Dilsiz Bırak — %50 şansla Sersem (1 tur) · Sessiz Çığlık — Tüm düşmanlara ×0.8 ek hasar
  - Dal 3: Toplu Sessizlik — Bütün düşmanlara vurur, → bekleyen bütün yankılarını yutar, toplam güçlerinin ×1 katı kadar tek seferde vurur · Huzur — Canının %10'u kadar iyileşir
- **Yankı Ustası** (pasif): Bir yankın patladığında: Savunma- (2 tur).
- **Ses Duvarı** (pasif): Savaş başında: bekleyen yankın varken aldığın hasar %20 azalır.

### İmza

- **Yankılar Korosu** (pasif): Savaş başında: her yankı bir kez daha, yarı güçle yankılanır.

## Kıyamet Saati

Düşmanlara geri sayan hüküm sayaçları koyarsın; sıfıra inince büyük bir etki patlar. Saati hızlandırabilir, geri sarabilir ya da başka düşmana devredebilirsin.

**Örnek zincir:** Hüküm Mührü ile saati kur, Geri Sar ile büyüt, Tik Tak ile hızlandır; düşman ölmek üzereyken hükmü Devret, en sonunda Saati Çal.

### I. kademe

- **Hüküm Mührü** (aktif · 15 Öfke): ×0.5 karanlık hasar; 3 tur sonra ×1.6 güçle patlayan hüküm koyar (aynı hedefe konan hükümler güçlerini toplar).
  - Dal 1: Ağır Mühür — Hasar +30% · Hafif Mühür — Öfke bedeli -5
  - Dal 2: Kısa Vade — Hasar -15%, → 2 tur sonra ×1.6 güçle patlayan hüküm koyar (aynı hedefe konan hükümler güçlerini toplar) · Korku — Güç- (2 tur)
  - Dal 3: Çift Mühür — Hükmün gücünü %40 artırır · Mühür Bedeli — +8 Öfke
- **Tik Tak** (aktif · 20 Öfke): ×0.9 hasar; hükmün saatini 1 tur hızlandırır.
  - Dal 1: Sert Tik — Hasar +30% · Ucuz Tik — Öfke bedeli -6
  - Dal 2: Çifte Tik — → hükmün saatini 2 tur hızlandırır · Kanatan Tik — %60 şansla Kanama (2 tur)
  - Dal 3: Tik Ödülü — +8 Öfke · Tik Tik — 2 kez vurur
- **Kum Saati** (pasif): Bir hükmün patladığında: +10 Öfke.
- **Ağır Hüküm** (pasif): Savaş başında: hükümlerin %20 daha ağır patlar.

### II. kademe

- **Geri Sar** (aktif · 25 Öfke · 2 tur bekleme): Hükmün saatini 2 tur geri sarar; hükmün gücünü %50 artırır.
  - Dal 1: Uzun Sarış — → hükmün saatini 3 tur geri sarar · Ucuz Sarış — Öfke bedeli -6
  - Dal 2: Büyüyen Saat — Hükmün gücünü %30 artırır · Sarış Darbesi — ×0.7 hasar
  - Dal 3: Hızlı Sarış — Bekleme -1 tur · Sarhoş Zaman — Yavaş (2 tur)
- **Devret** (aktif · 25 Öfke · 2 tur bekleme): ×0.6 karanlık hasar; hükmü canı en yüksek diğer düşmana devreder (gücü üstündekine eklenir).
  - Dal 1: Sert Devir — Hasar +30% · Kolay Devir — Öfke bedeli -6
  - Dal 2: Devir Bonusu — Bütün hükümlerin gücünü %25 artırır · Şaşkınlık — %25 şansla Sersem (1 tur)
  - Dal 3: Yeni Mühür — 3 tur sonra ×1 güçle patlayan hüküm koyar (aynı hedefe konan hükümler güçlerini toplar) · Hızlı Devir — Bekleme -1 tur
- **Yayılan Hüküm** (pasif): Savaş başında: patlayan hüküm %40 gücüyle yandaki düşmana sıçrar.
- **Vade Bilinci** (pasif): Vurduğunda, hedefte en az 1 hüküm varsa: ×0.2 karanlık ek hasar.

### III. kademe

- **Saati Çal** (aktif · 35 Öfke · 3 tur bekleme): ×1 hasar; hükmü beklemeden patlatır.
  - Dal 1: Ağır Çan — → hükmü beklemeden patlatır (gücünün ×1.3 katı) · Hafif Çan — Öfke bedeli -8
  - Dal 2: Yankılı Çan — Tüm düşmanlara ×0.4 karanlık ek hasar · Sağır Çan — %35 şansla Sersem (1 tur)
  - Dal 3: Çan Ödülü — +15 Öfke · Sık Çan — Bekleme -1 tur
- **Kıyamet Çağrısı** (aktif · 40 Öfke · 3 tur bekleme · alan): Tüm düşmanlara: 3 tur sonra ×1 güçle patlayan hüküm koyar (aynı hedefe konan hükümler güçlerini toplar).
  - Dal 1: Kara Çağrı — Hasar +30% · Fısıltı — Öfke bedeli -10
  - Dal 2: Yakın Kıyamet — → 2 tur sonra ×1 güçle patlayan hüküm koyar (aynı hedefe konan hükümler güçlerini toplar) · Dehşet — Güç- (2 tur)
  - Dal 3: Çağrı Darbesi — ×0.4 karanlık hasar · Kara Ödül — +12 Öfke
- **Saatçinin Sabrı** (pasif): Turunun başında: bütün hükümlerin gücünü %10 artırır.
- **Kara Tören** (pasif): Bir hükmün patladığında: canının %5'i kadar iyileşir.
- **Son Saniye** (pasif): Bir düşman öldürdüğünde: 2 tur sonra ×1 güçle patlayan hüküm koyar (aynı hedefe konan hükümler güçlerini toplar).

### IV. kademe

- **Mutlak Hüküm** (aktif · 45 Öfke · 4 tur bekleme): ×0.8 karanlık hasar; 1 tur sonra ×2.5 güçle patlayan hüküm koyar (aynı hedefe konan hükümler güçlerini toplar).
  - Dal 1: Mutlak Ağırlık — Hasar +40% · Sabırsız Hüküm — Bekleme -1 tur
  - Dal 2: Anında İnfaz — Hükmü beklemeden patlatır · Kader Zinciri — Yavaş (3 tur)
  - Dal 3: Ucuz Hüküm — Öfke bedeli -12 · Hüküm Bedeli — +15 Öfke
- **Zaman Kırılması** (aktif · 60 Öfke · 4 tur bekleme · alan): Tüm düşmanlara: hükmün saatini 2 tur hızlandırır; ×0.5 hasar.
  - Dal 1: Kırık Zaman — Hasar +40% · Çatlak — Öfke bedeli -15
  - Dal 2: Zaman Yükü — Hükmün gücünü %30 artırır · Donmuş An — %30 şansla Donmuş (1 tur)
  - Dal 3: Tam Kırılma — → hükmün saatini 3 tur hızlandırır · Akıp Giden — Canının %8'i kadar iyileşir
- **Saat Ustası** (pasif): Bir hükmün patladığında: 3 tur sonra ×0.8 güçle patlayan hüküm koyar (aynı hedefe konan hükümler güçlerini toplar).
- **Kader Çizgisi** (pasif): Savaş başında: 4 tur sonra ×1 güçle patlayan hüküm koyar (aynı hedefe konan hükümler güçlerini toplar).

### İmza

- **Kıyamet Saati** (pasif): Bir hükmün patladığında: hedefin sırasını 2 geri iter; Savunma- (3 tur).

## Kan Borcu

Hasarı şimdi değil sonra almayı seçersin. Borcun büyüdükçe güçlenirsin; öldürdüğün her düşman borcunu öder. Ödeyemezsen hepsi tek seferde gelir.

**Örnek zincir:** Kan Senedi ile hasarı borca yaz, borç büyüdükçe İpotek ve Borçlan ile ağır vur; vade dolmadan öldürerek öde ya da İflas ile borcu düşmana çarp.

### I. kademe

- **Borçlan** (aktif · 15 Öfke · 1 tur bekleme): Canının %15'i kadar borçlanırsın; ×1.3 hasar.
  - Dal 1: Faizli Darbe — Hasar +30% · Peşin — Öfke bedeli -5
  - Dal 2: Kanlı Senet — %60 şansla Kanama (3 tur) · Az Borç — → canının %8'i kadar borçlanırsın
  - Dal 3: İki Taksit — 2 kez vurur · Öfkeli Borç — +10 Öfke
- **Tahsilat** (aktif · 20 Öfke): ×0.9 hasar; canının %10'u kadar borç öder.
  - Dal 1: Sert Tahsil — Hasar +30% · Ucuz Tahsil — Öfke bedeli -6
  - Dal 2: Büyük Tahsil — → canının %18'i kadar borç öder · Haciz — Güç- (2 tur)
  - Dal 3: Faiz — +8 Öfke · Çifte Tahsil — 2 kez vurur
- **Kan Senedi** (pasif): Savaş başında: aldığın hasarın %40'ı borca yazılır; borcun canının her %10'u için %6 hasar.
- **Kanlı Ödeme** (pasif): Savaş başında: her öldürme canının %20'si kadar borç öder.

### II. kademe

- **İpotek** (aktif · 25 Öfke · 2 tur bekleme): Canının %25'i kadar borçlanırsın; ×2 hasar.
  - Dal 1: Yüksek Faiz — Hasar +30% · Hızlı Kredi — Bekleme -1 tur
  - Dal 2: Güvenli İpotek — Hasar -20%, → canının %15'i kadar borçlanırsın · Ezici — %30 şansla Sersem (1 tur)
  - Dal 3: Yağma — +15 Öfke · Kan Kalkanı — Kendine 2 tur kalkan
- **Kan Affı** (aktif · 25 Öfke · 3 tur bekleme): Borcunun %50'sini öder ve ödediğin kadar iyileşirsin.
  - Dal 1: Tam Af — → borcunun %75'ini öder ve ödediğin kadar iyileşirsin · Ucuz Af — Öfke bedeli -8
  - Dal 2: Arınma — Kanama etkisini kaldırır · Af Öfkesi — +10 Öfke
  - Dal 3: Cömert Af — → borcunun %50'sini öder ve ödediğinin ×1.5 katı kadar iyileşirsin · Sık Af — Bekleme -1 tur
- **Kan Bedeli** (pasif): Hasar aldığında, sende en az 1 borç varsa: +4 Öfke.
- **Uzun Vade** (pasif): Savaş başında: borç 1 tur daha geç gelir.

### III. kademe

- **İflas** (aktif · 35 Öfke · 3 tur bekleme): Borcunun ×0.7 katı kadar hasar verir, borcun silinir.
  - Dal 1: Büyük İflas — → borcunun ×1 katı kadar hasar verir, borcun silinir · Ucuz İflas — Öfke bedeli -8
  - Dal 2: Kısmi İflas — → borcunun ×0.7 katı kadar hasar verir, borcun %50'si kalır · Batık — Savunma- (3 tur)
  - Dal 3: Tasfiye — ×0.6 hasar · Hızlı İflas — Bekleme -1 tur
- **Faiz Fırtınası** (aktif · 40 Öfke · 3 tur bekleme · alan): Tüm düşmanlara: ×0.5 hasar; canının %10'u kadar borçlanırsın.
  - Dal 1: Kızgın Faiz — Hasar +30% · Ucuz Fırtına — Öfke bedeli -10
  - Dal 2: Kanatan Fırtına — %50 şansla Kanama (2 tur) · Faizsiz — → canının %4'ü kadar borçlanırsın
  - Dal 3: İkinci Dalga — 2 kez vurur · Fırtına Öfkesi — +12 Öfke
- **Teminat** (pasif): Turunun başında, sende en az 1 borç varsa: kendine 1 tur kalkan.
- **Alacaklı** (pasif): Vurduğunda, sende en az 1 borç varsa: ×0.15 ek hasar.
- **Kefil** (pasif): Bir düşman öldürdüğünde: canının %6'sı kadar iyileşir.

### IV. kademe

- **Kan Haczi** (aktif · 45 Öfke · 4 tur bekleme): ×1.6 hasar; canının %20'si kadar borç öder.
  - Dal 1: Ağır Haciz — Hasar +40% · Hızlı Haciz — Bekleme -1 tur
  - Dal 2: Tam Haciz — → canının %35'i kadar borç öder · El Koyma — Güç- (3 tur)
  - Dal 3: Ucuz Haciz — Öfke bedeli -12 · Haciz Öfkesi — +15 Öfke
- **Temerrüt** (aktif · 60 Öfke · 4 tur bekleme · alan): Tüm düşmanlara: borcunun ×0.5 katı kadar hasar verir, borcun silinir.
  - Dal 1: Ağır Temerrüt — → borcunun ×0.75 katı kadar hasar verir, borcun silinir · Kısa Temerrüt — Öfke bedeli -15
  - Dal 2: Çöküş — %25 şansla Sersem (1 tur) · Yarım Temerrüt — → borcunun ×0.5 katı kadar hasar verir, borcun %50'si kalır
  - Dal 3: Kan İadesi — Canının %10'u kadar iyileşir · Son Öfke — +20 Öfke
- **Kan Bankeri** (pasif): Savaş başında: borcun canının her %10'u için %4 hasar.
- **Kanlı Sözleşme** (pasif): Savaş başında: canının %10'u kadar borçlanırsın; +25 Öfke.

### İmza

- **Ölümsüz Borçlu** (pasif): Savaş başında: aldığın hasarın %20'si borca yazılır; her öldürme canının %15'i kadar borç öder.

## Yemin Taşıyıcısı

Tur başında bir yemin edersin. Tutarsan ödül alırsın, bozarsan bedel ödersin. Yeminler birbirine zincirlenir.

**Örnek zincir:** Kalkansız Yemin ile başla, savunmadan vur; Av Yemini ile tek düşmana kilitlen, tutulan her yemin bir sonrakini güçlendirir, en sonunda Yemin Hükmü ile hepsini topla.

### I. kademe

- **Kalkansız Yemin** (aktif · 15 Öfke): ×1 hasar; Yemin "Savunmayacağım" (2 tur): savunmaya geçmezsen +20 Öfke, kendine Güç+ (2 tur); bozarsan kendine Savunma- (2 tur).
  - Dal 1: Cesur Darbe — Hasar +30% · Hafif Yemin — Öfke bedeli -5
  - Dal 2: Uzun Yemin — → Yemin "Savunmayacağım" (3 tur): savunmaya geçmezsen +20 Öfke, kendine Güç+ (2 tur); bozarsan kendine Savunma- (2 tur) · Meydan Okuma — Güç- (2 tur)
  - Dal 3: Yemin Öfkesi — +8 Öfke · İki Darbe — 2 kez vurur
- **Av Yemini** (aktif · 20 Öfke): ×0.9 hasar; Yemin "Önce bunu düşüreceğim" (3 tur): yeminli hedeften başkasına vurmazsan +15 Öfke, canının %8'i kadar iyileşir; bozarsan -15 Öfke.
  - Dal 1: Avcı Gözü — Hasar +30% · Sessiz Av — Öfke bedeli -6
  - Dal 2: İz Sür — Savunma- (3 tur) · Av Kanı — %60 şansla Kanama (3 tur)
  - Dal 3: Çifte Av — 2 kez vurur · Av Ödülü — +8 Öfke
- **Yemin Zinciri** (pasif): Savaş başında: tuttuğun her yemin %8 hasar verir (savaş boyunca).
- **Teselli** (pasif): Savaş başında: bozulan yeminin bedeli %50 hafifler.

### II. kademe

- **Kan Yemini** (aktif · 25 Öfke · 2 tur bekleme): ×1.4 hasar; Yemin "Kan dökeceğim" (2 tur): süre içinde bir düşman öldürürsen canının %15'i kadar iyileşir, +15 Öfke; bozarsan kendine Güç- (2 tur).
  - Dal 1: Kanlı Yemin — Hasar +30% · Aceleci — Bekleme -1 tur
  - Dal 2: Uzun Av — → Yemin "Kan dökeceğim" (3 tur): süre içinde bir düşman öldürürsen canının %15'i kadar iyileşir, +15 Öfke; bozarsan kendine Güç- (2 tur) · Korkutucu — Güç- (2 tur)
  - Dal 3: Kan Ödülü — +10 Öfke · Yaralayan — Kanama (3 tur)
- **Saf Yemin** (aktif · 25 Öfke · 2 tur bekleme): ×1 hasar; Yemin "Düz vurmayacağım" (2 tur): düz saldırı yapmazsan +25 Öfke; bozarsan -20 Öfke.
  - Dal 1: Saf Güç — Hasar +30% · Saf Bedel — Öfke bedeli -6
  - Dal 2: Kutsal Işık — %50 şansla Kör (2 tur) · Arınma — Güç- etkisini kaldırır
  - Dal 3: Uzun Saflık — → Yemin "Düz vurmayacağım" (3 tur): düz saldırı yapmazsan +25 Öfke; bozarsan -20 Öfke · Çift Vuruş — 2 kez vurur
- **Tanık** (pasif): Bir yemini tuttuğunda: kendine Savunma+ (2 tur).
- **Kararlılık** (pasif): Hasar aldığında, yeminin sürerken: +5 Öfke.

### III. kademe

- **And İçmek** (aktif · 35 Öfke · 3 tur bekleme): ×1.1 hasar; Yemin "Yara almayacağım" (2 tur): canının %20'sinden fazlasını kaybetmezsen kendine Güç+ (3 tur), canının %10'u kadar iyileşir; bozarsan kendine Yavaş (2 tur).
  - Dal 1: Ağır And — Hasar +30% · Kolay And — Öfke bedeli -8
  - Dal 2: Kalkanlı And — Kendine 2 tur kalkan · Tehdit — Güç- (2 tur)
  - Dal 3: And Öfkesi — +12 Öfke · Sık And — Bekleme -1 tur
- **Haçlı Ant** (aktif · 40 Öfke · 3 tur bekleme · alan): Tüm düşmanlara: ×0.6 kutsal hasar; Yemin "Savunmayacağım" (2 tur): savunmaya geçmezsen tüm düşmanlara ×0.8 kutsal ek hasar; bozarsan kendine Savunma- (2 tur).
  - Dal 1: Kutsal Ateş — Hasar +30% · Hafif Ant — Öfke bedeli -10
  - Dal 2: Kör Eden Işık — %40 şansla Kör (2 tur) · Yavaşlatan Işık — Yavaş (2 tur)
  - Dal 3: Ant Öfkesi — +12 Öfke · İki Dalga — 2 kez vurur
- **Sadakat** (pasif): Bir yemini tuttuğunda: +15 Öfke.
- **Kendi Cezası** (pasif): Turunun başında, yeminin sürerken: kendine Keskinlik (1 tur).
- **Sürekli Yemin** (pasif): Bir yemini tuttuğunda: canının %6'sı kadar iyileşir.

### IV. kademe

- **Kurban Yemini** (aktif · 45 Öfke · 4 tur bekleme): ×2 hasar; Yemin "Savunmayacağım" (3 tur): savunmaya geçmezsen +30 Öfke, canının %15'i kadar iyileşir; bozarsan kendine Sersem (1 tur).
  - Dal 1: Büyük Kurban — Hasar +40% · Hızlı Kurban — Bekleme -1 tur
  - Dal 2: Kısa Kurban — → Yemin "Savunmayacağım" (2 tur): savunmaya geçmezsen +30 Öfke, canının %15'i kadar iyileşir; bozarsan kendine Sersem (1 tur) · Dehşet — Güç- (3 tur)
  - Dal 3: Ucuz Kurban — Öfke bedeli -12 · Kurban Kalkanı — Kendine 2 tur kalkan
- **Yemin Hükmü** (aktif · 60 Öfke · 4 tur bekleme): ×1 kutsal hasar, bu savaşta tuttuğun her yemin için +×0.4.
  - Dal 1: Ağır Hüküm — → ×1 kutsal hasar, bu savaşta tuttuğun her yemin için +×0.55 · Kısa Hüküm — Öfke bedeli -15
  - Dal 2: Işık Zinciri — %30 şansla Sersem (1 tur) · Hüküm Kalkanı — Kendine 2 tur kalkan
  - Dal 3: Toplu Hüküm — Bütün düşmanlara vurur, → ×1 kutsal hasar, bu savaşta tuttuğun her yemin için +×0.25 · Hüküm Öfkesi — +15 Öfke
- **Yemin Ustası** (pasif): Savaş başında: tuttuğun her yemin %6 hasar verir (savaş boyunca).
- **İlk Yemin** (pasif): Savaş başında: Yemin "Savunmayacağım" (2 tur): savunmaya geçmezsen +20 Öfke.

### İmza

- **Ebedi Yemin** (pasif): Bir yemini tuttuğunda: tüm düşmanlara ×1 kutsal ek hasar.

## Düşmüşlerin Sancağı

Ölen her düşman bir ruh bırakır. Ruhları harcayarak son kullandığın yeteneği taklit eden hayalet savaşçılar çağırırsın.

**Örnek zincir:** Ruh Bıçağı ve Toplu Hasat ile ruh topla, sonra en güçlü yeteneğini kullan ve Hayalet Çağrısı yap: hayaletler o yeteneği her tur tekrarlar. Kalan ruhları Ruh Patlaması ile harca.

### I. kademe

- **Ruh Bıçağı** (aktif · 15 Öfke): ×1 hasar; +1 ruh.
  - Dal 1: Keskin Ruh — Hasar +30% · Hafif Ruh — Öfke bedeli -5
  - Dal 2: Ruh Hasadı — +1 ruh · Ürperti — Yavaş (2 tur)
  - Dal 3: Çift Bıçak — 2 kez vurur · Ruh Öfkesi — +8 Öfke
- **Hayalet Çağrısı** (aktif · 20 Öfke · 2 tur bekleme): 1 ruh başına bir hayalet savaşçı çağırır (en fazla 2): 2 tur boyunca her turunun sonunda son yeteneğini %30 güçle tekrarlar.
  - Dal 1: Güçlü Hayalet — → 1 ruh başına bir hayalet savaşçı çağırır (en fazla 2): 2 tur boyunca her turunun sonunda son yeteneğini %40 güçle tekrarlar · Ucuz Çağrı — Öfke bedeli -6
  - Dal 2: Kalabalık — → 1 ruh başına bir hayalet savaşçı çağırır (en fazla 3): 2 tur boyunca her turunun sonunda son yeteneğini %30 güçle tekrarlar · Uzun Nöbet — → 1 ruh başına bir hayalet savaşçı çağırır (en fazla 2): 3 tur boyunca her turunun sonunda son yeteneğini %30 güçle tekrarlar
  - Dal 3: Ruh Kalkanı — Kendine 2 tur kalkan · Çağrı Öfkesi — +10 Öfke
- **Ruh Toplayıcı** (pasif): Savaş başında: ölen her düşman 1 ruh bırakır.
- **Sancak Taşıyıcı** (pasif): Turunun başında, en az 1 hayaletin varken: +5 Öfke.

### II. kademe

- **Toplu Hasat** (aktif · 25 Öfke · 2 tur bekleme · alan): Tüm düşmanlara: ×0.6 hasar; +1 ruh.
  - Dal 1: Geniş Hasat — Hasar +30% · Hafif Hasat — Öfke bedeli -6
  - Dal 2: Bol Hasat — +1 ruh · Korkutan — Güç- (2 tur)
  - Dal 3: Hızlı Hasat — Bekleme -1 tur · Hasat Öfkesi — +10 Öfke
- **Ölüler Ordusu** (aktif · 25 Öfke · 3 tur bekleme): 2 ruh başına bir hayalet savaşçı çağırır (en fazla 4): 2 tur boyunca her turunun sonunda son yeteneğini %35 güçle tekrarlar.
  - Dal 1: Ağır Ordu — → 2 ruh başına bir hayalet savaşçı çağırır (en fazla 4): 2 tur boyunca her turunun sonunda son yeteneğini %45 güçle tekrarlar · Ucuz Ordu — Öfke bedeli -8
  - Dal 2: Uzun Sefer — → 2 ruh başına bir hayalet savaşçı çağırır (en fazla 4): 3 tur boyunca her turunun sonunda son yeteneğini %35 güçle tekrarlar · Ucuz Ruh — → 1 ruh başına bir hayalet savaşçı çağırır (en fazla 4): 2 tur boyunca her turunun sonunda son yeteneğini %35 güçle tekrarlar
  - Dal 3: Ordu Kalkanı — Kendine 2 tur kalkan · Hızlı Ordu — Bekleme -1 tur
- **Nöbetçi Ruhlar** (pasif): Savaş başında: hayaletler 1 tur daha kalır.
- **Ruh Kuyusu** (pasif): Savaş başında: +2 ruh.

### III. kademe

- **Ruh Patlaması** (aktif · 35 Öfke · 2 tur bekleme): Bütün ruhlarını harcar: ruh başına ×0.45 karanlık hasar.
  - Dal 1: Yoğun Ruh — → bütün ruhlarını harcar: ruh başına ×0.6 karanlık hasar · Ucuz Patlama — Öfke bedeli -8
  - Dal 2: Ruhu Sakla — → bütün ruhlarını harcar: ruh başına ×0.45 karanlık hasar (ruhlarının %50'si kalır) · Ruh Yanığı — Yanık (2 tur)
  - Dal 3: Ruh Fırtınası — Bütün düşmanlara vurur, → bütün ruhlarını harcar: ruh başına ×0.25 karanlık hasar · Patlama Öfkesi — +12 Öfke
- **Sancağı Dik** (aktif · 40 Öfke · 3 tur bekleme): Kendine Güç+ (3 tur); +2 ruh; hayaletler %20 daha güçlü vurur.
  - Dal 1: Uzun Sancak — → kendine Güç+ (5 tur) · Hafif Sancak — Öfke bedeli -10
  - Dal 2: Ruh Bağışı — +2 ruh · Sancak Kalkanı — Kendine 2 tur kalkan
  - Dal 3: Savaş Narası — +15 Öfke · Sancak Işığı — Canının %8'i kadar iyileşir
- **Hayalet Öfkesi** (pasif): Savaş başında: hayaletler %25 daha güçlü vurur.
- **Ölünün Bedeli** (pasif): Bir düşman öldürdüğünde: canının %4'ü kadar iyileşir.
- **Şeref Kıtası** (pasif): Turunun başında, en az 2 hayaletin varken: kendine Savunma+ (1 tur).

### IV. kademe

- **Hayalet Lejyonu** (aktif · 45 Öfke · 4 tur bekleme): 1 ruh başına bir hayalet savaşçı çağırır (en fazla 6): 3 tur boyunca her turunun sonunda son yeteneğini %30 güçle tekrarlar.
  - Dal 1: Güçlü Lejyon — → 1 ruh başına bir hayalet savaşçı çağırır (en fazla 6): 3 tur boyunca her turunun sonunda son yeteneğini %40 güçle tekrarlar · Hızlı Lejyon — Bekleme -1 tur
  - Dal 2: Uzun Lejyon — → 1 ruh başına bir hayalet savaşçı çağırır (en fazla 6): 4 tur boyunca her turunun sonunda son yeteneğini %30 güçle tekrarlar · Ucuz Lejyon — Öfke bedeli -12
  - Dal 3: Lejyon Kalkanı — Kendine 3 tur kalkan · Lejyon Öfkesi — +15 Öfke
- **Ruhların Hesabı** (aktif · 60 Öfke · 4 tur bekleme · alan): Tüm düşmanlara: ×0.8 hasar; bütün ruhlarını harcar: ruh başına ×0.2 karanlık hasar.
  - Dal 1: Ağır Hesap — Hasar +40% · Kısa Hesap — Öfke bedeli -15
  - Dal 2: Dehşet — Güç- (3 tur) · Ruh İadesi — +2 ruh
  - Dal 3: Hesap Işığı — Canının %10'u kadar iyileşir · Hızlı Hesap — Bekleme -1 tur
- **Sancak Ustası** (pasif): Savaş başında: ölen her düşman 1 ruh bırakır.
- **Ruh Kalkanı** (pasif): Hasar aldığında, sende en az 3 ruh varsa: kendine 1 tur kalkan.

### İmza

- **Düşmüşlerin Sancağı** (pasif): Bir düşman öldürdüğünde: bedavaya 1 hayalet savaşçı çağırır: 2 tur boyunca her turunun sonunda son yeteneğini %35 güçle tekrarlar.

## Yerçekimi Çekici

Düşmanları ön ve arka sıra arasında itip çekersin. Birbirine çarptırdıkların çarpışma hasarı alır; üst üste yığılanlar birlikte ezilir.

**Örnek zincir:** Çekim ile arkadakini öne al, Çarpıştır ile ikisini birbirine vur, sıra kalabalıklaşınca Ezici ile hepsini birden ez.

### I. kademe

- **Çarpıştır** (aktif · 15 Öfke): ×0.7 hasar; hedefi öbür sıradaki düşmanla çarpıştırır: ikisi de ×0.5 çarpışma hasarı alır (öbür sıra boşsa hedef oraya savrulur).
  - Dal 1: Ağır Çekiç — Hasar +30% · Hafif Çekiç — Öfke bedeli -5
  - Dal 2: Sert Çarpışma — → hedefi öbür sıradaki düşmanla çarpıştırır: ikisi de ×0.75 çarpışma hasarı alır (öbür sıra boşsa hedef oraya savrulur) · Sersemletici — %25 şansla Sersem (1 tur)
  - Dal 3: Çarpışma Öfkesi — +8 Öfke · Toz Bulutu — %50 şansla Kör (2 tur)
- **Çekim** (aktif · 20 Öfke): Arka sıradaki hedefi öne çeker (öndekiyle çarpıştırarak); ×0.8 hasar.
  - Dal 1: Sert Çekim — Hasar +30% · Hafif Çekim — Öfke bedeli -6
  - Dal 2: Sendeleme — Yavaş (2 tur) · Çekim Öfkesi — +8 Öfke
  - Dal 3: Çifte Çekim — 2 kez vurur · Zırh Kırma — Savunma- (2 tur)
- **Çekim Alanı** (pasif): Savaş başında: çarpışmalar %20 daha ağır.
- **Uzun Kol** (pasif): Savaş başında: arka sıradaki düşmanlara %15 fazla hasar.

### II. kademe

- **Ezici** (aktif · 25 Öfke · 2 tur bekleme): Hedefin sırasındaki her düşmana, o sıradaki düşman sayısı × 0.4 hasar.
  - Dal 1: Derin Ezme — → hedefin sırasındaki her düşmana, o sıradaki düşman sayısı × 0.55 hasar · Hızlı Ezme — Bekleme -1 tur
  - Dal 2: Kemik Kıran — Savunma- (2 tur) · Yere Seren — %20 şansla Sersem (1 tur)
  - Dal 3: Ezme Öfkesi — +10 Öfke · Ucuz Ezme — Öfke bedeli -6
- **Savur** (aktif · 25 Öfke · 2 tur bekleme): ×1.1 hasar; hedefi öbür sıradaki düşmanla çarpıştırır: ikisi de ×0.3 çarpışma hasarı alır (öbür sıra boşsa hedef oraya savrulur).
  - Dal 1: Uzak Savuruş — Hasar +30% · Kolay Savuruş — Öfke bedeli -6
  - Dal 2: Sert İniş — → hedefi öbür sıradaki düşmanla çarpıştırır: ikisi de ×0.5 çarpışma hasarı alır (öbür sıra boşsa hedef oraya savrulur) · Yavaşlatan — Yavaş (2 tur)
  - Dal 3: Çifte Savuruş — 2 kez vurur · Savuruş Öfkesi — +8 Öfke
- **Sarsıntı** (pasif): İki düşmanı çarpıştırdığında: Yavaş (2 tur).
- **İvme** (pasif): İki düşmanı çarpıştırdığında: +8 Öfke.

### III. kademe

- **Domino** (aktif · 35 Öfke · 3 tur bekleme · alan): Tüm düşmanlara: ×0.5 hasar; hedefi öbür sıradaki düşmanla çarpıştırır: ikisi de ×0.3 çarpışma hasarı alır (öbür sıra boşsa hedef oraya savrulur).
  - Dal 1: Ağır Domino — Hasar +30% · Hafif Domino — Öfke bedeli -8
  - Dal 2: Sarsılan — %15 şansla Sersem (1 tur) · Sert Domino — → hedefi öbür sıradaki düşmanla çarpıştırır: ikisi de ×0.45 çarpışma hasarı alır (öbür sıra boşsa hedef oraya savrulur)
  - Dal 3: Domino Öfkesi — +12 Öfke · Hızlı Domino — Bekleme -1 tur
- **Kara Delik** (aktif · 40 Öfke · 3 tur bekleme · alan): Tüm düşmanlara: arka sıradaki hedefi öne çeker (öndekiyle çarpıştırarak); hedefin sırasındaki her düşmana, o sıradaki düşman sayısı × 0.3 hasar.
  - Dal 1: Derin Delik — → hedefin sırasındaki her düşmana, o sıradaki düşman sayısı × 0.45 hasar · Küçük Delik — Öfke bedeli -10
  - Dal 2: Kara Çekim — Yavaş (2 tur) · Işık Yutan — %40 şansla Kör (2 tur)
  - Dal 3: Delik Öfkesi — +12 Öfke · Hızlı Delik — Bekleme -1 tur
- **Kütle** (pasif): Vurduğunda, hedef arka sıradaysa: ×0.2 toprak ek hasar.
- **Yıkım** (pasif): İki düşmanı çarpıştırdığında: Savunma- (2 tur).
- **Yerçekimi** (pasif): Savaş başında: tüm düşmanlara Yavaş (1 tur).

### IV. kademe

- **Meteor Çekici** (aktif · 45 Öfke · 4 tur bekleme): ×1.6 hasar; hedefin sırasındaki her düşmana, o sıradaki düşman sayısı × 0.35 hasar.
  - Dal 1: Ağır Meteor — Hasar +40% · Hızlı Meteor — Bekleme -1 tur
  - Dal 2: Büyük Krater — → hedefin sırasındaki her düşmana, o sıradaki düşman sayısı × 0.5 hasar · Sersemleten — %35 şansla Sersem (1 tur)
  - Dal 3: Ucuz Meteor — Öfke bedeli -12 · Meteor Öfkesi — +15 Öfke
- **Çekim Tufanı** (aktif · 60 Öfke · 4 tur bekleme · alan): Tüm düşmanlara: hedefi öbür sıradaki düşmanla çarpıştırır: ikisi de ×0.5 çarpışma hasarı alır (öbür sıra boşsa hedef oraya savrulur); ×0.6 hasar.
  - Dal 1: Ağır Tufan — Hasar +40% · Kısa Tufan — Öfke bedeli -15
  - Dal 2: Sert Tufan — → hedefi öbür sıradaki düşmanla çarpıştırır: ikisi de ×0.7 çarpışma hasarı alır (öbür sıra boşsa hedef oraya savrulur) · Darmadağın — Savunma- (3 tur)
  - Dal 3: Tufan Işığı — Canının %8'i kadar iyileşir · Tufan Öfkesi — +15 Öfke
- **Çekiç Ustası** (pasif): Savaş başında: çarpışmalar %25 daha ağır.
- **Kale Duvarı** (pasif): Hasar aldığında: kendine %30 şansla Savunma+ (1 tur).

### İmza

- **Yerçekimi Çekici** (pasif): İki düşmanı çarpıştırdığında: tüm düşmanlara ×0.6 toprak ek hasar.

## Savaş Demircisi

Vuruşlarınla düşmandan parça koparırsın: ateş özü, buz kıymığı, kemik. Parçaları savaşın ortasında geçici bir silaha döver, özelliklerini birleştirirsin.

**Örnek zincir:** Yontma, Kor Darbe ve Buz Su Verme ile parça kopar, Döv ile hepsini silaha çevir: ateş özü yakar, buz kıymığı yavaşlatır, kemik zırh deler. Silah dayanırken Silah Yağmuru ile sırayı süpür.

### I. kademe

- **Yontma** (aktif · 15 Öfke): ×1 hasar; hedeften 1 parça koparır.
  - Dal 1: Sert Yontma — Hasar +30% · Hafif Yontma — Öfke bedeli -5
  - Dal 2: Çift Parça — → hedeften 2 parça koparır · Kanatan — %50 şansla Kanama (2 tur)
  - Dal 3: Çift Yontma — 2 kez vurur · Yontma Öfkesi — +8 Öfke
- **Döv** (aktif · 20 Öfke · 2 tur bekleme): Bütün parçalarını harcayıp 3 tur süren bir silah döver: her ateş özü vuruşlarına %4 ateş hasarı ve yanık şansı, her buz kıymığı %10 yavaşlatma şansı, her kemik %5 zırh delme katar.
  - Dal 1: Uzun Dövme — → bütün parçalarını harcayıp 4 tur süren bir silah döver: her ateş özü vuruşlarına %4 ateş hasarı ve yanık şansı, her buz kıymığı %10 yavaşlatma şansı, her kemik %5 zırh delme katar · Ucuz Dövme — Öfke bedeli -6
  - Dal 2: Sıcak Demir — Kendine Güç+ (2 tur) · Örs Kalkanı — Kendine 2 tur kalkan
  - Dal 3: Dövme Öfkesi — +10 Öfke · Soğutma — Canının %6'sı kadar iyileşir
- **Parça Koparan** (pasif): Savaş başında: her vuruş %35 şansla bir parça koparır.
- **Örs** (pasif): Turunun başında, dövülmüş silahın varken: +5 Öfke.

### II. kademe

- **Kor Darbe** (aktif · 25 Öfke · 2 tur bekleme): ×1.3 ateş hasar; hedeften 1 ateş özü koparır.
  - Dal 1: Kızgın Kor — Hasar +30% · Hızlı Kor — Bekleme -1 tur
  - Dal 2: Yakıcı — %70 şansla Yanık (3 tur) · Kor Yığını — → hedeften 2 ateş özü koparır
  - Dal 3: Kor Öfkesi — +10 Öfke · Ucuz Kor — Öfke bedeli -6
- **Buz Su Verme** (aktif · 25 Öfke · 2 tur bekleme): ×1 buz hasar; hedeften 1 buz kıymığı koparır.
  - Dal 1: Keskin Buz — Hasar +30% · Ucuz Su — Öfke bedeli -6
  - Dal 2: Dondurucu — %25 şansla Donmuş (1 tur) · Buz Yığını — → hedeften 2 buz kıymığı koparır
  - Dal 3: Yavaşlatan — Yavaş (3 tur) · Hızlı Su — Bekleme -1 tur
- **Demirci Gözü** (pasif): Savaş başında: dövülen silah 1 tur daha dayanır.
- **Kıvılcım** (pasif): Vurduğunda, dövülmüş silahın varken: ×0.15 ateş ek hasar.

### III. kademe

- **Kemik Kırıcı** (aktif · 35 Öfke · 2 tur bekleme): ×1.4 hasar; hedeften 2 kemik koparır.
  - Dal 1: Ağır Kemik — Hasar +30% · Ucuz Kırma — Öfke bedeli -8
  - Dal 2: Zırh Parçalayan — Savunma- (3 tur) · Sersemleten — %25 şansla Sersem (1 tur)
  - Dal 3: Kırma Öfkesi — +12 Öfke · Hızlı Kırma — Bekleme -1 tur
- **Silah Yağmuru** (aktif · 40 Öfke · 3 tur bekleme · alan): Tüm düşmanlara: ×0.5 hasar; dövülmüş silahın varken: ×0.4 ek hasar.
  - Dal 1: Keskin Yağmur — Hasar +30% · Hafif Yağmur — Öfke bedeli -10
  - Dal 2: Parça Yağmuru — Hedeften 1 parça koparır · Kesik Yağmuru — %40 şansla Kanama (2 tur)
  - Dal 3: İkinci Dalga — 2 kez vurur · Yağmur Öfkesi — +12 Öfke
- **Alaşım** (pasif): Savaş başında: dövülen silahın etkileri %30 güçlü.
- **Hurda** (pasif): Bir düşman öldürdüğünde: hedeften 1 kemik koparır.
- **Ocak Ateşi** (pasif): Savaş başında: +1 ateş özü.

### IV. kademe

- **Başyapıt** (aktif · 45 Öfke · 4 tur bekleme): Bütün parçalarını harcayıp 4 tur süren bir silah döver: her ateş özü vuruşlarına %4 ateş hasarı ve yanık şansı, her buz kıymığı %10 yavaşlatma şansı, her kemik %5 zırh delme katar; kendine Güç+ (3 tur).
  - Dal 1: Ölümsüz Eser — → bütün parçalarını harcayıp 6 tur süren bir silah döver: her ateş özü vuruşlarına %4 ateş hasarı ve yanık şansı, her buz kıymığı %10 yavaşlatma şansı, her kemik %5 zırh delme katar · Hızlı Eser — Bekleme -1 tur
  - Dal 2: Eser Kalkanı — Kendine 3 tur kalkan · Usta Dokunuşu — Kendine Keskinlik (3 tur)
  - Dal 3: Ucuz Eser — Öfke bedeli -12 · Eser Öfkesi — +15 Öfke
- **Parçala** (aktif · 60 Öfke · 4 tur bekleme): ×1.8 hasar; hedeften 3 parça koparır.
  - Dal 1: Tam Parçalama — Hasar +40% · Kısa Parçalama — Öfke bedeli -15
  - Dal 2: Darmadağın — Savunma- (3 tur) · Ezilmiş — %30 şansla Sersem (1 tur)
  - Dal 3: Parça Öfkesi — +15 Öfke · Hızlı Parçalama — Bekleme -1 tur
- **Usta Demirci** (pasif): Savaş başında: her vuruş %25 şansla bir parça koparır.
- **Zırh Dökümü** (pasif): Hasar aldığında, dövülmüş silahın varken: kendine 1 tur kalkan.

### İmza

- **Savaş Demircisi** (pasif): Vurduğunda, dövülmüş silahın varken: ×0.35 ek hasar.

## Lanet Yutucu

Düşmanın ve takımının kötü etkilerini kendine çekersin. Ne kadar lanetliysen o kadar güçlüsün. Sonra lanetleri çoğaltıp geri dağıtırsın.

**Örnek zincir:** Lanet Yut ve Güç Çal ile lanet biriktir: her lanet vuruşlarını güçlendirir ama canını yakar. Ağırlaşınca Lanet Dağıt ile düşmanlara saç ya da Lanet Patlaması ile hepsini bir anda harca.

### I. kademe

- **Lanet Yut** (aktif · 15 Öfke): Takımının bütün kötü etkilerini yutar, her biri bir lanet olur (+1 lanet).
  - Dal 1: Açgözlü — → takımının bütün kötü etkilerini yutar, her biri bir lanet olur (+2 lanet) · Hafif Yutuş — Öfke bedeli -5
  - Dal 2: Arınan Takım — Canının %5'i kadar iyileşir · Yutuş Öfkesi — +8 Öfke
  - Dal 3: Lanet Kalkanı — Kendine 1 tur kalkan · Kara Nefes — Rastgele bir düşmana ×0.5 karanlık ek hasar
- **Güç Çal** (aktif · 20 Öfke): ×0.9 karanlık hasar; hedefin bütün güçlendirmelerini yutar, her biri bir lanet olur.
  - Dal 1: Kara Darbe — Hasar +30% · Sinsi Çalış — Öfke bedeli -6
  - Dal 2: Zayıflatan — Güç- (2 tur) · Açgözlü Çalış — → hedefin bütün güçlendirmelerini yutar, her biri bir lanet olur (+1 lanet)
  - Dal 3: Çifte Çalış — 2 kez vurur · Çalış Öfkesi — +8 Öfke
- **Lanetli Güç** (pasif): Savaş başında: her lanet %2 ek hasar verir.
- **Lanete Alışkın** (pasif): Savaş başında: lanetlerin canını %50 daha az yakar.

### II. kademe

- **Lanet Dağıt** (aktif · 25 Öfke · 2 tur bekleme): 3 lanetini düşmanlara dağıtır: her lanet rastgele bir düşmana 2 turluk bir kötü etki olur.
  - Dal 1: Bol Dağıtım — → 5 lanetini düşmanlara dağıtır: her lanet rastgele bir düşmana 2 turluk bir kötü etki olur · Ucuz Dağıtım — Öfke bedeli -6
  - Dal 2: Uzun Lanet — → 3 lanetini düşmanlara dağıtır: her lanet rastgele bir düşmana 3 turluk bir kötü etki olur · Dağıtım Öfkesi — +10 Öfke
  - Dal 3: Kalan Güç — Kendine Güç+ (2 tur) · Hızlı Dağıtım — Bekleme -1 tur
- **Kara Darbe** (aktif · 25 Öfke · 2 tur bekleme): ×1.3 karanlık hasar; +1 lanet alırsın.
  - Dal 1: Daha Kara — Hasar +30% · Hızlı Karanlık — Bekleme -1 tur
  - Dal 2: Kör Eden — %50 şansla Kör (2 tur) · Çürüten — %70 şansla Zehir (3 tur)
  - Dal 3: Kara Öfke — +10 Öfke · Ucuz Karanlık — Öfke bedeli -6
- **Lanet Zırhı** (pasif): Hasar aldığında, sende en az 4 lanet varsa: kendine 1 tur kalkan.
- **Lanetle Beslen** (pasif): Lanet yuttuğunda: canının %4'ü kadar iyileşir.

### III. kademe

- **Lanet Patlaması** (aktif · 35 Öfke · 3 tur bekleme): Bütün lanetlerini patlatır: lanet başına ×0.25 karanlık hasar.
  - Dal 1: Yoğun Patlama — → bütün lanetlerini patlatır: lanet başına ×0.32 karanlık hasar · Ucuz Patlama — Öfke bedeli -8
  - Dal 2: Saçılan — Bütün düşmanlara vurur, → bütün lanetlerini patlatır: lanet başına ×0.15 karanlık hasar · Kör Eden Duman — Kör (2 tur)
  - Dal 3: Patlama Öfkesi — +12 Öfke · Hızlı Patlama — Bekleme -1 tur
- **Ruh Emici** (aktif · 40 Öfke · 3 tur bekleme · alan): Tüm düşmanlara: ×0.5 karanlık hasar; hedefin bütün güçlendirmelerini yutar, her biri bir lanet olur.
  - Dal 1: Derin Emiş — Hasar +30% · Hafif Emiş — Öfke bedeli -10
  - Dal 2: Kurutan — %50 şansla Zehir (2 tur) · Emiş Şifası — Canının %6'sı kadar iyileşir
  - Dal 3: Emiş Öfkesi — +12 Öfke · Hızlı Emiş — Bekleme -1 tur
- **Lanet Taşıyıcı** (pasif): Savaş başında: en fazla 5 lanet daha taşırsın.
- **Kötü Göz** (pasif): Vurduğunda, sende en az 5 lanet varsa: %30 şansla Savunma- (2 tur).
- **Kurbanlık** (pasif): Bir düşman öldürdüğünde: +2 lanet alırsın.

### IV. kademe

- **Veba** (aktif · 45 Öfke · 4 tur bekleme · alan): Tüm düşmanlara: 6 lanetini düşmanlara dağıtır: her lanet rastgele bir düşmana 3 turluk bir kötü etki olur; ×0.4 karanlık hasar.
  - Dal 1: Kara Veba — Hasar +40% · Hızlı Veba — Bekleme -1 tur
  - Dal 2: Salgın — → 9 lanetini düşmanlara dağıtır: her lanet rastgele bir düşmana 3 turluk bir kötü etki olur · Kalıcı Veba — → 6 lanetini düşmanlara dağıtır: her lanet rastgele bir düşmana 4 turluk bir kötü etki olur
  - Dal 3: Ucuz Veba — Öfke bedeli -12 · Veba Öfkesi — +15 Öfke
- **Her Şeyi Yutan** (aktif · 60 Öfke · 4 tur bekleme): Takımının kötü etkilerini ve hedefin güçlendirmelerini yutar, her biri bir lanet olur; bütün lanetlerini patlatır: lanet başına ×0.35 karanlık hasar.
  - Dal 1: Doymak Bilmez — → bütün lanetlerini patlatır: lanet başına ×0.45 karanlık hasar · Kısa Ziyafet — Öfke bedeli -15
  - Dal 2: Dehşet — %35 şansla Sersem (1 tur) · Ziyafet Şifası — Canının %10'u kadar iyileşir
  - Dal 3: Ziyafet Öfkesi — +15 Öfke · Hızlı Ziyafet — Bekleme -1 tur
- **Lanet Ustası** (pasif): Savaş başında: her lanet %2 ek hasar verir.
- **Son Lanet** (pasif): Hasar aldığında, canın %30 altındaysa: +3 lanet alırsın.

### İmza

- **Lanet Yutucu** (pasif): Turunun başında, sende en az 6 lanet varsa: 1 lanetini düşmanlara dağıtır: her lanet rastgele bir düşmana 2 turluk bir kötü etki olur.

## Niyet Okuyucu

Düşmanın bir sonraki hamlesini görürsün. Yeteneklerin o niyete karşılık verir: saldırıyı karşılar, büyüyü böler, kaçışı keser.

**Örnek zincir:** Niyet Okuma ile düşmanı oku (okunan düşmana kritik şansın artar), büyüye hazırlanıyorsa Böl, saldırmaya hazırlanıyorsa Tuzak kur ya da Karşılık Duruşuna geç; en sonunda Kehanet ile bitir.

### I. kademe

- **Niyet Okuma** (aktif · 15 Öfke): ×0.8 hasar; hedefin niyetini okur (+1 okuma: okunan düşmana her okuma +%8 kritik şansı).
  - Dal 1: Keskin Bakış — Hasar +30% · Kolay Okuma — Öfke bedeli -5
  - Dal 2: Derin Okuma — → hedefin niyetini okur (+2 okuma: okunan düşmana her okuma +%8 kritik şansı) · Gözdağı — Güç- (2 tur)
  - Dal 3: Çift Bakış — 2 kez vurur · Okuma Öfkesi — +8 Öfke
- **Karşılık Duruşu** (aktif · 20 Öfke): 1 tur boyunca ilk gelen saldırının hasarını %70 azaltır ve ×1 güçle karşılık verir.
  - Dal 1: Sert Karşılık — → 1 tur boyunca ilk gelen saldırının hasarını %70 azaltır ve ×1.4 güçle karşılık verir · Hafif Duruş — Öfke bedeli -6
  - Dal 2: Uzun Duruş — → 2 tur boyunca ilk gelen saldırının hasarını %70 azaltır ve ×1 güçle karşılık verir · Duruş Kalkanı — Kendine 1 tur kalkan
  - Dal 3: Duruş Öfkesi — +10 Öfke · Tam Savunma — → 1 tur boyunca ilk gelen saldırının hasarını %90 azaltır ve ×1 güçle karşılık verir
- **Keskin Göz** (pasif): Savaş başında: niyetini okuduğun düşmana kritik şansın %4 artar.
- **Önsezi** (pasif): Savaş başında: bütün düşmanların niyetini okur (+1 okuma: okunan düşmana her okuma +%8 kritik şansı).

### II. kademe

- **Böl** (aktif · 25 Öfke · 2 tur bekleme): ×0.8 hasar; hedef yetenek, güç toplama, iyileşme ya da çağırmaya hazırlanıyorsa onu böler; hedef zayıf bir saldırıyla yetinir.
  - Dal 1: Sert Bölme — Hasar +30% · Hızlı Bölme — Bekleme -1 tur
  - Dal 2: Sersemleten Bölme — → hedef yetenek, güç toplama, iyileşme ya da çağırmaya hazırlanıyorsa onu böler; hedef zayıf bir saldırıyla yetinir ve 1 tur sersemler · Susturan — Kör (2 tur)
  - Dal 3: Bölme Öfkesi — +12 Öfke · Ucuz Bölme — Öfke bedeli -6
- **Önünü Kes** (aktif · 25 Öfke · 2 tur bekleme): ×1 hasar; hedef iyileşmeye hazırlanıyorsa: ×0.8 hasar; Yavaş (2 tur).
  - Dal 1: Sert Kesiş — Hasar +30% · Ucuz Kesiş — Öfke bedeli -6
  - Dal 2: Kesişte Okuma — Hedefin niyetini okur (+1 okuma: okunan düşmana her okuma +%8 kritik şansı) · Topallatan — → Yavaş (3 tur)
  - Dal 3: Çift Kesiş — 2 kez vurur · Kesiş Öfkesi — +8 Öfke
- **Bölücü** (pasif): Bir düşmanı böldüğünde: +10 Öfke.
- **Hazırlıklı** (pasif): Turunun başında: 1 tur boyunca ilk gelen saldırının hasarını %25 azaltır ve ×0.4 güçle karşılık verir.

### III. kademe

- **Tuzak** (aktif · 35 Öfke · 3 tur bekleme): Hedef saldırmaya hazırlanıyorsa: ×1.2 hasar; hedef saldırmaya hazırlanmıyorsa: ×0.6 hasar; hedef saldırmaya hazırlanıyorsa: Sersem (1 tur).
  - Dal 1: Derin Tuzak — Hasar +30% · Ucuz Tuzak — Öfke bedeli -8
  - Dal 2: Okunan Tuzak — Hedefin niyetini okur (+2 okuma: okunan düşmana her okuma +%8 kritik şansı) · Zehirli Tuzak — Zehir (3 tur)
  - Dal 3: Tuzak Öfkesi — +12 Öfke · Hızlı Tuzak — Bekleme -1 tur
- **Geniş Okuma** (aktif · 40 Öfke · 3 tur bekleme · alan): Tüm düşmanlara: hedefin niyetini okur (+1 okuma: okunan düşmana her okuma +%8 kritik şansı); ×0.5 hasar.
  - Dal 1: Geniş Bakış — Hasar +30% · Hafif Bakış — Öfke bedeli -10
  - Dal 2: Derin Bakış — → hedefin niyetini okur (+2 okuma: okunan düşmana her okuma +%8 kritik şansı) · Toplu Gözdağı — Güç- (2 tur)
  - Dal 3: Bakış Öfkesi — +12 Öfke · Toplu Bölme — Hedef yetenek, güç toplama, iyileşme ya da çağırmaya hazırlanıyorsa onu böler; hedef zayıf bir saldırıyla yetinir
- **Fırsatçı** (pasif): Vurduğunda, hedef yetenek kullanmaya hazırlanıyorsa: ×0.3 ek hasar.
- **Bekleyiş** (pasif): Hasar aldığında: rastgele bir düşmanın niyetini okur (+1 okuma: okunan düşmana her okuma +%8 kritik şansı).
- **Ayna** (pasif): Savaş başında: karşılıkların %30 güçlü.

### IV. kademe

- **Kehanet** (aktif · 45 Öfke · 4 tur bekleme): ×1.5 hasar; hedefte en az 2 okuma varsa: ×1 hasar; hedef yetenek, güç toplama, iyileşme ya da çağırmaya hazırlanıyorsa onu böler; hedef zayıf bir saldırıyla yetinir ve 1 tur sersemler.
  - Dal 1: Kesin Kehanet — Hasar +40% · Hızlı Kehanet — Bekleme -1 tur
  - Dal 2: Görülen Son — Savunma- (3 tur) · Kehanet Kalkanı — Kendine 2 tur kalkan
  - Dal 3: Ucuz Kehanet — Öfke bedeli -12 · Kehanet Öfkesi — +15 Öfke
- **Her Hamleyi Bilmek** (aktif · 60 Öfke · 4 tur bekleme · alan): Tüm düşmanlara: hedef yetenek, güç toplama, iyileşme ya da çağırmaya hazırlanıyorsa onu böler; hedef zayıf bir saldırıyla yetinir ve 1 tur sersemler; ×0.7 hasar.
  - Dal 1: Kesin Hesap — Hasar +40% · Kısa Hesap — Öfke bedeli -15
  - Dal 2: Tam Okuma — Hedefin niyetini okur (+2 okuma: okunan düşmana her okuma +%8 kritik şansı) · Hesap Duruşu — 1 tur boyunca ilk gelen saldırının hasarını %70 azaltır ve ×1 güçle karşılık verir
  - Dal 3: Hesap Öfkesi — +15 Öfke · Hızlı Hesap — Bekleme -1 tur
- **Okuma Ustası** (pasif): Savaş başında: niyetini okuduğun düşmana kritik şansın %4 artar.
- **Görülen Darbe** (pasif): Turunun başında: kendine %25 şansla Kaçınma (1 tur).

### İmza

- **Niyet Okuyucu** (pasif): Bir düşmanı böldüğünde: ×0.8 ek hasar.
