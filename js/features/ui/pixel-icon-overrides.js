/* ==== Eldoria 7.4.1: tek tarz piksel ikonlar (7Soul, CC0) — yetenek, ağaç, eşya, iksir, malzeme ==== */
const IC7IMG=new Image();IC7IMG.src='assets/ui/ic7.png';IC7IMG.onload=()=>{try{document.querySelectorAll('canvas[data-ico]').forEach(c=>{delete c.dataset.p});paintIcons($('ui'))}catch(e){}};
const IC7N={};for(const k in IC7){const m=k.match(/^(.*?)(\d+)$/);const b=m?m[1]:k;(IC7N[b]=IC7N[b]||[]).push(k)}for(const b in IC7N)IC7N[b].sort();
const h7=s=>{let h=7;s=String(s);for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h};
// taban adından (ör. 'S_Fire') bir ikon seç: n verilirse kademe, yoksa tohumla
function ic7(base,seed,lv){const L=IC7N[base];if(!L)return null;if(lv!=null)return L[Math.max(0,Math.min(L.length-1,Math.round(lv*(L.length-1))))];return L[h7(seed)%L.length]}
function ic7Draw(cn,name){const i=IC7[name];if(i==null)return false;const c=cn.getContext('2d'),W=cn.width,H=cn.height;c.clearRect(0,0,W,H);if(!IC7IMG.complete||!IC7IMG.naturalWidth){delete cn.dataset.p;return true}
 c.imageSmoothingEnabled=false;const s=Math.floor(Math.min(W,H)/IC7T)||1,d=IC7T*s,ox=Math.floor((W-d)/2),oy=Math.floor((H-d)/2);c.drawImage(IC7IMG,(i%IC7C)*IC7T,Math.floor(i/IC7C)*IC7T,IC7T,IC7T,ox,oy,d,d);return true}
// eski anahtarları (LPC eşya / el yapımı) aynı tarza çevir
function r7(key){if(!key)return null;const k=String(key);if(k.startsWith('7:'))return k.slice(2);
 const tier=/gold|crown/.test(k)?1:/silver|lavender|purple/.test(k)?.8:/steel|blue/.test(k)?.6:/iron|medium/.test(k)?.35:/dark|black|red/.test(k)?.7:.15;
 const R=[[/^w_dagger|^dagger/,'W_Dagger'],[/^w_(waraxe)|axe/,'W_Axe'],[/^w_mace|^m_s_|mace/,'W_Mace'],[/^w_|sword|saber/,'W_Sword'],[/^b_|bow/,'W_Bow'],[/^sp_|spear|halberd|trident/,'W_Spear'],[/^m_(gnarled|loop|diamond|crystal)|staff|wand/,'W_Staff'],[/^fist_|^g_|^br_/,'W_Fist'],
  [/^h_(wizard|hood|feather)/,'C_Hat'],[/^h_/,'C_Elm'],[/^c_(plate|legion|chain)/,'A_Armor'],[/^c_/,'A_Clothing'],[/^l_plate/,'A_Armour'],[/^l_/,'A_Clothing'],[/^f_/,'A_Shoes'],[/^s_wood|^sh_leather/,'E_Wood'],[/^s_|^sh_/,'E_Metal'],
  [/^ring_/,'Ac_Ring'],[/^orb_/,'I_Crystal'],[/^n_cross/,'Ac_Medal'],[/^n_star/,'Ac_Medal'],[/^n_gem/,'Ac_Necklace'],[/^beads/,'Ac_Necklace'],[/^tome/,'W_Book'],[/^quiver/,'W_Throw'],[/^totem/,'E_Bones'],
  [/^pot_hp/,'P_Red'],[/^pot_mp/,'P_Blue'],[/^pot_cure/,'P_Green'],[/^pot_rev/,'P_Yellow'],[/^pot_elixir|^pot_vial/,'P_White'],[/^mat_orb/,'I_Crystal'],[/^mat_stone/,'I_Rock'],[/^mat_silk/,'I_Fabric'],[/^mat_fur/,'I_WolfFur'],[/^mat_bone/,'I_Bone'],[/^mat_horn/,'I_Fang'],[/^mat_feather/,'I_Feather'],[/^mat_scroll/,'I_Scroll'],[/^mat_map/,'I_Map'],[/^mat_leaf/,'I_Leaf'],[/^mat_mush/,'I_C_Mushroom'],[/^mat_apple/,'I_C_Cherry']];
 for(const [re,b] of R)if(re.test(k)){if(b==='W_Sword'&&/gold/.test(k)&&IC7.W_Gold_Sword!=null)return 'W_Gold_Sword';if(b==='Ac_Ring')return /gold|red|purple/.test(k)?'Ac_Ring01':'Ac_Ring02';if(b==='Ac_Medal')return ic7(b,k);if(/^P_/.test(b))return IC7N[b]?IC7N[b][0]:null;return ic7(b,k,b.startsWith('I_')?null:tier)}
 return null}
{const _pi=paintIco;paintIco=function(cn,key){try{const n=r7(key);if(n&&ic7Draw(cn,n))return}catch(e){}return _pi.apply(this,arguments)}}

