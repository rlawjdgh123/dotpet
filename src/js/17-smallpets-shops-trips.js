/* ================= 소동물 고유 시스템 =================
   건초·비타민C·이갈이·모래목욕·사회성·교감 단계·나이 듦 */
const ROD = {
  chin:{hay:1, sand:1, chew:1, social:'pair', life:15, tip:'건초가 주식이고, 털이 촘촘해서 물 대신 모래로 목욕하긔'},
  guinea:{hay:1, vitc:1, chew:1, social:'group', life:6, tip:'몸에서 비타민C를 못 만들어서 따로 챙겨야 하긔. 무리 생활을 좋아하긔'},
  glider:{social:'pair', life:12, tip:'밤에 활동하는 무리 동물이라 혼자 두면 많이 외로워하긔'},
  syrian:{chew:1, social:'solo', life:2.5, tip:'영역 동물이라 꼭 혼자 키워야 하긔. 합사하면 크게 싸우긔'},
  dwarf:{chew:1, social:'pair', life:2, tip:'앞니가 평생 자라서 갉을 거리가 필요하긔'},
  robo:{chew:1, social:'group', life:3, tip:'제일 작고 빠른 햄스터라 손 타는 데 오래 걸리긔'},
  gerbil:{chew:1, sand:1, social:'pair', life:3, tip:'사막 동물이라 모래목욕을 좋아하고 짝이 있으면 안정되긔'},
  mouse:{chew:1, social:'group', life:2, tip:'수컷끼리는 싸우지만 암컷 무리는 사이좋게 지내긔'},
  degu:{hay:1, sand:1, chew:1, social:'group', life:7, tip:'당분을 먹으면 당뇨가 오기 쉽고, 무리 생활을 하긔'},
  hedge:{social:'solo', life:5, tip:'혼자 사는 동물이라 합사하면 스트레스를 받긔'},
};
const RSUP = {chew:{n:'갉기 나무', pack:[10, 20], d:'앞니가 너무 길어지지 않게 갉아서 닳게 하긔'}, sand:{n:'목욕 모래', pack:[10, 18], d:'친칠라·데구·저빌의 털을 보송하게 지켜 주긔'}, vitc:{n:'비타민C 츄', pack:[20, 22], d:'기니피그는 비타민C를 꼭 따로 먹어야 하긔'}};
const TAME = ['냄새 맡게 하기', '손 위 간식 주기', '손에 태우기', '방 산책 시키기'];
function rodAgeY(p){ return Math.max(0, (dayOf() - (p.bornDay || dayOf())) / 112 + (p.stage === 2 ? .3 : p.stage === 1 ? .1 : 0)); }
function rodInit(p){ if (p.teeth == null) p.teeth = 30; if (p.fur == null) p.fur = 80; if (p.vitc == null) p.vitc = 70; if (p.tame == null) p.tame = 0; }
function rodMates(p){ const e = encOf(p); return e ? S.pets.filter(m => m !== p && encOf(m) === e).length : 0; }
function rodHour(p){ const R = ROD[p.sp]; if (!R) return; rodInit(p);
  if (R.chew) p.teeth = Math.min(100, p.teeth + (R.hay && S.gh - (p.hayT || -99) > 24 ? .14 : .07));
  if (R.sand) p.fur = Math.max(0, p.fur - .09);
  if (R.vitc) p.vitc = Math.max(0, p.vitc - .12);
  if (p.teeth > 85){ p.health = clamp(p.health - .6); if (rnd() < .02) say('앞니가 너무 길어서 먹기 힘들어하긔. 갉기 나무를 넣거나 병원에서 다듬어야 하긔', p); }
  if (R.sand && p.fur < 25){ p.mood = clamp(p.mood - .5); if (rnd() < .02) say('털이 눅눅하고 뭉쳤긔. 모래목욕이 필요하긔', p); }
  if (R.vitc && p.vitc < 20){ p.health = clamp(p.health - .5); if (rnd() < .02) say('비타민C가 부족하긔. 이대로면 괴혈병이 오긔', p); }
  const m = rodMates(p);
  if (R.social === 'solo' && m){ p.mood = clamp(p.mood - .8); p.health = clamp(p.health - .2); if (rnd() < .02) say('합사한 친구랑 싸웠긔! 혼자 살아야 하는 동물이긔', p); }
  if (R.social !== 'solo' && !m){ p.mood = clamp(p.mood - .25); if (rnd() < .01) say('혼자라 외로워하긔. 같은 종 친구를 합사해 주면 좋아하긔', p); }
  const age = rodAgeY(p);
  if (age > R.life * .75){ if (!p.senior){ p.senior = 1; diaryAdd(p, '노년기에 들어섰긔. 따뜻하게, 부드러운 먹이로 천천히 돌봐 주시긔'); say('요즘 잠이 많아졌긔. 노년기에 들어섰긔', p); } p.health = clamp(p.health - (p.temp < prefT(p) - 2 ? .3 : .05)); }
  if (age > R.life && Math.floor(S.gh) % 24 === 6 && rnd() < .12 && !p.sick){ diaryAdd(p, '천수를 누리고 편안하게 잠들었긔'); S.memorial = S.memorial || []; addLog(`${p.name}이(가) ${age.toFixed(1)}살, 천수를 누리고 편안하게 잠들었긔. 고마웠긔`); rainbow(p); }
}
function rodAte(p, k){ if (k === 'hay'){ p.hayT = S.gh; rodInit(p); p.teeth = Math.max(0, p.teeth - 6); } }
function rodAct(kind, p){ const sp = SPI[p.sp], R = ROD[p.sp]; rodInit(p);
  if (kind === 'chew'){ if ((S.inv.chew || 0) < 1){ say('갉기 나무가 없긔. 샵 → 먹이에서 사오시긔', p); return; } S.inv.chew--; p.teeth = Math.max(0, p.teeth - 30); p.mood = clamp(p.mood + 6); say(pick(['사각사각 열심히 갉긔', '앞니로 나무를 쓱싹쓱싹 다듬긔', '갉기 나무가 마음에 드나 보긔']), p); }
  else if (kind === 'sand'){ if ((S.inv.sand || 0) < 1){ say('목욕 모래가 없긔. 샵 → 먹이에서 사오시긔', p); return; } S.inv.sand--; p.fur = 100; p.mood = clamp(p.mood + 10); say(pick(['모래 위에서 데굴데굴 구르긔! 털이 보송보송해졌긔', '뒹굴뒹굴 모래목욕 중이긔', '모래 먼지가 폴폴! 신났긔']), p); }
  else if (kind === 'vitc'){ if ((S.inv.vitc || 0) < 1){ say('비타민C 츄가 없긔. 샵 → 먹이에서 사오시긔', p); return; } if (p.vitc > 90){ say('오늘은 충분히 먹었긔', p); return; } S.inv.vitc--; p.vitc = Math.min(100, p.vitc + 45); say('비타민C 츄를 오물오물 먹긔. 뀨잇!', p); }
  else if (kind === 'tame'){ if (p.tameDay === dayOf()){ say('오늘 교감은 충분하긔. 하루에 한 단계씩 천천히 가야 하긔', p); return; }
    const need = [3, 4, 5, 6][Math.min(3, p.tame)], st = TAME[Math.min(3, p.tame)]; p.tameDay = dayOf(); p.tameN = (p.tameN || 0) + 1; bondAdd(p, 2);
    if (p.tameN >= need && p.tame < 4){ p.tame++; p.tameN = 0; if (p.tame >= 4) bump('tame4'); diaryAdd(p, `교감 ${p.tame}단계 · ${st} 성공!`); say(p.tame >= 4 ? '이제 방에 내려놔도 졸졸 따라다니긔! 내 방에서 가끔 산책하는 모습을 볼 수 있긔' : `「${st}」에 익숙해졌긔! 다음은 「${TAME[p.tame]}」이긔`, p); }
    else say(`「${st}」 연습 중 (${p.tameN}/${need}) · ${['코를 킁킁, 손 냄새를 맡았긔', '손바닥 간식을 잽싸게 물고 갔긔', '손 위에 올라왔다가 바로 내려갔긔', '방바닥을 조심조심 탐험하긔'][Math.min(3, p.tame)]}`, p); }
  save(); renderAll(); }
