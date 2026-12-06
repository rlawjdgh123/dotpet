function koreanDate(time){return new Date(time+9*3600000).toISOString().slice(0,10);}
function eggDeadline(sp,inc){
  const days=sp.g==='snake'||sp.g==='turt'?3:sp.g==='liz'||sp.g==='arth'?2:1;
  return Date.now()+Math.round(days*86400000*(inc ? .75 : 1)*(roomHas('incub') ? .9 : 1));
}
function nextClutch(){
  let first=null;
  for (const n of S.nursery||[]){
    if(n.unopened) return n;
    if(!n.ready && n.dueAt && (!first || n.dueAt<first.dueAt)) first=n;
  }
  return first;
}
function hatchLabel(n){
  if(n.unopened || n.dueAt<=Date.now()) return n.kind==='live'?'새끼 만나기':'부화 준비 완료';
  const date=koreanDate(n.dueAt), clock=new Date(n.dueAt+9*3600000).toISOString().slice(11,16);
  const when=date===realDay()?(Number(clock.slice(0,2))>=18?'오늘 밤':'오늘'):date===koreanDate(Date.now()+86400000)?'내일':date.slice(5);
  return '현실 '+when+' 깨는 알 · '+clock;
}
function visitNest(n){
  closeModal(); setZone('viv');show('vHome');$('hsNest').click();
  renderNursery();$('nurseryPanel').scrollIntoView({block:'center'});
  if (n?.unopened && S.nursery.includes(n)) openClutch(n);
}
function resumeLife(saved){
  if (!S.started && !S.pets.length && !S.nursery.length && !S.aq?.tanks?.length) return;
  const state=S;
  const waiting=new Set(S.nursery.filter(n=>!n.ready));
  const minutes=Math.max(0,(Date.now()-(saved||Date.now()))/60000);
  const elapsed=minutes*(S.speed||1);
  const hours=Math.min(12,elapsed);
  const count=()=>({
    coins:S.coins, pets:S.pets.length, sheds:S.pets.reduce((a,p)=>a+(p.sheds||0),0),
    farm:Object.values(S.farm||{}).reduce((a,f)=>a+f.pop,0),
    colony:S.pets.reduce((a,p)=>a+(p.colony||0),0), help:S.helper?.n||0
  });
  const sales=settleStall();
  const before=count(), original=new Set(S.nursery);
  if(hours>=1){advance(hours);addLog('자리 비운 사이 게임 '+Math.floor(hours)+'시간이 지났긔');}
  const hatched=nurseryTick(true);
  const rows=[];
  const rolled=rollIncidents();
  const after=count();
  const eggs=S.nursery.filter(n=>n.unopened);
  const laid=S.nursery.filter(n=>!original.has(n) && !n.ready);
  for(const n of eggs)rows.push([SPI[n.sp].n+' · '+(n.kind==='live'?'젖 떼기':'부화'),'만나기',()=>visitNest(n),n.sp]);
  for(const n of waiting) if(n.ready && !n.babies?.length && n.hatchDay===realDay()) rows.push([SPI[n.sp].n+' · 부화 실패','확인',()=>visitNest(n),n.sp]);
  if(laid.length) rows.push(['새로 낳은 알·새끼 '+laid.length+'건','보관함',()=>visitNest(laid[0])]);
  if(after.sheds>before.sheds)rows.push(['깨끗하게 탈피했긔 · '+(after.sheds-before.sheds)+'회']);
  if(tripState()==='back')rows.push([S.trip.pet.name+' 귀가','맞이하기',openTripBack]);
  if(trapState()==='ready')rows.push(['채집 덫에 기척이 있긔','수확',openTrap]);
  if(sales)rows.push(['판매대 매출 +'+sales+'코인','내역',()=>openBreeder(3)]);
  if(S.encounters?.pending.length)rows.push(['사육장 소식 · '+S.encounters.pending.length+'건','확인',showIncidents]);
  if(hours<1 && !hatched && !rows.length)return;
  if(after.pets<before.pets)rows.push(['무지개다리를 건넌 친구가 있긔']);
  for(const [key,label] of Object.entries({coins:'코인',farm:'먹이 농장',colony:'등각류',help:'도우미 돌봄'})){
    const diff=Math.round(after[key]-before[key]);
    if(diff)rows.push([label+' '+(diff>0?'+':'')+diff]);
  }
  const backupDays=Math.floor((Date.now()-(S.bak||S.bak0||Date.now()))/86400000);
  if(S.pets.length>=3 && backupDays>=3)rows.push(['백업 후 현실 '+backupDays+'일','설정',()=>show('vSet')]);
  if(!rows.length)rows.push(['다들 편히 쉬고 있었긔']);
  if(hours>=1 || hatched || rolled){
    S.saved=Date.now();
    try {localStorage.setItem(KEY,serializeSave(S));} catch {}
  }
  function display(){
    if(state!==S || CL?.choice) return;
    if(!$('modal').hidden){setTimeout(display,600);return;}
    modal('<h2>자리 비운 사이</h2><div id="awayTime"><b>현실 '+realDuration(minutes)+' 만에 돌아왔긔</b><span>게임 '+(hours<1?'1시간 미만':Math.floor(hours)+'시간')+' 진행'+(elapsed>12?' · 돌봄 상한 적용':'')+'</span></div><div id="returnRows"></div><p class="sub" id="returnTodo"></p><div class="bt"><button id="mCare">전체 관리</button><button id="mClose">닫기</button></div>');
    rows.forEach(([label,action,fn,id])=>{
      const row=document.createElement('div');row.className='ib life-row';
      if(id){
        const cv=document.createElement('canvas');row.append(cv);
        drawThumb(cv,id,false);
      }
      const text=document.createElement('b');text.textContent=label;row.append(text);
      if(fn){const b=document.createElement('button');b.className='hi';b.textContent=action;b.onclick=()=>{closeModal();fn();};row.append(b);}
      $('returnRows').append(row);
    });
    const hungry=S.pets.filter(p=>p.food<30).length,sick=S.pets.filter(p=>p.sick).length;
    $('returnTodo').textContent=hungry||sick?'할 일 · 배고픈 친구 '+hungry+' · 아픈 친구 '+sick:'지금은 밀린 돌봄이 없긔';
    $('mCare').onclick=()=>{closeModal();careAll();};
  }
  setTimeout(display,300);
}
let awaySince=0;
document.addEventListener('visibilitychange',()=>{
  if(document.hidden) awaySince=Date.now();
  else if(awaySince){const from=Math.max(awaySince,S.saved||0);awaySince=0;resumeLife(from);renderAll();}
});
setInterval(()=>{
  if(!document.hidden && S.nursery.length && nurseryTick(true)){save();renderQuests();}
},15000);

function realDuration(minutes){
  const t=Math.floor(minutes);
  if(!t)return '1분 미만';
  return [t>=1440?Math.floor(t/1440)+'일':'',t%1440>=60?Math.floor(t%1440/60)+'시간':'',t%60?t%60+'분':''].filter(Boolean).join(' ');
}
