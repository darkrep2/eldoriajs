'use strict';
/* ================= ELDORIA v3 — çekirdek ================= */
const $=id=>document.getElementById(id);
const $$=s=>document.querySelectorAll(s);
const TAU=Math.PI*2,VW=1280,VH=720,MAXLV=100;
const rnd=(a,b)=>a+Math.random()*(b-a),ri=(a,b)=>Math.floor(rnd(a,b+1)),cl=(v,a,b)=>v<a?a:v>b?b:v;
const dst=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),pick=a=>a[Math.floor(Math.random()*a.length)];
const lerp=(a,b,t)=>a+(b-a)*t;
const mulb=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
let uidN=1;const uid=()=>'i'+(uidN++)+'x'+Math.floor(Math.random()*1e9).toString(36);
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const sleepMs=ms=>new Promise(r=>setTimeout(r,ms));
const fmtN=n=>n>=1e6?(n/1e6).toFixed(n>=1e7?0:1)+'M':n>=1e4?(n/1e3).toFixed(n>=1e5?0:1)+'B':String(Math.round(n));

/* ---- Seviye ve denge eğrileri ---- */
const need=l=>Math.floor(80*Math.pow(l,1.75)+60*l);
// Standart bir kahramanın seviyeye göre referans değerleri (düşman ölçekleme için)
const REF={atk:L=>30+16.5*L,hp:L=>200+57*L,def:L=>18+6.5*L};
const KDEF=L=>50+L*8;           // savunma sabiti
const dmgFactor=(def,L)=>{const K=KDEF(L);return K/(K+Math.max(0,def))};

/* ---- Elementler ---- */
const EL={
 phys:{n:'Fiziksel',c:'#d8d0bf',fx:'hit'},fire:{n:'Ateş',c:'#ff7a3a',fx:'fire'},ice:{n:'Buz',c:'#7fd8ff',fx:'ice'},
 thun:{n:'Şimşek',c:'#ffe24a',fx:'thun'},earth:{n:'Toprak',c:'#c09858',fx:'earth'},wind:{n:'Rüzgâr',c:'#9cf0c4',fx:'wind'},
 holy:{n:'Kutsal',c:'#fff2b0',fx:'holy'},dark:{n:'Karanlık',c:'#b070ff',fx:'dark'}
};
const ELS=['fire','ice','thun','earth','wind','holy','dark'];
const ST={
 burn:{n:'Yanık',c:'#ff7a3a',dot:.06,d:3},poison:{n:'Zehir',c:'#7cd24a',dot:.055,d:4},bleed:{n:'Kanama',c:'#d23a3a',dot:.05,d:3},
 freeze:{n:'Donmuş',c:'#7fd8ff',skip:1,d:1},stun:{n:'Sersem',c:'#ffe24a',skip:1,d:1},sleep:{n:'Uyku',c:'#9aa0ff',skip:1,d:3},
 blind:{n:'Kör',c:'#9a9a9a',d:3},atkup:{n:'Güç+',c:'#ffb050',d:3},atkdn:{n:'Güç-',c:'#a06a4a',d:3},
 defup:{n:'Savunma+',c:'#6aa8ff',d:3},defdn:{n:'Savunma-',c:'#8a7aa8',d:3},regen:{n:'Yenilenme',c:'#6cf08a',hot:.08,d:4},
 haste:{n:'Hız+',c:'#9cf0c4',d:3},slow:{n:'Yavaş',c:'#5a7aa8',d:3},evade:{n:'Kaçınma',c:'#e0e0ff',d:3},taunt:{n:'Kışkırtma',c:'#ff8a5a',d:3},
 shield:{n:'Kalkan',c:'#bfe8ff',d:4},
 focus:{n:'Odak',c:'#ffe066',d:5},critup:{n:'Keskinlik',c:'#ff9a5a',d:3},aoeup:{n:'Alan Hasarı+',c:'#ffa0f0',d:3},pen:{n:'Zırh Delme',c:'#c0c0ff',d:3}
};
const BADST=['burn','poison','bleed','freeze','stun','sleep','blind','atkdn','defdn','slow'];

/* ---- Nadirlik ---- */
const RAR=[
 {n:'Sıradan',c:'#b9b3a7',m:1.00,aff:0,w:60},
 {n:'Kaliteli',c:'#5fd06c',m:1.12,aff:1,w:27},
 {n:'Nadir',c:'#4f9cf5',m:1.26,aff:2,w:9},
 {n:'Destansı',c:'#b86cff',m:1.43,aff:3,w:2.9},
 {n:'Efsanevi',c:'#ff9a2e',m:1.64,aff:4,w:.85},
 {n:'Mitik',c:'#ff4d6d',m:1.92,aff:5,w:.16}
];

/* ---- Genel durum ---- */
const G={scene:'boot',t:0,p:null,Z:null,zi:0,enemies:[],chests:[],resp:[],npcs:[],portals:[],parts:[],texts:[],
 mouse:{x:0,y:0,wx:0,wy:0,down:false,over:null,hold:false},recall:null,shake:0,trans:null,cam:{x:0,y:0},shop:[],selItem:null,openNpc:null,
 saveT:0,amb:[],events:[],bt:null,speed:1,auto:false,testFast:false,won:false,slot:0,flash:0};