/* ---------- yetenekler ---------- */
const SKW7={warrior:'S_Sword',bloodknight:'S_Sword',ranger:'S_Bow',rogue:'S_Dagger',lancer:'S_Physic',monk:'S_Physic',mage:'S_Magic',cleric:'S_Holy',druid:'S_Earth',shaman:'S_Thunder'};
const SKE7={fire:'S_Fire',ice:'S_Ice',thun:'S_Thunder',earth:'S_Earth',wind:'S_Wind',holy:'S_Holy',dark:'S_Shadow',water:'S_Water'};
function skill7(s){
 if(!s)return null;
 const name=String(s.n||''),st=(s.st||[]).map(x=>x[0]),buff=(s.buff||[]).map(x=>x[0]);
 const cls=s.cls||(G.p&&G.p.cls);
 let b=null;
 // Prefer the ability's actual mechanic over its class-wide fallback.
 if(s._pic){const exact=IC7[s._pic]!=null?s._pic:r7(s._pic);if(exact&&IC7[exact]!=null)return exact}
 if(s.scan)b='S_Magic';
 else if(s.heal||s.revive||s.tgt==='dead'||(s.healAll))b=/Doğa|Orman|Kök/.test(name)?'S_Earth':'S_Holy';
 else if(st.includes('poison')||/zehir|toksin/i.test(name))b='S_Poison';
 else if(st.includes('bleed')||/kanama|kesik|hançer|bıçak/i.test(name))b='S_Dagger';
 else if(st.includes('burn')||/ateş|alev|meteor|kor/i.test(name))b='S_Fire';
 else if(st.includes('freeze')||/buz|donma|donmuş/i.test(name))b='S_Ice';
 else if(st.includes('stun')||/şimşek|yıldırım|sersem|gök gür/i.test(name))b='S_Thunder';
 else if(s.el&&SKE7[s.el])b=SKE7[s.el];
 else if(buff.length){
  if(buff.some(k=>['shield','defup','taunt','regen'].includes(k))||/kalkan|bariyer|savun|muhafız|koruma|duruş/i.test(name))b='S_Buff';
  else if(buff.some(k=>['haste','evade','slow'].includes(k)))b='S_Wind';
  else if(buff.some(k=>['atkup','critup','focus'].includes(k)))b=cls==='ranger'?'S_Bow':cls==='rogue'?'S_Dagger':'S_Axe';
  else b='S_Buff';
 }else if(s.cure||/arın|kutsal|ışık|nur|güneş/i.test(name))b='S_Light';
 else if(/gölge|karanlık|lanet|ruh|ölüm|hiçlik/i.test(name))b='S_Shadow';
 else if(/mızrak|kazık|delici|yumruk|tekme|darbe|hücum|çarpma/i.test(name))b='S_Physic';
 else if(/ok|atış|yay|yağmur/i.test(name))b='S_Bow';
 else if(/balta|yarm|kıran/i.test(name))b='S_Axe';
 else if(/kılıç|kes|savuruş|kasırga|saldırı/i.test(name))b='S_Sword';
 else if(/su|dalga|şifa/i.test(name))b='S_Water';
 else b=SKW7[cls]||'S_Sword';
 // Use the first authored sprite for each semantic family; no hash-based random variants.
 return (IC7N[b]&&IC7N[b][0])||null;
}
{const _si=skillIcon;skillIcon=function(s,style){try{const n=skill7(s);if(n)return '7:'+n}catch(e){}return _si.apply(this,arguments)}}

