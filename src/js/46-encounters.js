/* 게임 하루의 오전·오후에 한 번씩만 추첨한다. 재접속으로 같은 회차를 다시 뽑지 않는다. */
function encounterBook(){
  return S.encounters ||= {slots:[],pending:[],skins:[]};
}
function isMissing(p){
  return !!p && S.encounters?.pending?.some(e=>e.kind==='escape' && e.pid===p.id);
}
function incidentName(e){
  return {lay:'몰래 낳은 알',escape:'방에 숨은 친구',skin:'통 탈피 껍질',order:'손님의 특별 의뢰',health:'평소와 다른 행동'}[e.kind];
}
function incidentChoices(p){
  if(!p || boarded(p) || isMissing(p) || SPI[p.sp].colony || p.cohab)return [];
  const sp=SPI[p.sp], list=[];
  if(p.gravid && p.gravid.t<=8 && sp.g!=='rod' && sp.id!=='bts')list.push('lay');
  if(!sp.aq && !p.gravid && !p.sick && !p.molt && p.health>=75 && p.stage>=1)list.push('escape');
  if((p.sheds||0)>(p.skinAt||0) && sp.shed)list.push('skin');
  if(!p.sick && (p.health<75 || p.food<28 || p.clean<35))list.push('health');
  if(!p.gravid && !p.molt && p.stage>=1)list.push('order');
  return list;
}
function startIncident(p,kind){
  const book=encounterBook();
  if(!S.pets.includes(p) || !incidentChoices(p).includes(kind) || book.pending.some(e=>e.kind===kind || e.pid===p.id))return false;
  const e={kind,pid:p.id,sp:p.sp,day:realDay(),name:p.name};
  if(kind==='lay')lay(p);
  if(kind==='escape'){
    e.x=24+Math.floor(rnd()*(RW-48));e.y=RH-12-Math.floor(rnd()*18);
  }
  if(kind==='order'){
    e.morph=SPI[p.sp].morphs[p.morph].n;
    e.price=Math.ceil(givePrice(p)*1.8);
    e.until=gNow()+86400000;   // 게임 하루
  }
  if(kind==='skin')p.skinAt=p.sheds;
  book.pending.push(e);
  addLog(incidentName(e)+' · '+p.name);
  return true;
}
function rollIncidents(){
  if(!S.started || !S.pets.length){refreshIncidents();return false;}
  const book=encounterBook(), day=realDay();
  book.pending=book.pending.filter(e=>e.kind==='order'?e.until>gNow():e.kind!=='escape'||S.pets.some(p=>p.id===e.pid));
  if(book.day>day){refreshIncidents();return false;}
  if(book.day!==day){book.day=day;book.slots=[];}
  const slot=S.gh%24<12?0:1;
  if(book.slots.includes(slot)){refreshIncidents();return false;}
  book.slots.push(slot);
  if(book.pending.length<3 && rnd()<.45 && S.gh>=24){
    const choices=[];
    for(const p of S.pets){
      if(book.pending.some(e=>e.pid===p.id))continue;
      for(const kind of incidentChoices(p))if(!book.pending.some(e=>e.kind===kind))choices.push([p,kind]);
    }
    if(choices.length)startIncident(...pick(choices));
  }
  refreshIncidents();
  return true;
}
function refreshIncidents(){
  const box=$('lifeMail'), list=S.encounters?.pending||[];
  box.hidden=!list.length;
  box.textContent=list.length?'✦ '+incidentName(list[0])+' · '+list.length+'건 ›':'';
  if(typeof refreshHomeNote==='function')refreshHomeNote();
}
function finishIncident(e){
  const book=encounterBook();
  book.pending=book.pending.filter(x=>x!==e);
  save();closeModal();renderAll();refreshIncidents();
}
function fulfillGuest(e,p){
  if(!encounterBook().pending.includes(e) || gNow()>=e.until || !S.pets.includes(p) ||
    !canSell(p) || p.sp!==e.sp || p.gravid || p.cohab || boarded(p) || SPI[p.sp].morphs[p.morph].n!==e.morph)return false;
  const enc=encOf(p);
  if(enc?.pid===p.id)encFree(enc);
  recordSupply(p.sp,p);
  S.pets.splice(S.pets.indexOf(p),1);
  S.cur=Math.max(0,Math.min(S.cur,S.pets.length-1));
  mktSell(p.sp,2);addCoins(e.price,'pet_sale');resetActor();finishIncident(e);return true;
}
function showIncidents(){
  const book=encounterBook();
  modal('<h2>사육장 소식</h2><div id="incidentList"></div><button id="mClose">닫기</button>');
  if(!book.pending.length)$('incidentList').textContent='아직 새 소식이 없긔';
  for(const e of book.pending){
    const row=document.createElement('div'),p=S.pets.find(x=>x.id===e.pid);
    row.className='ib';row.innerHTML='<div class="life-row"><canvas></canvas><b></b></div><p class="sub"></p><div class="bt"></div>';
    $('incidentList').append(row);
    row.querySelector('b').textContent=incidentName(e)+' · '+e.name;
    drawThumb(row.querySelector('canvas'),e.sp,false,p?.morph||0,p?.stage??2);
    const info=row.querySelector('p');
    const button=(label,fn)=>{
      const b=document.createElement('button');b.textContent=label;b.onclick=fn;row.lastChild.append(b);
    };
    if(e.kind==='escape'){
      info.textContent='내 방 바닥에서 반짝이는 친구를 찾아 톡 눌러주시긔';
      button('찾으러 가긔',()=>{closeModal();show('vRoom');$('roomCv').scrollIntoView({block:'center'});});
      continue;
    }
    if(e.kind==='order'){
      info.textContent=SPI[e.sp].n+' · '+e.morph+' · '+e.price+'코인 · '+(e.until>gNow()?gLeft(e.until-gNow())+' 남음':'기한이 끝났긔');
      const match=S.pets.find(q=>q.sp===e.sp && canSell(q) && !q.gravid && !q.cohab && !boarded(q) && SPI[q.sp].morphs[q.morph].n===e.morph);
      if(match && e.until>gNow())button(match.name+' 보내기',()=>{
        modal('<h2>손님에게 분양</h2><p id="confirmGuest"></p><button id="yesGuest">분양 확정</button><button id="mClose">취소</button>');
        $('confirmGuest').textContent=match.name+' · '+e.price+'코인 · 보내면 돌아오지 않긔';
        $('yesGuest').onclick=()=>{if(!fulfillGuest(e,match))toast('기한과 분양 상태를 확인해주시긔');};
      });
      else if(e.until>gNow())info.textContent+=' · 분양 대기인 개체가 필요하긔';
    }
    if(e.kind==='lay')button('보관함',()=>{finishIncident(e);visitNest(null);});
    if(e.kind==='health' && p){
      info.textContent=p.food<28?'밥을 잘 못 먹었긔':p.clean<35?'청소가 필요하긔':'컨디션이 떨어졌긔';
      button('살펴보기',()=>{S.cur=S.pets.indexOf(p);finishIncident(e);resetActor();setZone('viv');show('vHome');});
    }
    if(e.kind==='skin')button('수첩에 보관',()=>{
      if(!book.pending.includes(e))return;
      book.skins.push({sp:e.sp,name:e.name,day:e.day});finishIncident(e);$('skinBook').click();
    });
    button(e.kind==='order'?'거절':'확인했긔',()=>finishIncident(e));
  }
}
function drawLostPet(g){
  const e=S.encounters?.pending.find(a=>a.kind==='escape');
  if(!e)return;
  const p=S.pets.find(q=>q.id===e.pid);if(!p)return;
  thumbSprite(p.sp,p.morph,p.stage).draw(g,e.x-42,e.y-46,false);
  g.fillStyle='#ffdd6e';const y=e.y-23-(frame%8<4?2:0);
  g.fillRect(e.x-2,y,5,1);g.fillRect(e.x,y-2,1,5);
}
function findLostPet(x,y){
  const e=S.encounters?.pending.find(a=>a.kind==='escape');
  if(!e || Math.abs(x-e.x)>23 || Math.abs(y-e.y+10)>20)return false;
  finishIncident(e);drawRoom();toast(e.name+' 찾았긔! 사육장에 돌아갔긔');return true;
}
$('lifeMail').onclick=showIncidents;
$('skinBook').onclick=()=>{
  const skins=encounterBook().skins;
  modal('<h2>탈피 수첩 · '+skins.length+'</h2><div id="skins"></div><button id="mClose">닫기</button>');
  if(!skins.length)$('skins').textContent='통으로 벗은 허물을 발견하면 여기 모을 수 있긔';
  for(const entry of skins.slice().reverse()){
    const row=document.createElement('div');row.className='ib life-row';
    row.innerHTML='<canvas></canvas><b></b>';$('skins').append(row);
    drawThumb(row.firstChild,entry.sp,false);row.lastChild.textContent=entry.name+' · '+dayTxt(entry.day);
  }
};
setInterval(()=>{if(!document.hidden && rollIncidents())save();},60000);

function dayTxt(k){ return /^D\d+$/.test(k || '') ? '게임 ' + (+k.slice(1)) + '일차' : (k || ''); }   // 날짜 키 → 보기 좋은 글자
