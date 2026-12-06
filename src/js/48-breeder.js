/* 판매대는 개체를 복제하지 않는다. 거래 때 현재 소유·보호 상태와 모프를 다시 확인한다. */
function freshBreeder(){
  return {offers:[],sales:[],honors:[],sold:0,discoveries:0,awards:0,points:0,supply:{},first:{},serial:0};
}
function breederBook(){return S.breeder ||= freshBreeder();}
function breederFame(){
  const b=S.breeder;
  return (b?b.sold*2+b.discoveries*3+b.points:0)+Object.values(S.lic||{}).filter(Boolean).length*3;
}
function breederLevel(){
  const n=breederFame();
  return n>=100?3:n>=40?2:n>=10?1:0;
}
function familySnapshot(p){
  return {line:p.line||'',star:p.star||0,morphName:SPI[p.sp].morphs[p.morph]?.n};
}
function familyPremium(o){return o.par?.m?.star||o.par?.d?.star?1.25:1;}
function expoToday(day=dayOf()){return [6,20].includes(gameCal(day).d);}
function marketWeek(){return Math.floor((Date.now()+9*3600000+3*86400000)/604800000);}
function breedKey(id,p){return id+':'+SPI[id].morphs[p.morph].n;}
function weeklyRate(key){
  let hash=0;
  for(const c of key)hash=(Math.imul(hash,31)+c.charCodeAt(0))>>>0;
  const week=marketWeek(), b=breederBook();
  const count=b.week===week?b.supply[key]||0:0;
  return Math.max(55,80+((hash+week*17)%9)*5-count*8);
}
function recordSupply(id,p){
  const b=breederBook(),key=breedKey(id,p);
  if(b.week!==marketWeek()){b.week=marketWeek();b.supply={};}
  b.supply[key]=(b.supply[key]||0)+1;
}
function stallEligible(p){
  return p.par?.d && petTag(p)==='sale' && canSell(p) && !p.sick && !p.gravid &&
    !boarded(p) && p.health>0 && !p.cohab && S.trip?.pet?.id!==p.id;
}
function stallStock(){
  const stock=[];
  for(const n of S.nursery){
    if(!n.ready||n.unopened||!n.par?.d||n.wc||n.cb||n.gift)continue;
    for(const p of n.babies)stock.push({p,n,id:n.sp});
  }
  for(const p of S.pets)if(stallEligible(p))stock.push({p,id:p.sp});
  return stock;
}
function quoteStall({p,n,id}){
  const sp=SPI[id],key=breedKey(id,p),b=breederBook();
  const combo=p.gt && GEN[id] && Object.values(genPheno(id,p.gt).vis).filter(Boolean).length>=2;
  const first=combo&&!b.first[key];
  const base=n?babyPrice(sp,n,p.morph):givePrice0(p);
  const price=Math.max(1,Math.round(base*weeklyRate(key)/100*(1+breederLevel()*.1)*(first?1.3:1)));
  return {price,first,key};
}
function settleStall(){
  const b=S.breeder;
  if(!b?.offers.length)return 0;
  const stock=new Map(stallStock().map(o=>[o.p.stallId,o]));
  const prior=breederLevel();
  const focus=S.pets[S.cur],keep=[];
  let total=0;
  for(const a of b.offers){
    const item=stock.get(a.uid);
    if(!item||breedKey(item.id,item.p)!==a.key)continue;
    if(a.due>Date.now()){keep.push(a);continue;}
    const {p,id,n}=item, {price,first,key}=quoteStall(item);
    if(n){
      n.babies.splice(n.babies.indexOf(p),1);
      if(!n.babies.length)S.nursery.splice(S.nursery.indexOf(n),1);
    }else{
      const e=encOf(p);
      if(e?.pid===p.id)encFree(e);
      S.pets.splice(S.pets.indexOf(p),1);
    }
    stock.delete(a.uid);
    if(first)b.first[key]=1;
    b.sold++; total+=price;
    recordSupply(id,p);mktSell(id,n?1:2);
    b.sales.unshift({id,name:SPI[id].morphs[p.morph].n,price,day:realDay()});
    b.sales.length=Math.min(b.sales.length,20);
  }
  if(b.offers.length===keep.length)return 0;
  b.offers=keep;
  if(total){
    S.cur=Math.max(0,S.pets.indexOf(focus));
    if(S.pets[S.cur]!==focus)resetActor();
    addCoins(total,'pet_sale');addLog('판매대에서 분양했긔 · +'+total+'코인');
  }
  promoteBreeder(prior);save();
  return total;
}
function expoScore(p){
  const rarity=Math.min(30,Math.round(5*morphValue(SPI[p.sp],p.morph)+(SPI[p.sp].rar||1)*3));
  const condition=Math.round((p.health*2+p.mood+p.food)/10);
  const traits=Object.values(p.gt?.q||{});
  const quality=traits.length?traits.reduce((a,v)=>a+v,0)/traits.length:Math.min(100,45+15*p.stage);
  const finish=Math.min(30,Math.round(quality*.2+5*p.stage));
  return {rarity,condition,finish,score:rarity+condition+finish};
}
function expoPet(p){
  return ['liz','snake','turt'].includes(SPI[p.sp].g)&&!isMissing(p)&&!boarded(p)&&!p.sick&&p.health>0;
}
function enterExpo(p){
  const b=breederBook();
  if(!expoToday()||b.expoDay===dayOf()||!S.pets.includes(p)||!expoPet(p))return openBreeder(2);
  const prior=breederLevel();
  const r=expoScore(p),points=r.score>=85?15:r.score>=70?10:r.score>=55?5:0;
  b.expoDay=dayOf();b.points+=points;
  b.result={...r,id:p.sp,morphName:SPI[p.sp].morphs[p.morph].n,name:p.name,points,award:points===15?'금상':points===10?'은상':points?'동상':'참가'};
  if(points){
    b.honors.unshift({...b.result,day:b.expoDay});
    b.honors.length=Math.min(20,b.honors.length);
    b.awards++;p.star=Math.max(p.star||0,points);
    diaryAdd(p,'파충류 박람회 '+b.result.award+'을 받았긔!');
  }
  addLog(p.name+' · 박람회 '+b.result.award+' · 명성 +'+points);
  promoteBreeder(prior);save();renderAll();openBreeder(2);
}