function rodEnv(p){ const R = ROD[p.sp]; if (!R) return ''; rodInit(p); const age = rodAgeY(p), m = rodMates(p);
  const row = (l, v, cls, r) => `<div class="ev"><div class="l">${l}</div><div class="v ${cls}">${v}</div><div class="r">${r}</div></div>`;
  let h = '';
  h += row('나이', `${age.toFixed(1)}살 / 수명 약 ${R.life}살`, p.senior ? 'wn' : '', p.senior ? '노년기 · 따뜻하게, 부드러운 먹이로' : R.tip);
  if (R.chew) h += row('앞니', p.teeth > 85 ? '너무 길긔!' : p.teeth > 60 ? '조금 길긔' : '적당하긔', p.teeth > 85 ? 'bd' : p.teeth > 60 ? 'wn' : '', R.hay ? '건초를 매일 먹이고 갉기 나무를 넣어 주시긔' : '갉기 나무를 넣어 주시긔');
  if (R.sand) h += row('털', p.fur < 25 ? '눅눅하긔' : p.fur < 60 ? '조금 뭉쳤긔' : '보송보송', p.fur < 25 ? 'bd' : p.fur < 60 ? 'wn' : '', '이틀에 한 번쯤 모래목욕');
  if (R.vitc) h += row('비타민C', p.vitc < 20 ? '부족!' : p.vitc < 50 ? '조금 부족' : '충분', p.vitc < 20 ? 'bd' : p.vitc < 50 ? 'wn' : '', '하루 한 번 비타민C 츄');
  h += row('사회성', R.social === 'solo' ? (m ? '합사 중 · 싸우긔!' : '혼자가 편하긔') : (m ? `친구 ${m}마리와 지내긔` : '혼자라 외롭긔'), (R.social === 'solo') === !!m ? 'bd' : '', R.social === 'solo' ? '혼자 키우는 종' : '같은 종 합사 추천');
  h += row('교감', `${Math.min(4, p.tame)}/4 단계`, '', p.tame >= 4 ? '방 산책 가능!' : `다음: ${TAME[Math.min(3, p.tame)]}`);
  return h; }

