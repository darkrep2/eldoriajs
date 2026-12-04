/* ================= YETENEKLER =================
   Oyuncu sınıf yetenekleri sıfırdan yeniden tasarlanacak; şu an hiçbir sınıfın yeteneği yok.
   Yeni yetenek eklemek: CLASS_SKILLS[sınıf] listesine S(...) ile tanım ekle (S → characters.js)
     S('id', 'Ad', seviye, kaynak bedeli, hedef, {pow:1.4, el:'fire', st:[['burn',.5,3]], d:'açıklama'})
     hedef: 'one' | 'all' | 'self' | 'ally' | 'allies' | 'dead'
     seçenekler: pow, hits, el, st, buff, heal, revive, cure, cd (bekleme turu) ...
   Yoldaşların (ALLY) ve düşmanların yetenekleri de aynı biçimi kullanır; savaş motoru hepsini aynı işler. */
const CLASS_SKILLS={};
// sınıfın tüm yetenekleri / savaşta kullanılabilenler (seviyesi yetenler)
const classSkills=p=>CLASS_SKILLS[p.cls]||[];
function heroSkills(p){return classSkills(p).filter(s=>s.lv<=p.lvl).map(s=>Object.assign({},s,{cd:skBaseCd(s)}))}
function findSkill(id){for(const c in CLASS_SKILLS)for(const s of CLASS_SKILLS[c])if(s.id===id)return s;return null}

/* ---- Bekleme süreleri (yoldaş ve düşman yetenekleri de kullanır) ---- */
function skBaseCd(s){if(s.cd!=null)return s.cd;if(s.revive)return 4;if(s.healAll)return 5;if(s.call)return 3;
 if(s.buff&&!s.pow)return s.tgt==='allies'?4:3;if(s.heal&&!s.pow)return s.tgt==='allies'?2:1;if(s.scan)return 0;
 if(s.pow){const tot=s.pow*(s.hits||1)*(s.tgt==='all'?1.6:1);return tot>=3.4?4:tot>=2.5?3:tot>=1.8?2:tot>=1.3?1:0}return 0}
function cdLeft(u,s){return (u.cdl&&u.cdl[s.id])||0}
function cdTick(u){if(u.cdl)for(const k in u.cdl)if(u.cdl[k]>0)u.cdl[k]--}
function cdUse(u,s){if(s&&s.cd){u.cdl=u.cdl||{};u.cdl[s.id]=s.cd+1}}

/* ---- Açıklamalar ---- */
const skType=s=>s.revive?'Diriltme':s.heal&&!s.pow?'Şifa':s.buff&&!s.pow?'Güçlendirme':s.call?'Çağırma':s.tgt==='all'?'Alan Hasarı':s.st&&s.st.some(x=>['stun','freeze','sleep'].includes(x[0]))?'Kontrol':'Tek Hedef';
const TGTN={one:'Tek hedef',all:'Tüm düşmanlar',self:'Kendisi',ally:'Tek dost',allies:'Tüm takım',dead:'Düşen dost'};
function skDesc(s){const a=[];if(s.pow)a.push('Güç ×'+s.pow.toFixed(2)+(s.hits>1?' ×'+s.hits+' vuruş':''));if(s.tgt==='all')a.push('tüm düşmanlar');if(s.heal)a.push('İyileştirme ×'+s.heal.toFixed(1));if(s.st)a.push(s.st.map(x=>ST[x[0]].n+' %'+Math.round(x[1]*100)).join(', '));if(s.buff)a.push(s.buff.map(b=>ST[b[0]].n).join(', '));if(s.revive)a.push('diriltir');if(s.mpgain)a.push('+%'+Math.round(s.mpgain*100)+' kaynak');if(s.bonus)a.push('<b class="cmb">KOMBO: '+ST[s.bonus[0]].n+' hedefe ×'+s.bonus[1]+'</b>');if(s.det)a.push('<b class="cmb">PATLAT: '+ST[s.det[0]].n+' (tur başı +%'+Math.round(s.det[1]*100)+')</b>');if(s.exec)a.push('<b class="cmb">İNFAZ: can <%'+Math.round(s.exec*100)+' ×2</b>');if(s.pierce)a.push('zırh deler %'+Math.round(s.pierce*100));return a.join(' · ')}
function skillTip(id){const s=findSkill(id);if(!s)return '';const C=CLS[G.p.cls];return '<div class="tipbox"><div class="tnm" style="color:'+(EL[s.el]&&s.pow?EL[s.el].c:'#f0d48e')+'">'+s.n+'</div><div>'+(s.d||'')+'</div><div class="mt">'+skDesc(s)+'</div><div class="mt">Sv '+s.lv+' · '+s.cost+' '+C.res+'</div></div>'}

/* ---- İkonlar: 7Soul piksel ikon seti, bulunamazsa Wesnoth saldırı ikonları ---- */
const SKW7={warrior:'S_Sword',bloodknight:'S_Sword',ranger:'S_Bow',rogue:'S_Dagger',lancer:'S_Physic',monk:'S_Physic',mage:'S_Magic',cleric:'S_Holy',druid:'S_Earth',shaman:'S_Thunder'};
const SKE7={fire:'S_Fire',ice:'S_Ice',thun:'S_Thunder',earth:'S_Earth',wind:'S_Wind',holy:'S_Holy',dark:'S_Shadow',water:'S_Water'};
function skill7(s){if(!s)return null;const st=(s.st||[]).map(x=>x[0]);let b;
 if(s.heal||s.revive||s.tgt==='dead')b=(s.el==='thun'||(s.cls==='shaman'))?'S_Water':/Işık|Ata|Nur|Güneş/.test(s.n||'')?'S_Light':'S_Holy';
 else if(!s.pow&&(s.buff||s.cure))b='S_Buff';else if(st.includes('poison'))b='S_Poison';else if(SKE7[s.el])b=SKE7[s.el];else if(st.includes('wet'))b='S_Water';
 else{const c=s.cls||(G.p&&G.p.cls);b=SKW7[c]||'S_Sword';if(c==='warrior'&&/Balta|Yarma|Kıran/.test(s.n||''))b='S_Axe';if(c==='lancer')b=/Mızrak|Dürt|Kazık/.test(s.n||'')?'S_Sword':'S_Physic'}
 return ic7(b,s.id||s.n)}