/* ---------- yetenek ağacı pasifleri ---------- */
const T97={a:'S_Sword',cr:'S_Bow',cd:'S_Physic',fi:'S_Fire',pi:'S_Dagger',ex:'S_Shadow',li:'S_Poison',bo:'S_Buff',hp:'P_Red',df:'E_Metal',ev:'S_Wind',th:'E_Bones',ct:'S_Axe',rg:'S_Earth',po:'P_Pink',lo:'S_Fire',mp:'P_Blue',mt:'S_Water',he:'S_Holy',st:'S_Poison',dt:'S_Poison',sp:'A_Shoes',ki:'S_Shadow',fire:'S_Fire',ice:'S_Ice',thun:'S_Thunder',earth:'S_Earth',wind:'S_Wind',holy:'S_Holy',dark:'S_Shadow',phys:'S_Physic'};
t9Ico=function(N,sz){if(N.act){const s=SKX[N.act];return icoHTML(skillIcon(s,CLS[G.p.cls].style),sz)}if(N.kind==='mas')return icoHTML('7:'+(N.id.startsWith('t9k_')?'Ac_Medal04':'Ac_Medal01'),sz);if(N.kind==='key')return icoHTML('7:Ac_Ring02',sz);
 const t=RUNE2T[N.rune],b=T97[t]||'S_Magic';return icoHTML('7:'+ic7(b,N.id),sz)};

/* ---------- iksirler ve malzemeler ---------- */
Object.assign(POTICON,{hp:'7:P_Red01',mp:'7:P_Blue01',cure:'7:P_Green01',rev:'7:P_Yellow01',elixir:'7:P_White01'});
{const _mi=matIcon;matIcon=function(n){const s=String(n||'');try{
 const ores=NODEK.ore.mats,herbs=NODEK.herb.mats,woods=NODEK.wood.mats,fr=(NODEK.forage||{}).mats||[];let i;
 if((i=ores.indexOf(s))>=0)return '7:I_Rock0'+(i+1);if((i=herbs.indexOf(s))>=0)return '7:'+['I_Leaf','I_Clover','I_C_Lemon','I_C_GreenPepper','I_FrogLeg'][i];if((i=woods.indexOf(s))>=0)return '7:'+['W_Staff08','W_Staff01','W_Staff04','W_Staff02','W_Staff07'][i];
 if((i=fr.indexOf(s))>=0)return '7:'+['I_C_Mushroom','I_C_Mulberry','I_C_Radish','I_Bottle02','I_C_Nut'][i];
 const M=[[/Benekli Mantar/,'I_C_Mushroom'],[/Mantar/,'I_C_Mushroom'],[/Güçlendirme Taşı/,'I_Crystal01'],[/Şans Tozu/,'I_Crystal03'],[/Tılsım/,'Ac_Medal01'],[/Şeref Nişanı/,'Ac_Medal03'],[/Yıldız Kristali/,'I_Crystal02'],[/Maymuncuk|Anahtar/,'I_Key02'],[/Fıçı/,'I_Bottle04'],[/Petek|Bal/,'I_Bottle02'],
  [/Yakut/,'I_Ruby'],[/Safir/,'I_Sapphire'],[/Zümrüt|Yeşim/,'I_Jade'],[/Ametist/,'I_Amethist'],[/Elmas/,'I_Diamond'],[/Opal|İnci/,'I_Opal'],[/Akik|Topaz|Kehribar/,'I_Agate'],
  [/Et|Biftek/,'I_C_RawMeat'],[/Balık|Alabalık|Levrek|Sazan|Somon|Turna/,'I_C_RawFish'],[/Kürk|Post|Kılı|Yün/,'I_WolfFur'],[/Diş|Pençe/,'I_Fang'],[/Boynuz|Kemik|Kafatası/,'I_Bone'],[/Tüy/,'I_Feather01'],[/Kanat/,'I_BatWing'],[/Göz/,'I_Eye'],[/Kabuk/,'I_SolidShell'],[/Dokunaç/,'I_Tentacle'],[/İpek|Kumaş|Ağ/,'I_Fabric'],[/Parşömen|Sayfa/,'I_Scroll'],[/Mürekkep/,'I_Ink'],
  [/Reçine|Öz|Özsu|Zehir|Kan/,'I_Bottle01'],[/Kömür|Kül/,'I_Coal'],[/Külçe|Demir|Çelik/,'I_SilverBar'],[/Altın/,'I_GoldBar'],[/Kristal|Parça|Rün/,'I_Crystal02'],[/Yaprak|Ot|Çiçek|Kök/,'I_Leaf'],[/Tohum|Fındık/,'I_C_Nut'],[/Ekmek/,'I_C_Bread'],[/Su/,'I_Water']];
 for(const [re,k] of M)if(re.test(s))return '7:'+k}catch(e){}const r=_mi.apply(this,arguments);const m=r7(r);return m?'7:'+m:r}}