['chin', 'guinea', 'degu'].forEach(id => { const d = SPI[id].diet; d.hay = 1; if (d.seed) d.seed = Math.min(d.seed, .6); });
function projectGoal(key,route){
  if(key.startsWith('aq'))return route?'수조 관찰 도감 한 장 기록':'수조 관상 사진 한 장 촬영';
  if(key==='pet2')return route?'곤충 전문 훈련 한 번 완료':'곤충 배틀 한 판 마치기';
  if(key==='work')return route?'알바를 한 번 끝내기':'사육 이벤트 사진 한 장 촬영';
  return route?'이 샵의 호텔 전문 케어 한 회 받기':'사육 이벤트 사진 한 장 촬영';
}
function projectProgress(action,detail){
  for(const [key,rel] of Object.entries(S.shopRelations||{})){
    const p=rel.project;if(!p || p.phase!==1 || p.evidence)continue;
    const expected=key.startsWith('aq')?['aquaPhoto','sighting']:key==='pet2'?['battle','drill']:key==='work'?['photo','job']:['photo','hotel'];
    if(action===expected[p.route] && (action!=='hotel'||detail===key)){
      const shot=action==='photo'?S.album?.[0]:action==='aquaPhoto'||action==='sighting'?aqInit().photos?.[0]:null;
      p.evidence={day:dayOf(),shot:shot?.id,caption:shot?.title||shot?.cap};addLog(SHOP_PROJECTS[key][0]+' · 준비 기록 도착');
    }
  }
}
function storePicture(key){
  const i=SHOP_SCENES.indexOf(key);
  return '<div class="store-art" aria-hidden="true" style="--sx:'+(i%2*100)+'%;--sy:'+(Math.floor(i/2)*50)+'%"></div>';
}
function shopTrustPanel(el,aq){
  const key=storeKey; if(key==='rival'){ vnCard(el,'rival'); return; }
  const script=SHOP_PROJECTS[key];
  const shop=key==='work'?{owner:'태오',line:'작업대 한쪽, 비워 뒀어요.'}:aq?AQUA_SHOPS[fishStore]:PET_SHOPS[petStore];
  const V=vnCard(el,key,shop.line), rel=V.rel, p=rel.project ||= {phase:0}, today=V.today, line=V.line, choices=V.choices;
  if(!V.st.in && !V.st.after) return;
  const button=(label,fn)=>V.button(label,fn);
  function finish(words){V.finish(words,10);}
  if(!p.phase){
    button(script[0]+' ›',()=>{choices.replaceChildren();line.textContent=script[1];[0,1].forEach(n=>button(script[2+n]+' · '+projectGoal(key,n),()=>{
      if(p.phase)return;p.phase=1;p.route=n;finish('그럼 '+script[2+n]+' 준비를 부탁할게요. 저는 자리를 마련할게요.');
    }));});
  }else if(p.phase===1){
    if(!p.evidence){line.textContent+=' ｜ 준비할 일 · '+projectGoal(key,p.route);}
    else button('준비 기록을 함께 펼친다',()=>{if(p.phase!==1)return;p.phase=2;p.openDay=today+1;finish('기록 잘 받았어요. 내일 문을 열게요. 첫 손님은 같이 맞아요.');});
  }else if(p.phase===2){
    line.textContent=today<p.openDay?rel.lastLine:script[4+p.route];
    if(today>=p.openDay)button('전시장 꾸미고 개장하기',()=>planExhibit(key,renderShop));
  }else if(p.phase===4){
    const guestIcons=['camera','glass','tool','map'];const start=(p.shows||0)+p.route+SHOP_SCENES.indexOf(key);
    line.textContent='오늘 다녀간 손님';const reviews=document.createElement('div');reviews.className='ex-guests';line.after(reviews);
    p.reviews.forEach((msg,n)=>{const k=(start+n)%4,entry=document.createElement('span');entry.innerHTML=activityIcon(guestIcons[k])+'<small>'+(p.stations.includes(k)?'♥':'·')+'</small>';entry.title=msg;reviews.append(entry);});
    for(const [label,perk] of [['후원금을 받아 평판 쌓기','rep'],['판매대를 열어 수익 나누기','coins']])button(label,()=>{
      if(p.phase!==4)return;p.phase=3;p.perk=perk;p.lastShow=today;p.shows=(p.shows||0)+1;
      if(perk==='rep'){S.rep||={xp:0};S.rep.xp+=7+4*p.score;}else addCoins(40+20*p.score,'exhibit');
      finish(script[4+p.route]+(perk==='rep'?' 공동 전시 평판 +'+(7+4*p.score):' 전시 수익 '+(40+20*p.score)+'코인'));renderTop();
    });
  }else{
    const due=p.lastShow+7;line.textContent=script[2+p.route]+' · '+p.shows+'회 개최. '+(today<due?'다음 기획 가능일 Day '+due:'새 기록으로 다음 전시를 준비할 수 있어요.');
    if(today>=due)[0,1].forEach(n=>button(script[2+n]+' 다시 기획',()=>{if(p.phase!==3)return;p.phase=1;p.route=n;delete p.stations;delete p.evidence;finish('이번 주 작품을 기다릴게요.');}));
  }
  if(p.history?.length)button('지난 전시 수첩',()=>modal('<h2>지난 전시</h2>'+p.history.map(o=>'<div class="ib"><b>Day '+o.day+' · '+script[2+o.route]+'</b><p>'+o.stations.map(i=>EXHIBITS[key][i]).join(' → ')+' · 손님 반응 '+o.score+'/3</p></div>').join('')+'<button id="mClose">닫기</button>'));
}
function specialStock(stock, list, index, key){
  const r = shopRelation(key);
  if (r.xp < 25) return stock;
  const rare = list.filter(x => x.rar >= 3 && !stock.includes(x) && !EXPEDITION_ONLY.has(x.id) && !(list === SP && speciesLocked(x)));
  return rare.length ? [...stock, rare[(stockSlot() + index) % rare.length]] : stock;
}
function renderShop(){
  lastShopSlot = stockSlot();
  renderZone();
  if (!storeFront()) return;
  if (shopSeg === 'hotel'){ $('shopHead').hidden=true; renderHotel(); return; }
  if (shopSeg === 'rival'){ $('shopHead').hidden = true; const fs = S.pets.filter(canFight); $('shopG').innerHTML = '<div class="panel" style="grid-column:1/-1"><h3>곤충 배틀</h3>' + (fs.length ? fs.map(p => '<button class="hi" data-ar="' + p.id + '" style="margin:3px"><canvas width="32" height="24" aria-hidden="true"></canvas>' + p.name.replace(/</g,'&lt;') + ' 출전</button>').join('') : '<p class="sub">출전할 수 있는 성충 곤충이 없긔</p>') + '</div>'; $('shopG').querySelectorAll('[data-ar]').forEach(b => { const pet=fs.find(p=>p.id===b.dataset.ar); drawThumb(b.querySelector('canvas'),pet.sp,false,pet.morph,pet.stage); b.onclick=()=>openArena(pet); }); return; }
  if (shopSeg === 'work'){

    $('shopHead').hidden = true;
    $('shopG').innerHTML = '<div class="panel" style="grid-column:1/-1"><h3>알바 장비</h3><div id="jobGearShop"></div></div>';
    renderJGear($('jobGearShop'));
    return;
  }
  if (storeKey.startsWith('aq')){ const el = $('shopG'); el.replaceChildren(); renderAqShop(el); return; }
  $('shopHead').hidden = shopSeg !== 'pet';
  const el = $('shopG'); el.innerHTML = '';
  if (shopSeg === 'gear'){
    const head = document.createElement('div'); head.className = 'panel'; head.style.gridColumn = '1/-1';
    head.innerHTML = `<h3><span>내 사육장</span><span class="sub">${S.encs.length}/${encCap()} · 빈 곳 ${S.encs.filter(encAvailable).length}</span></h3><div class="encl">${S.encs.map(e => { const p = S.pets.find(q => q.id === e.pid); return `<div class="enc${p ? '' : ' empty'}"><canvas width="48" height="36" data-ei="${e.id}"></canvas><div class="en"><b>${ENC[e.type].n}</b><span>${p ? p.name.replace(/</g, '&lt;') + ' · ' + SPI[p.sp].n : enclosureStatus(e).replace(/</g, '&lt;')}</span><span class="sub">${e.sub ? SUBS[e.sub].n : '바닥재 없음'} · 장비 ${Object.keys(EQUIP).filter(k => e.eq[k]).length}개</span></div>${p ? `<button data-go="${p.id}">보기</button>` : tripReserves(e) ? '' : `<span class="bt"><button data-setup="${e.id}">세팅</button><button data-store-empty="${e.id}">보관</button><button data-sell="${e.id}">팔기 +${Math.floor(ENC[e.type].price * .8)}</button></span>`}</div>`; }).join('') || '<div class="sub">아직 사육장이 없긔</div>'}</div>`;
    el.appendChild(head);
    head.querySelectorAll('canvas[data-ei]').forEach(cv => { const e = S.encs.find(x => x.id === cv.dataset.ei); drawEncIcon(cv, e.type, e); });
    head.querySelectorAll('[data-store-empty]').forEach(b=>b.onclick=()=>{if(storeEnclosure(S.encs.find(e=>e.id===b.dataset.storeEmpty))){save();renderShop();toast('사육장 보관함에 넣었긔.');}});
    head.querySelectorAll('[data-setup]').forEach(b => b.onclick = () => openEncSetup(S.encs.find(x => x.id === b.dataset.setup)));
    head.querySelectorAll('button[data-sell]').forEach(b => b.onclick = () => { const i = S.encs.findIndex(e => e.id === b.dataset.sell); if (i < 0 || !encAvailable(S.encs[i])) return; addCoins(Math.floor(ENC[S.encs[i].type].price * .8), 'refund'); storeBackscreen(S.encs[i]); S.encs.splice(i, 1); save(); renderShop(); renderTop(); });
    head.querySelectorAll('button[data-go]').forEach(b => b.onclick = () => { S.cur = S.pets.findIndex(q => q.id === b.dataset.go); show('vHome'); renderAll(); });
    const buy = document.createElement('div'); buy.className = 'panel'; buy.style.gridColumn = '1/-1';
    buy.innerHTML = `<h3><span>사육장 사기</span><span class="sub">바닥재·배경 별도</span></h3><div class="encbuy">${Object.entries(ENC).map(([k, E2]) => { const n = SP.filter(sp => encOK(sp, k)).length, own = S.encs.filter(e => e.type === k).length; return `<div class="eb"><canvas width="48" height="36" data-et="${k}"></canvas><div class="en"><b>${E2.n}</b><span class="sub">${uiChip(E2.dim)} ${uiChip(n+"종")}${own ? ` · 보유 ${own}` : ''}</span></div><button class="${S.coins >= E2.price && S.encs.length < 12 ? 'hi' : ''}" data-buy="${k}" ${S.coins < E2.price || S.encs.length >= 12 ? 'disabled' : ''}><i class="coin"></i> ${E2.price}</button></div>`; }).join('')}</div>`;
    el.appendChild(buy);
    buy.querySelectorAll('canvas[data-et]').forEach(cv => drawEncIcon(cv, cv.dataset.et));
    buy.querySelectorAll('button[data-buy]').forEach(b => b.onclick = () => { const k = b.dataset.buy, E2 = ENC[k]; if (S.coins < E2.price || S.encs.length >= encCap()) return; spendCoins(E2.price, 'enclosure'); S.encs.push({id:'e' + Date.now().toString(36), type:k, eq:{}, sub:null, decor:[], pid:null}); save(); renderShop(); renderTop(); addLog(`${E2.n}을(를) 샀긔`); });
    if (!S.inc.owned) el.appendChild(shopCard('인큐베이터', '도마뱀 알 부화율 40% → 92%. 레오·팻테일은 온도로 성별을 고를 수 있긔', '사기', INC_PRICE, () => { if (S.coins < INC_PRICE) return; spendCoins(INC_PRICE, 'incubator'); S.inc.owned = true; S.nursery.forEach(n => { if (n.need && !n.ready) n.inInc = true; }); save(); renderShop(); renderTop(); renderNursery(); addLog('인큐베이터를 샀긔'); }));
    return;
  }
  if (shopSeg === 'farm'){
    const head = document.createElement('div'); head.className = 'panel'; head.style.gridColumn = '1/-1';
    const own = Object.keys(FARM).filter(k => S.farm[k]);
    head.innerHTML = `<h3>먹이 농장 <span class="sub">사료 ${FARM_FEED}코인 · 청소 무료</span></h3><div class="sub" style="line-height:1.6">귀뚜라미·밀웜 같은 산 먹이를 직접 키워서 수확하긔. 밥이랑 청소만 챙기면 알아서 늘고, 꽉 차면 더 안 늘긔. 수확한 먹이는 창고로 들어가긔.</div>` +
      own.map(k => { const D = FARM[k], F = S.farm[k], n = Math.floor(F.pop), can = Math.floor(Math.max(0, n - 10) / D.per);
        return `<div class="ib"><div class="t"><b>${D.n}</b><span class="sub">${n} / ${D.cap}마리 · 창고 ${S.inv[k] || 0}회분</span></div>
          <canvas class="farmcv" data-farm="${k}" width="128" height="28" style="width:100%;image-rendering:pixelated;border-radius:8px;background:#3A2A1E"></canvas>
          <div class="d">개체수</div><div class="tbar"><i style="width:${n / D.cap * 100}%;background:var(--good,#6AD08A)"></i></div>
          <div class="d">사료 ${Math.round(F.food)}% · 청결 ${Math.round(F.clean)}%</div><div class="tbar"><i style="width:${F.food}%"></i></div><div class="tbar"><i style="width:${F.clean}%;background:#6AB8E8"></i></div>
          <div class="bt"><button data-ff="${k}" ${S.coins < FARM_FEED ? 'disabled' : ''}>사료 주기</button><button data-fc="${k}">청소</button><button class="hi" data-fh="${k}" data-n="5" ${can < 5 ? 'disabled' : ''}>5회분 수확</button><button data-fh="${k}" data-n="${can}" ${can < 1 ? 'disabled' : ''}>전부 수확(${can})</button></div></div>`; }).join('');
    el.appendChild(head);
    head.querySelectorAll('.farmcv').forEach(cv => drawFarm(cv, cv.dataset.farm));
    head.querySelectorAll('[data-ff]').forEach(b => b.onclick = () => { if (S.coins < FARM_FEED) return; spendCoins(FARM_FEED, 'farm'); S.farm[b.dataset.ff].food = 100; save(); renderShop(); renderTop(); });
    head.querySelectorAll('[data-fc]').forEach(b => b.onclick = () => { S.farm[b.dataset.fc].clean = 100; save(); renderShop(); });
    head.querySelectorAll('[data-fh]').forEach(b => b.onclick = () => { const k = b.dataset.fh, n = +b.dataset.n, F = S.farm[k]; if (n < 1 || F.pop - n * FARM[k].per < 10) return; F.pop -= n * FARM[k].per; S.inv[k] = (S.inv[k] || 0) + n; bump('harvest', n); addLog(`${FOODS[k].n} ${n}회분 수확했긔`); save(); renderShop(); });
    Object.entries(FARM).filter(([k]) => !S.farm[k]).forEach(([k, D]) => {
      el.appendChild(shopCard(D.n, `${D.d}. 처음 ${D.start}마리로 시작, 최대 ${D.cap}마리`, '들이기', D.price, () => { if (S.coins < D.price) return; spendCoins(D.price, 'shop'); S.farm[k] = {pop:D.start, food:100, clean:100}; addLog(`${D.n}을 들였긔`); save(); renderShop(); renderTop(); }));
    });
    return;
  }
  if (shopSeg === 'food'){
    const head = document.createElement('div'); head.className = 'panel'; head.style.gridColumn = '1/-1';
    head.innerHTML = foodShelf('먹이 창고',{...FOODS,calc:{n:'칼슘 파우더'}},S.inv);
    el.appendChild(head);
    Object.entries(PACK).forEach(([k, [n, price]]) => {
      const who = S.pets.filter(p=>SPI[p.sp].diet[k]>=1 || p.known?.fav && p.pers?.fav===k).map(p=>p.sp);
      const card=shopCard(FOODS[k].n, uiChip(n+'회분')+uiChip('재고 '+(S.inv[k] || 0)), '사기', price, () => { if (S.coins < price) return; spendCoins(price, 'shop'); S.inv[k] = (S.inv[k] || 0) + n; save(); renderShop(); renderTop(); });foodFans(card,who,false);el.append(card);
    });
    Object.entries(RSUP).forEach(([k, Q]) => el.appendChild(shopCard(`${Q.n} ${Q.pack[0]}개`, `재고 ${S.inv[k] || 0} · ${Q.d}`, '사기', Q.pack[1], () => { if (S.coins < Q.pack[1]) return; spendCoins(Q.pack[1], 'shop'); S.inv[k] = (S.inv[k] || 0) + Q.pack[0]; save(); renderShop(); renderTop(); })));
    el.appendChild(shopCard('칼슘 파우더', uiChip(CALC_PACK[0]+'회분')+uiChip('재고 '+(S.inv.calc||0)), '사기', CALC_PACK[1], () => { if (S.coins < CALC_PACK[1]) return; spendCoins(CALC_PACK[1], 'food'); S.inv.calc = (S.inv.calc || 0) + CALC_PACK[0]; save(); renderShop(); renderTop(); }));
    return;
  }
  filters($('shopF'), shopG, g => { shopG = g; renderShop(); });
  $('slotInfo').innerHTML = uiChip('빈 사육장 '+S.encs.filter(encAvailable).length);

  const stock = specialStock(petStock(petStore), SP, petStore, 'pet' + petStore), skey = 'pet' + petStore;
  $('slotInfo').innerHTML += uiChip('입고 '+stockNextTxt()+' 뒤');
  if (!stock.some(s => shopG === 'all' || s.g === shopG)) el.insertAdjacentHTML('beforeend','<p class="sub">이 분류는 현재 입고가 없긔. 다른 지점의 입고도 확인할 수 있긔.</p>');
  stock.filter(s => shopG === 'all' || s.g === shopG).forEach(sp => {
    const card = document.createElement('div'); card.className = 'card';
    const cv = document.createElement('canvas'); drawThumb(cv, sp.id, false); card.appendChild(cv);
    const dietTop = Object.entries(sp.diet).filter(([, v]) => v >= 1).map(([k]) => FOODS[k].n).join('·');
    const free = freeEncFor(sp), ch = encChoices(sp);
    card.insertAdjacentHTML('beforeend', `<div class="t"><b>${sp.n}</b><span class="rar">${RAR[sp.rar]}</span></div><div class="m">${G[sp.g]} · ${sp.temp[0]}~${sp.temp[1]}°C · 습도 ${sp.aq ? '수중' : sp.hum[0] + '~' + sp.hum[1] + '%'}<br>최애: ${dietTop || '-'}<br>사육장: ${ch.map(t => ENC[t].n.replace('유리 사육장 ', '').replace(' 사육장', '').replace('사육장', '')).join('·')} ${free ? '<span class="tagok">빈 곳 있음</span>' : '<span class="tagno">없음</span>'}</div>`);
    const care=document.createElement('details');care.className='shelf-care';care.innerHTML='<summary>사육 조건</summary>';const spec=card.querySelector('.m');spec.before(care);care.append(spec);
    const row = document.createElement('div'); row.className = 'p';
    row.innerHTML = `<span><i class="coin"></i>${sp.price}</span>`;
    const left = stockLeft(skey, sp);
    const btn = document.createElement('button'); btn.textContent = !left ? '품절' : free ? '입양' : '사육장 필요'; btn.disabled = !left || S.coins < sp.price || !free; btn.className = btn.disabled ? '' : 'hi';
    btn.onclick = () => adoptPick(sp, petStore);
    row.appendChild(btn); card.insertAdjacentHTML('beforeend', `<div class="sub" style="margin:2px 0">${left ? `이번 입고 남은 ${left}마리` : '이번 입고 품절'}</div>`); card.appendChild(row);
    const info = document.createElement('button'); info.textContent = '자세히'; info.onclick = () => openInfo(sp.id); card.appendChild(info);
    el.appendChild(card);
  });
  licPanel(el, petStore);
}
/* 가게 안 자격증 칸: 이 가게가 다루는 분류의 자격증 + 마스터 브리더 */
function licPanel(el, store){
  const ids = Object.keys(LICENSES).filter(id => id === 'master' || LICENSES[id].g.some(g => PET_SHOPS[store].groups.includes(g)));
  const box = document.createElement('div'); box.className = 'panel'; box.style.gridColumn = '1/-1';
  const nGot = ids.filter(hasLic).length, nReady = ids.filter(id => !hasLic(id) && licReady(id)).length;
  box.innerHTML = `<details${nReady ? ' open' : ''}><summary><b>자격증</b> <span class="sub">${nGot}/${ids.length}${nReady ? ` · 발급 가능 ${nReady}` : ''} ⓘ</span></summary><p class="sub">희귀종 입고에 필요하긔.</p>` + ids.map(id => { const L = LICENSES[id], got = hasLic(id), ok = licReady(id);
    return `<div class="ib"><div class="t"><b>${got ? '✓ ' : ''}${L.n}</b><span class="sub">${L.g.length ? L.g.map(g => G[g]).join('·') + ' 희귀종' : '전설종'}</span></div>`
      + (got ? '' : L.need.map(([k, n, t]) => { const c = Math.min(n, licCount(k)); return `<div class="d">${t} ${c}/${n}</div><div class="tbar"><i style="width:${c / n * 100}%"></i></div>`; }).join('')
      + `<div class="bt"><button data-lic="${id}" class="${ok ? 'hi' : ''}" ${S.coins < L.fee ? 'disabled' : ''}>발급받기 · ${L.fee}코인</button></div>`) + '</div>'; }).join('') + '</details>';
  el.appendChild(box);
  box.querySelectorAll('[data-lic]').forEach(b => b.onclick = () => { const id = b.dataset.lic, L = LICENSES[id];
    if (!licReady(id)){ toast('아직 조건이 부족하긔'); return; } if (S.coins < L.fee) return;
    spendCoins(L.fee, 'shop'); S.lic ||= {}; S.lic[id] = dayOf(); addLog(`「${L.n}」 자격증을 땄긔! 이제 ${L.g.length ? L.g.map(g => G[g]).join('·') + ' 희귀종' : '전설종'}이 가게에 들어오긔`); toast(`「${L.n}」 자격증 발급!`); save(); renderShop(); renderTop(); });
}
// 암수 지정 입양: 랜덤은 정가, 성별 지정은 +40%
const SEXFEE = 1.4;
function sexable(sp){ return !sp.colony && !['stick', 'leafins'].includes(sp.id); }
function adoptPick(sp, store){
  if (!sexable(sp)) return adopt(sp.id, sp.price, null, store);
  const pp = Math.round(sp.price * SEXFEE);
  modal(`<h2>${sp.n} 입양</h2><p class="sub" style="margin:0;line-height:1.6">랜덤으로 데려오면 정가, 성별을 지정하면 샵에서 골라주는 값으로 40% 더 받긔. 메이팅 짝 맞출 때 유용하긔.</p>
    <div style="display:flex;flex-direction:column;gap:6px;margin:12px 0">
      <button class="hi" data-sx="" ${S.coins < sp.price ? 'disabled' : ''}>랜덤 (암수 반반) · ${sp.price}코인</button>
      <button class="hi" data-sx="M" ${S.coins < pp ? 'disabled' : ''}>♂ 수컷으로 · ${pp}코인</button>
      <button class="hi" data-sx="F" ${S.coins < pp ? 'disabled' : ''}>♀ 암컷으로 · ${pp}코인</button>
    </div><button id="mClose">취소</button>`);
  document.querySelectorAll('[data-sx]').forEach(b => b.onclick = () => { const sx = b.dataset.sx; closeModal(); adopt(sp.id, sx ? pp : sp.price, sx || null, store); });
}
function adopt(id, price, sex, store){
  if (store != null && !specialStock(petStock(store), SP, store, 'pet' + store).some(p => p.id === id)){ toast('입고가 바뀌었긔. 다시 확인해주시긔.'); renderShop(); return; }
  if (store != null && !stockLeft('pet' + store, SPI[id])){ toast('방금 품절됐긔. 다음 입고를 기다려주시긔'); renderShop(); return; }
  if (EXPEDITION_ONLY.has(id)) return;
  const sp = SPI[id], enc = freeEncFor(sp);
  if (!enc || S.coins < price) return;
  spendCoins(price, 'shop'); if (store != null){ shopTrade('pet' + store); stockTake('pet' + store, sp); } const p = newPet(id, sex ? {sex} : {}); S.pets.push(p); diaryAdd(p, `${sp.n} ${p.name}, 우리 집에 왔긔!`); enc.pid = p.id; S.cur = S.pets.length - 1; S.dex[id] = 1;
  addLog(`${sp.n} (${sp.morphs[p.morph].n}) ${p.sex === 'M' ? '수컷' : p.sex === 'F' ? '암컷' : ''} 입양했긔!`);
  autoLamp(p); if (S.pets.length >= 2) quest('shop');
  save(); show('vHome'); resetActor(); renderAll(); say('새 집이 낯설지만 금방 적응하긔', p);
  const miss = [];
  if (sp.temp[0] > 23 && !enc.eq.heat) miss.push('히팅 램프'); if (sp.temp[1] < 23 && !enc.eq.cool) miss.push('쿨링 팬'); if ((sp.g === 'liz' || sp.g === 'turt') && sp.act === 'd' && !enc.eq.uvb) miss.push('UVB 조명'); if (!enc.sub && !sp.aq) miss.push('바닥재');
  if (miss.length) setTimeout(() => say(`이 사육장엔 ${miss.join(', ')}이(가) 필요하긔! 사육장 관리에서 갖춰주시긔`, p), 2700);
}
/* 도감 */
function renderDex(){
  filters($('dexF'), dexG, g => { dexG = g; renderDex(); });
  const got = SP.filter(s => S.dex[s.id]).length;
  $('dexInfo').textContent = `${got}/${SP.length}종 발견`;
  const el = $('dexG'); el.innerHTML = '';
  SP.filter(s => dexG === 'all' || s.g === dexG).forEach(sp => {
    const has = !!S.dex[sp.id];
    const b = document.createElement('button'); b.className = 'dx' + (has ? ' got' : '');
    const cv = document.createElement('canvas'); drawThumb(cv, sp.id, !has); b.appendChild(cv);
    const n = document.createElement('span'); n.textContent = has ? sp.n : '???'; b.appendChild(n);
    b.onclick = () => has ? openInfo(sp.id) : openLocked(sp);
    el.appendChild(b);
  });
}
function openLocked(sp){ modal(`<h2>???</h2><p class="sub">${G[sp.g]} · ${RAR[sp.rar]} 등급</p><p>입양하면 도감에 기록되긔. 입양샵에서 ${sp.price}코인이긔.</p><button id="mClose">닫기</button>`); }
function openInfo(id, p){
  const sp = SPI[id];
  const diet = Object.entries(sp.beetle ? {leaf:1,jelly:1,fruit:.7} : sp.diet).map(([k,v]) => (v < 0 ? '금지 ' : v >= 1 ? '★' : '') + FOODS[k].n).join(' · ');
  const facts = [['학명',sp.sci],['분류',G[sp.g]+' · '+RAR[sp.rar]],['원산지',sp.from],['활동',{n:'야행성',d:'주행성',c:'새벽·저녁'}[sp.act]],
    ['온도',sp.temp.join('~')+'°C'],['습도',sp.aq?'수중':sp.hum.join('~')+'%']];
  if(p) facts.push(['성별',p.sex==='M'?'수컷':p.sex==='F'?'암컷':'군체'],['성격',p.known.trait?p.pers.trait:'???'],
    ['선호 환경',p.known.pref?prefT(p).toFixed(1)+'°C'+(sp.aq?'':' · '+prefH(p)+'%'):'???'],['최애 먹이',p.known.fav?FOODS[p.pers.fav].n:'???'],['입양일','DAY '+(Math.floor(p.born/24)+1)]);
  if(p && !sp.colony && !sp.aq) facts.push(['좋아하는 자리',favoritePlace(p)]);
  if(p && canHold(p)) facts.push(['순함',(p.gentleness||0)+'/100 · 길게 누르기']);
  if(p?.known.hate && p.pers.hate) facts.push(['싫은 먹이',FOODS[p.pers.hate].n]);
  if(p && FIGHT[p.sp]) facts.push(['배틀',(p.bw||0)+'승 '+(p.bl||0)+'패']);
  modal(`<header class="pet-id"><canvas id="mCv"></canvas><div><h2 id="petInfoName"></h2>${p?'<span class="sub">'+sp.n+'</span>':''}</div>${p?'<button id="editPetName" aria-label="이름 바꾸기">✎</button>':''}</header>
    ${p?'<form id="mRenameForm" class="rename-form" hidden><input id="mName" maxlength="10" aria-label="개체 이름" required><button>저장</button></form>':''}
    <div class="tabseg pet-info-tabs">${['정보','돌보는 법','모프'].map((v,i)=>`<button data-info-tab="${i}" aria-pressed="${i===0}">${v}</button>`).join('')}</div>
    <section data-info-pane="0"><dl class="info-facts">${facts.map(([k,v])=>`<div><dt>${k}</dt><dd>${k==='온도'||k==='습도'?uiChip(v):v}</dd></div>`).join('')}</dl>
    ${p && (!p.known.trait||!p.known.pref||!p.known.fav)?'<small>지켜보기·먹이 주기로 열리긔</small>':''}
    <details><summary>생물 이야기</summary><p>${sp.fact}</p><small>게임용 사육 수치긔.</small></details>
  ${p ? `${bondLv(p) >= 1 ? `<div class="row" style="display:flex;gap:4px;align-items:center"><span class="sub">이름표 색</span>${NAMECOL.map(c => `<button class="mini" data-nc="${c}" style="background:${c};width:22px;height:22px;padding:0" aria-label="색"></button>`).join('')}</div>` : ''}${p.origins?.length ? `<div class="sub">산지 혈통 · ${lineageNames(p.origins)}</div>` : ''}${pedHTML(p)}${pairHTML(p)}${tagRow(p)}${COH[p.sp] ? `<details><summary>합사 관리</summary><div class="row" style="display:flex;gap:4px;flex-wrap:wrap;align-items:center"><span class="sub">합사: ${COH[p.sp]}${encPets(encOf(p)).length > 1 ? ` · 지금 ${encPets(encOf(p)).length}마리 같이 사는 중` : ''}</span><button class="mini" id="mCoh">합사할 사육장 고르기</button>${encPets(encOf(p)).length > 1 ? '<button class="mini" id="mCohX">따로 분리하기</button>' : ''}</div><div id="mCohL" class="bt" hidden></div></details>` : ''}<div class="row">${petTag(p) === 'sale' ? `<button id="mGive">다른 집사에게 분양 (${givePrice(p)}코인${sp.colony ? ` · ${Math.floor(p.colony)}마리` : ''})</button>` : `<span class="sub">${petTag(p)==='keep'?'분양에서 보호 중':petTag(p)==='breed'?'브리딩 참여 중':'미분류'}</span>`}</div><div class="row" id="mGive2" hidden><button class="hi" id="mGiveY">정말 보내긔</button><button id="mGiveN">취소</button></div>` : ''}
  </section><section data-info-pane="1" hidden>${careCard(sp)}<details><summary>전체 먹이</summary>${diet}</details></section><section data-info-pane="2" hidden>${sp.morphs.map(m=>uiChip(((m.lim || m.w===0)?'★ ':'')+m.n)).join('')}</section>
  <button id="mClose">닫기</button>`);
  $('petInfoName').textContent = p ? p.name : sp.n;
  if(p) $('editPetName').onclick=()=>{const f=$('mRenameForm');f.hidden=!f.hidden;if(!f.hidden)$('mName').focus();};
  $('mbox').querySelectorAll('[data-info-tab]').forEach(b=>b.onclick=()=>{
    for(const pane of $('mbox').querySelectorAll('[data-info-pane]')) pane.hidden=pane.dataset.infoPane!==b.dataset.infoTab;
    for(const tab of $('mbox').querySelectorAll('[data-info-tab]')) tab.setAttribute('aria-pressed',String(tab===b));
  });
  const cv = $('mCv'); if (p) drawThumb(cv, id, false, p.morph, p.stage); else drawThumb(cv, id, false);
  if (p){
    $('mName').value = p.name;
    $('mRenameForm').onsubmit = event => {
      event.preventDefault();
      const name = $('mName').value.trim();
      if (!name) return;
      p.name = name.slice(0, 10);
      p.customNamed = true;
      save();
      renderAll();
      openInfo(id, p);
      toast('이름을 바꿨긔');
    };
    document.querySelectorAll('.tagrow [data-tag]').forEach(b => b.onclick = () => { const t = b.dataset.tag; if (petTag(p) === 'keep' && t === 'sale' && !b.dataset.ok){ b.dataset.ok = 1; b.textContent = '대기 확정?'; return; } p.tag = petTag(p)===t?'none':t; save(); closeModal(); openInfo(id, p); });
    document.querySelectorAll('[data-nc]').forEach(b => b.onclick = () => { p.ncol = b.dataset.nc; save(); renderAll(); toast('이름표 색을 바꿨긔'); });
    if ($('mCoh')) $('mCoh').onclick = () => { const el = $('mCohL'), ts = cohTargets(p); el.hidden = false; el.innerHTML = ts.length ? ts.map(e => `<button class="mini" data-ce="${e.id}">${ENC[e.type].n} · ${encPets(e).map(m => m.name + (m.sex === 'M' ? '♂' : m.sex === 'F' ? '♀' : '')).join(', ')} (${encPets(e).length}/${cohLimit(e, SPI[p.sp])})</button>`).join('') : '<span class="sub">같은 종이 사는 자리 남은 사육장이 없긔</span>';
      el.querySelectorAll('[data-ce]').forEach(b => b.onclick = () => { const e = S.encs.find(x => x.id === b.dataset.ce), males = encPets(e).filter(m => m.sex === 'M' && m.stage === 2).length;
        if (p.sex === 'M' && p.stage === 2 && males && !b.dataset.ok){ b.dataset.ok = 1; b.textContent = '수컷이 이미 있어서 싸울 수 있긔. 그래도 합사? (한 번 더)'; return; }
        cohJoin(p, e); save(); closeModal(); resetActor(); renderAll(); say(`${p.name}이(가) 새 친구들과 같이 살게 됐긔`, p); }); };
    if ($('mCohX')) $('mCohX').onclick = () => { if (!cohSplit(p)){ toast('따로 지낼 빈 사육장이 필요하긔 (샵 → 사육장)'); return; } save(); closeModal(); resetActor(); renderAll(); say('혼자 쓰는 사육장으로 옮겼긔', p); };
    if ($('mGive')) $('mGive').onclick = () => { $('mGive2').hidden = false; };
    $('mGiveN').onclick = () => { $('mGive2').hidden = true; };
    $('mGiveY').onclick = () => { const i = S.pets.indexOf(p); if (i >= 0 && canSell(p)){ const e0 = encOf(p); if (e0 && e0.pid === p.id) encFree(e0); S.pets.splice(i, 1); addCoins(givePrice(p), 'pet_sale'); if (!SPI[p.sp].colony) mktSell(p.sp, 2); S.cur = Math.max(0, Math.min(S.cur, S.pets.length - 1)); addLog(`${p.name}을(를) 좋은 집사에게 보냈긔`); save(); closeModal(); resetActor(); renderAll(); } };
  }
}
function parentIds(p){ return [p.par?.m?.id,p.par?.d?.id].filter(Boolean); }
function closeRelatives(a,b){
  const ancestry = p => [p.id,...parentIds(p),...(p.par?.m?.parentIds || []),...(p.par?.d?.parentIds || [])].filter(Boolean);
  const ids = new Set(ancestry(a));
  return ancestry(b).some(id => ids.has(id));
}
function mateOK(a){ if(isMissing(a))return false; const sp = SPI[a.sp]; return a.stage === 2 && !a.sick && !a.gravid && a.breedCD <= 0 && a.health > 55 && !sp.colony && a.sex; }
function morphOdds(sp, a, b){
  const d = {}; let rem = 1; const add = (k, v) => d[k] = (d[k] || 0) + v;
  const na = sp.morphs[a].n, nb = sp.morphs[b].n;
  COMBOS.forEach(c => { if (c.sp !== sp.id) return; if ((c.a === na && c.b === nb) || (c.a === nb && c.b === na)){ add(c.r === 'LETHAL' ? -1 : mIdx(sp, c.r), rem * c.p); rem *= 1 - c.p; } });
  if (sp.morphs[a].c.gfp || sp.morphs[b].c.gfp){ add(sp.morphs[a].c.gfp ? a : b, rem * .5); rem *= .5; }
  add(a, rem * .46); add(b, rem * .46);
  const pool = sp.morphs.map((m, i) => [i, m.w]).filter(x => x[1] > 0), tot = pool.reduce((t, x) => t + x[1], 0);
  pool.forEach(([i, w]) => add(i, rem * .08 * w / tot));
  return Object.entries(d).map(([k, v]) => [+k, v]).sort((x, y) => y[1] - x[1]);
}
function oddsHTML(sp, a, b){
  return '<div class="d">새끼 모프 예상: ' + morphOdds(sp, a, b).filter(x => x[1] >= .005).slice(0, 5).map(([k, v]) => `<span style="white-space:nowrap;${k < 0 ? 'color:var(--bad)' : sp.morphs[k] && sp.morphs[k].w === 0 ? 'color:var(--coin)' : ''}">${k < 0 ? '치사(부화 실패)' : sp.morphs[k].n} ${Math.round(v * 100)}%</span>`).join(' · ') + '</div>';
}
/* 메이팅 버튼: 배틀 곤충이면 「내 개체끼리」와 「짝 구하기 의뢰(빌려주기)」 중에 고르긔 */
function mateChoice(p){
  if (typeof openMateRent !== 'function' || typeof FIGHT === 'undefined' || !FIGHT[p.sp]) return openMate(p);
  modal(`<h2>${p.name} 메이팅</h2><p class="sub" style="margin:0">어떻게 짝을 지어줄지 고르시긔</p>
    <div class="ib"><div class="t"><b>내 개체끼리 메이팅</b></div><div class="d">내가 키우는 같은 종 반대 성별 성체와 짝을 지어 알·새끼를 받긔</div><div class="bt"><button class="hi" id="mcOwn">내 개체랑 하기</button></div></div>
    <div class="ib"><div class="t"><b>짝 구하기 의뢰</b></div><div class="d">다른 브리더에게 며칠 빌려주고 사례를 받긔 (그동안 배틀·돌봄에서 빠지긔)</div><div class="bt"><button id="mcRent">의뢰 보기</button></div></div>
    <button id="mClose">닫기</button>`);
  $('mcOwn').onclick = () => openMate(p); $('mcRent').onclick = () => openMateRent(p, 'mate');
}
function openMate(p){
  const sp = SPI[p.sp];
  const cands = S.pets.filter(q => q !== p && q.sp === p.sp && q.sex && q.sex !== p.sex && q.stage === 2);
  let html = `<h2>${p.name}의 짝 찾기</h2><p class="sub" style="margin:0">같은 종 성체, 반대 성별끼리 메이팅할 수 있긔. 둘 다 기분·건강이 좋을수록 성공률이 높긔. 암컷은 산란 후 3일 쉬어야 하긔.</p>`;
  if (!mateOK(p)) html += `<p class="tagno">${p.name}이(가) 지금은 준비가 안 됐긔 (${p.stage < 2 ? '아직 성체가 아님' : p.sick ? '아픔' : p.gravid ? '이미 품는 중' : p.breedCD > 0 ? `휴식 ${Math.ceil(p.breedCD)}시간 남음` : '건강이 낮음'})</p>`;
  html += '<div id="mateL"></div><button id="mClose">닫기</button>';
  modal(html);
  const el = $('mateL');
  if (!cands.length) el.innerHTML = `<div class="sub">짝이 될 ${sp.n} ${p.sex === 'M' ? '암컷' : '수컷'} 성체가 없긔. 샵에서 데려오거나 키워서 성체로 만들어주시긔</div>`;
  cands.forEach(q => {
    const box = document.createElement('div'); box.className = 'ib';
    const chance = Math.round(Math.min(.92, .5 + ((p.mood + q.mood) / 2 - 55) / 110 + ((p.health + q.health) / 2 - 70) / 200) * 100);
    const preview = COMBOS.filter(c => c.sp === p.sp && ((c.a === sp.morphs[p.morph].n && c.b === sp.morphs[q.morph].n) || (c.b === sp.morphs[p.morph].n && c.a === sp.morphs[q.morph].n)));
    box.innerHTML = `<div class="t"><b>${q.name} ${sexMark(q)}</b><span class="sub">${sp.morphs[q.morph].n} · 성공률 약 ${Math.max(5, chance)}%</span></div>${preview.length ? `<div class="d">조합 효과: ${preview[0].why}</div>` : ''}${GEN_ON(p.sp) && p.gt && q.gt ? genOddsHTML(p.sp, p, q) : oddsHTML(sp, p.morph, q.morph)}`;
    const b = document.createElement('button'); b.className = 'hi'; b.textContent = '메이팅 시키기'; b.disabled = !mateOK(p) || !mateOK(q) || closeRelatives(p,q);
    if (closeRelatives(p,q)) box.insertAdjacentHTML('beforeend', '<div class="d tagno">가까운 혈연이라 페어링할 수 없긔.</div>');
    if (!mateOK(q)) box.insertAdjacentHTML('beforeend', `<div class="d tagno">${q.name}은(는) 지금 준비가 안 됐긔</div>`);
    b.onclick = () => doMate(p, q, chance);
    const bt = document.createElement('div'); bt.className = 'bt'; bt.appendChild(b); box.appendChild(bt);
    el.appendChild(box);
  });
}

