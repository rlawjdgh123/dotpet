function canHold(p){
  const sp=SPI[p.sp];
  return !sp.aq && !sp.colony && !['arth','amph'].includes(sp.g) && ['ok','love','roll'].includes(sp.handle);
}
function openHand(p){
  if(curPet()!==p || isMissing(p))return;
  const sp=SPI[p.sp], touch=canHold(p) && !p.molt && !p.sick && !p.shed && !boarded(p);
  modal('<h2 id="handName"></h2><canvas id="palm" aria-label="친구 가까이 보기"></canvas><p id="handStatus"></p>'+
    (touch?'<div class="bt"><button class="hi" id="stroke">쓰다듬기</button><button id="treat">간식 주기</button></div>':'<p class="sub">손에 올리기 어려워서 눈으로만 만나긔</p>')+
    '<button id="mClose">닫기</button>');
  $('handName').textContent=p.name+(touch?' · 손 위에서':' · 가까이 보기');
  const cv=$('palm'),src=document.createElement('canvas');
  src.width=128;src.height=84;
  const g=src.getContext('2d');
  let tick=0,love=0,food=0,skip=!!S.quickFX;
  function draw(){
    if(!cv.isConnected || $('modal').hidden || curPet()!==p)return;
    g.fillStyle='#21392f';g.fillRect(0,0,128,84);
    if(touch){
      for(const [color,inset] of [['#492a24',0],['#d38b62',2],['#ffc69b',4]]){
        g.fillStyle=color;
        for(let i=0;i<4;i++){
          const left=[13,5,9,17][i], y=46+i*7;
          g.fillRect(left+inset,y+Math.floor(inset/2),69-left,11-inset);
        }
        g.fillRect(42+inset,44+inset,57,33-inset*2);
        for(let i=0;i<34;i++)g.fillRect(90+i,50+Math.floor(i*.4)+inset,1,26-inset*2);
        g.fillRect(81+inset,37+inset,13-inset*2,22);
        g.fillRect(74+inset,34+inset,17-inset,11-inset);
      }
    }else{g.fillStyle='#82a27b';g.fillRect(12,53,104,2);}
    const calm=(p.gentleness||0)>=60;
    const moving=touch && !skip && tick<7;
    const x=moving?16+tick*7:58;
    const artAction=moving?'walk':food?'eat':calm?'sleep':'look';
    const b=petSprite(p,tick%48,calm&&!moving&&!food?'sleep':'idle',{artAction});
    b.draw(g,x-42,(touch?46:53)-46,false);
    if(love>0){
      g.fillStyle='#ff8596';const y=8+love;
      for(const [a,b] of [[0,0],[2,0],[0,1],[1,1],[2,1],[1,2]])g.fillRect(58+2*a,y+2*b,2,2);
      love--;
    }
    if(food>0){g.fillStyle='#edb253';g.fillRect(77,41,4,3);food--;}
    presentPixels(src,cv);tick++;
    setTimeout(draw,140);
  }
  function status(msg){
    $('handStatus').textContent=msg || (touch?'순함 '+(p.gentleness||0)+'/100 · '+((p.gentleness||0)>=60?'편하게 쉬고 있긔':'천천히 다가가시긔'):'조용히 관찰 중이긔');
  }
  cv.onclick=()=>{skip=true;};
  if(touch){
    $('stroke').onclick=()=>{
      if(curPet()!==p || p.sick || p.molt || p.shed)return closeModal();
      const stressed=p.hT && Date.now()-p.hT<240000;
      p.hT=Date.now();
      if(stressed){p.mood=clamp(p.mood-5);status('지금은 쉬고 싶긔 · 잠시 기다려주시긔');}
      else {p.gentleness=clamp((p.gentleness||0)+6);bondAdd(p,1);love=8;status();}
      save();renderPet();
    };
    $('treat').onclick=()=>{
      if(curPet()!==p || p.sick || p.molt || p.shed)return closeModal();
      const diet=sp.beetle?(p.stage===0?LARVA_DIET:{jelly:1}):sp.diet;
      const k=[p.pers?.fav,...Object.keys(diet)].find(k=>diet[k]>0 && S.inv[k]>0);
      if(!k)return status('먹을 수 있는 간식이 없긔');
      const count=S.inv[k];
      act('feed',k);
      if(S.inv[k]===count){status(actor.meal?.reply || $('bubble').textContent);actor.meal=null;return;}
      actor.meal=null;food=6;status(FOODS[k].n+' 잘 먹었긔');
    };
  }
  status();draw();
}
(function bindHold(){
  let start=null,timer=0,consume=false;
  function cancel(){clearTimeout(timer);start=null;}
  lcd.addEventListener('pointerdown',e=>{
    cancel();consume=false;
    const p=curPet();
    if(!p || !e.isPrimary || actor.meal || pinchOn() || !lcdHitsPet(e))return;
    start={x:e.clientX,y:e.clientY};
    timer=setTimeout(()=>{
      if(!start || pinchOn() || !$('modal').hidden || curPet()!==p)return;
      consume=true;openHand(p);
    },550);
  });
  lcd.addEventListener('pointermove',e=>{
    if(start && Math.hypot(e.clientX-start.x,e.clientY-start.y)>9)cancel();
  });
  for(const k of ['pointerup','pointercancel','pointerleave'])lcd.addEventListener(k,cancel);
  lcd.addEventListener('click',e=>{if(consume){consume=false;e.stopImmediatePropagation();}},true);
  lcd.addEventListener('contextmenu',e=>e.preventDefault());
})();
if(!S.encounters)encounterBook();
resumeLife(S.saved);
renderAll();
refreshIncidents();
