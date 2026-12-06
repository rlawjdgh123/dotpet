/* 모프 번호는 재구성되므로 기록은 종과 표현형 이름으로 찾는다. */
function morphEntry(id, baby, nest){
  const name = SPI[id].morphs[baby.morph].n;
  const book = S.morphBook ||= {};
  const key = id + ':' + name;
  const fresh = !book[key];
  const entry = book[key] ||= {id, name, day:realDay()};
  if (nest && !entry.hatched) {
    entry.hatched = nest.hatchDay||realDay();
    if(nest.par?.d){
      const prior=breederLevel();breederBook().discoveries++;promoteBreeder(prior);
    }
    entry.parents = [nest.par?.m?.n || nest.from, nest.par?.d?.n].filter(Boolean);
  }
  return fresh;
}
function openClutch(n){
  if (!n.unopened || !S.nursery.includes(n)) return;
  const open = () => revealMorphs(n.sp,n.babies,n);
  if (n.kind === 'live' || S.quickFX || n.seen) return open();
  modal('<div class="unseal"><h2>작은 소리가 들리긔</h2><button id="crack"><canvas></canvas><span>알을 톡톡 두드리긔</span></button><div class="bt"><button id="skipEgg">건너뛰기</button><button id="mClose">나중에</button></div></div>');
  const cv = $('crack').querySelector('canvas');
  const src = document.createElement('canvas');
  src.width = 128; src.height = 80;
  const g = src.getContext('2d');
  let taps = 0, last = -1;
  function paint(time){
    if (!cv.isConnected || $('modal').hidden) return;
    const tick = Math.floor(time/120);
    if (tick !== last) {
      last = tick;
      const x = 64 + (tick%7 < 3 ? tick%3-1 : 0);
      g.clearRect(0,0,128,80);
      g.fillStyle='#1b2a22'; g.fillRect(39,61,50,4);
      for (let y=-22;y<=22;y++){
        const w=Math.round(Math.sqrt(484-y*y)*(.8+y*.006));
        g.fillStyle='#473626'; g.fillRect(x-w-1,39+y,2*w+3,1);
        g.fillStyle=y>13?'#d39460':y>7?'#efc282':'#fff0c4';
        g.fillRect(x-w,39+y,2*w+1,1);
      }
      g.fillStyle='#613927';
      for(let i=0;i<taps*10;i++) g.fillRect(x-15+i,37+(i%8<4?i%8:8-i%8),2,2);
      g.fillStyle='#fffef1';g.fillRect(x-8,28,3,5);g.fillRect(x-6,26,4,3);
      presentPixels(src,cv);
    }
    requestAnimationFrame(paint);
  }
  $('crack').onclick=()=>{ if (++taps>=4) open(); else last=-1; };
  $('skipEgg').onclick=open;
  paint(performance.now());
}
function revealMorphs(id, babies, nest){
  const sp=SPI[id], state=S;
  let index=nest?.seen || 0;
  function done(){
    if(nest){
      nest.unopened=false;
      delete nest.seen;
      renderNursery();
    }
    save();
  }
  function showCard(){
    if(state!==S || index>=babies.length) return;
    const baby=babies[index], m=sp.morphs[baby.morph];
    const value=morphValue(sp,baby.morph);
    const tier=value>=3?2:value>=1.5?1:0;
    const het=baby.gt && GEN_ON(id) ? genHetLabel(id,baby.gt) : '';
    const sex=baby.sex==='M'?'수컷':baby.sex==='F'?'암컷':'군체';
    const first=morphEntry(id,baby,nest);
    const combo=baby.gt && GEN_ON(id) && Object.values(genPheno(id,baby.gt).vis).filter(Boolean).length>=2;
    const celebrate=first && (tier>0||combo);
    if(nest) nest.seen=index+1;
    const last=index+1===babies.length;
    if(last) done(); else save();
    modal(`<section class="reveal"><div class="sub">${sp.n} · ${index+1} / ${babies.length}</div>
      <button id="turnCard" class="tier${tier}" aria-label="모프 카드 열기">
        <span class="card-back"><canvas aria-hidden="true"></canvas><b>어떤 친구일까?</b></span><span class="card-face">
        <small>${celebrate?'신규 모프!':'모프 기록'} · ${['일반','희귀','특별'][tier]}</small>
        <canvas></canvas><strong>${m.n}</strong><span>${sex}</span><small>${het || '숨은 유전자 없음'}</small></span>
      </button><div class="bt"><button class="hi" id="nextMorph">${last?(nest?'새끼 만나기':'사육장 보기'):'다음 카드'}</button>
      ${last?'':'<button id="allMorph">다 열기</button>'}</div></section>`);
    const card=$('turnCard'), cv=card.querySelector('.card-face canvas');
    const src=document.createElement('canvas'); src.width=128; src.height=76;
    const g=src.getContext('2d');
    paintCardBack(card.querySelector('.card-back canvas'));
    const sprite=thumbSprite(id,baby.morph,baby.stage??0);
    const bounds=portraitBounds(sprite,2);
    const {art,left,top,w,h}=bounds.h>52||bounds.w>110?portraitBounds(sprite):bounds;
    const scale=Math.max(1,Math.min(5,Math.floor(Math.min(104/w,48/h))));
    g.imageSmoothingEnabled=false;
    let lastTick=-1;
    function paint(time){
      if (!card.isConnected || $('modal').hidden) return;
      const tick=Math.floor(time/150);
      if (tick!==lastTick){
        lastTick=tick;
        paintCardStage(g,tier);
        if(w>0 && h>0) g.drawImage(art,left,top,w,h,64-Math.floor(w*scale/2),60-h*scale,w*scale,h*scale);
        for(let i=0;i<[0,8,22][tier];i++){
          const x=i<12?(i%2?106:5)+i*7%18:7+(i*23)%114;
          const y=i<12?(i*23+9)%54+5:i%2?5+i%6:67+i%6, r=1+(tick+i)%(tier+2);
          g.fillStyle=i%2?'#fffbe0':['#aecc99','#91f3f9','#ffcd57'][tier];
          g.fillRect(x-r,y,2*r+1,1);g.fillRect(x,y-r,1,2*r+1);
        }
        presentPixels(src,cv);
      }
      if (!S.quickFX) requestAnimationFrame(paint);
    }
    paint(performance.now());
    let timer,turn;
    function reveal(){
      if(!card.isConnected)return;
      card.classList.add('shown');
      card.setAttribute('aria-label',m.n+' · '+sex);
    }
    function rotate(from,to,finish){
      turn=card.animate([{transform:'perspective(3400px) rotateY('+from+'deg)'},{transform:'perspective(3400px) rotateY('+to+'deg)'}],{duration:240,easing:'steps(10,end)'});
      turn.onfinish=finish;
    }
    function skip(){
      clearTimeout(timer);
      if(turn){turn.onfinish=null;turn.cancel();turn=null;}
      reveal();
    }
    card.onclick=skip;
    card.parentElement.onclick=e=>{if(!e.target.closest('button'))skip();};
    if(S.quickFX)skip();
    else timer=setTimeout(()=>{
      if(!card.isConnected||$('modal').hidden)return;
      rotate(0,90,()=>{reveal();rotate(-90,0,()=>{turn=null;});});
    },800);
    $('nextMorph').onclick=()=>{
      if(!card.classList.contains('shown')||turn){skip();turn=null;return;}
      if(last) closeModal(); else {index++;showCard();}
    };
    if ($('allMorph')) $('allMorph').onclick=()=>{
      for (const b of babies.slice(index+1)) morphEntry(id,b,nest);
      done(); closeModal();
    };
  }
  showCard();
}
$('quickFX').onchange=()=>{S.quickFX=$('quickFX').checked;save();};
$('morphBook').onclick=()=>{
  const rows=Object.values(S.morphBook||{}).reverse();
  modal('<h2>모프 기록장 · '+rows.length+'</h2><div id="morphRows"></div><button id="mClose">닫기</button>');
  if (!rows.length) $('morphRows').textContent='알을 깨거나 가게에서 모프를 열어보시긔';
  for(const r of rows){
    const row=document.createElement('div');
    row.className='ib';
    row.innerHTML='<b></b><div class="sub"></div>';
    row.firstChild.textContent='✦ '+SPI[r.id].n+' · '+r.name;
    row.lastChild.textContent=r.hatched?'첫 해칭 · '+dayTxt(r.hatched)+' · '+r.parents.join(' × '):'첫 만남 · '+dayTxt(r.day);
    $('morphRows').append(row);
  }
};