function skillIcon(s,style){
 {const n=s&&skill7(s);if(n)return '7:'+n}
 if(s.ic)return s.ic;if(s.scan)return 'attacks/gaze';if(s.revive)return 'attacks/lightbeam';if(s.heal)return 'attacks/druidstaff';
 if(s.buff&&!s.pow)return s.buff[0][0]==='taunt'?'attacks/heater-shield':s.buff[0][0]==='evade'?'attacks/tekko':'attacks/staff-elven-star';
 if(s.st&&s.st[0][0]==='poison')return 'attacks/dagger-thrown-poison-human';
 const E={fire:style==='melee'?'attacks/sword-flaming':style==='shoot'?'attacks/bow-elven-magic':'attacks/fireball',ice:'attacks/iceball',thun:'attacks/lightning',earth:'attacks/crush-wose',wind:'attacks/sand-storm',holy:style==='melee'?'attacks/sword-holy':'attacks/lightbeam',dark:style==='melee'?'attacks/warblade-red':'attacks/dark-missile'};
 if(E[s.el])return E[s.el];
 if(s.tgt==='all')return style==='shoot'?'attacks/bow-elven':style==='cast'?'attacks/magic-missile':'attacks/greatsword-orcish';
 return style==='shoot'?'attacks/bow':style==='cast'?'attacks/magic-missile':s.hits>1?'attacks/blade-curved':'attacks/sword-steel';
}

/* ---- Vuruş efekti: yetenek adına ve elementine göre (düşman yetenekleri) ---- */
// [ad deseni, efekt] — ilk eşleşen kazanır; element desenleri adı tamamlar
const SKR=[
 [/diriliş|dirilt|anka/,'n_ring'],
 [/analiz|göz|görü|keşif|gözlem/,'n_spark'],
 [/şifa|iyileş|bereket|yenile|merhem|şifalı|tedavi|kutsal su|arın/,'n_heal'],
 [/bariyer|kalkan duvar|koruyucu|zırh|duruş|irade|siper|kabuk|direniş/,'n_shield'],
 [/kışkırt|meydan|alay/,'n_ring'],
 [/nara|kükreme|öfke|hiddet|savaş çığlığı|odak|güç/,'n_ring'],
 [/zaman|hız|çeviklik|rüzgâr adım|gölge adım|dans|kaçın|sis perde/,'n_wind'],
 [/mana|ruh seli|zihin/,'n_icering'],
 [/meteor|kıyamet ateşi|volkan|lav/,'n_boom'],
 [/ejder nefes|ejder|alev nefes/,'n_flames'],
 [/ateşli ok|alevli ok/,'n_firebomb'],
 [/ok yağmuru/,'n_slash'],[/yağmur|su avuc|sel\b|dalga/,'n_icering'],
 [/zehir/,'n_poison'],
 [/ok\b|oku\b|atış|nişan|mermi/,'n_slash'],
 [/kalkan/,'n_crit'],
 [/alev|ateş|yak|kızıl|cehennem|kor/,'n_fire'],
 [/buz|kırağı|don|sıfır|kar\b|ayaz|kış/,'n_ice'],
 [/zincir yıldırım|fırtına oku|şimşek|yıldırım|gök gürült|elektrik/,'n_thun'],
 [/toprak|deprem|yer sars|kaya|taş|çamur|sarmaşık|kök/,'n_magma'],
 [/kasırga büyü|rüzgâr|hortum|fırtına(?! oku)/,'n_wind'],
 [/kutsal|ışık|ilahi|yıldız|güneş|nur|hüküm/,'n_holy'],
 [/gölge|karanlık|ölüm|ruh|lanet|kemik|ay\b|kan büyü|hiçlik|boşluk/,'n_dark'],
 [/kan|kesik|hasat|parçala|yarık|deş/,'n_slash'],
 [/kasırga|kılıç fırtına|girdap|döner/,'n_slash'],
 [/yumruk|tekme|ki\b|avuç|dirsek|diz/,'n_crit'],
 [/darbe|kıran|ezici|çekiç|topuz|vuruş/,'n_crit'],
 [/mızrak|delici|saplama|batır/,'n_slash'],
 [/hançer|bıçak|suikast|sinsi/,'n_blood']];
const SKEL={fire:'n_fire',ice:'n_ice',thun:'n_thun',earth:'n_magma',wind:'n_wind',holy:'n_holy',dark:'n_dark'};
function skRule(s){const n=String(s.n||'').toLocaleLowerCase('tr');for(const [re,fx] of SKR)if(re.test(n)){let f=fx;if(s.el&&s.el!=='phys'&&!['n_heal','n_shield','n_ring','n_poison','n_boom','n_flames','n_firebomb'].includes(fx))f=SKEL[s.el]||fx;
 if(s.tgt==='all'&&f==='n_fire')f='n_boom';return{fx:f}}
 if(s.el&&SKEL[s.el])return{fx:s.tgt==='all'&&s.el==='fire'?'n_boom':SKEL[s.el]};return null}