function breedRow(id,title,detail,morph=0,stage=2,label,action){
  const row=document.createElement('div');row.className='ib life-row';
  row.innerHTML='<canvas></canvas><div><b></b><div class="sub"></div></div>';
  const cv=row.firstChild;cv.width=84;cv.height=52;
  const ctx=cv.getContext('2d');ctx.imageSmoothingEnabled=false;
  const {art,left,top,w,h}=portraitBounds(thumbSprite(id,morph,stage));
  const k=Math.max(1,Math.floor(Math.min(80/w,48/h)));
  if(w>0&&h>0)ctx.drawImage(art,left,top,w,h,42-Math.floor(w*k/2),26-Math.floor(h*k/2),w*k,h*k);
  row.querySelector('b').textContent=title;
  row.querySelector('.sub').textContent=detail;
  if(label){
    const btn=document.createElement('button');btn.textContent=label;
    btn.className='hi';btn.onclick=()=>action(btn);row.append(btn);
  }
  $('breedRows').append(row);
}
function breedHint(text){
  const el=document.createElement('p');el.className='sub';el.textContent=text;$('breedRows').append(el);
}
function openFamily(p){
  modal('<h2>혈통서 · F'+(p.gen||0)+'</h2><div id="breedRows"></div><label>라인 이름 <input id="lineName" maxlength="12" placeholder="예) 살구"></label><div class="bt"><button class="hi" id="lineSave">이름 저장</button><button id="mClose">닫기</button></div>');
  $('lineName').value=p.line||'';
  const sp=SPI[p.sp];
  breedRow(p.sp,p.name,sp.morphs[p.morph].n+(p.star?' · 박람회 수상':'')+(p.line?' · '+p.line+' 라인':''),p.morph,p.stage);
  if(!p.par?.d)breedHint(p.wc?'야생 채집 개체(WC)':p.cb?'정식 번식 개체(CB, 수입)':'처음 시작하는 혈통이긔');
  else for(const [role,a] of [['엄마',p.par.m],['아빠',p.par.d]]){
    const i=a.morphName?sp.morphs.findIndex(m=>m.n===a.morphName):a.mo;
    breedRow(p.sp,role+' · '+a.n,(a.morphName||sp.morphs[i]?.n||'기록 없음')+(a.line?' · '+a.line+' 라인':'')+(a.gp?' / 조부모 '+a.gp.join(' × '):''),sp.morphs[i]?i:0);
  }
  breedHint('다음 세대는 엄마의 라인, 없으면 아빠의 라인을 잇긔');
  $('lineSave').onclick=()=>{
    if(!S.pets.includes(p))return closeModal();
    p.line=$('lineName').value.trim().replace(/[<>&]/g,'');save();openInfo(p.sp,p);
  };
}
function openBreeder(tab=0){
  if(settleStall())renderAll();
  const b=breederBook(),lv=breederLevel(),fame=breederFame(),next=[10,40,100][lv];
  modal('<section class="stall"><h2><i class="ic ic-trophy"></i> '+['견습','동네','인증','마스터'][lv]+' 브리더</h2>'+
    '<div class="sub">명성 '+fame+(next?' / '+next:' · 전설종 입고')+'　분양 '+b.sold+' · 첫 부화 '+b.discoveries+' · 입상 '+b.awards+'</div>'+
    '<div class="stallBar"><i style="width:'+Math.min(100,100*fame/(next||100))+'%"></i></div>'+
    '<div class="stallTabs">'+['판매대','시세','박람회','내역'].map((name,i)=>'<button class="'+(tab===i?'hi':'')+'">'+name+'</button>').join('')+'</div>'+
    '<div id="breedRows"></div><button id="mClose">닫기</button></section>');
  $('mbox').scrollTop=0;
  document.querySelector('.stallBar').insertAdjacentHTML('afterend','<div class="sub rankNext">'+(next?'다음 · '+rankInfo(lv+1):'최고 등급 · 판매가 +30%')+'</div>');
  document.querySelectorAll('.stallTabs button').forEach((btn,i)=>btn.onclick=()=>openBreeder(i));
  if(tab===0){
    breedHint('손님은 현실 '+stallWait()+'분 뒤 오긔. 시세와 상태에 따라 실제 금액이 달라지긔');
    const stock=stallStock(),pending=new Map(b.offers.map(a=>[a.uid,a]));
    stock.sort((a,c)=>Number(pending.has(c.p.stallId))-Number(pending.has(a.p.stallId)));
    if(!stock.length)breedHint('집에서 부화한 새끼를 공개하거나 직접 번식한 건강한 개체에 분양 태그를 달아주긔');
    for(const item of stock){
      const {p,id,n}=item,sp=SPI[id],a=pending.get(p.stallId),q=quoteStall(item);
      const note=a?'현실 '+Math.ceil((a.due-Date.now())/60000)+'분 뒤':n?'새끼':p.name;
      breedRow(id,sp.morphs[p.morph].n+(p.sex==='F'?' ♀':p.sex==='M'?' ♂':''),sp.n+' · '+note+' · 예상 '+q.price+'코인'+(q.first?' · 첫 콤보 +30%':'')+(familyPremium(n||p)>1?' · 수상 혈통 +25%':''),p.morph,n?0:p.stage,a?'취소':'올리기',btn=>{
        if(b!==S.breeder)return closeModal();
        if(a)b.offers=b.offers.filter(o=>o!==a);
        else {
          if(!btn.dataset.confirm){btn.dataset.confirm=1;btn.textContent='분양 확정';return;}
          if(!stallStock().some(o=>o.p===p)||b.offers.some(o=>o.uid===p.stallId))return openBreeder();
          p.stallId=++b.serial;
          b.offers.push({uid:p.stallId,key:q.key,due:Date.now()+stallWait()*60000});
        }
        save();openBreeder();
      });
    }
    if(stock.length)breedHint('입양·직접 분양하거나 보호로 바꾸면 등록이 취소되긔');
  }else if(tab===1){
    breedHint('현실 월요일 0시에 갱신되긔 · 같은 모프를 분양할 때마다 이번 주 시세가 8%p 내려가긔');
    const list=new Map();
    const owned=new Set(S.pets.map(p=>breedKey(p.sp,p)));
    for(const n of S.nursery)if(!n.unopened)for(const baby of n.babies||[])owned.add(breedKey(n.sp,baby));
    for(const id of new Set([...S.pets.map(p=>p.sp),...S.nursery.map(n=>n.sp),...Object.keys(S.dex).filter(k=>S.dex[k])])){
      SPI[id]?.morphs.forEach((m,i)=>{
        const key=id+':'+m.n;
        if((m.lim||m.limKey||m.n.includes('한정'))&&!owned.has(key))return;
        list.set(key,{id,i,name:m.n,rate:weeklyRate(key)});
      });
    }
    if(!list.size)breedHint('첫 생물을 입양하면 시세가 열리긔');
    const rows=[...list.values()].sort((x,y)=>y.rate-x.rate);
    let cursor=0;
    function more(){
      for(const {id,i,name,rate} of rows.slice(cursor,cursor+12)){
        breedRow(id,name+' · '+rate+'%',SPI[id].n+' · '+(rate>=110?'인기':rate<=90?'공급 과잉':'보통'),i);
      }
      cursor+=12;
      if(cursor<rows.length){
        const btn=document.createElement('button');btn.textContent='더 보기';btn.onclick=()=>{btn.remove();more();};$('breedRows').append(btn);
      }
    }
    more();
  }else if(tab===2){
    renderExpoTab(b);
  }else{
    breedHint('분양 +2 · 첫 모프 부화와 자격증 각각 +3 · 입상 +5~15');
    breedHint('승급마다 판매가가 10%씩 오르긔');
    for(const [i,n] of [0,10,40,100].entries())breedHint((lv>=i?'◆ ':'◇ ')+rankInfo(i)+' / 명성 '+n);
    if(!b.sales.length)breedHint('첫 손님을 기다리고 있긔');
    for(const x of b.sales){
      const i=SPI[x.id].morphs.findIndex(m=>m.n===x.name);
      breedRow(x.id,x.name+' · +'+x.price+'코인',SPI[x.id].n+' · 현실 '+x.day,Math.max(0,i));
    }
  }
}
$('stallGo').onclick=()=>openBreeder();
setInterval(()=>{
  if(document.hidden||!S.breeder?.offers.length||CL?.choice)return;
  if(!$('modal').hidden&&!document.querySelector('.stall'))return;
  const paid=settleStall();
  if(paid){
    renderAll();toast('분양했긔 · +'+paid+'코인');
    if(document.querySelector('.stall'))openBreeder(3);
  }
},30000);
resumeLife(S.saved);
renderAll();
refreshIncidents();