function portraitBounds(sprite,res=1){
    const art=document.createElement('canvas');
    art.width=84*res;art.height=62*res;
    const ctx=art.getContext('2d');
    ctx.scale(res,res);sprite.draw(ctx,0,0,false);
    const pixels=ctx.getImageData(0,0,art.width,art.height).data;
    let left=art.width,right=0,top=art.height,bottom=0;
    for(let i=0;i<pixels.length;i+=4){
      if(!pixels[i+3])continue;
      const x=i/4%art.width,y=Math.floor(i/4/art.width);
      left=Math.min(left,x);right=Math.max(right,x);
      top=Math.min(top,y);bottom=Math.max(bottom,y);
    }
    const w=right-left+1,h=bottom-top+1;
    return {art,left,top,w,h};
}

function paintCardBack(cv){
  const buf=document.createElement('canvas');buf.width=128;buf.height=76;
  const g=buf.getContext('2d');
  g.fillStyle='#223a38';g.fillRect(0,0,128,76);
  for(let y=4;y<76;y+=8)for(let x=4;x<128;x+=8){
    g.fillStyle='#345047';g.fillRect(x,y,2,2);
  }
  for(const d of [-1,1])for(const j of [-1,1]){
    g.fillStyle='#dfb75e';
    for(let i=0;i<22;i++)g.fillRect(63+d*(22-i),37+j*i,2,2);
    for(let i=0;i<9;i++)g.fillRect(63+d*(51-i),37+j*i,2,2);
  }
  for(let i=0;i<26;i++){
    const r=[3,5,6,7,8,9,9,10,10,11,11,11,12,12,12,12,12,12,12,11,11,10,9,8,6,4][i];
    g.fillStyle='#ffdfa1';g.fillRect(64-r,25+i,2*r,1);
    g.fillStyle='#c98b50';g.fillRect(64+r-3,25+i,3,1);
  }
  g.fillStyle='#744534';
  for(const [x,y,w,h] of [[60,31,7,2],[58,33,2,3],[67,33,2,4],[63,37,5,2],[62,39,3,2],[62,43,3,3]])g.fillRect(x,y,w,h);
  presentPixels(buf,cv);
}
function paintCardStage(g,tier){
  const palette=[['#244339','#305643','#497459','#90b981'],['#142c55','#214c78','#397dab','#88e1fa'],['#552438','#963f39','#cd7237','#ffe28b']][tier];
  g.fillStyle=palette[0];g.fillRect(0,0,128,76);
  for(let i=0;i<3;i++){
    g.fillStyle=palette[i+1];
    for(let y=0;y<56;y+=2){
      const r=Math.floor(Math.sqrt(1-((y-28)/28)**2)*(52-i*10)/2)*2;
      g.fillRect(64-r,10+y,2*r,2);
    }
  }
  if(tier===2){
    g.fillStyle='#ffc255';
    for(let i=-5;i<=5;i++)for(let j=0;j<12;j++){
      g.fillRect(Math.round(62+i*(9-j/2)),j*2,4,2);
    }
  }
  g.fillStyle=palette[0];g.fillRect(22,60,84,4);
  g.fillStyle=palette[2];g.fillRect(26,59,76,3);
  g.fillStyle=palette[3];g.fillRect(29,59,70,1);
}
