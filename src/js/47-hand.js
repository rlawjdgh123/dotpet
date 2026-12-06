// 정수 격자에 윤곽과 명암을 한 번만 그려 둔다. 손목은 오른쪽, 엄지는 위쪽이다.
function palmArt(){
  const art=document.createElement('canvas');art.width=128;art.height=84;
  const g=art.getContext('2d');
  function shape(color,points){
    g.fillStyle=color;
    for(let y=0;y<art.height;y++){
      const cuts=[];
      for(let i=0,j=points.length-1;i<points.length;j=i++){
        const [x1,y1]=points[j],[x2,y2]=points[i];
        if((y1>y)!==(y2>y))cuts.push(Math.round(x1+(y-y1)*(x2-x1)/(y2-y1)));
      }
      cuts.sort((a,b)=>a-b);
      for(let i=0;i<cuts.length;i+=2)g.fillRect(cuts[i],y,cuts[i+1]-cuts[i],1);
    }
  }
  const ink='#522e31',shade='#bd6850',mid='#eb986a',skin='#ffbf8c',light='#ffe0ad';
  shape(ink,[[128,53],[110,52],[99,45],[87,33],[79,31],[74,33],[74,38],[83,47],[68,48],[51,46],[30,39],[22,39],[18,42],[18,46],[22,49],[13,46],[7,46],[4,49],[4,53],[8,57],[15,60],[11,61],[10,65],[13,69],[31,74],[27,75],[27,79],[32,82],[58,84],[128,84]]);
  shape(shade,[[128,55],[109,54],[96,45],[86,35],[79,33],[76,35],[76,38],[85,46],[86,49],[68,50],[50,48],[29,41],[22,41],[20,43],[20,45],[25,49],[48,57],[25,52],[12,48],[8,48],[6,50],[6,53],[10,56],[41,66],[18,61],[13,63],[13,66],[18,69],[52,77],[33,76],[29,77],[31,80],[57,82],[128,84]]);
  shape(mid,[[128,55],[108,54],[84,34],[78,34],[76,36],[77,38],[89,49],[61,51],[25,41],[20,43],[22,46],[53,57],[46,58],[12,48],[7,49],[6,52],[14,56],[53,68],[41,67],[18,62],[13,64],[17,67],[57,77],[51,78],[31,77],[32,79],[68,82],[94,79],[128,82]]);
  shape(skin,[[128,55],[108,54],[92,42],[82,35],[77,35],[78,38],[90,48],[88,52],[70,51],[47,49],[25,41],[21,43],[25,46],[49,54],[57,60],[33,55],[10,49],[7,51],[14,54],[52,65],[62,71],[40,68],[17,63],[15,65],[24,68],[61,76],[78,78],[99,75],[110,76],[128,79]]);
  shape(light,[[8,51],[12,49],[38,57],[42,59],[27,56]]);
  shape(light,[[22,43],[26,41],[44,48],[41,49]]);
  shape(light,[[77,36],[81,35],[87,39],[83,40]]);
  shape(light,[[90,46],[101,51],[110,55],[128,56],[128,59],[106,57],[94,52]]);
  shape(light,[[53,60],[73,64],[83,62],[78,66],[63,66]]);
  shape(mid,[[96,55],[92,59],[88,68],[88,72],[86,68],[90,59]]);
  shape(mid,[[38,60],[39,57],[40,57],[39,61]]);
  shape(mid,[[59,64],[65,68],[73,70],[64,69]]);
  shape(ink,[[116,54],[120,53],[128,53],[128,84],[107,84],[107,72],[111,61]]);
  shape('#47756b',[[118,55],[128,55],[128,84],[109,84],[109,73],[113,62]]);
  shape('#8ec2a2',[[119,55],[123,55],[116,71],[114,84],[111,84],[113,70]]);
  return art;
}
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
  src.width=256;src.height=168;
  const g=src.getContext('2d');g.scale(2,2);
  const palm=touch?palmArt():null,cache=new Map();
  // 2× 해상도에서 원본의 반 칸짜리 디테일까지 읽고 프레임별로 재사용한다.
  function portrait(action,f){
    const key=action+f;
    if(!cache.has(key)){
      const b=petSprite(p,f,action==='sleep'?'sleep':'idle',{artAction:action,noTail:p.tail===false});
      cache.set(key,portraitBounds(b,2));
    }
    return cache.get(key);
  }
  let tick=0,love=0,food=0,startled=0,skip=!!S.quickFX;
  function draw(){
    if(!cv.isConnected || $('modal').hidden || curPet()!==p)return;
    g.fillStyle='#21392f';g.fillRect(0,0,128,84);
    if(touch)g.drawImage(palm,0,0);
    else {g.fillStyle='#82a27b';g.fillRect(9,65,110,2);}
    const calm=(p.gentleness||0)>=60;
    const moving=touch && !skip && tick<7 && !love && !food;
    const action=startled?'walk':love>4?'look':love?'sleep':moving?'walk':food?'eat':calm?'sleep':'idle';
    const f=love?Math.min(47,(8-love)*6):food?(6-food)*7:tick%4;
    const {art,left,top,w,h}=portrait(action,f);
    const k=Math.max(1,Math.floor(Math.min(204/w,98/h)));
    const x=startled?60-Math.min(6,startled*2):moving?22+tick*6:love?60-Math.min(love,8-love):60;
    const y=(touch?56:64)-(love>4?2:0);
    const dw=w*k/2,dh=h*k/2;
    g.fillStyle=touch?'#ba7053':'#172a22';g.fillRect(x-Math.floor(dw*.34),y,Math.floor(dw*.68),2);
    g.imageSmoothingEnabled=false;
    if(w>0&&h>0)g.drawImage(art,left,top,w,h,x-Math.floor(dw/2),y-dh,dw,dh);
    cv.dataset.action=action;
    if(startled)startled--;
    if(love>0){
      g.fillStyle='#ff8596';const y=3+love;
      for(const [a,b] of [[0,0],[1,0],[3,0],[4,0],[0,1],[1,1],[2,1],[3,1],[4,1],[1,2],[2,2],[3,2],[2,3]])g.fillRect(104+2*a,y+2*b,2,2);
      if(!--love)status();
    }
    if(food>0){g.fillStyle='#edb253';g.fillRect(x+Math.floor(dw/2),y-6,4,3);food--;}
    presentPixels(src,cv);tick++;
    setTimeout(draw,140);
  }
  function status(msg){
    $('handStatus').textContent=msg || (touch?'순함 '+(p.gentleness||0)+'/100 · '+((p.gentleness||0)>=60?'편하게 쉬고 있긔':'천천히 다가가시긔'):'조용히 관찰 중이긔');
  }
  cv.onclick=()=>{skip=true;love=food=startled=0;};
  if(touch){
    $('stroke').onclick=()=>{
      if(curPet()!==p || p.sick || p.molt || p.shed)return closeModal();
      const stressed=p.hT && gNow()>=p.hT && gNow()-p.hT<4*3600e3;   // 게임 4시간
      p.hT=gNow();
      if(stressed){love=food=0;startled=S.quickFX?1:4;p.mood=clamp(p.mood-5);status('지금은 쉬고 싶긔 · 게임 4시간 뒤에 만나긔');}
      else {p.gentleness=clamp((p.gentleness||0)+6);bondAdd(p,1);love=S.quickFX?2:8;skip=true;status('고개를 기대고 가만히 쉬긔 · 순함 '+p.gentleness+'/100');}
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
      actor.meal=null;love=0;food=S.quickFX?2:6;skip=true;status(FOODS[k].n+' 잘 먹었긔');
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