function stallWait(){return breederLevel()>=1?45:60;}
function rankInfo(i){
  return ['견습 · 판매대 이용','동네 · 현실 45분 만에 분양','인증 · 모든 희귀종 입고','마스터 · 전설종 입고'][i];
}
function promoteBreeder(prior){
  const now=breederLevel();
  if(now<=prior)return;
  const banner=document.createElement('button');
  banner.id='rankUp';banner.setAttribute('role','status');
  banner.innerHTML='<span>✦　브리더 승급　✦</span><b>'+rankInfo(now)+'</b><small>판매가 +'+now*10+'% · 눌러서 닫기</small>';
  addLog('브리더 승급! '+rankInfo(now));
  $('rankUp')?.remove();document.body.append(banner);
  banner.onclick=()=>banner.remove();
  if(!S.quickFX)banner.animate([{transform:'translate(-50%,-20px)',opacity:0},{transform:'translate(-50%,3px)',opacity:1},{transform:'translate(-50%,0)',opacity:1}],{duration:450,easing:'steps(8)'});
  setTimeout(()=>banner.remove(),S.quickFX?1100:3600);
}
function expoTitle(title){
  const h=document.createElement('h3');h.textContent=title;$('breedRows').append(h);
}
function renderExpoTab(b){
  const d=gameCal().d,open=expoToday()&&b.expoDay!==dayOf();
  const pets=S.pets.filter(expoPet);
  expoTitle('파충류 박람회 · '+(open?'접수 중':expoToday()?'심사 완료':'준비 중'));
  const wait=(6-d+14)%14||14;
  breedHint('게임 계절마다 6일·20일 개최 · 현재 '+d+'일');
  if(!open)breedHint('다음 박람회까지 게임 '+wait+'일 남았긔');
  else breedHint('이번 대회에 한 마리만 출품할 수 있긔');
  const result=b.result;
  if(result&&b.expoDay===dayOf()){
    breedRow(result.id,result.award+' · '+result.name+' · 명성 +'+result.points,'완성도 '+result.finish+' + 상태 '+result.condition+' + 희귀도 '+result.rarity+' = '+result.score+'점',expoMorph(result));
  }
  const rules=document.createElement('details');
  rules.className='expoRules';
  rules.innerHTML='<summary>심사 기준　30 + 40 + 30점</summary>'+
    '<p>모프 완성도 30점 · 성장 단계와 유전 형질을 보긔. 다인자 기록이 없으면 성장 단계로 평가하긔.</p>'+
    '<p>상태 40점 · 건강 20, 기분 10, 포만 10</p><p>희귀도 30점 · 종의 희귀도와 모프 가치를 합산하긔.</p>'+
    '<p>금상 85점 · 명성 +15<br>은상 70점 · 명성 +10<br>동상 55점 · 명성 +5</p><p>입상 후 태어나는 새끼의 분양가가 25% 오르긔.</p>';
  $('breedRows').append(rules);
  const archive=document.createElement('details');archive.id='expoHistory';archive.className='expoRules';
  const summary=document.createElement('summary');summary.textContent='지난 수상 기록 · 누적 '+b.awards+'회';archive.append(summary);
  $('breedRows').append(archive);
  if(!b.honors.length){
    const msg=document.createElement('p');msg.textContent='첫 수상 기록을 기다리고 있긔';archive.append(msg);
  }
  for(const r of b.honors){
    const line=document.createElement('p');
    line.textContent=(r.day?'게임 '+r.day+'일차':'이전 대회')+' · '+r.award+' · '+r.name+' / '+(r.morphName||SPI[r.id].n)+' · '+r.score+'점';
    archive.append(line);
  }
  if(b.awards>b.honors.length)archive.append('저장된 최근 기록 '+b.honors.length+'건만 보여주긔');
  expoTitle('출품 후보 · '+pets.length+'마리');
  if(!pets.length)breedHint('건강한 도마뱀·거북·뱀을 데려오시긔. 아프거나 호텔에 있으면 쉬게 해주긔');
  let cursor=0;
  function more(){
    for(const p of pets.slice(cursor,cursor+8)){
      const sp=SPI[p.sp],r=expoScore(p);
      breedRow(p.sp,p.name,sp.morphs[p.morph].n+' · 예상 '+r.score+'점',p.morph,p.stage,open?'출품':null,()=>enterExpo(p));
    }
    cursor+=8;
    if(cursor<pets.length){
      const btn=document.createElement('button');btn.textContent='후보 더 보기';btn.onclick=()=>{btn.remove();more();};$('breedRows').append(btn);
    }
  }
  more();
}
function expoMorph(r){return Math.max(0,SPI[r.id].morphs.findIndex(m=>m.n===r.morphName));}