/* ===== 혈통·브리딩 ===== */
function pedHTML(p){ const sp = SPI[p.sp], mn = i => (sp.morphs[i] || sp.morphs[0]).n;
  if (!p.par || !p.par.d) return p.wc ? '<div class="sub">혈통: 야생 채집 개체(WC)</div>' : p.cb ? '<div class="sub">혈통: 정식 번식 개체(CB, 수입)</div>' : '';
  const g = x => x.gp ? ` <span class="sub">(${x.gp.join(' × ')})</span>` : '';
  return `<div class="sub" style="line-height:1.6">혈통 F${p.gen || 1} · 엄마 <b>${p.par.m.n}</b> ${mn(p.par.m.mo)}${g(p.par.m)} × 아빠 <b>${p.par.d.n}</b> ${mn(p.par.d.mo)}${g(p.par.d)}</div>`; }
function pairHTML(p){ if (!p.pairs || !p.pairs.length) return ''; const ok = p.pairs.filter(x => x.ok).length; return `<div class="sub">페어링 ${p.pairs.length}번 · 성공 ${ok}번 · 최근: ${p.pairs.slice(0, 3).map(x => `D${x.d} ${x.w} ${x.ok ? `✓${x.n != null ? ` 알 ${x.n}` : ''}` : '✗'}`).join(' / ')}</div>`; }
function openBreeders(){
  const by = {}; S.pets.filter(p => petTag(p) === 'breed' && !SPI[p.sp].colony).forEach(p => (by[p.sp] = by[p.sp] || []).push(p));
  const ks = Object.keys(by);
  modal(`<h2>🧬 브리딩 후보</h2><p class="sub" style="margin:0">개체 정보 창에서 🧬 브리딩 참여로 지정한 친구들이긔</p>${ks.length ? ks.map(k => { const sp = SPI[k]; return `<div class="ib"><div class="t"><b>${sp.n}</b><span class="sub">${by[k].length}마리</span></div>${by[k].map(p => `<div class="d" style="display:flex;justify-content:space-between;gap:6px;align-items:center"><span>${p.name} ${p.sex === 'M' ? '♂' : p.sex === 'F' ? '♀' : ''} · ${sp.morphs[p.morph].n} · ${['새끼', '아성체', '성체'][p.stage]}${p.gen ? ` · F${p.gen}` : ''}${p.pairs ? ` · 성공 ${p.pairs.filter(x => x.ok).length}/${p.pairs.length}` : ''}${mateOK(p) ? '' : ' <span class="sub">(지금은 못 함)</span>'}</span><button class="mini" data-bm="${p.id}" ${p.stage === 2 ? '' : 'disabled'}>짝 찾기</button></div>`).join('')}</div>`; }).join('') : '<p>아직 없긔. 개체 정보 창에서 🧬 브리딩 참여를 눌러 지정하시긔</p>'}<button id="mClose">닫기</button>`);
  document.querySelectorAll('[data-bm]').forEach(b => b.onclick = () => { const p = S.pets.find(x => x.id === b.dataset.bm); if (p){ closeModal(); openMate(p); } });
}
function doMate(a, b, chance){
  if (!mateOK(a) || !mateOK(b) || a.sp !== b.sp || a.sex === b.sex || closeRelatives(a,b)) return;
  const sp = SPI[a.sp];
  const fem = a.sex === 'F' ? a : b, mal = a.sex === 'M' ? a : b;
  closeModal();
  const logPair = ok => [fem, mal].forEach((x, i) => { x.pairs = x.pairs || []; x.pairs.unshift({d:dayOf(), w:(i ? fem : mal).name, ok}); if (x.pairs.length > 10) x.pairs.length = 10; });
  if (rnd() * 100 > chance){ logPair(false); a.mood = clamp(a.mood - 5); b.mood = clamp(b.mood - 5); say('서로 관심이 없긔… 다음에 다시 해보시긔', fem); save(); renderAll(); return; }
  logPair(true);
  const gt = REP(sp.g) ? 24 : sp.g === 'rod' ? 20 : sp.g === 'amph' ? 24 : 48;
  fem.gravid = {t:gt, dad:mal.morph, dadP:{gt:mal.gt ? JSON.parse(JSON.stringify(mal.gt)) : null, id:mal.id, parentIds:parentIds(mal), origins:mal.origins || [], n:mal.name, mo:mal.morph, gen:mal.gen || 0, genes:FIGHT[mal.sp] ? battleGenes(mal) : null, gp:mal.par ? [mal.par.m.n, mal.par.d.n] : null}}; mal.breedCD = 24;
  if (sp.spr.k === 'tara' && rnd() < .2){
    const i = S.pets.indexOf(mal); const e = encOf(mal); if (e && e.pid === mal.id) encFree(e); S.pets.splice(i, 1);
    S.cur = Math.max(0, S.pets.indexOf(fem));
    say(`메이팅은 성공했는데… 수컷 ${mal.name}이(가) 암컷에게 잡아먹혔긔. 타란튤라 수컷은 목숨 걸고 하는 거긔`, fem);
  } else say(`${mal.name} × ${fem.name} 메이팅 성공! ${fem.name}이(가) ${sp.g === 'rod' ? '임신' : '알을 품기 시작'}했긔`, fem);
  save(); resetActor(); renderAll();
}
function modal(html){ $('mbox').innerHTML = html; $('modal').hidden = false; const c = $('mClose'); if (c) c.onclick = closeModal; }
function closeModal(){ $('modal').hidden = true; BUILD_E = null; if (typeof FIELD !== 'undefined' && FIELD){ cancelAnimationFrame(FIELD.raf); FIELD = null; } }
$('modal').addEventListener('click', e => { if (e.target === $('modal') && S.started && !JOB && !BAT && !COL && !AJ){ if($('placedItems')||$('qCv')) $('mClose').click();else closeModal(); } });

