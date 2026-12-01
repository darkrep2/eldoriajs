/* Eldoria 7.7 — görev ödülü dengesi ve ölüm bildirimi */
(()=>{
 const _banner20=banner;
 banner=function(title,sub){
  if(String(title||'').includes('Dirilme Hastalığı')){toast('☠ Dirilme Hastalığı · '+String(sub||''));return}
  return _banner20.apply(this,arguments);
 };
 const _qReward20=qReward;
 qReward=function(q){
  const gear=!!(q&&(Number(q.item)>0||/^q\d+_m[024]$/.test(q.id)));
  const clean=q?Object.assign({},q,{item:0}):q;
  let s=_qReward20.call(this,clean);
  if(gear)s+=', seviye uyumlu ekipman';
  return s;
 };
 const _turnQ20=turnQ;
 turnQ=function(id){
  const p=G.p,q=QS[id];if(!p||!q||!qReady(id))return _turnQ20.apply(this,arguments);
  const milestone=/^q\d+_m[024]$/.test(id),oldItem=q.item,oldGen=genItem;
  const cap=p.lvl<8?0:p.lvl<15?1:p.lvl<25?2:p.lvl<40?3:p.lvl<60?4:5;
  const requestedItem=Number(q.item)||0;
  q.item=requestedItem?Math.max(1,Math.min(requestedItem,Math.max(1,Math.min(2,cap)))):0;
  if(milestone)q.item=0;
  genItem=function(ilvl,rar,slot,cls,opt){
   if(p.lvl<10&&(!slot||slot==='weapon'))slot=pick(['helm','chest','legs','boots','gloves','ring','amulet','offhand']);
   return oldGen.call(this,Math.min(Math.max(1,Number(ilvl)||1),p.lvl+1),Math.min(Math.max(0,Number(rar)||0),Math.min(2,cap)),slot,cls,opt);
  };
  try{_turnQ20.apply(this,arguments)}finally{genItem=oldGen;q.item=oldItem}
  if(milestone){
   const slots=p.lvl<10?['helm','chest','legs','boots','gloves','ring','amulet','offhand']:['weapon','helm','chest','legs','boots','gloves','ring','amulet','offhand'];
   const weights=p.lvl<10?[2,2,2,2,2,1,1,1]:[1,2,2,2,2,2,1,1,1];
   const slot=slots[rollW(weights)];
   const rar=Math.min(1,cap),it=oldGen.call(this,Math.min(Math.max(1,q.lv+1),p.lvl+1),rar,slot,p.cls);
   giveItem(it);toast('Görev ekipmanı: <span style="color:'+RAR[it.rar].c+'">'+it.name+'</span>',true);saveGame();
  }
 };
})();
