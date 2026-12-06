/* 재고와 포만감은 actCore에서 한 번만 처리한다. 이 동작은 언제든 중단 가능하다. */
lcd.addEventListener('click',e=>{
  if (!actor.meal) return;
  e.stopImmediatePropagation();
  finishMeal();
  actor.tx=actor.x;
  actor.wait=4;
},true);

function finishMeal(){
  const reply=actor.meal.reply;
  actor.meal=null;
  if(reply) showBubble(reply);
}
function drawMeal(p,sp,extra,ground){
  const meal=actor.meal;
  const {fid,mode,refused,dir}=meal;
  const t=(frame-meal.start)*(meal.short?4:1);
  const end=refused?15:mode==='strike'?29:23;
  if(t>=end){
    if (!refused) actor.ate=frame;
    actor.tx=actor.x;
    actor.wait=5;
    finishMeal();
    return false;
  }
  const food=FOODS[fid], floor=sp.aq?86:ground;
  const live=food.ins && mode!=='dish';
  const step=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
  const flip=dir<0;
  const walk=refused?0:step(5,13);
  const lunge=refused?0:step(13,16);
  const chew=!refused && t>=16;
  const reach={tongue:30,gulp:6,strike:8,pounce:2,run:10,dish:9}[mode];
  const slow={tongue:1,gulp:.48,strike:.25,pounce:.38,run:.7,dish:1}[mode];
  const progress=slow*walk+(1-slow)*lunge;
  const x=Math.round(meal.x+(meal.target-dir*reach-meal.x)*progress);
  const leap=mode==='pounce'?12:mode==='gulp'?5:mode==='run'?3:0;
  const y=Math.round((meal.y??ground)*(1-walk)+floor*walk-leap*Math.sin(Math.PI*lunge)+(chew && t%4<2?1:0));
  const bugX=Math.round(meal.target+dir*(live?Math.sin(t*.7)*2:0)+dir*(refused?step(8,15)*7:0));
  const bugY=Math.round(floor-2-(1-step(0,5))*36);
  if(!chew){
    if(mode==='dish'){
      L.fillStyle='#593e34';L.fillRect(bugX-6,bugY,13,3);
      L.fillStyle='#ffdd9a';L.fillRect(bugX-7,bugY-1,15,2);
      L.fillStyle=food.col;L.fillRect(bugX-4,bugY-3,9,2);
    }else{
      const w=fid==='mouse'?9:fid==='meal'?6:4;
      L.fillStyle='#291c18';L.fillRect(bugX-2,bugY-2,w+1,3);
      L.fillStyle=food.col;L.fillRect(bugX-2,bugY-2,w,2);
      if(live){
        L.fillStyle='#2c2118';
        L.fillRect(bugX-3+t%2,bugY+1,1,1);L.fillRect(bugX+2-t%2,bugY+1,1,1);
        if(fid==='cricket')L.fillRect(bugX-3,bugY-4,1,3);
      }
    }
  }
  extra.artAction=chew?'eat':refused || t<5?'look':t<13?'walk':'hunt';
  const sprite=petSprite(p,chew?Math.floor(step(16,end)*47):t,'idle',extra);
  const top=TOPV.has(sp.spr.k);
  const oy=y-(top?38:46);
  sprite.draw(L,x-42,oy,flip);
  actor.x=x;actor.dir=dir;actor.lastY=y;
  actor.hit=petHitBox(sprite,x,oy,flip,{});
  if(!actor.hit)return true;
  const mouth=Math.round(flip?actor.hit.x0+4:actor.hit.x1-4);
  const lip=Math.round(actor.hit.y1-(actor.hit.y1-actor.hit.y0)*.5);
  if(!refused && mode==='tongue' && t>=12 && t<16){
    const n=Math.max(1,Math.abs(bugX-mouth));
    L.fillStyle='#ff8085';
    for(let i=0;i<=n;i++)L.fillRect(mouth+Math.sign(bugX-mouth)*i,Math.round(lip+(bugY-lip)*i/n),1,2);
  }
  if(chew && t<21){
    if(mode==='strike'){
      L.fillStyle=food.col; L.fillRect(mouth-dir*(t-16)*2,lip,21-t,2);
    } else {
      L.fillStyle='#ffe4a6';
      for(let i=-1;i<=1;i++)L.fillRect(mouth+i*(t-15),lip-(t-15)-Math.abs(i),1,1);
    }
  }
  return true;
}