/* 시작 */
const STARTER_DECOR = {
  crested:[['cork', 28], ['monstera', 100], ['branch', 64], ['pothos', 92], ['bowl', 66, 'S']],
  leo:[['rockcave', 30], ['succ', 98, 'S'], ['bowl', 70, 'S']],
  frogeye:[['rockcave', 92], ['rock', 34, 'S'], ['bowl', 62, 'S']],
  syrian:[['house', 32], ['bowl', 96, 'S']],
};
function starterDecor(sp, e, p){ if (!e) return; const kit = STARTER_DECOR[sp.id] || ({trop:[['cork', 30], ['fern', 96]], desert:[['rockcave', 30], ['succ', 96, 'S']], forest:[['log', 30], ['moss', 96]], cage:[['house', 32]]}[sp.hab] || []);
  kit.forEach(([k, x, sz]) => { const D = DECOR[k]; if (!D) return; e.decor.push({k, x, y:D.wall ? decoY(sp) - (sp.arb ? 34 : 22) : null, sz:sz || (DFX[k] && DFX[k].hide && typeof idealHide === 'function' ? idealHide(sp, p.stage) : 'M')}); }); }
function starter(){
  const picks = ['crested', 'leo', 'frogeye', 'syrian'];
  modal(`<h2>첫 친구를 골라주시긔</h2><p class="sub" style="margin:0">처음 한 마리는 사육장·히터·온습도계·바닥재·먹이까지 스타터 세트로 주긔. 그다음부터는 알바하고 분양해서 번 코인으로 사육장부터 하나씩 갖춰야 하긔.</p><div class="starter" id="stG"></div>`);
  const el = $('stG');
  picks.forEach(id => {
    const sp = SPI[id];
    const b = document.createElement('button'); b.style.display = 'flex'; b.style.flexDirection = 'column'; b.style.gap = '4px'; b.style.padding = '8px';
    const cv = document.createElement('canvas'); cv.style.width = '100%'; cv.style.imageRendering = 'pixelated'; cv.style.background = 'var(--lcd)'; cv.style.borderRadius = '8px'; drawThumb(cv, id, false); b.appendChild(cv);
    b.insertAdjacentHTML('beforeend', `<span>${sp.n}</span><span class="sub">${{n:'야행성', d:'주행성', c:'박명박모성'}[sp.act]} · ${sp.temp[0]}~${sp.temp[1]}°C</span>`);
    b.onclick = () => { S.started = true; const p = newPet(id); S.pets.push(p); diaryAdd(p, `첫 친구 ${p.name}, 우리 집에 왔긔!`); S.dex[id] = 1; S.cur = 0;
      const t = encTypeFor(sp); S.encs.push({id:'e' + p.id, type:t, eq:{gauge:1, heat:sp.temp[0] > 23 ? 1 : 0, wheel:t === 'cage' ? 1 : 0}, sub:SUB_DEFAULT[sp.hab], decor:[], pid:p.id});
      starterDecor(sp, S.encs[S.encs.length - 1], p);
      autoLamp(p);
      Object.keys(sp.diet).filter(k => sp.diet[k] >= 1).forEach(k => S.inv[k] = (S.inv[k] || 0) + 15); S.inv.calc = (S.inv.calc || 0) + 20;
      addLog(`${sp.n}를 첫 친구로 데려왔긔! 사육장·히터·온습도계·바닥재·먹이 스타터 세트도 받았긔`); save(); closeModal(); resetActor(); renderAll(); say('잘 부탁하긔!', p); };
    el.appendChild(b);
  });
  setTimeout(() => renderLoginHint(), 0);
}

