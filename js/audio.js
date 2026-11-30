'use strict';
/* ================= Ses ve müzik ================= */
const AUD={vol:{music:.5,sfx:.7},muted:false,cur:null,curName:null,fadeT:null,unlocked:false,pool:{}};
try{const s=JSON.parse(localStorage.getItem('eldoria_audio')||'null');if(s)Object.assign(AUD.vol,s.vol),AUD.muted=!!s.muted}catch(e){}
function saveAudio(){try{localStorage.setItem('eldoria_audio',JSON.stringify({vol:AUD.vol,muted:AUD.muted}))}catch(e){}}
function music(name,loop=true){
 if(G.testFast)return;
 if(AUD.curName===name&&AUD.cur&&!AUD.cur.paused)return;
 const old=AUD.cur;AUD.curName=name;
 const a=new Audio('assets/music/'+name+'.ogg');a.loop=loop;a.volume=0;AUD.cur=a;
 if(AUD.unlocked&&!AUD.muted)a.play().catch(()=>{});
 const target=()=>AUD.muted?0:AUD.vol.music;let t=0;
 clearInterval(AUD.fadeT);AUD.fadeT=setInterval(()=>{t+=.05;a.volume=Math.min(target(),t*target()/0.8||0);if(old){old.volume=Math.max(0,old.volume-.06);if(old.volume<=0.01){old.pause()}}if(t>=1&&(!old||old.paused))clearInterval(AUD.fadeT)},50);
}
function musicStop(){if(AUD.cur){AUD.cur.pause();AUD.cur=null;AUD.curName=null}}
function unlockAudio(){if(AUD.unlocked)return;AUD.unlocked=true;if(AUD.cur&&!AUD.muted)AUD.cur.play().catch(()=>{})}
function setMuted(m){AUD.muted=m;if(AUD.cur){AUD.cur.volume=m?0:AUD.vol.music;if(!m&&AUD.unlocked)AUD.cur.play().catch(()=>{})}saveAudio()}
function sfx(name,vol){
 if(G.testFast||AUD.muted||!AUD.unlocked||!name)return;
 const p=AUD.pool[name]||(AUD.pool[name]=[]);let a=p.find(x=>x.paused||x.ended);
 if(!a){if(p.length>4)return;a=new Audio('assets/sfx/'+name+'.ogg');p.push(a)}
 a.volume=Math.min(1,AUD.vol.sfx*(vol||1));try{a.currentTime=0}catch(e){}a.play().catch(()=>{});
}
// Arayüz için küçük sentez sesleri
let AC=null;
function blip(f=520,d=.05,type='triangle',v=.05){if(G.testFast||AUD.muted||!AUD.unlocked)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v*AUD.vol.sfx,AC.currentTime);g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+d);o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+d+.02)}catch(e){}}
const ELSFX={phys:'sword-1',fire:'fire',ice:'magic-missile-2',thun:'lightning',earth:'rumble',wind:'magic-faeriefire',holy:'magic-holy-1',dark:'magic-dark'};
const BATTLE_MUS=['battle','frantic','casualties_of_war','breaking_the_chains'];