/* ---------- eşyalar: tür ve kademeye göre ---------- */
const WT7={sword:'W_Sword',axe:'W_Axe',mace:'W_Mace',scepter:'W_Mace',wand:'W_Staff',staff:'W_Staff',bow:'W_Bow',dagger:'W_Dagger',spear:'W_Spear',fist:'W_Fist'};
const OT7={shield:'E_Metal',orb:'I_Crystal',quiver:'W_Throw',kama:'W_Dagger',totem:'E_Bones',beads:'Ac_Necklace'};
{const _ik=itemIconKey;itemIconKey=function(it){try{const lv=Math.max(0,Math.min(1,((it.req||1)-1)/90)),seed=it.id||it.name,cl=ARMT[it.cls]||'light';let b=null;
 if(it.slot==='weapon'){b=WT7[it.wt]||'W_Sword';if(it.rar>=4&&IC7['W_Gold_'+b.slice(2)]!=null)return '7:W_Gold_'+b.slice(2);if(it.wt==='wand'&&IC7N.W_Book&&it.cls==='mage'&&h7(seed)%3===0)b='W_Book'}
 else if(it.slot==='offhand'){b=OT7[it.ot||(CLS[it.cls]||{}).off]||'E_Metal';if(b==='E_Metal'&&lv<.2)b='E_Wood';if(b==='E_Metal'&&it.rar>=4)b='E_Gold'}
 else if(it.slot==='helm')b=cl==='cloth'?'C_Hat':'C_Elm';else if(it.slot==='chest')b=cl==='heavy'?(lv<.5?'A_Armour':'A_Armor'):'A_Clothing';else if(it.slot==='legs')b=cl==='heavy'?'A_Armour':'A_Clothing';
 else if(it.slot==='boots')b='A_Shoes';else if(it.slot==='gloves')b='W_Fist';else if(it.slot==='ring')b='Ac_Ring';else if(it.slot==='amulet')b=h7(seed)%3?'Ac_Necklace':'Ac_Medal';
 if(b){const n=/^(W_|A_Shoes|C_Elm)/.test(b)?ic7(b,seed,Math.min(1,lv+it.rar*.05)):ic7(b,seed);if(n)return '7:'+n}}catch(e){}return _ik.apply(this,arguments)}}
{const _da=drawIcoAt;drawIcoAt=function(c,key,x,y,sz,alpha){const n=r7(key),i=n!=null?IC7[n]:null;if(i==null||!IC7IMG.complete)return _da.apply(this,arguments);c.save();if(alpha!=null)c.globalAlpha*=alpha;c.imageSmoothingEnabled=false;c.drawImage(IC7IMG,(i%IC7C)*IC7T,Math.floor(i/IC7C)*IC7T,IC7T,IC7T,Math.round(x-sz/2),Math.round(y-sz/2),sz,sz);c.restore()}}
