/* ================= SAVAŞÇI — DOKUZ AĞACIN YETENEKLERİ =================
   Kurallar ve motor parçaları: js/trees/warrior_mech.js. Her ağaç: 8 aktif (3 basamak × 2 dal), 9 pasif, 1 imza.
   Kademe, konum, ön koşul ve Öfke bedeli kurucu (wTree) tarafından aynı düzende dağıtılır:
   aktifler 1-2 → I. kademe, 3-4 → II, 5-6 → III, 7-8 → IV; her aktif kendi sütunundaki bir öncekini ister.
   Açıklama metinleri tariften üretilir; burada yalnız ad, ikon ve tarif yazılır. */
{
  // ---- dal kısaltmaları ----
  const tP = (n, ic, v) => ({ n, ic, pow: v }), tC = (n, ic, v) => ({ n, ic, cost: v }), tD = (n, ic, v) => ({ n, ic, cd: v }), tH = (n, ic, h) => ({ n, ic, hits: h });
  const tA = (n, ic, ...add) => ({ n, ic, add }), tX = (n, ic, o) => Object.assign({ n, ic }, o);
  const tS = (n, ic, k, dur, ch, to) => ({ n, ic, add: [Object.assign({ t: 'status', k, dur }, ch != null ? { ch } : {}, to ? { to } : {})] });
  const rg = n => ({ t: 'rage', n }), self = (k, dur) => ({ t: 'status', k, to: 'self', dur }), shd = d => ({ t: 'shield', to: 'self', dur: d }), heal = v => ({ t: 'heal', pow: v });
  const RAGE = [15, 20, 25, 25, 35, 40, 45, 60], ATIER = [1, 1, 2, 2, 3, 3, 4, 4], APOS = [[0, 0], [1, 0], [0, 1], [1, 1], [0, 2], [1, 2], [0, 4], [1, 4]];
  const PTIER = [1, 1, 2, 2, 3, 3, 3, 4, 4], PPOS = [[2, 0], [3, 0], [2, 1], [3, 1], [2, 2], [3, 2], [1.5, 3], [2, 4], [3, 4]];
  function wTree(id, combo, A, P, S) {
    const nodes = A.map((a, i) => Object.assign({ kind: 'a', tier: ATIER[i], pos: APOS[i], rage: RAGE[i] }, i >= 2 ? { req: [A[i - 2].id] } : {}, a))
      .concat(P.map((p, i) => Object.assign({ kind: 'p', tier: PTIER[i], pos: PPOS[i] }, p)))
      .concat([Object.assign({ kind: 'p', tier: 5, pos: [1.5, 5], req: [A[6].id] }, S)]);
    const T = TREES.warrior.find(t => t.id === id); Object.assign(T, { combo, nodes });
  }

  /* ===================== YANKI ÇELİĞİ ===================== */
  wTree('echo', 'Yankılı Kesik ve Uğultu ile yankı biriktir, Yankı Kaydırma ile hepsini tek hedefe çevir, sonra Sessizlik ile hepsini bir anda patlat.', [
    { id: 'ye_kesik', n: 'Yankılı Kesik', ic: 'S_Wind01', anim: 'strike', do: [{ t: 'dmg', pow: 1 }, { t: 'echo', k: .5 }],
      trip: [[tP('Keskin Çınlama', 'S_Wind02', .3), tC('Hafif Tını', 'S_Wind03', -5)], [tX('Güçlü Yankı', 'S_Wind04', { set: { k: .7 } }), tS('Sağır Eden', 'S_Thunder01', 'stun', 1, .25)], [tH('Çift Kesik', 'S_Sword09', 2), tX('Geç Yankı', 'I_Clock', { set: { turns: 2, k: .8 } })]] },
    { id: 'ye_cift', n: 'Çift Ses', ic: 'S_Wind05', anim: 'pierce', do: [{ t: 'dmg', pow: .7 }, { t: 'echo', k: .4 }, { t: 'echo', k: .4, turns: 2 }],
      trip: [[tP('Net Ses', 'S_Wind06', .3), tC('Ucuz Ses', 'S_Wind07', -6)], [tS('Kulak Çınlaması', 'S_Shadow01', 'defdn', 2), tA('Titreşim', 'S_Wind08', rg(6))], [tA('Üç Ses', 'S_Wind01', { t: 'echo', k: .4, turns: 3 }), tP('Gür Ses', 'S_Wind02', .5)]] },
    { id: 'ye_gecik', n: 'Gecikmiş Darbe', ic: 'S_Earth01', anim: 'bone', cd: 2, do: [{ t: 'dmg', pow: .4 }, { t: 'delay', turns: 2, do: [{ t: 'dmg', pow: 2 }] }],
      trip: [[tP('Ağır Bekleyiş', 'S_Earth02', .3), tD('Sabırsız', 'I_Clock', -1)], [tX('Erken Gelen', 'S_Wind03', { on: 'delay', set: { turns: 1 }, pow: -.25 }), tS('Sarsıntı', 'S_Thunder02', 'stun', 1, .4)], [tA('Çifte Bekleyiş', 'S_Sword12', { t: 'delay', turns: 3, do: [{ t: 'dmg', pow: 1 }] }), tA('Yankılı Bekleyiş', 'S_Wind04', { t: 'echo', k: .5 })]] },
    { id: 'ye_cagri', n: 'Yankı Çağrısı', ic: 'S_Wind06', anim: 'scan', cd: 2, do: [{ t: 'dmg', pow: .5 }, { t: 'echoNow' }],
      trip: [[tP('Yüksek Çağrı', 'S_Wind07', .4), tC('Kısa Çağrı', 'S_Wind08', -8)], [tA('Yankı Tohumu', 'S_Wind01', { t: 'echo', k: .5 }), tS('Korkutan Ses', 'S_Shadow02', 'atkdn', 2)], [tA('Çağrı Ödülü', 'P_Blue01', rg(10)), tD('Hazır Çağrı', 'I_Clock', -1)]] },
    { id: 'ye_kaydir', n: 'Yankı Kaydırma', ic: 'S_Wind02', anim: 'pierce', cd: 2, do: [{ t: 'dmg', pow: .8 }, { t: 'echoMove' }],
      trip: [[tP('Odaklı Ses', 'S_Wind03', .3), tC('Kolay Kayma', 'S_Wind04', -8)], [tS('Sağırlaştır', 'S_Shadow03', 'blind', 2), tA('Yankı Ekle', 'S_Wind05', { t: 'echo', k: .5 })], [tA('Rezonans Darbesi', 'S_Thunder03', { t: 'zap', pow: .6, if: [{ cnt: 'echo', on: 'self', gte: 1 }] }), tH('Çifte Kayma', 'S_Sword05', 2)]] },
    { id: 'ye_ugultu', n: 'Uğultu', ic: 'S_Wind03', anim: 'sweep', tgt: 'all', cd: 3, do: [{ t: 'dmg', pow: .6 }, { t: 'echo', k: .5 }],
      trip: [[tP('Derin Uğultu', 'S_Wind04', .3), tC('Hafif Uğultu', 'S_Wind05', -10)], [tS('Sersemletici', 'S_Thunder01', 'stun', 1, .2), tS('Yavaşlatan', 'S_Ice01', 'slow', 2)], [tX('Uzun Uğultu', 'I_Clock', { set: { k: .75 } }), tA('Kükreme', 'P_Red01', rg(12))]] },
    { id: 'ye_sonsuz', n: 'Sonsuz Yankı', ic: 'S_Wind07', anim: 'execute', cd: 3, do: [{ t: 'dmg', pow: 1.2 }, { t: 'echo', k: .5, chain: 2 }],
      trip: [[tP('Ölümsüz Ses', 'S_Wind08', .4), tD('Hızlı Döngü', 'I_Clock', -1)], [tX('Güçlü Döngü', 'S_Wind01', { set: { k: .65 } }), tS('Delici Ses', 'S_Shadow04', 'defdn', 3)], [tH('İkili Döngü', 'S_Sword12', 2), tC('Ucuz Döngü', 'S_Wind02', -12)]] },
    { id: 'ye_sessiz', n: 'Sessizlik', ic: 'S_Shadow01', anim: 'lance', cd: 4, do: [{ t: 'echoBurst', k: 1.5 }],
      trip: [[tX('Derin Sessizlik', 'S_Shadow02', { set: { k: 1.9 } }), tC('Kısa Sessizlik', 'S_Wind03', -15)], [tS('Dilsiz Bırak', 'S_Shadow03', 'stun', 1, .5), tA('Sessiz Çığlık', 'S_Shadow04', { t: 'zap', pow: .8, to: 'allFoes' })], [tX('Toplu Sessizlik', 'S_Wind04', { tgt: 'all', set: { k: 1 } }), tA('Huzur', 'P_Green01', heal(.1))]] },
  ], [
    { id: 'ye_cinlama', n: 'Çınlama', ic: 'P_Red01', trig: 'echo', do: [rg(6)] },
    { id: 'ye_uzun', n: 'Uzayan Ses', ic: 'S_Wind05', trig: 'battleStart', do: [FLAG('echoMul', .2)] },
    { id: 'ye_kalkan', n: 'Yankı Kalkanı', ic: 'A_Shield01', trig: 'echo', do: [shd(1)] },
    { id: 'ye_rezo', n: 'Rezonans', ic: 'S_Thunder02', trig: 'hit', if: [{ cnt: 'echo', on: 'self', gte: 2 }], do: [{ t: 'zap', pow: .25 }] },
    { id: 'ye_birlesim', n: 'Yankı Birleşimi', ic: 'S_Wind06', trig: 'battleStart', do: [FLAG('echoStack', .2)] },
    { id: 'ye_kulak', n: 'Kristal Kulak', ic: 'I_Crystal', trig: 'echo', do: [self('critup', 1)] },
    { id: 'ye_tini', n: 'Son Tını', ic: 'S_Wind07', trig: 'kill', do: [{ t: 'echoNow' }] },
    { id: 'ye_usta', n: 'Yankı Ustası', ic: 'S_Shadow02', trig: 'echo', do: [{ t: 'status', k: 'defdn', dur: 2 }] },
    { id: 'ye_duvar', n: 'Ses Duvarı', ic: 'A_Shield02', trig: 'battleStart', do: [FLAG('echoGuard', .2)] },
  ], { id: 'ye_koro', n: 'Yankılar Korosu', ic: 'S_Light01', trig: 'battleStart', do: [FLAG('echoChain', 1)] });

  /* ===================== KIYAMET SAATİ ===================== */
  wTree('doom', 'Hüküm Mührü ile saati kur, Geri Sar ile büyüt, Tik Tak ile hızlandır; düşman ölmek üzereyken hükmü Devret, en sonunda Saati Çal.', [
    { id: 'kq_muhur', n: 'Hüküm Mührü', ic: 'S_Shadow01', anim: 'cast', fx: 'n_dark', do: [{ t: 'dmg', pow: .5, el: 'dark' }, { t: 'doom', n: 3, pow: 1.6 }],
      trip: [[tP('Ağır Mühür', 'S_Shadow02', .3), tC('Hafif Mühür', 'S_Shadow03', -5)], [tX('Kısa Vade', 'I_Clock', { set: { n: 2 }, pow: -.15 }), tS('Korku', 'S_Shadow04', 'atkdn', 2)], [tA('Çift Mühür', 'S_Shadow01', { t: 'doomGrow', v: .4 }), tA('Mühür Bedeli', 'P_Red01', rg(8))]] },
    { id: 'kq_tik', n: 'Tik Tak', ic: 'I_Clock', anim: 'strike', do: [{ t: 'dmg', pow: .9 }, { t: 'doomShift', n: -1 }],
      trip: [[tP('Sert Tik', 'S_Sword01', .3), tC('Ucuz Tik', 'S_Wind01', -6)], [tX('Çifte Tik', 'I_Clock', { set: { n: -2 } }), tS('Kanatan Tik', 'S_Poison02', 'bleed', 2, .6)], [tA('Tik Ödülü', 'P_Blue01', rg(8)), tH('Tik Tik', 'S_Sword05', 2)]] },
    { id: 'kq_geri', n: 'Geri Sar', ic: 'S_Shadow02', anim: 'cast', fx: 'n_ring', cd: 2, do: [{ t: 'doomShift', n: 2 }, { t: 'doomGrow', v: .5 }],
      trip: [[tX('Uzun Sarış', 'I_Clock', { set: { n: 3 } }), tC('Ucuz Sarış', 'S_Wind02', -6)], [tA('Büyüyen Saat', 'S_Shadow03', { t: 'doomGrow', v: .3 }), tA('Sarış Darbesi', 'S_Sword07', { t: 'dmg', pow: .7 })], [tD('Hızlı Sarış', 'I_Clock', -1), tS('Sarhoş Zaman', 'S_Ice01', 'slow', 2)]] },
    { id: 'kq_dev', n: 'Devret', ic: 'S_Shadow03', anim: 'cast', fx: 'n_dark', cd: 2, do: [{ t: 'dmg', pow: .6, el: 'dark' }, { t: 'doomPass' }],
      trip: [[tP('Sert Devir', 'S_Shadow04', .3), tC('Kolay Devir', 'S_Wind03', -6)], [tA('Devir Bonusu', 'S_Shadow01', { t: 'doomGrow', v: .25, to: 'allFoes' }), tS('Şaşkınlık', 'S_Thunder01', 'stun', 1, .25)], [tA('Yeni Mühür', 'S_Shadow02', { t: 'doom', n: 3, pow: 1 }), tD('Hızlı Devir', 'I_Clock', -1)]] },
    { id: 'kq_cal', n: 'Saati Çal', ic: 'S_Shadow04', anim: 'bone', cd: 3, do: [{ t: 'dmg', pow: 1 }, { t: 'doomNow', k: 1 }],
      trip: [[tX('Ağır Çan', 'S_Shadow03', { set: { k: 1.3 } }), tC('Hafif Çan', 'S_Wind04', -8)], [tA('Yankılı Çan', 'S_Wind05', { t: 'zap', pow: .4, el: 'dark', to: 'allFoes' }), tS('Sağır Çan', 'S_Shadow01', 'stun', 1, .35)], [tA('Çan Ödülü', 'P_Red02', rg(15)), tD('Sık Çan', 'I_Clock', -1)]] },
    { id: 'kq_kiyamet', n: 'Kıyamet Çağrısı', ic: 'S_Shadow01', anim: 'cast', fx: 'n_dark', tgt: 'all', cd: 3, do: [{ t: 'doom', n: 3, pow: 1 }],
      trip: [[tP('Kara Çağrı', 'S_Shadow02', .3), tC('Fısıltı', 'S_Wind06', -10)], [tX('Yakın Kıyamet', 'I_Clock', { set: { n: 2 } }), tS('Dehşet', 'S_Shadow03', 'atkdn', 2)], [tA('Çağrı Darbesi', 'S_Sword09', { t: 'dmg', pow: .4, el: 'dark' }), tA('Kara Ödül', 'P_Blue02', rg(12))]] },
    { id: 'kq_mutlak', n: 'Mutlak Hüküm', ic: 'S_Sword15', anim: 'execute', cd: 4, do: [{ t: 'dmg', pow: .8, el: 'dark' }, { t: 'doom', n: 1, pow: 2.5 }],
      trip: [[tP('Mutlak Ağırlık', 'S_Shadow02', .4), tD('Sabırsız Hüküm', 'I_Clock', -1)], [tA('Anında İnfaz', 'S_Sword12', { t: 'doomNow', k: 1 }), tS('Kader Zinciri', 'S_Shadow03', 'slow', 3)], [tC('Ucuz Hüküm', 'S_Wind07', -12), tA('Hüküm Bedeli', 'P_Red03', rg(15))]] },
    { id: 'kq_zaman', n: 'Zaman Kırılması', ic: 'I_Clock', anim: 'sweep', tgt: 'all', cd: 4, do: [{ t: 'doomShift', n: -2 }, { t: 'dmg', pow: .5 }],
      trip: [[tP('Kırık Zaman', 'S_Sword12', .4), tC('Çatlak', 'S_Wind08', -15)], [tA('Zaman Yükü', 'S_Shadow04', { t: 'doomGrow', v: .3 }), tS('Donmuş An', 'S_Ice02', 'freeze', 1, .3)], [tX('Tam Kırılma', 'I_Clock', { set: { n: -3 } }), tA('Akıp Giden', 'P_Green01', heal(.08))]] },
  ], [
    { id: 'kq_kum', n: 'Kum Saati', ic: 'P_Red01', trig: 'doom', do: [rg(10)] },
    { id: 'kq_agir', n: 'Ağır Hüküm', ic: 'S_Shadow04', trig: 'battleStart', do: [FLAG('doomPow', .2)] },
    { id: 'kq_yay', n: 'Yayılan Hüküm', ic: 'S_Shadow01', trig: 'battleStart', do: [FLAG('doomSpread', .4)] },
    { id: 'kq_vade', n: 'Vade Bilinci', ic: 'S_Shadow02', trig: 'hit', if: [{ cnt: 'doom', gte: 1 }], do: [{ t: 'zap', pow: .2, el: 'dark' }] },
    { id: 'kq_sabir', n: 'Saatçinin Sabrı', ic: 'I_Clock', trig: 'turnStart', do: [{ t: 'doomGrow', v: .1, to: 'allFoes' }] },
    { id: 'kq_kara', n: 'Kara Tören', ic: 'P_Green01', trig: 'doom', do: [heal(.05)] },
    { id: 'kq_son', n: 'Son Saniye', ic: 'S_Shadow03', trig: 'kill', do: [{ t: 'doom', n: 2, pow: 1, to: 'randFoe' }] },
    { id: 'kq_usta', n: 'Saat Ustası', ic: 'S_Shadow04', trig: 'doom', do: [{ t: 'doom', n: 3, pow: .8, to: 'randFoe' }] },
    { id: 'kq_kader', n: 'Kader Çizgisi', ic: 'I_Scroll', trig: 'battleStart', do: [{ t: 'doom', n: 4, pow: 1, to: 'allFoes' }] },
  ], { id: 'kq_imza', n: 'Kıyamet Saati', ic: 'S_Light02', trig: 'doom', do: [{ t: 'shove', turns: 2 }, { t: 'status', k: 'defdn', dur: 3 }] });

  /* ===================== KAN BORCU ===================== */
  wTree('debt', 'Kan Senedi ile hasarı borca yaz, borç büyüdükçe İpotek ve Borçlan ile ağır vur; vade dolmadan öldürerek öde ya da İflas ile borcu düşmana çarp.', [
    { id: 'kb_borc', n: 'Borçlan', ic: 'S_Fire01', anim: 'strike', do: [{ t: 'debt', v: .15 }, { t: 'dmg', pow: 1.3 }],
      trip: [[tP('Faizli Darbe', 'S_Fire02', .3), tC('Peşin', 'S_Wind01', -5)], [tS('Kanlı Senet', 'S_Poison02', 'bleed', 3, .6), tX('Az Borç', 'I_GoldCoin', { set: { v: .08 } })], [tH('İki Taksit', 'S_Sword05', 2), tA('Öfkeli Borç', 'P_Red01', rg(10))]] },
    { id: 'kb_tahsil', n: 'Tahsilat', ic: 'I_GoldCoin', anim: 'pierce', do: [{ t: 'dmg', pow: .9 }, { t: 'pay', v: .1 }],
      trip: [[tP('Sert Tahsil', 'S_Sword01', .3), tC('Ucuz Tahsil', 'S_Wind02', -6)], [tX('Büyük Tahsil', 'I_GoldCoin', { set: { v: .18 } }), tS('Haciz', 'S_Shadow01', 'atkdn', 2)], [tA('Faiz', 'P_Red02', rg(8)), tH('Çifte Tahsil', 'S_Sword09', 2)]] },
    { id: 'kb_ipotek', n: 'İpotek', ic: 'S_Fire03', anim: 'bone', cd: 2, do: [{ t: 'debt', v: .25 }, { t: 'dmg', pow: 2 }],
      trip: [[tP('Yüksek Faiz', 'S_Fire04', .3), tD('Hızlı Kredi', 'I_Clock', -1)], [tX('Güvenli İpotek', 'I_GoldCoin', { set: { v: .15 }, pow: -.2 }), tS('Ezici', 'S_Earth01', 'stun', 1, .3)], [tA('Yağma', 'P_Red03', rg(15)), tA('Kan Kalkanı', 'A_Shield01', shd(2))]] },
    { id: 'kb_af', n: 'Kan Affı', ic: 'P_Green01', tgt: 'self', cd: 3, do: [{ t: 'debtHeal', v: .5, k: 1 }],
      trip: [[tX('Tam Af', 'P_Green02', { set: { v: .75 } }), tC('Ucuz Af', 'S_Wind03', -8)], [tA('Arınma', 'P_Blue01', { t: 'cleanse', k: 'bleed' }), tA('Af Öfkesi', 'P_Red01', rg(10))], [tX('Cömert Af', 'P_Green01', { set: { k: 1.5 } }), tD('Sık Af', 'I_Clock', -1)]] },
    { id: 'kb_iflas', n: 'İflas', ic: 'S_Fire05', anim: 'lance', cd: 3, do: [{ t: 'debtHit', k: .7 }],
      trip: [[tX('Büyük İflas', 'S_Fire01', { set: { k: 1 } }), tC('Ucuz İflas', 'S_Wind04', -8)], [tX('Kısmi İflas', 'I_GoldCoin', { set: { keep: .5 } }), tS('Batık', 'S_Shadow02', 'defdn', 3)], [tA('Tasfiye', 'S_Sword12', { t: 'dmg', pow: .6 }), tD('Hızlı İflas', 'I_Clock', -1)]] },
    { id: 'kb_faiz', n: 'Faiz Fırtınası', ic: 'S_Fire02', anim: 'sweep', tgt: 'all', cd: 3, do: [{ t: 'dmg', pow: .5 }, { t: 'debt', v: .1 }],
      trip: [[tP('Kızgın Faiz', 'S_Fire03', .3), tC('Ucuz Fırtına', 'S_Wind05', -10)], [tS('Kanatan Fırtına', 'S_Poison03', 'bleed', 2, .5), tX('Faizsiz', 'I_GoldCoin', { set: { v: .04 } })], [tH('İkinci Dalga', 'S_Wind06', 2), tA('Fırtına Öfkesi', 'P_Red02', rg(12))]] },
    { id: 'kb_haciz', n: 'Kan Haczi', ic: 'S_Sword15', anim: 'execute', cd: 4, do: [{ t: 'dmg', pow: 1.6 }, { t: 'pay', v: .2 }],
      trip: [[tP('Ağır Haciz', 'S_Sword12', .4), tD('Hızlı Haciz', 'I_Clock', -1)], [tX('Tam Haciz', 'I_GoldCoin', { set: { v: .35 } }), tS('El Koyma', 'S_Shadow03', 'atkdn', 3)], [tC('Ucuz Haciz', 'S_Wind07', -12), tA('Haciz Öfkesi', 'P_Red03', rg(15))]] },
    { id: 'kb_temerrut', n: 'Temerrüt', ic: 'S_Fire04', anim: 'sweep', tgt: 'all', cd: 4, do: [{ t: 'debtHit', k: .5 }],
      trip: [[tX('Ağır Temerrüt', 'S_Fire05', { set: { k: .75 } }), tC('Kısa Temerrüt', 'S_Wind08', -15)], [tS('Çöküş', 'S_Earth02', 'stun', 1, .25), tX('Yarım Temerrüt', 'I_GoldCoin', { set: { keep: .5 } })], [tA('Kan İadesi', 'P_Green01', heal(.1)), tA('Son Öfke', 'P_Red04', rg(20))]] },
  ], [
    { id: 'kb_senet', n: 'Kan Senedi', ic: 'I_Scroll', trig: 'battleStart', do: [FLAG('debtShare', .4), FLAG('debtPow', .06)] },
    { id: 'kb_odeme', n: 'Kanlı Ödeme', ic: 'I_GoldCoin', trig: 'battleStart', do: [FLAG('debtKill', .2)] },
    { id: 'kb_kan', n: 'Kan Bedeli', ic: 'P_Red01', trig: 'hurt', if: [{ cnt: 'debt', on: 'self', gte: 1 }], do: [rg(4)] },
    { id: 'kb_vade', n: 'Uzun Vade', ic: 'I_Clock', trig: 'battleStart', do: [FLAG('debtTurns', 1)] },
    { id: 'kb_teminat', n: 'Teminat', ic: 'A_Shield01', trig: 'turnStart', if: [{ cnt: 'debt', on: 'self', gte: 1 }], do: [shd(1)] },
    { id: 'kb_alacak', n: 'Alacaklı', ic: 'S_Fire01', trig: 'hit', if: [{ cnt: 'debt', on: 'self', gte: 1 }], do: [{ t: 'zap', pow: .15 }] },
    { id: 'kb_kefil', n: 'Kefil', ic: 'P_Green02', trig: 'kill', do: [heal(.06)] },
    { id: 'kb_banker', n: 'Kan Bankeri', ic: 'I_GoldCoin', trig: 'battleStart', do: [FLAG('debtPow', .04)] },
    { id: 'kb_sozlesme', n: 'Kanlı Sözleşme', ic: 'I_Scroll', trig: 'battleStart', do: [{ t: 'debt', v: .1 }, rg(25)] },
  ], { id: 'kb_imza', n: 'Ölümsüz Borçlu', ic: 'S_Light03', trig: 'battleStart', do: [FLAG('debtShare', .2), FLAG('debtKill', .15)] });

  /* ===================== YEMİN TAŞIYICISI ===================== */
  const oath = (k, turns, ok, bad) => ({ t: 'oath', k, turns, ok, bad });
  wTree('oath', 'Kalkansız Yemin ile başla, savunmadan vur; Av Yemini ile tek düşmana kilitlen, tutulan her yemin bir sonrakini güçlendirir, en sonunda Yemin Hükmü ile hepsini topla.', [
    { id: 'yt_kalkansiz', n: 'Kalkansız Yemin', ic: 'S_Holy01', anim: 'strike', do: [{ t: 'dmg', pow: 1 }, oath('noguard', 2, [rg(20), self('atkup', 2)], [self('defdn', 2)])],
      trip: [[tP('Cesur Darbe', 'S_Holy02', .3), tC('Hafif Yemin', 'S_Wind01', -5)], [tX('Uzun Yemin', 'I_Clock', { set: { turns: 3 } }), tS('Meydan Okuma', 'S_Shadow01', 'atkdn', 2)], [tA('Yemin Öfkesi', 'P_Red01', rg(8)), tH('İki Darbe', 'S_Sword05', 2)]] },
    { id: 'yt_av', n: 'Av Yemini', ic: 'I_Eye', anim: 'pierce', do: [{ t: 'dmg', pow: .9 }, oath('focus', 3, [rg(15), heal(.08)], [rg(-15)])],
      trip: [[tP('Avcı Gözü', 'I_Eye', .3), tC('Sessiz Av', 'S_Wind02', -6)], [tS('İz Sür', 'S_Shadow02', 'defdn', 3), tS('Av Kanı', 'S_Poison02', 'bleed', 3, .6)], [tH('Çifte Av', 'S_Sword09', 2), tA('Av Ödülü', 'P_Blue01', rg(8))]] },
    { id: 'yt_kan', n: 'Kan Yemini', ic: 'S_Fire01', anim: 'bone', cd: 2, do: [{ t: 'dmg', pow: 1.4 }, oath('kill', 2, [heal(.15), rg(15)], [self('atkdn', 2)])],
      trip: [[tP('Kanlı Yemin', 'S_Fire02', .3), tD('Aceleci', 'I_Clock', -1)], [tX('Uzun Av', 'I_Clock', { set: { turns: 3 } }), tS('Korkutucu', 'S_Shadow03', 'atkdn', 2)], [tA('Kan Ödülü', 'P_Red02', rg(10)), tS('Yaralayan', 'S_Poison03', 'bleed', 3)]] },
    { id: 'yt_saf', n: 'Saf Yemin', ic: 'S_Holy03', anim: 'strike', cd: 2, do: [{ t: 'dmg', pow: 1 }, oath('skills', 2, [rg(25)], [rg(-20)])],
      trip: [[tP('Saf Güç', 'S_Holy04', .3), tC('Saf Bedel', 'S_Wind03', -6)], [tS('Kutsal Işık', 'S_Holy01', 'blind', 2, .5), tA('Arınma', 'P_Blue02', { t: 'cleanse', k: 'atkdn' })], [tX('Uzun Saflık', 'I_Clock', { set: { turns: 3 } }), tH('Çift Vuruş', 'S_Sword12', 2)]] },
    { id: 'yt_and', n: 'And İçmek', ic: 'S_Holy02', anim: 'scan', cd: 3, do: [{ t: 'dmg', pow: 1.1 }, oath('bleedless', 2, [self('atkup', 3), heal(.1)], [self('slow', 2)])],
      trip: [[tP('Ağır And', 'S_Holy03', .3), tC('Kolay And', 'S_Wind04', -8)], [tA('Kalkanlı And', 'A_Shield01', shd(2)), tS('Tehdit', 'S_Shadow04', 'atkdn', 2)], [tA('And Öfkesi', 'P_Red03', rg(12)), tD('Sık And', 'I_Clock', -1)]] },
    { id: 'yt_hac', n: 'Haçlı Ant', ic: 'S_Holy04', anim: 'sweep', tgt: 'all', cd: 3, do: [{ t: 'dmg', pow: .6, el: 'holy' }, oath('noguard', 2, [{ t: 'zap', pow: .8, el: 'holy', to: 'allFoes' }], [self('defdn', 2)])],
      trip: [[tP('Kutsal Ateş', 'S_Holy01', .3), tC('Hafif Ant', 'S_Wind05', -10)], [tS('Kör Eden Işık', 'S_Holy02', 'blind', 2, .4), tS('Yavaşlatan Işık', 'S_Ice01', 'slow', 2)], [tA('Ant Öfkesi', 'P_Red04', rg(12)), tH('İki Dalga', 'S_Wind06', 2)]] },
    { id: 'yt_kurban', n: 'Kurban Yemini', ic: 'S_Sword15', anim: 'execute', cd: 4, do: [{ t: 'dmg', pow: 2 }, oath('noguard', 3, [rg(30), heal(.15)], [self('stun', 1)])],
      trip: [[tP('Büyük Kurban', 'S_Sword12', .4), tD('Hızlı Kurban', 'I_Clock', -1)], [tX('Kısa Kurban', 'I_Clock', { set: { turns: 2 } }), tS('Dehşet', 'S_Shadow01', 'atkdn', 3)], [tC('Ucuz Kurban', 'S_Wind07', -12), tA('Kurban Kalkanı', 'A_Shield02', shd(2))]] },
    { id: 'yt_hukum', n: 'Yemin Hükmü', ic: 'S_Holy01', anim: 'lance', cd: 4, do: [{ t: 'oathHit', pow: 1, per: .4 }],
      trip: [[tX('Ağır Hüküm', 'S_Holy02', { set: { per: .55 } }), tC('Kısa Hüküm', 'S_Wind08', -15)], [tS('Işık Zinciri', 'S_Holy03', 'stun', 1, .3), tA('Hüküm Kalkanı', 'A_Shield03', shd(2))], [tX('Toplu Hüküm', 'S_Sword16', { tgt: 'all', set: { per: .25 } }), tA('Hüküm Öfkesi', 'P_Red01', rg(15))]] },
  ], [
    { id: 'yt_zincir', n: 'Yemin Zinciri', ic: 'I_Rope', trig: 'battleStart', do: [FLAG('oathPow', .08)] },
    { id: 'yt_teselli', n: 'Teselli', ic: 'P_Blue01', trig: 'battleStart', do: [FLAG('oathSoft', .5)] },
    { id: 'yt_tanik', n: 'Tanık', ic: 'A_Shield01', trig: 'oath', do: [self('defup', 2)] },
    { id: 'yt_kararli', n: 'Kararlılık', ic: 'P_Red01', trig: 'hurt', if: [{ oath: 1 }], do: [rg(5)] },
    { id: 'yt_sadakat', n: 'Sadakat', ic: 'P_Red02', trig: 'oath', do: [rg(15)] },
    { id: 'yt_ceza', n: 'Kendi Cezası', ic: 'S_Holy02', trig: 'turnStart', if: [{ oath: 1 }], do: [self('critup', 1)] },
    { id: 'yt_sur', n: 'Sürekli Yemin', ic: 'P_Green01', trig: 'oath', do: [heal(.06)] },
    { id: 'yt_usta', n: 'Yemin Ustası', ic: 'S_Holy03', trig: 'battleStart', do: [FLAG('oathPow', .06)] },
    { id: 'yt_ilk', n: 'İlk Yemin', ic: 'I_Scroll', trig: 'battleStart', do: [oath('noguard', 2, [rg(20)], [])] },
  ], { id: 'yt_imza', n: 'Ebedi Yemin', ic: 'S_Light01', trig: 'oath', do: [{ t: 'zap', pow: 1, el: 'holy', to: 'allFoes' }] });

  /* ===================== DÜŞMÜŞLERİN SANCAĞI ===================== */
  wTree('banner', 'Ruh Bıçağı ve Toplu Hasat ile ruh topla, sonra en güçlü yeteneğini kullan ve Hayalet Çağrısı yap: hayaletler o yeteneği her tur tekrarlar. Kalan ruhları Ruh Patlaması ile harca.', [
    { id: 'ds_bicak', n: 'Ruh Bıçağı', ic: 'S_Shadow01', anim: 'strike', do: [{ t: 'dmg', pow: 1 }, { t: 'soul', n: 1 }],
      trip: [[tP('Keskin Ruh', 'S_Shadow02', .3), tC('Hafif Ruh', 'S_Wind01', -5)], [tA('Ruh Hasadı', 'S_Shadow03', { t: 'soul', n: 1 }), tS('Ürperti', 'S_Ice01', 'slow', 2)], [tH('Çift Bıçak', 'S_Sword05', 2), tA('Ruh Öfkesi', 'P_Red01', rg(8))]] },
    { id: 'ds_cagri', n: 'Hayalet Çağrısı', ic: 'S_Shadow04', tgt: 'self', cd: 2, do: [{ t: 'ghost', cost: 1, max: 2, turns: 2, k: .3 }],
      trip: [[tX('Güçlü Hayalet', 'S_Shadow01', { set: { k: .4 } }), tC('Ucuz Çağrı', 'S_Wind02', -6)], [tX('Kalabalık', 'S_Shadow02', { set: { max: 3 } }), tX('Uzun Nöbet', 'I_Clock', { set: { turns: 3 } })], [tA('Ruh Kalkanı', 'A_Shield01', shd(2)), tA('Çağrı Öfkesi', 'P_Red02', rg(10))]] },
    { id: 'ds_hasat', n: 'Toplu Hasat', ic: 'S_Shadow03', anim: 'sweep', tgt: 'all', cd: 2, do: [{ t: 'dmg', pow: .6 }, { t: 'soul', n: 1 }],
      trip: [[tP('Geniş Hasat', 'S_Shadow04', .3), tC('Hafif Hasat', 'S_Wind03', -6)], [tA('Bol Hasat', 'S_Shadow01', { t: 'soul', n: 1 }), tS('Korkutan', 'S_Shadow02', 'atkdn', 2)], [tD('Hızlı Hasat', 'I_Clock', -1), tA('Hasat Öfkesi', 'P_Red03', rg(10))]] },
    { id: 'ds_ordu', n: 'Ölüler Ordusu', ic: 'S_Shadow02', tgt: 'self', cd: 3, do: [{ t: 'ghost', cost: 2, max: 4, turns: 2, k: .35 }],
      trip: [[tX('Ağır Ordu', 'S_Shadow03', { set: { k: .45 } }), tC('Ucuz Ordu', 'S_Wind04', -8)], [tX('Uzun Sefer', 'I_Clock', { set: { turns: 3 } }), tX('Ucuz Ruh', 'S_Shadow04', { set: { cost: 1 } })], [tA('Ordu Kalkanı', 'A_Shield02', shd(2)), tD('Hızlı Ordu', 'I_Clock', -1)]] },
    { id: 'ds_patlat', n: 'Ruh Patlaması', ic: 'S_Shadow01', anim: 'cast', fx: 'n_dark', cd: 2, do: [{ t: 'soulHit', k: .45 }],
      trip: [[tX('Yoğun Ruh', 'S_Shadow02', { set: { k: .6 } }), tC('Ucuz Patlama', 'S_Wind05', -8)], [tX('Ruhu Sakla', 'S_Shadow03', { set: { keep: .5 } }), tS('Ruh Yanığı', 'S_Fire01', 'burn', 2)], [tX('Ruh Fırtınası', 'S_Wind06', { tgt: 'all', set: { k: .25 } }), tA('Patlama Öfkesi', 'P_Red04', rg(12))]] },
    { id: 'ds_dik', n: 'Sancağı Dik', ic: 'I_Banner', tgt: 'self', cd: 3, do: [self('atkup', 3), { t: 'soul', n: 2 }, FLAG('ghostPow', .2)],
      trip: [[tX('Uzun Sancak', 'I_Clock', { on: 'status', set: { dur: 5 } }), tC('Hafif Sancak', 'S_Wind07', -10)], [tA('Ruh Bağışı', 'S_Shadow04', { t: 'soul', n: 2 }), tA('Sancak Kalkanı', 'A_Shield03', shd(2))], [tA('Savaş Narası', 'P_Red01', rg(15)), tA('Sancak Işığı', 'P_Green01', heal(.08))]] },
    { id: 'ds_lejyon', n: 'Hayalet Lejyonu', ic: 'S_Shadow03', tgt: 'self', cd: 4, do: [{ t: 'ghost', cost: 1, max: 6, turns: 3, k: .3 }],
      trip: [[tX('Güçlü Lejyon', 'S_Shadow01', { set: { k: .4 } }), tD('Hızlı Lejyon', 'I_Clock', -1)], [tX('Uzun Lejyon', 'I_Clock', { set: { turns: 4 } }), tC('Ucuz Lejyon', 'S_Wind08', -12)], [tA('Lejyon Kalkanı', 'A_Shield01', shd(3)), tA('Lejyon Öfkesi', 'P_Red02', rg(15))]] },
    { id: 'ds_hesap', n: 'Ruhların Hesabı', ic: 'S_Sword15', anim: 'execute', tgt: 'all', cd: 4, do: [{ t: 'dmg', pow: .8 }, { t: 'soulHit', k: .2 }],
      trip: [[tP('Ağır Hesap', 'S_Sword12', .4), tC('Kısa Hesap', 'S_Wind01', -15)], [tS('Dehşet', 'S_Shadow02', 'atkdn', 3), tA('Ruh İadesi', 'S_Shadow03', { t: 'soul', n: 2 })], [tA('Hesap Işığı', 'P_Green02', heal(.1)), tD('Hızlı Hesap', 'I_Clock', -1)]] },
  ], [
    { id: 'ds_toplayici', n: 'Ruh Toplayıcı', ic: 'I_Bottle', trig: 'battleStart', do: [FLAG('soulKill', 1)] },
    { id: 'ds_tasiyici', n: 'Sancak Taşıyıcı', ic: 'P_Red01', trig: 'turnStart', if: [{ ghosts: 1 }], do: [rg(5)] },
    { id: 'ds_nobet', n: 'Nöbetçi Ruhlar', ic: 'I_Clock', trig: 'battleStart', do: [FLAG('ghostTurns', 1)] },
    { id: 'ds_kuyu', n: 'Ruh Kuyusu', ic: 'I_Bottle', trig: 'battleStart', do: [{ t: 'soul', n: 2 }] },
    { id: 'ds_ofke', n: 'Hayalet Öfkesi', ic: 'S_Shadow04', trig: 'battleStart', do: [FLAG('ghostPow', .25)] },
    { id: 'ds_bedel', n: 'Ölünün Bedeli', ic: 'P_Green01', trig: 'kill', do: [heal(.04)] },
    { id: 'ds_seref', n: 'Şeref Kıtası', ic: 'A_Shield02', trig: 'turnStart', if: [{ ghosts: 2 }], do: [self('defup', 1)] },
    { id: 'ds_usta', n: 'Sancak Ustası', ic: 'I_Banner', trig: 'battleStart', do: [FLAG('soulKill', 1)] },
    { id: 'ds_kalkan', n: 'Ruh Kalkanı', ic: 'A_Shield03', trig: 'hurt', if: [{ cnt: 'soul', on: 'self', gte: 3 }], do: [shd(1)] },
  ], { id: 'ds_imza', n: 'Düşmüşlerin Sancağı', ic: 'S_Light02', trig: 'kill', do: [{ t: 'ghost', cost: 0, max: 1, turns: 2, k: .35 }] });

  /* ===================== YERÇEKİMİ ÇEKİCİ ===================== */
  wTree('gravity', 'Çekim ile arkadakini öne al, Çarpıştır ile ikisini birbirine vur, sıra kalabalıklaşınca Ezici ile hepsini birden ez.', [
    { id: 'yc_carp', n: 'Çarpıştır', ic: 'W_Mace01', anim: 'bone', do: [{ t: 'dmg', pow: .7 }, { t: 'slam', pow: .5 }],
      trip: [[tP('Ağır Çekiç', 'W_Mace02', .3), tC('Hafif Çekiç', 'S_Wind01', -5)], [tX('Sert Çarpışma', 'S_Earth01', { set: { pow: .75 } }), tS('Sersemletici', 'S_Thunder01', 'stun', 1, .25)], [tA('Çarpışma Öfkesi', 'P_Red01', rg(8)), tS('Toz Bulutu', 'S_Earth02', 'blind', 2, .5)]] },
    { id: 'yc_cek', n: 'Çekim', ic: 'S_Physic01', anim: 'cast', fx: 'n_ring', do: [{ t: 'pull' }, { t: 'dmg', pow: .8 }],
      trip: [[tP('Sert Çekim', 'S_Physic02', .3), tC('Hafif Çekim', 'S_Wind02', -6)], [tS('Sendeleme', 'S_Ice01', 'slow', 2), tA('Çekim Öfkesi', 'P_Red02', rg(8))], [tH('Çifte Çekim', 'S_Sword05', 2), tS('Zırh Kırma', 'S_Shadow01', 'defdn', 2)]] },
    { id: 'yc_ez', n: 'Ezici', ic: 'S_Earth03', anim: 'bone', cd: 2, do: [{ t: 'crush', pow: .4 }],
      trip: [[tX('Derin Ezme', 'S_Earth04', { set: { pow: .55 } }), tD('Hızlı Ezme', 'I_Clock', -1)], [tS('Kemik Kıran', 'S_Shadow02', 'defdn', 2), tS('Yere Seren', 'S_Thunder02', 'stun', 1, .2)], [tA('Ezme Öfkesi', 'P_Red03', rg(10)), tC('Ucuz Ezme', 'S_Wind03', -6)]] },
    { id: 'yc_savur', n: 'Savur', ic: 'W_Mace03', anim: 'strike', cd: 2, do: [{ t: 'dmg', pow: 1.1 }, { t: 'slam', pow: .3 }],
      trip: [[tP('Uzak Savuruş', 'W_Mace01', .3), tC('Kolay Savuruş', 'S_Wind04', -6)], [tX('Sert İniş', 'S_Earth01', { set: { pow: .5 } }), tS('Yavaşlatan', 'S_Ice02', 'slow', 2)], [tH('Çifte Savuruş', 'S_Sword09', 2), tA('Savuruş Öfkesi', 'P_Red04', rg(8))]] },
    { id: 'yc_domino', n: 'Domino', ic: 'S_Earth02', anim: 'sweep', tgt: 'all', cd: 3, do: [{ t: 'dmg', pow: .5 }, { t: 'slam', pow: .3 }],
      trip: [[tP('Ağır Domino', 'S_Earth03', .3), tC('Hafif Domino', 'S_Wind05', -8)], [tS('Sarsılan', 'S_Thunder03', 'stun', 1, .15), tX('Sert Domino', 'S_Earth04', { set: { pow: .45 } })], [tA('Domino Öfkesi', 'P_Red01', rg(12)), tD('Hızlı Domino', 'I_Clock', -1)]] },
    { id: 'yc_kara', n: 'Kara Delik', ic: 'S_Shadow03', anim: 'cast', fx: 'n_dark', tgt: 'all', cd: 3, do: [{ t: 'pull' }, { t: 'crush', pow: .3 }],
      trip: [[tX('Derin Delik', 'S_Shadow04', { on: 'crush', set: { pow: .45 } }), tC('Küçük Delik', 'S_Wind06', -10)], [tS('Kara Çekim', 'S_Shadow01', 'slow', 2), tS('Işık Yutan', 'S_Shadow02', 'blind', 2, .4)], [tA('Delik Öfkesi', 'P_Red02', rg(12)), tD('Hızlı Delik', 'I_Clock', -1)]] },
    { id: 'yc_meteor', n: 'Meteor Çekici', ic: 'W_Mace02', anim: 'execute', cd: 4, do: [{ t: 'dmg', pow: 1.6 }, { t: 'crush', pow: .35 }],
      trip: [[tP('Ağır Meteor', 'W_Mace03', .4), tD('Hızlı Meteor', 'I_Clock', -1)], [tX('Büyük Krater', 'S_Earth03', { on: 'crush', set: { pow: .5 } }), tS('Sersemleten', 'S_Thunder01', 'stun', 1, .35)], [tC('Ucuz Meteor', 'S_Wind07', -12), tA('Meteor Öfkesi', 'P_Red03', rg(15))]] },
    { id: 'yc_tufan', n: 'Çekim Tufanı', ic: 'S_Earth04', anim: 'sweep', tgt: 'all', cd: 4, do: [{ t: 'slam', pow: .5 }, { t: 'dmg', pow: .6 }],
      trip: [[tP('Ağır Tufan', 'S_Earth01', .4), tC('Kısa Tufan', 'S_Wind08', -15)], [tX('Sert Tufan', 'S_Earth02', { on: 'slam', set: { pow: .7 } }), tS('Darmadağın', 'S_Shadow02', 'defdn', 3)], [tA('Tufan Işığı', 'P_Green01', heal(.08)), tA('Tufan Öfkesi', 'P_Red04', rg(15))]] },
  ], [
    { id: 'yc_alan', n: 'Çekim Alanı', ic: 'S_Physic01', trig: 'battleStart', do: [FLAG('slamPow', .2)] },
    { id: 'yc_kol', n: 'Uzun Kol', ic: 'W_Mace01', trig: 'battleStart', do: [FLAG('backPow', .15)] },
    { id: 'yc_sarsinti', n: 'Sarsıntı', ic: 'S_Ice01', trig: 'collide', do: [{ t: 'status', k: 'slow', dur: 2 }] },
    { id: 'yc_ivme', n: 'İvme', ic: 'P_Red01', trig: 'collide', do: [rg(8)] },
    { id: 'yc_kutle', n: 'Kütle', ic: 'S_Earth01', trig: 'hit', if: [{ row: 'back' }], do: [{ t: 'zap', pow: .2, el: 'earth' }] },
    { id: 'yc_yikim', n: 'Yıkım', ic: 'S_Shadow01', trig: 'collide', do: [{ t: 'status', k: 'defdn', dur: 2 }] },
    { id: 'yc_yercekimi', n: 'Yerçekimi', ic: 'S_Physic02', trig: 'battleStart', do: [{ t: 'status', k: 'slow', dur: 1, to: 'allFoes' }] },
    { id: 'yc_usta', n: 'Çekiç Ustası', ic: 'W_Mace03', trig: 'battleStart', do: [FLAG('slamPow', .25)] },
    { id: 'yc_duvar', n: 'Kale Duvarı', ic: 'A_Shield01', trig: 'hurt', do: [{ t: 'status', k: 'defup', to: 'self', dur: 1, ch: .3 }] },
  ], { id: 'yc_imza', n: 'Yerçekimi Çekici', ic: 'S_Light03', trig: 'collide', do: [{ t: 'zap', pow: .6, el: 'earth', to: 'allFoes' }] });

  /* ===================== SAVAŞ DEMİRCİSİ ===================== */
  wTree('forge', 'Yontma, Kor Darbe ve Buz Su Verme ile parça kopar, Döv ile hepsini silaha çevir: ateş özü yakar, buz kıymığı yavaşlatır, kemik zırh deler. Silah dayanırken Silah Yağmuru ile sırayı süpür.', [
    { id: 'sd_yontma', n: 'Yontma', ic: 'W_Axe01', anim: 'disarm', do: [{ t: 'dmg', pow: 1 }, { t: 'shard', n: 1 }],
      trip: [[tP('Sert Yontma', 'W_Axe02', .3), tC('Hafif Yontma', 'S_Wind01', -5)], [tX('Çift Parça', 'S_Axe01', { on: 'shard', set: { n: 2 } }), tS('Kanatan', 'S_Poison02', 'bleed', 2, .5)], [tH('Çift Yontma', 'S_Sword05', 2), tA('Yontma Öfkesi', 'P_Red01', rg(8))]] },
    { id: 'sd_dov', n: 'Döv', ic: 'W_Mace01', tgt: 'self', cd: 2, do: [{ t: 'forge', turns: 3 }],
      trip: [[tX('Uzun Dövme', 'I_Clock', { set: { turns: 4 } }), tC('Ucuz Dövme', 'S_Wind02', -6)], [tA('Sıcak Demir', 'S_Fire01', self('atkup', 2)), tA('Örs Kalkanı', 'A_Shield01', shd(2))], [tA('Dövme Öfkesi', 'P_Red02', rg(10)), tA('Soğutma', 'P_Blue01', heal(.06))]] },
    { id: 'sd_kor', n: 'Kor Darbe', ic: 'S_Fire02', anim: 'bone', cd: 2, do: [{ t: 'dmg', pow: 1.3, el: 'fire' }, { t: 'shard', n: 1, k: 'fire' }],
      trip: [[tP('Kızgın Kor', 'S_Fire03', .3), tD('Hızlı Kor', 'I_Clock', -1)], [tS('Yakıcı', 'S_Fire04', 'burn', 3, .7), tX('Kor Yığını', 'S_Fire05', { on: 'shard', set: { n: 2 } })], [tA('Kor Öfkesi', 'P_Red03', rg(10)), tC('Ucuz Kor', 'S_Wind03', -6)]] },
    { id: 'sd_buz', n: 'Buz Su Verme', ic: 'S_Ice01', anim: 'pierce', cd: 2, do: [{ t: 'dmg', pow: 1, el: 'ice' }, { t: 'shard', n: 1, k: 'ice' }],
      trip: [[tP('Keskin Buz', 'S_Ice02', .3), tC('Ucuz Su', 'S_Wind04', -6)], [tS('Dondurucu', 'S_Ice03', 'freeze', 1, .25), tX('Buz Yığını', 'S_Ice04', { on: 'shard', set: { n: 2 } })], [tS('Yavaşlatan', 'S_Ice01', 'slow', 3), tD('Hızlı Su', 'I_Clock', -1)]] },
    { id: 'sd_kemik', n: 'Kemik Kırıcı', ic: 'E_Bones', anim: 'bone', cd: 2, do: [{ t: 'dmg', pow: 1.4 }, { t: 'shard', n: 2, k: 'bone' }],
      trip: [[tP('Ağır Kemik', 'E_Bones', .3), tC('Ucuz Kırma', 'S_Wind05', -8)], [tS('Zırh Parçalayan', 'S_Shadow01', 'defdn', 3), tS('Sersemleten', 'S_Thunder01', 'stun', 1, .25)], [tA('Kırma Öfkesi', 'P_Red04', rg(12)), tD('Hızlı Kırma', 'I_Clock', -1)]] },
    { id: 'sd_yagmur', n: 'Silah Yağmuru', ic: 'W_Sword01', anim: 'sweep', tgt: 'all', cd: 3, do: [{ t: 'dmg', pow: .5 }, { t: 'zap', pow: .4, if: [{ forged: 1 }] }],
      trip: [[tP('Keskin Yağmur', 'W_Sword02', .3), tC('Hafif Yağmur', 'S_Wind06', -10)], [tA('Parça Yağmuru', 'S_Axe02', { t: 'shard', n: 1 }), tS('Kesik Yağmuru', 'S_Poison03', 'bleed', 2, .4)], [tH('İkinci Dalga', 'S_Wind07', 2), tA('Yağmur Öfkesi', 'P_Red01', rg(12))]] },
    { id: 'sd_basyapit', n: 'Başyapıt', ic: 'W_Sword03', tgt: 'self', cd: 4, do: [{ t: 'forge', turns: 4 }, self('atkup', 3)],
      trip: [[tX('Ölümsüz Eser', 'I_Clock', { on: 'forge', set: { turns: 6 } }), tD('Hızlı Eser', 'I_Clock', -1)], [tA('Eser Kalkanı', 'A_Shield02', shd(3)), tA('Usta Dokunuşu', 'S_Fire01', self('critup', 3))], [tC('Ucuz Eser', 'S_Wind08', -12), tA('Eser Öfkesi', 'P_Red02', rg(15))]] },
    { id: 'sd_parcala', n: 'Parçala', ic: 'S_Sword15', anim: 'execute', cd: 4, do: [{ t: 'dmg', pow: 1.8 }, { t: 'shard', n: 3 }],
      trip: [[tP('Tam Parçalama', 'S_Sword12', .4), tC('Kısa Parçalama', 'S_Wind01', -15)], [tS('Darmadağın', 'S_Shadow02', 'defdn', 3), tS('Ezilmiş', 'S_Thunder02', 'stun', 1, .3)], [tA('Parça Öfkesi', 'P_Red03', rg(15)), tD('Hızlı Parçalama', 'I_Clock', -1)]] },
  ], [
    { id: 'sd_kopar', n: 'Parça Koparan', ic: 'S_Axe01', trig: 'battleStart', do: [FLAG('shardHit', .35)] },
    { id: 'sd_ors', n: 'Örs', ic: 'P_Red01', trig: 'turnStart', if: [{ forged: 1 }], do: [rg(5)] },
    { id: 'sd_goz', n: 'Demirci Gözü', ic: 'I_Eye', trig: 'battleStart', do: [FLAG('forgeTurns', 1)] },
    { id: 'sd_kivilcim', n: 'Kıvılcım', ic: 'S_Fire01', trig: 'hit', if: [{ forged: 1 }], do: [{ t: 'zap', pow: .15, el: 'fire' }] },
    { id: 'sd_alasim', n: 'Alaşım', ic: 'W_Mace02', trig: 'battleStart', do: [FLAG('forgePow', .3)] },
    { id: 'sd_hurda', n: 'Hurda', ic: 'E_Bones', trig: 'kill', do: [{ t: 'shard', n: 1, k: 'bone' }] },
    { id: 'sd_ocak', n: 'Ocak Ateşi', ic: 'S_Fire02', trig: 'battleStart', do: [{ t: 'shard', n: 1, k: 'fire', to: 'self' }] },
    { id: 'sd_usta', n: 'Usta Demirci', ic: 'S_Axe02', trig: 'battleStart', do: [FLAG('shardHit', .25)] },
    { id: 'sd_dokum', n: 'Zırh Dökümü', ic: 'A_Shield01', trig: 'hurt', if: [{ forged: 1 }], do: [shd(1)] },
  ], { id: 'sd_imza', n: 'Savaş Demircisi', ic: 'S_Light01', trig: 'hit', if: [{ forged: 1 }], do: [{ t: 'zap', pow: .35 }] });

  /* ===================== LANET YUTUCU ===================== */
  wTree('curse', 'Lanet Yut ve Güç Çal ile lanet biriktir: her lanet vuruşlarını güçlendirir ama canını yakar. Ağırlaşınca Lanet Dağıt ile düşmanlara saç ya da Lanet Patlaması ile hepsini bir anda harca.', [
    { id: 'ly_yut', n: 'Lanet Yut', ic: 'S_Poison01', tgt: 'self', do: [{ t: 'devour', from: 'allies', n: 1 }],
      trip: [[tX('Açgözlü', 'S_Poison02', { set: { n: 2 } }), tC('Hafif Yutuş', 'S_Wind01', -5)], [tA('Arınan Takım', 'P_Green01', heal(.05)), tA('Yutuş Öfkesi', 'P_Red01', rg(8))], [tA('Lanet Kalkanı', 'A_Shield01', shd(1)), tA('Kara Nefes', 'S_Shadow01', { t: 'zap', pow: .5, el: 'dark', to: 'randFoe' })]] },
    { id: 'ly_cal', n: 'Güç Çal', ic: 'S_Shadow02', anim: 'pierce', do: [{ t: 'dmg', pow: .9, el: 'dark' }, { t: 'devour', from: 'target' }],
      trip: [[tP('Kara Darbe', 'S_Shadow03', .3), tC('Sinsi Çalış', 'S_Wind02', -6)], [tS('Zayıflatan', 'S_Shadow04', 'atkdn', 2), tX('Açgözlü Çalış', 'S_Poison03', { on: 'devour', set: { n: 1 } })], [tH('Çifte Çalış', 'S_Sword05', 2), tA('Çalış Öfkesi', 'P_Red02', rg(8))]] },
    { id: 'ly_dagit', n: 'Lanet Dağıt', ic: 'S_Poison04', tgt: 'self', cd: 2, do: [{ t: 'spread', n: 3, dur: 2 }],
      trip: [[tX('Bol Dağıtım', 'S_Poison01', { set: { n: 5 } }), tC('Ucuz Dağıtım', 'S_Wind03', -6)], [tX('Uzun Lanet', 'I_Clock', { set: { dur: 3 } }), tA('Dağıtım Öfkesi', 'P_Red03', rg(10))], [tA('Kalan Güç', 'S_Shadow01', self('atkup', 2)), tD('Hızlı Dağıtım', 'I_Clock', -1)]] },
    { id: 'ly_kara', n: 'Kara Darbe', ic: 'S_Shadow03', anim: 'bone', cd: 2, do: [{ t: 'dmg', pow: 1.3, el: 'dark' }, { t: 'devour', from: 'none', n: 1 }],
      trip: [[tP('Daha Kara', 'S_Shadow04', .3), tD('Hızlı Karanlık', 'I_Clock', -1)], [tS('Kör Eden', 'S_Shadow01', 'blind', 2, .5), tS('Çürüten', 'S_Poison02', 'poison', 3, .7)], [tA('Kara Öfke', 'P_Red04', rg(10)), tC('Ucuz Karanlık', 'S_Wind04', -6)]] },
    { id: 'ly_patla', n: 'Lanet Patlaması', ic: 'S_Shadow02', anim: 'cast', fx: 'n_dark', cd: 3, do: [{ t: 'curseBurst', k: .25 }],
      trip: [[tX('Yoğun Patlama', 'S_Shadow03', { set: { k: .32 } }), tC('Ucuz Patlama', 'S_Wind05', -8)], [tX('Saçılan', 'S_Poison03', { tgt: 'all', set: { k: .15 } }), tS('Kör Eden Duman', 'S_Shadow04', 'blind', 2)], [tA('Patlama Öfkesi', 'P_Red01', rg(12)), tD('Hızlı Patlama', 'I_Clock', -1)]] },
    { id: 'ly_emici', n: 'Ruh Emici', ic: 'S_Shadow04', anim: 'sweep', tgt: 'all', cd: 3, do: [{ t: 'dmg', pow: .5, el: 'dark' }, { t: 'devour', from: 'target' }],
      trip: [[tP('Derin Emiş', 'S_Shadow01', .3), tC('Hafif Emiş', 'S_Wind06', -10)], [tS('Kurutan', 'S_Poison04', 'poison', 2, .5), tA('Emiş Şifası', 'P_Green02', heal(.06))], [tA('Emiş Öfkesi', 'P_Red02', rg(12)), tD('Hızlı Emiş', 'I_Clock', -1)]] },
    { id: 'ly_veba', n: 'Veba', ic: 'S_Poison01', anim: 'cast', fx: 'n_poison', tgt: 'all', cd: 4, do: [{ t: 'spread', n: 6, dur: 3 }, { t: 'dmg', pow: .4, el: 'dark' }],
      trip: [[tP('Kara Veba', 'S_Poison02', .4), tD('Hızlı Veba', 'I_Clock', -1)], [tX('Salgın', 'S_Poison03', { on: 'spread', set: { n: 9 } }), tX('Kalıcı Veba', 'I_Clock', { on: 'spread', set: { dur: 4 } })], [tC('Ucuz Veba', 'S_Wind07', -12), tA('Veba Öfkesi', 'P_Red03', rg(15))]] },
    { id: 'ly_yutan', n: 'Her Şeyi Yutan', ic: 'S_Sword15', anim: 'execute', cd: 4, do: [{ t: 'devour', from: 'all' }, { t: 'curseBurst', k: .35 }],
      trip: [[tX('Doymak Bilmez', 'S_Shadow01', { on: 'curseBurst', set: { k: .45 } }), tC('Kısa Ziyafet', 'S_Wind08', -15)], [tS('Dehşet', 'S_Shadow02', 'stun', 1, .35), tA('Ziyafet Şifası', 'P_Green01', heal(.1))], [tA('Ziyafet Öfkesi', 'P_Red04', rg(15)), tD('Hızlı Ziyafet', 'I_Clock', -1)]] },
  ], [
    { id: 'ly_guc', n: 'Lanetli Güç', ic: 'S_Shadow01', trig: 'battleStart', do: [FLAG('cursePow', .02)] },
    { id: 'ly_alis', n: 'Lanete Alışkın', ic: 'P_Green01', trig: 'battleStart', do: [FLAG('curseDrain', .5)] },
    { id: 'ly_zirh', n: 'Lanet Zırhı', ic: 'A_Shield01', trig: 'hurt', if: [{ cnt: 'curse', on: 'self', gte: 4 }], do: [shd(1)] },
    { id: 'ly_besle', n: 'Lanetle Beslen', ic: 'P_Green02', trig: 'devour', do: [heal(.04)] },
    { id: 'ly_tasiyici', n: 'Lanet Taşıyıcı', ic: 'I_Bottle', trig: 'battleStart', do: [FLAG('curseCap', 5)] },
    { id: 'ly_goz', n: 'Kötü Göz', ic: 'I_Eye', trig: 'hit', if: [{ cnt: 'curse', on: 'self', gte: 5 }], do: [{ t: 'status', k: 'defdn', dur: 2, ch: .3 }] },
    { id: 'ly_kurban', n: 'Kurbanlık', ic: 'S_Shadow03', trig: 'kill', do: [{ t: 'devour', from: 'none', n: 2 }] },
    { id: 'ly_usta', n: 'Lanet Ustası', ic: 'S_Shadow04', trig: 'battleStart', do: [FLAG('cursePow', .02)] },
    { id: 'ly_son', n: 'Son Lanet', ic: 'S_Shadow02', trig: 'hurt', if: [{ hp: 'lt', v: .3, on: 'self' }], do: [{ t: 'devour', from: 'none', n: 3 }] },
  ], { id: 'ly_imza', n: 'Lanet Yutucu', ic: 'S_Light02', trig: 'turnStart', if: [{ cnt: 'curse', on: 'self', gte: 6 }], do: [{ t: 'spread', n: 1, dur: 2 }] });

  /* ===================== NİYET OKUYUCU ===================== */
  wTree('intent', 'Niyet Okuma ile düşmanı oku (okunan düşmana kritik şansın artar), büyüye hazırlanıyorsa Böl, saldırmaya hazırlanıyorsa Tuzak kur ya da Karşılık Duruşuna geç; en sonunda Kehanet ile bitir.', [
    { id: 'no_oku', n: 'Niyet Okuma', ic: 'I_Eye', anim: 'scan', do: [{ t: 'dmg', pow: .8 }, { t: 'read', n: 1 }],
      trip: [[tP('Keskin Bakış', 'I_Eye', .3), tC('Kolay Okuma', 'S_Wind01', -5)], [tX('Derin Okuma', 'I_Eye', { on: 'read', set: { n: 2 } }), tS('Gözdağı', 'S_Shadow01', 'atkdn', 2)], [tH('Çift Bakış', 'S_Sword05', 2), tA('Okuma Öfkesi', 'P_Red01', rg(8))]] },
    { id: 'no_karsi', n: 'Karşılık Duruşu', ic: 'A_Shield01', tgt: 'self', do: [{ t: 'riposte', pow: 1, turns: 1, cut: .7 }],
      trip: [[tX('Sert Karşılık', 'S_Sword01', { set: { pow: 1.4 } }), tC('Hafif Duruş', 'S_Wind02', -6)], [tX('Uzun Duruş', 'I_Clock', { set: { turns: 2 } }), tA('Duruş Kalkanı', 'A_Shield02', shd(1))], [tA('Duruş Öfkesi', 'P_Red02', rg(10)), tX('Tam Savunma', 'A_Shield03', { set: { cut: .9 } })]] },
    { id: 'no_bol', n: 'Böl', ic: 'S_Sword07', anim: 'pierce', cd: 2, do: [{ t: 'dmg', pow: .8 }, { t: 'interrupt' }],
      trip: [[tP('Sert Bölme', 'S_Sword09', .3), tD('Hızlı Bölme', 'I_Clock', -1)], [tX('Sersemleten Bölme', 'S_Thunder01', { on: 'interrupt', set: { dur: 1 } }), tS('Susturan', 'S_Shadow02', 'blind', 2)], [tA('Bölme Öfkesi', 'P_Red03', rg(12)), tC('Ucuz Bölme', 'S_Wind03', -6)]] },
    { id: 'no_kes', n: 'Önünü Kes', ic: 'A_Shoes01', anim: 'hamstring', cd: 2, do: [{ t: 'dmg', pow: 1 }, { t: 'dmg', pow: .8, if: [{ intent: 'heal' }] }, { t: 'status', k: 'slow', dur: 2 }],
      trip: [[tP('Sert Kesiş', 'S_Sword12', .3), tC('Ucuz Kesiş', 'S_Wind04', -6)], [tA('Kesişte Okuma', 'I_Eye', { t: 'read', n: 1 }), tX('Topallatan', 'A_Shoes02', { on: 'status', set: { dur: 3 } })], [tH('Çift Kesiş', 'S_Sword05', 2), tA('Kesiş Öfkesi', 'P_Red04', rg(8))]] },
    { id: 'no_tuzak', n: 'Tuzak', ic: 'I_Rope', anim: 'scan', cd: 3, do: [{ t: 'dmg', pow: 1.2, if: [{ intent: 'attack' }] }, { t: 'dmg', pow: .6, if: [{ not: { intent: 'attack' } }] }, { t: 'status', k: 'stun', dur: 1, if: [{ intent: 'attack' }] }],
      trip: [[tP('Derin Tuzak', 'I_Rope', .3), tC('Ucuz Tuzak', 'S_Wind05', -8)], [tA('Okunan Tuzak', 'I_Eye', { t: 'read', n: 2 }), tS('Zehirli Tuzak', 'S_Poison01', 'poison', 3)], [tA('Tuzak Öfkesi', 'P_Red01', rg(12)), tD('Hızlı Tuzak', 'I_Clock', -1)]] },
    { id: 'no_genis', n: 'Geniş Okuma', ic: 'I_Eye', anim: 'sweep', tgt: 'all', cd: 3, do: [{ t: 'read', n: 1 }, { t: 'dmg', pow: .5 }],
      trip: [[tP('Geniş Bakış', 'I_Eye', .3), tC('Hafif Bakış', 'S_Wind06', -10)], [tX('Derin Bakış', 'I_Eye', { on: 'read', set: { n: 2 } }), tS('Toplu Gözdağı', 'S_Shadow03', 'atkdn', 2)], [tA('Bakış Öfkesi', 'P_Red02', rg(12)), tA('Toplu Bölme', 'S_Sword07', { t: 'interrupt' })]] },
    { id: 'no_kehanet', n: 'Kehanet', ic: 'S_Light01', anim: 'execute', cd: 4, do: [{ t: 'dmg', pow: 1.5 }, { t: 'dmg', pow: 1, if: [{ cnt: 'read', gte: 2 }] }, { t: 'interrupt', dur: 1 }],
      trip: [[tP('Kesin Kehanet', 'I_Eye', .4), tD('Hızlı Kehanet', 'I_Clock', -1)], [tS('Görülen Son', 'S_Shadow04', 'defdn', 3), tA('Kehanet Kalkanı', 'A_Shield03', shd(2))], [tC('Ucuz Kehanet', 'S_Wind07', -12), tA('Kehanet Öfkesi', 'P_Red03', rg(15))]] },
    { id: 'no_hesap', n: 'Her Hamleyi Bilmek', ic: 'S_Sword15', anim: 'sweep', tgt: 'all', cd: 4, do: [{ t: 'interrupt', dur: 1 }, { t: 'dmg', pow: .7 }],
      trip: [[tP('Kesin Hesap', 'S_Sword12', .4), tC('Kısa Hesap', 'S_Wind08', -15)], [tA('Tam Okuma', 'I_Eye', { t: 'read', n: 2 }), tA('Hesap Duruşu', 'A_Shield01', { t: 'riposte', pow: 1, turns: 1 })], [tA('Hesap Öfkesi', 'P_Red04', rg(15)), tD('Hızlı Hesap', 'I_Clock', -1)]] },
  ], [
    { id: 'no_goz', n: 'Keskin Göz', ic: 'I_Eye', trig: 'battleStart', do: [FLAG('readCrit', .04)] },
    { id: 'no_sezgi', n: 'Önsezi', ic: 'I_Crystal', trig: 'battleStart', do: [{ t: 'read', n: 1, to: 'allFoes' }] },
    { id: 'no_bolucu', n: 'Bölücü', ic: 'P_Red01', trig: 'interrupt', do: [rg(10)] },
    { id: 'no_hazir', n: 'Hazırlıklı', ic: 'A_Shield02', trig: 'turnStart', do: [{ t: 'riposte', pow: .4, turns: 1, cut: .25 }] },
    { id: 'no_firsat', n: 'Fırsatçı', ic: 'S_Sword05', trig: 'hit', if: [{ intent: 'skill' }], do: [{ t: 'zap', pow: .3 }] },
    { id: 'no_bekleyis', n: 'Bekleyiş', ic: 'I_Clock', trig: 'hurt', do: [{ t: 'read', n: 1, to: 'randFoe' }] },
    { id: 'no_ayna', n: 'Ayna', ic: 'I_Mirror', trig: 'battleStart', do: [FLAG('ripostePow', .3)] },
    { id: 'no_usta', n: 'Okuma Ustası', ic: 'I_Book', trig: 'battleStart', do: [FLAG('readCrit', .04)] },
    { id: 'no_kacis', n: 'Görülen Darbe', ic: 'A_Shoes03', trig: 'turnStart', do: [{ t: 'status', k: 'evade', to: 'self', dur: 1, ch: .25 }] },
  ], { id: 'no_imza', n: 'Niyet Okuyucu', ic: 'S_Light03', trig: 'interrupt', do: [{ t: 'zap', pow: .8 }] });
}