/* 화면 전환 */
function show(v){
  if (v==='vSet') $('quickFX').checked=!!S.quickFX;
  if (v === 'vHome' && S.zone === 'aq') v = 'vAqua'; if (v === 'vAqua') S.zone = 'aq'; else if (v === 'vHome') S.zone = 'viv';
  if (v !== 'vRoom' && S.room && S.room.items){ S.room.items = S.room.items.filter(o => !o.pend); rSel = -1; }
  ['vHome', 'vRoom', 'vAqua', 'vShop', 'vJob', 'vDex', 'vSet'].forEach(id => $(id).hidden = id !== v);
  document.querySelectorAll('.nav button').forEach(b => b.classList.toggle('on', b.dataset.v === v || (v === 'vAqua' && b.dataset.v === 'vHome')));
  if (v === 'vRoom') renderRoom(); if (v === 'vShop') renderShop(); if (v === 'vDex'){ renderDex(); renderFishDex(); renderAch(); } if (v === 'vAqua') renderAqua(); if (v === 'vSet') renderSet(); if (v === 'vJob') renderJob();
  renderZone(); window.scrollTo(0, 0);
}
document.querySelectorAll('.nav button').forEach(b => b.onclick = () => b.dataset.v==='vShop' ? shopDirectory() : show(b.dataset.v));
function renderSet(){ const bd = S.bak ? Math.floor((Date.now() - S.bak) / 864e5) : null; $('bakInfo').innerHTML = bd == null ? '<span style="color:var(--warn)">아직 백업한 적이 없긔</span>' : `마지막 백업: ${bd ? bd + '일 전' : '오늘'}`;
  $('speed').innerHTML = [[1, '보통 (1분=1시간)'], [2, '×2'], [3, '×3'], [5, '×5']].map(([v, n]) => `<button data-s="${v}" class="${S.speed === v ? 'sel' : ''}">${n}</button>`).join('');
  $('speed').querySelectorAll('button').forEach(b => b.onclick = () => { S.speed = +b.dataset.s; save(); renderSet(); });
}
function enc64(o){ return 'DOT1:' + btoa(unescape(encodeURIComponent(serializeSave(o)))); }
function dec64(t){ t = t.trim(); if (!t.startsWith('DOT1:')) throw new Error('형식'); return JSON.parse(decodeURIComponent(escape(atob(t.slice(5))))); }
$('bExport').onclick = () => { S.bak = Date.now(); save(); $('saveCode').value = enc64(S); $('saveMsg').textContent = `코드를 만들었긔 (${Math.round($('saveCode').value.length / 1024)}KB). 복사해서 보관하시긔`; };
$('bCopy').onclick = () => { const t = $('saveCode'); if (!t.value) $('bExport').onclick(); const v = t.value; const ok = () => $('saveMsg').textContent = '복사했긔!'; try { navigator.clipboard.writeText(v).then(ok, () => { t.select(); $('saveMsg').textContent = '자동 복사가 막혀서 선택해뒀긔. 길게 눌러 복사하시긔'; }); } catch(e){ t.select(); $('saveMsg').textContent = '자동 복사가 막혀서 선택해뒀긔. 길게 눌러 복사하시긔'; } };
$('bImport').onclick = () => { try { const o = dec64($('saveCode').value); if (!o.pets) throw 0; $('importConfirm').hidden = false; $('saveMsg').textContent = `친구 ${o.pets.length}마리, 코인 ${Math.floor(o.coins)}인 기록이긔. 덮어쓸까긔?`; } catch(e){ $('saveMsg').textContent = '코드가 이상하긔. 처음부터 끝까지 다 복사했는지 확인해주시긔'; } };
$('bImport3').onclick = () => { $('importConfirm').hidden = true; };
$('bImport2').onclick = () => { try { const o = dec64($('saveCode').value); S = migrate(Object.assign(fresh(), o)); S.saved = Date.now(); save(); $('importConfirm').hidden = true; $('saveMsg').textContent = '불러왔긔!'; resetActor(); show('vHome'); renderAll(); } catch(e){ $('saveMsg').textContent = '불러오기에 실패했긔'; } };
$('bReset').onclick = () => { $('resetConfirm').hidden = false; };
$('bReset3').onclick = () => { $('resetConfirm').hidden = true; };
$('bReset2').onclick = () => { S = fresh(); save(); $('resetConfirm').hidden = true; show('vHome'); renderAll(); starter(); };
