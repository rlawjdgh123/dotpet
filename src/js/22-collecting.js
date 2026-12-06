/* ================= 야외 채집 · 원정 =================
   국내(세분 지역) + 해외 원정. 교통비·허가증·체류 시간이 들고, 장비와 선택지 이벤트가 결과를 바꾸긔.
   loot: ['f', 먹이키, 가중치, 최소, 최대] / ['s', 종id, 가중치] / ['x', '', 가중치(허탕)] / ['o', 종id, 가중치] (관찰만: 사진·도감) */
const COLLECT = {
  park:{n:'동네 공원 풀숲', area:'dom', ic:'🌿', cost:0, stam:15, hrs:2, ev:0, d:'귀뚜라미·지렁이·깡충거미. 걸어서 가는 동네 산책', loot:[['f', 'cricket', 34, 2, 5], ['f', 'worm', 16, 1, 3], ['s', 'marpissa', 10], ['x', '', 32]]},
  night:{n:'밤 가로등 아래', area:'dom', ic:'💡', cost:0, stam:20, hrs:2, ev:1, night:1, d:'불빛에 모인 벌레들. 헤드랜턴이 있으면 훨씬 잘 보이긔', loot:[['f', 'cricket', 30, 3, 7], ['s', 'kabuto', 9], ['s', 'stag', 7], ['f', 'meal', 10, 1, 3], ['x', '', 40]]},
  hill:{n:'뒷산 참나무 숲', area:'dom', ic:'🌳', cost:0, stam:25, hrs:3, ev:1, d:'장수풍뎅이·사슴벌레·무당개구리. 수액 나무를 찾으면 대박', loot:[['s', 'kabuto', 13], ['s', 'stag', 10], ['s', 'bombina', 9], ['s', 'marpissa', 8], ['f', 'worm', 14, 2, 4], ['x', '', 32]]},
  valley:{n:'강원 계곡', area:'dom', ic:'🏞️', cost:40, stam:30, hrs:6, ev:2, wet:1, d:'시외버스 왕복. 무당개구리가 많고 물가 먹잇감이 풍부하긔. 장화가 있으면 좋긔', loot:[['s', 'bombina', 22], ['f', 'worm', 20, 3, 6], ['f', 'cricket', 12, 2, 5], ['s', 'marpissa', 6], ['x', '', 26]]},
  jeju:{n:'제주 곶자왈', area:'dom', ic:'🌋', cost:120, stam:35, hrs:10, ev:2, d:'국내선 왕복. 숲이 깊어서 크고 멋진 장수풍뎅이·사슴벌레가 나오긔', loot:[['s', 'stag', 16], ['s', 'kabuto', 16], ['s', 'bombina', 8], ['s', 'marpissa', 8], ['f', 'worm', 10, 2, 5], ['x', '', 24]]},
  sea:{n:'동남아 열대우림 (말레이시아·태국)', area:'abr', ic:'🌴', cost:450, stam:50, hrs:24, ev:3, wet:1, night:1, d:'토케이·사마귀·대벌레·톱사슴벌레·쿠바리스. 운이 좋으면 러버덕키·판다킹', loot:[['s', 'tokay', 9], ['s', 'chubby', 9], ['s', 'centi', 6], ['s', 'mantis', 5], ['s', 'leafins', 5], ['s', 'caucasus', 5], ['s', 'giraffa', 5], ['s', 'papaya', 7], ['s', 'cobalt', 4], ['s', 'ember', 2], ['s', 'ducky', 2], ['s', 'panda', 4], ['x', '', 30]]},
  mada:{n:'마다가스카르', area:'abr', ic:'🌳', cost:780, stam:55, hrs:36, ev:3, night:1, d:'데이게코·사타닉 리프테일·휘슬링 바퀴·토마토 프록', loot:[['s', 'dayg', 9], ['s', 'satanic', 4], ['s', 'roach', 14], ['s', 'tomato', 9], ['s', 'ghost', 6], ['x', '', 32]]},
  latam:{n:'중남미 열대우림 (코스타리카·브라질)', area:'abr', ic:'🐸', cost:720, stam:55, hrs:36, ev:3, wet:1, night:1, d:'다트프록·트리프록·헤라클레스·타란튤라', loot:[['s', 'redeye', 9], ['s', 'azureus', 6], ['s', 'bumble', 6], ['s', 'milk', 7], ['s', 'herc', 4], ['s', 'pulchra', 4], ['s', 'pinktoe', 7], ['s', 'gbb', 4], ['s', 'jewel', 5], ['x', '', 32]]},
  desert:{n:'중앙아시아·아라비아 사막', area:'abr', ic:'🏜️', cost:620, stam:55, hrs:30, ev:3, night:1, d:'프록아이·듄·바이퍼 게코·스콜피온테일·유로마스틱스. 사막은 밤에 살아나긔', loot:[['s', 'frogeye', 12], ['s', 'dune', 10], ['s', 'viper', 7], ['s', 'pristurus', 9], ['s', 'uro', 4], ['s', 'robo', 6], ['s', 'russian', 4], ['x', '', 36]]},
  newcal:{n:'뉴칼레도니아', area:'abr', ic:'🏝️', cost:900, stam:60, hrs:36, ev:3, night:1, d:'크레스티드·가고일·차화. 리키에너스는 전설급', loot:[['s', 'crested', 12], ['s', 'gargoyle', 8], ['s', 'chahoua', 4], ['s', 'leachie', 5], ['x', '', 36]]},
  aus:{n:'호주 아웃백 (관찰 투어)', area:'abr', ic:'🦘', cost:900, stam:45, hrs:48, ev:2, watch:1, d:'호주는 야생동물 반출이 금지라 사진·관찰 기록만 남기는 투어이긔. 대신 도감 기록과 평판이 오르긔', loot:[['o', 'beardie', 14], ['o', 'bts', 12], ['o', 'ackie', 8], ['o', 'glider', 8], ['o', 'whites', 12], ['x', '', 20]]},
};
/* 채집 장비: 한 번 사면 계속 쓰긔 (가이드는 원정마다 고용) */
const COLGEAR = {
  lamp:{n:'헤드랜턴', price:60, d:'밤 지역·야간 이벤트에서 허탕이 줄어들긔'},
  net:{n:'뜰채·채집통 세트', price:80, d:'뒤져볼 기회 +1'},
  boots:{n:'장화·방수복', price:70, d:'계곡·우림 같은 젖은 곳에서 운 +1'},
  trap:{n:'유인 트랩', price:120, d:'돌아갈 때 트랩에 걸린 먹이·생물이 추가로 생기긔'},
  kit:{n:'현장 구급·위생 키트', price:90, d:'WC 개체 기생충·스트레스 확률이 줄고, 사고 이벤트 피해가 줄어들긔'},
};
const hasGear = k => !!(S.cgear && S.cgear[k]);
/* 원정 중 선택지 이벤트: c(C, T) 등장 조건, o: [버튼, 결과함수(T) → 메시지] */
const CEV = [
  {id:'rain', c:C => C.area === 'abr' || C.wet, t:'갑자기 비가 쏟아지긔!', o:[
    ['비 그칠 때까지 기다리기 (+3시간)', T => { T.hrs += 3; T.wetBonus = 1; return '기다렸더니 개구리들이 우는 소리가 사방에서 들리긔. 양서류가 잘 보이겠긔'; }],
    ['우비 쓰고 강행', T => { T.stam -= 10; if (hasGear('boots') || rnd() < .5){ T.luck += 1; return '흙탕길을 헤치고 아무도 안 간 쪽까지 들어갔긔 (운 +1)'; } T.left -= 1; return '미끄러져서 시간만 버렸긔… (기회 −1)'; }]]},
  {id:'local', c:C => C.area === 'abr' || C.cost > 0, t:'현지 주민이 "저쪽에 이상한 게 산다"고 귀띔해주긔', o:[
    ['사례금 30코인 드리고 따라가긔', T => { if (S.coins < 30) return '코인이 부족해서 고맙다고만 했긔'; spendCoins(30, 'trip'); T.luck += 2; return '사람들이 잘 안 가는 숲길로 안내받았긔 (운 +2)'; }],
    ['고맙다고만 하기', T => '혼자 감으로 찾아보기로 했긔']]},
  {id:'night', c:C => !!C.night, t:'해가 지니 숲이 살아나긔. 야간 탐색을 해볼까긔?', o:[
    ['랜턴 켜고 야간 탐색', T => { if (!hasGear('lamp')){ T.stam -= 12; return '랜턴이 없어서 넘어지기만 했긔… (헤드랜턴이 필요하긔)'; } T.luck += 2; T.left += 1; return '불빛에 눈이 반짝이는 친구들이 보이긔! (운 +2, 기회 +1)'; }],
    ['숙소로 돌아가 쉬기', T => { T.stam += 10; return '푹 쉬었긔 (체력 +10)'; }]]},
  {id:'snake', c:C => C.area === 'abr' || C.id === 'hill' || C.id === 'jeju', t:'길 한가운데 독사가 똬리를 틀고 있긔', o:[
    ['멀리 돌아가긔 (+2시간)', T => { T.hrs += 2; return '안전하게 돌아갔긔'; }],
    ['조심조심 옆으로 지나가긔', T => { if (rnd() < (hasGear('kit') ? .85 : .6)) return '무사히 지나갔긔. 심장이 쿵쾅거리긔'; T.stam -= 20; T.hurt = 1; return '물릴 뻔해서 넘어졌긔… 체력 −20'; }]]},
  {id:'market', c:C => C.area === 'abr' && !C.watch, t:'현지 파충류 농장 겸 샵을 발견했긔. 정식 번식 개체(CB)를 팔고 있긔', o:[
    ['구경해보기', T => { T.shop = 1; return '정식 서류가 있는 CB 개체를 싸게 살 수 있긔 (결과 화면에서 선택)'; }],
    ['채집에 집중하기', T => '시간 아끼러 그냥 지나갔긔']]},
  {id:'lost', c:() => true, t:'길을 잃은 것 같긔…', o:[
    ['지도 앱·가이드 따라가긔', T => { if (T.guide) return '가이드가 바로 길을 찾아줬긔'; if (rnd() < .6) return '겨우 길을 찾았긔'; T.hrs += 2; T.stam -= 8; return '한참 헤맸긔 (+2시간, 체력 −8)'; }],
    ['감으로 숲 안쪽으로', T => { if (rnd() < .5){ T.luck += 1; return '우연히 좋은 포인트를 찾았긔! (운 +1)'; } T.hrs += 3; T.stam -= 12; return '더 깊이 헤맸긔… (+3시간, 체력 −12)'; }]]},
  {id:'line', c:C => C.area === 'abr' && !C.watch, t:'허가 구역 밖에서 희귀종 그림자가 보이긔…', o:[
    ['허가 구역 밖으로 들어가긔', T => { if (rnd() < .45){ const fine = 300; spendCoins(Math.min(S.coins, fine), 'fine'); T.caught = 1; S.rep = S.rep || {xp:0}; S.rep.xp = Math.max(0, S.rep.xp - 30); return `레인저에게 적발됐긔! 벌금 ${fine}코인에 채집물 전부 압수, 평판도 깎였긔`; } T.luck += 3; T.illegal = 1; return '들키지 않았긔… 하지만 마음이 편하진 않긔 (운 +3)'; }],
    ['규칙 지키기', T => { S.rep = S.rep || {xp:0}; S.rep.xp += 4; return '허가 구역 안에서만 하기로 했긔. 현지 연구원이 좋게 봐줬긔 (평판 +4)'; }]]},
  {id:'sap', c:C => ['hill', 'jeju', 'night'].includes(C.id), t:'참나무에서 수액이 흐르는 자리를 발견했긔!', o:[
    ['밤까지 기다렸다가 확인 (+3시간)', T => { T.hrs += 3; T.beetle = 2; return '수액 냄새에 장수풍뎅이·사슴벌레가 모여들기 시작하긔!'; }],
    ['위치만 기억하고 계속 이동', T => { T.beetle = 1; return '근처를 꼼꼼히 보기로 했긔'; }]]},
  {id:'river', c:C => !!C.wet, t:'물이 불어난 개울을 건너야 하긔', o:[
    ['그냥 건너기', T => { if (hasGear('boots') || rnd() < .5){ T.luck += 1; return '건너편은 아무도 안 와본 곳 같긔 (운 +1)'; } T.stam -= 15; return '발이 미끄러져 흠뻑 젖었긔 (체력 −15)'; }],
    ['이쪽 기슭만 보기', T => '안전하게 이쪽만 둘러봤긔']]},
  {id:'photo', c:() => true, t:'숨이 멎을 만큼 멋진 장면을 봤긔', o:[
    ['사진으로 남기기', T => { T.snap = 1; return '앨범에 남겼긔'; }],
    ['눈으로만 담기', T => { T.stam += 5; return '한참을 바라봤긔 (체력 +5)'; }]]},
];
let COL = null;
function renderCollect(){
  const el = $('colL'); if (!el) return; const st = stam(), tab = S.colTab || 'dom';
  const gear = Object.entries(COLGEAR).map(([k, G]) => `<button class="mini${hasGear(k) ? ' on' : ''}" data-gear="${k}" title="${G.d}">${hasGear(k) ? '✓ ' : ''}${G.n}${hasGear(k) ? '' : ` ${G.price}`}</button>`).join('');
  el.innerHTML = `<div class="row" style="display:flex;gap:6px;margin-bottom:6px"><button class="mini${tab === 'dom' ? ' on' : ''}" data-ct="dom">🇰🇷 국내</button><button class="mini${tab === 'abr' ? ' on' : ''}" data-ct="abr">✈️ 해외 원정</button><button class="mini${tab === 'biz' ? ' on' : ''}" data-ct="biz">해외 출장</button></div>`
    + `<details><summary>채집 장비</summary><div class="bt" style="flex-wrap:wrap">${gear}</div></details>`
    + (tab === 'biz' ? businessTripCards() : '')
    + Object.entries(COLLECT).filter(([, C]) => C.area === tab).map(([k, C]) => { const lack = st.v < C.stam, poor = S.coins < C.cost;
      return `<div class="ib"><div class="field-species" data-field="${k}"></div><div class="t"><b>${C.ic} ${C.n}</b><span class="sub">${C.cost ? `${regDone(k) ? Math.round(C.cost * .75) : C.cost}코인 · ` : ''}${uiChip('체력 '+C.stam)} ${uiChip(C.hrs+'시간')}</span></div><details><summary>지역 정보</summary><div class="d">${C.d}${EXPEDITION_MORPHS[k] ? `<br>한정 모프: ${EXP_LIST[k].map(x => (x.tier === 2 ? '★' : '') + x.name).join(' · ')} · 산지 혈통 (★는 하이엔드, 드물게 나오긔)` : ''}</div></details>${C.area === 'abr' && regProg(k) ? (pg => `<div class="sub" style="margin:2px 0 4px">지역 도감 ${pg.a}/${pg.A}종${pg.B ? ` · 산지형 모프 ${pg.b}/${pg.B}` : ''}${regDone(k) ? ' · <b style="color:var(--good)">완성! 원정비 −25%·가이드 무료</b>' : ' · 다 모으면 원정비 −25%·가이드 무료'}</div>`)(regProg(k)) : ''}<div class="bt"><button class="hi" data-col="${k}" ${lack || poor ? 'disabled' : ''}>${lack ? '체력 부족' : poor ? '코인 부족' : C.area === 'abr' ? '원정 떠나기' : '채집하러 가긔'}</button></div></div>`; }).join('')
    + (tab === 'abr' ? '<details><summary>해외 원정 안내</summary><p>해외 원정에는 샵에서 만날 수 없는 모프와 종이 있긔. 노란 단서를 따라가면 한정 모프와 만날 수 있긔. 연구소 의뢰는 단골 주문 게시판에서 확인하긔.</p></details>' : '');
  el.querySelectorAll('[data-field]').forEach(row=>{
    const k=row.dataset.field,cv=document.createElement('canvas');cv.className='field-land';cv.width=144;cv.height=28;cv.setAttribute('aria-hidden','true');row.append(cv);
    const g=cv.getContext('2d'),dark=k==='night',sand=['desert','aus'].includes(k),wet=['valley','newcal','sea'].includes(k);
    function box(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
    box(0,0,144,28,dark?'#353452':sand?'#eab692':'#8dc5c2');
    box(117,3,5,4,dark?'#f7dfa0':'#fff1b7');box(118,2,3,6,dark?'#f7dfa0':'#fff1b7');
    for(let x=0;x<144;x+=2){
      const h=Math.round(5*Math.sin(x*.045)+2*Math.cos(x*.17));
      box(x,12+h,2,18,sand?'#cd9069':dark?'#4c4961':'#729d93');
      box(x,18+Math.round(4*Math.sin(x*.07+2)),2,15,sand?'#ac735f':dark?'#353d50':'#527d70');
    }
    box(0,23,144,5,wet?'#75aaa6':sand?'#d7986b':dark?'#414951':'#87a263');
    if(!sand)for(const [x,y] of [[2,5],[9,8],[128,6],[138,3]]){box(x+2,y+9,2,10,'#634f4d');for(let i=0;i<4;i++)box(x+2-i,y+2*i,2+i*2,3,dark?'#293b41':'#386853');}
    const species=COLLECT[row.dataset.field].loot.filter(([type])=>type==='s'||type==='o').slice(0,3);
    for(const [,id] of species){const cv=document.createElement('canvas');cv.width=48;cv.height=36;cv.title=SPI[id].n;cv.setAttribute('aria-label',SPI[id].n);row.append(cv);drawThumb(cv,id,false);}
  });
  el.querySelectorAll('[data-ct]').forEach(b => b.onclick = () => { S.colTab = b.dataset.ct; renderCollect(); });
  el.querySelectorAll('[data-gear]').forEach(b => b.onclick = () => { const k = b.dataset.gear, G = COLGEAR[k]; if (hasGear(k)){ toast(`${G.n}: ${G.d}`); return; } if (S.coins < G.price){ toast('코인이 부족하긔'); return; } spendCoins(G.price, 'gear'); S.cgear = S.cgear || {}; S.cgear[k] = 1; addLog(`채집 장비 「${G.n}」을(를) 샀긔`); save(); renderTop(); renderCollect(); });
  el.querySelectorAll('[data-col]').forEach(b => b.onclick = () => startCollect(b.dataset.col));
  el.querySelectorAll('[data-biz]').forEach(b => b.onclick = () => openBusinessTrip(b.dataset.biz));
}
const BUSINESS_TRIPS = {
  japan:{n:'일본 곤충 교류전',rep:0,cost:360,hrs:24,shop:'pet2',reward:18,line:'대회 운영자와 견학하고 브리더를 만나긔.',ids:['kabuto','stag','giraffa']},
  singapore:{n:'싱가포르 수초 박람회',rep:100,cost:750,hrs:36,shop:'aq0',reward:40,line:'수초 레이아웃과 관상 수조를 둘러보긔.',ids:[]},
  papua:{n:'뉴기니 브리더 교류',rep:300,cost:1200,hrs:48,shop:'pet1',reward:70,line:'수목성 종의 번식 기록을 살펴보고 현지 브리더와 교류하긔.',ids:['gtp','treegreen','treeblue','treeblack','treegold']},
};
const TRIP_WORKSHOPS={
  japan:{venue:'곤충 교류전 계량대',ask:'첫 참가자가 힘은 충분한데 자꾸 선공을 빼앗긴대요. 어떤 시범을 볼까요?',choices:['가지 건너기 시범','밀어내기 시범'],lesson:['속도 훈련','공격 훈련'],kit:['jelly','jelly']},
  singapore:{venue:'수초 조성 실습장',ask:'전경의 빈 자리와 중경의 그늘 중 한 곳을 맡아 달래요. 어느 쪽을 심을까요?',choices:['전경에 모스 활착','중경에 음성수초 배치'],lesson:['윌로우 모스','아누비아스 나나'],kit:['moss','anubias']},
  papua:{venue:'브리더의 사육 기록실',ask:'다음 입고에 쓸 자료를 한 묶음 가져갈 수 있어요. 어떤 기록을 볼까요?',choices:['수목성 뱀의 급여 기록','모니터의 먹이 반응 기록'],lesson:['먹이용 마우스','두비아'],kit:['mouse','dubia']}
};
function businessTripCards(){
  return Object.entries(BUSINESS_TRIPS).map(([key,t]) => '<div class="ib"><div class="t"><b>'+t.n+'</b><span class="sub">'+t.cost+'코인 · '+t.hrs+'시간</span></div><div class="d">'+t.line+' 평판 '+t.rep+'부터</div><button data-biz="'+key+'">'+(S.businessVisit?.key===key?'현지 일정 이어가긔':S.tripReports?.[key]?'출장 · 지난 보고서':'출장 일정 보기')+'</button></div>').join('');
}
function tripReport(key){
  const t=BUSINESS_TRIPS[key],d=S.tripReports[key],w=TRIP_WORKSHOPS[key],fee=id=>Math.round(SPI[id].price*(d.contract?.8:1));
  modal('<h2>'+t.n+' 보고서</h2><p>'+w.choices[d.route]+' · '+d.result+'</p><p>평판 +'+t.reward+' · 샵 친밀도 +15</p>'+t.ids.map(id=>'<button data-book="'+id+'" '+(d.booked.includes(id)?'disabled':'')+'>'+SPI[id].n+' · '+(d.booked.includes(id)?'예약 완료':fee(id)+'코인 예약')+'</button>').join('')+'<button id="mClose">닫기</button>');
  document.querySelectorAll('[data-book]').forEach(b=>b.onclick=()=>{
    const id=b.dataset.book,price=fee(id);if(d.booked.includes(id)||!b.isConnected)return;if(S.coins<price){toast('예약할 코인이 부족하긔');return;}
    spendCoins(price,'shop');d.booked.push(id);S.nursery.push({id:gid(),sp:id,ready:true,cb:1,from:t.n,label:'출장 예약',babies:[{morph:0,sex:rnd()<.5?'M':'F',sale:false}]});save();renderTop();tripReport(key);
  });
}
function openBusinessTrip(key){
  if(S.businessVisit)key=S.businessVisit.key;
  const t=BUSINESS_TRIPS[key],w=TRIP_WORKSHOPS[key],v=S.businessVisit;
  if(!v){
    const eligible=()=>!COL&&!S.businessVisit&&S.lastBusinessTrip!==realDay()&&(S.rep?.xp||0)>=t.rep&&S.coins>=t.cost&&stam().v>=30;
    modal('<h2>'+t.n+'</h2><p>'+t.line+'</p><p>교통비 '+t.cost+'코인 · 체력 30 · '+t.hrs+'시간 · 필요 평판 '+t.rep+'</p><button id="bBizGo" '+(eligible()?'':'disabled')+'>출발</button>'+(S.tripReports?.[key]?'<button id="oldReport">지난 보고서 · 예약</button>':'')+'<button id="mClose">닫기</button>');
    if($('oldReport'))$('oldReport').onclick=()=>tripReport(key);
    $('bBizGo').onclick=()=>{if(!eligible()||!useStam(30))return;S.lastBusinessTrip=realDay();spendCoins(t.cost,'trip');S.businessVisit={key,route:null};advance(t.hrs/2);save();renderAll();openBusinessTrip(key);};return;
  }
  const first=v.route===null;
  const supply=key==='singapore'?w.lesson[v.route]:key==='japan'?'곤충젤리':w.lesson[v.route];
  const options=first?w.choices:['실습 재료 받기 · '+supply+' ×'+(key==='singapore'?3:12),t.ids.length?'현지 공급 계약 · 예약가 20% 할인':'전시 해설 맡기 · 후원금 240코인'];
  modal('<h2>'+w.venue+'</h2><p class="sub">현지 일정 '+(first?'1 / 2':'2 / 2')+'</p><p>'+(first?w.ask:w.choices[v.route]+' 기록을 정리했긔. 남은 시간은 어떻게 쓰시긔?')+'</p>'+options.map((n,i)=>'<button data-itinerary="'+i+'">'+n+'</button>').join('')+'<button id="mClose">나중에 이어가긔</button>');
  document.querySelectorAll('[data-itinerary]').forEach(b=>b.onclick=()=>{
    if(!b.isConnected||S.businessVisit!==v)return;const choice=Number(b.dataset.itinerary);
    if(first){v.route=choice;save();openBusinessTrip(key);return;}
    const id=w.kit[v.route];if(!choice){const bag=key==='singapore'?(aqInit().dinv||={}):S.inv;bag[id]=(bag[id]||0)+(key==='singapore'?3:12);}
    else if(!t.ids.length)addCoins(240,'exhibit');
    if(key==='japan'){S.drillVouchers||={};const skill=v.route?'atk':'spd';S.drillVouchers[skill]=(S.drillVouchers[skill]||0)+3;}
    S.tripReports||={};S.tripReports[key]={route:v.route,contract:!!choice,result:options[choice]+(key==='japan'?' · '+w.lesson[v.route]+' 무료권 3장':''),booked:[]};
    delete S.businessVisit;S.rep||={xp:0};S.rep.xp+=t.reward;const rel=shopRelation(t.shop);rel.xp=Math.min(VN_MAX,rel.xp+15);
    advance(t.hrs/2);addLog(t.n+' 완료 · '+options[choice]);save();renderAll();renderJob();tripReport(key);
  });
}
function rollLoot(C, T){
  const L = C.loot.map(l => { let w = l[2]; if (l[0] === 'x') w = Math.max(4, w * (EXPEDITION_MORPHS[C.id] ? .55 : 1) - T.luck * 6 - (C.night && hasGear('lamp') ? 8 : 0));
    else if (l[0] === 's' || l[0] === 'o'){ const sp = SPI[l[1]]; if (sp && sp.rar >= 3) w *= 1 + T.luck * .35; if (T.wetBonus && sp && sp.g === 'amph') w *= 1.6; if (T.beetle && sp && sp.beetle) w *= 1 + T.beetle * .6; } return [l, w]; });
  const tot = L.reduce((t, x) => t + x[1], 0); let r = rnd() * tot; for (const [l, w] of L){ r -= w; if (r <= 0) return l; } return L[L.length - 1][0];
}
function startCollect(k){
  const C = Object.assign({id:k}, COLLECT[k]); if (COL) return; const rd = regDone(k), gfee = rd ? 0 : 150; if (rd) C.cost = Math.round(C.cost * .75);
  if (S.coins < C.cost){ toast('코인이 부족하긔'); return; }
  const go = guide => { const m = useStam(C.stam); if (!m) return; spendCoins(C.cost + (guide ? gfee : 0), 'trip');
    COL = {k, C, guide, luck:(guide ? 1 : 0) + (C.wet && hasGear('boots') ? 1 : 0), left:3 + (EXPEDITION_MORPHS[k] ? 1 : 0) + (hasGear('net') ? 1 : 0), captureBatch:gid(), hrs:C.hrs, stam:0, found:[], obs:[], evs:[...CEV].filter(e => e.c(C, COL)).sort(() => rnd() - .5).slice(0, C.ev), step:0};
    renderTop(); colEvent(); };
  if (C.area === 'abr') modal(`<h2>${C.ic} ${C.n}</h2><div>${uiChip("교통비 "+C.cost)}${uiChip("체력 "+C.stam)}${uiChip(C.hrs+"시간")}</div><details><summary>원정 안내</summary><p>${C.d}</p><small>${helperOn()?"도우미 계약 중":"부재 중에는 단골 샵에 호텔링을 맡길 수 있긔"} · 가이드 동행 시 운 +1, 길 잃지 않음</small></details><div class="row" style="display:flex;gap:6px;flex-wrap:wrap"><button class="hi" id="cgo1">가이드 동행 · ${gfee ? gfee+'코인' : '무료'}</button><button id="cgo0">혼자 떠나기</button><button id="cgoN">취소</button></div>`),
    $('cgo1').onclick = () => { if (S.coins < C.cost + gfee){ toast('코인이 부족하긔'); return; } closeModal(); go(1); }, $('cgo0').onclick = () => { closeModal(); go(0); }, $('cgoN').onclick = closeModal;
  else go(0);
}
function colEvent(){
  const T = COL, C = T.C; if (!T) return;
  if (T.caught || T.step >= T.evs.length){ colDig(); return; }
  const E = T.evs[T.step];
  modal(`<h2>${C.ic} ${C.n}</h2><p class="sub" style="margin:0">${T.step + 1} / ${T.evs.length} · 운 ${T.luck} · 기회 ${T.left}</p><p style="margin:10px 0;font-size:17px">${E.t}</p><div class="row" style="display:flex;flex-direction:column;gap:6px">${E.o.map((o, i) => `<button class="${i ? '' : 'hi'}" data-o="${i}">${o[0]}</button>`).join('')}</div><div class="sub" id="cevFb" style="margin-top:8px"></div>`);
  document.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { const msg = E.o[+b.dataset.o][1](T); document.querySelectorAll('[data-o]').forEach(x => x.disabled = true); $('cevFb').textContent = msg; T.step++; renderTop();
    const nx = document.createElement('button'); nx.className = 'hi'; nx.textContent = T.caught ? '돌아가긔' : T.step >= T.evs.length ? '채집 포인트로' : '계속 가긔'; nx.style.marginTop = '8px'; nx.onclick = colEvent; $('cevFb').after(nx); });
}
/* ===== 채집 필드: 풍경 속 탐색 포인트 + 단서 읽기 + 잡기 타이밍 ===== */
const FW = 128, FH = 80;
const BIOME = {   // 하늘·먼 배경·땅 색, 탐색 포인트 구성
  park:{sky:['#BFE0F0', '#E4F2E0'], far:'#8CC07A', gr:['#6EA850', '#5A9440'], spots:['leaf', 'rock', 'bush', 'leaf', 'rock', 'grass']},
  night:{sky:['#141A34', '#2A2E50'], far:'#20283E', gr:['#2E3A2A', '#262E22'], night:1, spots:['lamp', 'grass', 'rock', 'leaf', 'bush', 'lamp']},
  hill:{sky:['#A8D4E8', '#D8ECD8'], far:'#4E8A44', gr:['#5A7A3A', '#4A6830'], spots:['bark', 'log', 'leaf', 'rock', 'bark', 'leaf']},
  valley:{sky:['#B8DCEC', '#E0F0EC'], far:'#5A9A6A', gr:['#7A8A6A', '#6A7A5A'], spots:['pond', 'rock', 'rock', 'pond', 'leaf', 'log']},
  jeju:{sky:['#9AC8DC', '#CDE6D8'], far:'#2E6A40', gr:['#3E5A30', '#344E28'], spots:['bark', 'rock', 'log', 'bark', 'leaf', 'rock']},
  sea:{sky:['#8AC4B8', '#CDE8C8'], far:'#1E6A3A', gr:['#3A5A2A', '#2E4A22'], spots:['bark', 'leaf', 'pond', 'log', 'bush', 'bark']},
  mada:{sky:['#A8D0C8', '#E2EED0'], far:'#3A7A44', gr:['#6A5A3A', '#5A4A30'], spots:['bark', 'leaf', 'log', 'bush', 'rock', 'bark']},
  latam:{sky:['#7ABCA8', '#C8E6C0'], far:'#1A5E34', gr:['#2E4E26', '#26421E'], spots:['leaf', 'pond', 'bark', 'bush', 'log', 'pond']},
  desert:{sky:['#F0C888', '#F8E4B8'], far:'#D8A86A', gr:['#E4C48A', '#D6B47A'], spots:['rock', 'grass', 'rock', 'sand', 'sand', 'rock']},
  newcal:{sky:['#9ACCD8', '#D4ECD8'], far:'#2E6E44', gr:['#4A5E34', '#3E5028'], spots:['bark', 'bark', 'leaf', 'bush', 'log', 'bark']},
  aus:{sky:['#F0B878', '#F8DCA8'], far:'#C87A4A', gr:['#C8844E', '#B8743E'], spots:['rock', 'grass', 'bush', 'rock', 'log', 'bark']},
};
const SPOTN = {leaf:'낙엽 더미', rock:'돌', bush:'덤불', grass:'풀숲', lamp:'가로등 아래', bark:'나무껍질', log:'쓰러진 통나무', pond:'물웅덩이', sand:'모래 구멍'};
const AGI = sp => sp.spr.k === 'frog' ? 34 : sp.g === 'amph' ? 26 : GECKO.has(sp.id) ? 30 : sp.g === 'liz' ? 26 : sp.g === 'rod' ? 28 : sp.g === 'snake' ? 18 : sp.beetle ? 0 : sp.g === 'arth' ? 14 : 12;
function fieldSpots(C, T){
  const B = BIOME[C.id] || BIOME.park, n = B.spots.length;
  return B.spots.map((k, i) => { const x = 12 + i * (104 / (n - 1)) + (rnd() * 6 - 3), y = 52 + (i % 2) * 12 + rnd() * 4; return {k, x:Math.round(x), y:Math.round(y), loot:null, clue:null, done:0}; });
}
function fieldClue(C, T, s){
  const l = s.loot, sp = l && (l[0] === 's' || l[0] === 'o') && SPI[l[1]], night = (BIOME[C.id] || {}).night || T.nightOn;
  if (sp){ if (sp.g === 'amph') return s.k === 'pond' || rnd() < .5 ? 'ripple' : 'rustle';
    if (night && (sp.g === 'liz' || sp.g === 'arth')) return hasGear('lamp') || rnd() < .35 ? 'eyes' : null;
    if (sp.beetle) return rnd() < .7 ? 'rustle' : 'tracks';
    return rnd() < .75 ? (rnd() < .5 ? 'rustle' : 'tracks') : null; }
  if (l && l[0] === 'f') return rnd() < .45 ? 'rustle' : null;
  return rnd() < .22 ? 'rustle' : null;     // 바람에 흔들린 가짜 단서
}
function fieldPlace(C, T, s){ s.loot = rollLoot(C, T); s.clue = fieldClue(C, T, s); }
function drawField(cv, C, T, t){
  const g = cv.getContext('2d'), B = BIOME[C.id] || BIOME.park;
  for (let y = 0; y < 40; y++){ g.fillStyle = y < 20 ? B.sky[0] : B.sky[1]; g.fillRect(0, y, FW, 1); }
  if (B.night){ g.fillStyle = '#F4EEDC'; [[14, 6], [40, 10], [70, 4], [98, 12], [118, 7]].forEach(([x, y]) => g.fillRect(x, y, 1, 1)); g.fillStyle = '#F2E6B0'; g.fillRect(100, 5, 4, 4); }
  g.fillStyle = B.far; for (let x = 0; x < FW; x++){ const h = 6 + Math.round(Math.sin(x * .09) * 3 + Math.sin(x * .23 + 1) * 2); g.fillRect(x, 40 - h, 1, h); }
  for (let y = 40; y < FH; y++){ g.fillStyle = y % 7 < 4 ? B.gr[0] : B.gr[1]; g.fillRect(0, y, FW, 1); }
  T.spots.forEach((s, i) => {
    const x = s.x, y = s.y, sh = s.done ? 0 : (s.clue === 'rustle' && Math.floor(t / 6) % 4 === 0 ? (i % 2 ? 1 : -1) : 0);
    g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(x - 7, y + 1, 14, 2);
    const R = (c, a, b, w, h) => { g.fillStyle = c; g.fillRect(Math.round(x + a + sh), Math.round(y + b), w, h); };
    if (s.k === 'rock' || s.k === 'sand'){ R(s.k === 'sand' ? '#B89A62' : '#7A7670', -7, -6, 14, 6); R(s.k === 'sand' ? '#CDB078' : '#9A948C', -5, -8, 10, 3); R('#5A5650', -7, -1, 14, 1); if (s.k === 'sand'){ R('#4A3A22', -2, -4, 4, 3); } }
    else if (s.k === 'leaf'){ ['#B8782E', '#D89A3A', '#8A5A22', '#C8862E'].forEach((c, j) => R(c, -7 + j * 3, -4 - (j % 2) * 2, 5, 3)); R('#6A4418', -6, -1, 12, 1); }
    else if (s.k === 'bush' || s.k === 'grass'){ const c = s.k === 'bush' ? ['#3E7A34', '#2E6228', '#56963E'] : ['#6AA84A', '#4E8A34', '#86C05A']; for (let j = 0; j < 7; j++) R(c[j % 3], -7 + j * 2, -(s.k === 'bush' ? 9 : 6) + (j % 3), 2, s.k === 'bush' ? 9 : 6); }
    else if (s.k === 'log'){ R('#6A4428', -9, -5, 18, 5); R('#C8A070', 7, -5, 3, 5); R('#8A5A34', -9, -5, 18, 1); R('#3A2414', 8, -4, 1, 3); }
    else if (s.k === 'bark'){ R('#5A3A22', -3, -26, 7, 26); R('#6E4A2C', -2, -26, 2, 26); R('#3A2414', 2, -18, 1, 4); R('#3A2414', -2, -10, 1, 3); R('#4E8A30', -6, -28, 13, 4); }
    else if (s.k === 'pond'){ R('#3A6A8A', -9, -2, 18, 4); R('#5A9AC0', -7, -2, 14, 2); if (s.clue === 'ripple' && !s.done){ const r = (t >> 2) % 6; g.strokeStyle = 'rgba(220,240,255,.8)'; g.strokeRect(Math.round(x - r), y - 1, r * 2 + 1, 1); } }
    else if (s.k === 'lamp'){ R('#3A3A44', -1, -34, 2, 34); R('#5A5A64', -4, -36, 8, 2); g.fillStyle = 'rgba(255,230,140,.18)'; g.beginPath(); g.moveTo(x - 1, y - 34); g.lineTo(x - 12, y); g.lineTo(x + 12, y); g.closePath(); g.fill(); R('#FFE88A', -2, -34, 4, 1); }
    if (!s.done){
      if (s.regional){ g.fillStyle = '#FFD447'; g.fillRect(x-1,y-22,2,5); g.fillRect(x-1,y-16,2,2); }
      if (s.clue === 'eyes' && Math.floor(t / 10) % 5 !== 0){ g.fillStyle = '#F2E860'; g.fillRect(x - 2, y - 3, 1, 1); g.fillRect(x + 1, y - 3, 1, 1); }
      if (s.clue === 'tracks'){ g.fillStyle = 'rgba(40,24,10,.55)'; [[-12, 2], [-9, 1], [-6, 2], [-3, 1]].forEach(([a, b]) => g.fillRect(x + a, y + b, 1, 1)); }
    } else { g.fillStyle = s.done === 2 ? '#F2E860' : '#E8E4DC'; g.font = '6px monospace'; g.fillText(s.done === 2 ? '✓' : '·', x - 2, y - 10); }
  });
}
var FIELD = null;
function colDig(){
  const T = COL, C = T.C;
  if (T.caught){ colEnd(); return; }
  T.left = Math.max(1, T.left); T.spots = fieldSpots(C, T); T.spots.forEach(s => fieldPlace(C, T, s));
  if (EXPEDITION_MORPHS[C.id] && T.spots.length){
    const lead = T.spots[0];
    const ex = expPick(C.id); lead.loot = ['s', ex.sp, 1]; lead.regional = ex.name; lead.clue = 'eyes'; lead.hi = ex.tier === 2;
  }
  modal(`<h2>${C.ic} ${C.n}</h2><p class="sub" style="margin:0">단서를 보고 ${C.watch ? '관찰할' : '뒤져볼'} 곳을 고르시긔 · 남은 기회 <b id="colN">${T.left}</b> · 운 ${T.luck}</p>
    <canvas id="fCv" width="${FW}" height="${FH}" style="width:100%;image-rendering:pixelated;border-radius:8px;margin:8px 0;cursor:pointer;touch-action:manipulation"></canvas>
    <div class="sub" id="colFb" style="min-height:2.6em;line-height:1.4">${EXPEDITION_MORPHS[C.id] ? '노란 표시가 있는 자리에서 한정 모프를 만날 수 있긔.' : '흔들리는 낙엽, 반짝이는 눈, 물결, 발자국… 진짜 단서일까 바람일까긔?'}</div>
    <div id="fCatch" hidden style="margin:6px 0"><div style="position:relative;height:18px;background:#2A2018;border-radius:9px;overflow:hidden"><i id="fZone" style="position:absolute;top:0;bottom:0;background:#5EA84A"></i><i id="fMark" style="position:absolute;top:0;bottom:0;width:4px;background:#F4EEDC"></i></div><button class="hi" id="fGrab" style="width:100%;margin-top:6px">잡기!</button></div>
    <div class="row" style="display:flex;gap:6px;flex-wrap:wrap"><button id="fWait">숨죽이고 기다리기 (기회 −1)</button><button id="colDone" class="hi" hidden>정리하고 돌아가긔</button></div>`);
  const cv = $('fCv'); FIELD = {t:0, raf:0, catching:null};
  const loop = () => { if (!FIELD || !$('fCv')) return; FIELD.t++; drawField(cv, C, T, FIELD.t); fieldCatchTick(); FIELD.raf = requestAnimationFrame(loop); }; loop();
  const fb = m => { $('colFb').textContent = m; }, useTurn = () => { T.left--; $('colN').textContent = T.left; if (T.left <= 0) $('fWait').disabled = true; };
  cv.onclick = ev => { if (!COL || FIELD.catching || T.left <= 0) return; const r = cv.getBoundingClientRect(), mx = (ev.clientX - r.left) / r.width * FW, my = (ev.clientY - r.top) / r.height * FH;
    const s = T.spots.filter(s => !s.done).sort((a, b) => Math.hypot(a.x - mx, a.y - 4 - my) - Math.hypot(b.x - mx, b.y - 4 - my))[0]; if (!s || Math.hypot(s.x - mx, s.y - 4 - my) > 16) return;
    useTurn(); const l = s.loot;
    if (l[0] === 'f'){ const n = l[3] + Math.floor(rnd() * (l[4] - l[3] + 1)); S.inv[l[1]] = (S.inv[l[1]] || 0) + n; s.done = 2; fb(`${SPOTN[s.k]}을(를) 들춰보니 ${FOODS[l[1]].n} ${n}회분이 있었긔!`); T.found.push(`${FOODS[l[1]].n} ${n}회분`); bump('wcfood', n); }
    else if (l[0] === 's' || l[0] === 'o'){ const sp = SPI[l[1]]; fb(`${SPOTN[s.k]}에서 ${sp.n}이(가) 보이긔! ${l[0] === 'o' ? '초점 맞춰서 찍으시긔' : '놓치기 전에 잡으시긔'}`); fieldStartCatch(s, sp, l[0] === 'o'); }
    else { s.done = 1; fb(pick([`${SPOTN[s.k]} 밑엔 개미만 있긔`, '바람에 흔들린 거였긔…', '아무것도 없긔', '거미줄만 잔뜩이긔'])); }
    if (T.left <= 0 && !FIELD.catching) $('colDone').hidden = false; };
  $('fWait').onclick = () => { if (FIELD.catching || T.left <= 0) return; useTurn(); if (T.left <= 0) $('colDone').hidden = false; T.nightOn = 1;
    let moved = 0; T.spots.forEach(s => { if (s.done === 1 && rnd() < .3){ s.done = 0; fieldPlace(C, T, s); if (s.loot[0] !== 'x') moved++; } else if (!s.done) s.clue = fieldClue(C, T, s); });
    fb(moved ? '가만히 기다렸더니 빈자리에 뭔가 들어온 것 같긔…' : '숨죽이고 지켜봤긔. 단서가 조금 달라 보이긔'); };
  $('colDone').onclick = () => { if (FIELD) cancelAnimationFrame(FIELD.raf); FIELD = null; colEnd(); };
}
function fieldStartCatch(s, sp, photo){
  /* 속도는 초당 %로(화면 주사율과 무관), 판정은 손가락이 닿은 순간 기준 — 예전엔 프레임마다 움직여서 120Hz 폰에선 두 배 빨랐고, 탭 지연만큼 늦게 판정돼서 희귀종은 거의 못 잡았긔 */
  const zone = Math.max(14, 36 - AGI(sp) * .6 + COL.luck * 3 + (hasGear('net') ? 8 : 0) + (photo ? 10 : 0) + (s.regional ? 8 : 0)), speed = 40 + AGI(sp) * 1.5 - (photo ? 12 : 0);
  const z0 = 8 + rnd() * (92 - zone - 8);
  FIELD.catching = {s, sp, photo, zone, z0, pos:0, speed, t0:performance.now(), tries:(hasGear('kit') || s.regional) && !photo ? 2 : 1};
  $('fCatch').hidden = false; $('fWait').disabled = true; $('fZone').style.left = z0 + '%'; $('fZone').style.width = zone + '%'; $('fGrab').textContent = photo ? '📷 찰칵!' : '잡기!';
  const g = $('fGrab'); g.onclick = null; g.onpointerdown = ev => { ev.preventDefault(); fieldGrab(ev.timeStamp); };   // 누르는 순간 바로 (click은 손 뗄 때라 늦음)
}
function catchPos(K, t){ const d = Math.max(0, t - K.t0) / 1000 * K.speed, c = d % 196; return c <= 98 ? c : 196 - c; }
function fieldCatchTick(){ const K = FIELD && FIELD.catching; if (!K) return; K.pos = catchPos(K, performance.now()); const m = $('fMark'); if (m) m.style.left = K.pos + '%'; }
function fieldGrab(at){
  const K = FIELD && FIELD.catching; if (!K) return; const pos = catchPos(K, at || performance.now()), T = COL, hit = pos >= K.z0 - 3 && pos <= K.z0 + K.zone + 3, fb = m => { $('colFb').textContent = m; };
  if (hit){ K.s.done = 2;
    if (K.photo){ T.obs.push(K.sp.id); S.dex[K.sp.id] = S.dex[K.sp.id] || 0; fb(`야생 ${K.sp.n}을(를) 선명하게 찍었긔! 📷`); }
    else { colCatch(K.sp.id, K.s.regional); fb(`${K.sp.n}을(를) 조심스럽게 잡았긔!${K.sp.rar >= 3 ? ' 희귀종이긔!!' : ''} (보관함으로)`); } }
  else if (--K.tries > 0){ fb('아깝긔! 한 번 더!'); K.t0 = performance.now(); K.speed *= 1.1; return; }
  else { K.s.done = 1; fb(K.photo ? '흔들려서 사진이 안 나왔긔… 날아가버렸긔' : pick([`${K.sp.n}이(가) 후다닥 도망갔긔!`, '손끝에서 빠져나갔긔…', '폴짝 뛰어서 사라졌긔']));
    if (K.sp.g === 'snake' && !K.photo && rnd() < .3){ const st = stam(); st.v = Math.max(0, st.v - 6); fb(`${K.sp.n}한테 살짝 물렸긔… 독은 없지만 따끔하긔 (체력 −6)`); } }
  FIELD.catching = null; $('fCatch').hidden = true; $('fWait').disabled = T.left <= 0; if (T.left <= 0) $('colDone').hidden = false;
}

function colCatch(id, regional = false){ const T = COL, sp = SPI[id];
  const origin = EXP_LIST[T.k] ? T.k : null, ex = typeof regional === 'string' ? regional : (origin && rnd() < .15 ? (expPick(origin, id) || {}).name : null);
  const morph = ex && mIdx(sp, ex) >= 0 ? mIdx(sp, ex) : 0; regMark(T.k, id, morph ? sp.morphs[morph].n : null); if (morph && sp.morphs[morph].hi) T.hiFound = 1;
  const st = sp.beetle ? (rnd() < .5 ? 0 : 2) : sp.colony ? 2 : (rnd() < .4 ? 1 : 2); const bb = {morph, origin, sex:sp.colony ? null : (rnd() < .5 ? 'M' : 'F'), stage:st, sale:false};
  let n = S.nursery.find(x => x.wc && x.sp === sp.id && x.captureBatch === T.captureBatch); if (!n){ n = {id:gid(),sp:sp.id, wc:1, ready:true, from:T.C.n, captureBatch:T.captureBatch, babies:[], label:'채집'}; S.nursery.push(n); } n.babies.push(bb);
  if (T.C.area === 'abr') n.abr = 1; if (hasGear('kit')) n.kit = 1;
  T.found.push(sp.n + (morph ? ' · ' + (sp.morphs[morph].hi ? '★하이엔드 ' : '') + sp.morphs[morph].n : '')); S.dex[sp.id] = S.dex[sp.id] || 0; bump('wc'); if (T.C.area === 'abr') bump('wcabr'); }
function colEnd(){
  const T = COL, C = T.C; if (!T) return;
  if (T.caught){ S.nursery = S.nursery.filter(n => n.captureBatch !== T.captureBatch); T.found = []; }
  // 트랩: 돌아갈 때 추가 획득
  if (!T.caught && hasGear('trap')){ const l = rollLoot(C, Object.assign({}, T, {luck:T.luck + 1})); if (l[0] === 'f'){ const n = l[3] + 2; S.inv[l[1]] = (S.inv[l[1]] || 0) + n; T.found.push(`(트랩) ${FOODS[l[1]].n} ${n}회분`); } else if (l[0] === 's'){ colCatch(l[1]); T.found[T.found.length - 1] = '(트랩) ' + T.found[T.found.length - 1]; } }
  if (T.snap || T.obs.length){ S.album = S.album || []; S.album.unshift({pid:null, name:C.n, sp:T.obs[0] || (S.pets[0] || {}).sp, morph:0, stage:2, d:dayOf(), cap:`${C.n}에서 찍은 사진${T.obs.length ? ' · 야생 ' + T.obs.map(i => SPI[i].n).join(', ') : ''}`}); if (S.album.length > 40) S.album.length = 40; }
  if (T.obs.length){ S.rep = S.rep || {xp:0}; S.rep.xp += T.obs.length * 2; T.obs.forEach(id => regMark(T.k, id)); }
  if (T.stam){ const st = stam(); st.v = Math.max(0, Math.min(stamMax(), st.v + T.stam)); }
  const shopList = T.shop && !T.caught ? C.loot.filter(l => l[0] === 's' && SPI[l[1]] && !EXPEDITION_ONLY.has(l[1])).slice(0, 3) : [];
  addLog(`${C.n} ${C.area === 'abr' ? '원정' : '채집'}: ${T.found.length ? T.found.join(', ') : '빈손'}`);
  const hrs = T.hrs; COL = null;
  modal(`<h2>${C.ic} ${C.area === 'abr' ? '원정 끝!' : '채집 끝!'}</h2><div style="line-height:1.8;margin:8px 0">${T.found.length ? T.found.map(x => '· ' + x).join('<br>') : '· 빈손으로 돌아왔긔'}${T.obs.length ? `<br>· 관찰 기록 ${T.obs.length}건 (평판 +${T.obs.length * 2})` : ''}</div>${T.illegal ? '<p class="sub" style="color:var(--warn)">허가 구역 밖에서 잡은 개체는 서류가 없긔. 이번엔 운이 좋았을 뿐이긔</p>' : ''}${shopList.length ? `<p class="sub" style="margin:6px 0 2px">현지 농장의 정식 CB 개체</p><div class="bt" id="cbShop">${shopList.map(l => { const sp = SPI[l[1]]; return `<button data-cb="${sp.id}">${sp.n} ${Math.round(sp.price * .7)}</button>`; }).join('')}</div>` : ''}<p class="sub">${hrs >= 24 ? `집을 ${hrs}시간 비웠긔` : `${hrs}시간 다녀왔긔`}. 채집한 친구는 사육장 → 보관함에 있긔</p><button class="hi" id="colOk">집으로</button>`);
  document.querySelectorAll('[data-cb]').forEach(b => b.onclick = () => { const sp = SPI[b.dataset.cb], pr = Math.round(sp.price * .7); if (S.coins < pr){ toast('코인이 부족하긔'); return; } spendCoins(pr, 'pet_buy'); let n = S.nursery.find(x => !x.wc && x.sp === sp.id && x.ready && x.cb); if (!n){ n = {sp:sp.id, ready:true, cb:1, from:`${C.n} 농장`, label:'CB 입양', morphs:[0], babies:[]}; S.nursery.push(n); } n.babies.push({morph:0, sex:rnd() < .5 ? 'M' : 'F', sale:false}); b.disabled = true; b.textContent = `${sp.n} 샀긔`; renderTop(); });
  $('colOk').onclick = () => { closeModal(); if (hrs >= 6){ let left = Math.min(hrs, 72); while (left > 0){ const st = Math.min(12, left); advance(st); left -= st; if (!helperOn()) S.pets.filter(p=>!boarded(p)).forEach(p => careOne(p, 35)); } addLog(`${C.n}에 다녀오는 동안 ${hrs}시간이 흘렀긔${helperOn() ? '' : ' (떠나기 전에 먹이·물을 넉넉히 놓고 갔긔)'}`); } save(); renderAll(); renderJob(); };
  save(); renderTop();
}

function careOne(p, th = 60){
  const sp = SPI[p.sp], done = [], warn = [];
  // 먹이
  const fastNow = p.fast > 0 || (p.molt && p.molt.ph !== 'done') || (sp.beetle && p.stage === 1);
  if (!fastNow && p.food < th){
    const k = bestFood(p);
    if (!k) warn.push(`${p.name} 먹이 없음`);
    else {
      const diet = sp.beetle ? (p.stage === 0 ? LARVA_DIET : {jelly:1, fruit:.7}) : sp.diet, eff = diet[k], need = BIG.includes(sp.id) && p.stage === 2 ? 2 : 1, fd = FOODS[k], pr = p.pers || {};
      if ((S.inv[k] || 0) >= need){
        S.inv[k] -= need; if (sp.beetle && p.stage === 0) larvaEat(p, sp, k); if (ROD[sp.id]) rodAte(p, k); p.food = clamp(p.food + fd.v * eff); p.mood = clamp(p.mood + 4 * eff + (k === pr.fav ? 6 : 0) - (k === pr.hate ? 6 : 0)); p.poopT = 6 + Math.floor(rnd() * 6);
        if (sp.calc){ if ((fd.ins || fd.dust) && (S.inv.calc || 0) > 0 && p.calc < 80){ S.inv.calc--; p.calc = clamp(p.calc + 18); } else if (fd.calc) p.calc = clamp(p.calc + fd.calc); }
        done.push('밥');
      } else warn.push(`${p.name} ${fd.n} 부족`);
    }
  }
  // 물·습도
  if (sp.aq){ if (p.clean < th - 10){ p.clean = 100; p.poop = 0; p.water = 100; done.push('환수'); } }
  else {
    if (p.water < th) { p.water = 100; done.push('물'); }
    if (sp.g !== 'rod' && p.hum < sp.hum[0]){ p.hum = clamp(p.hum + 25); if (sp.mist) p.water = clamp(p.water + 22); done.push('분무'); }
    if (p.clean < th - 10){ p.clean = 100; p.poop = 0; done.push('청소'); }
    if (!sp.aq && (p.temp < sp.temp[0] || p.temp > sp.temp[1])){ const l0 = p.lamp; autoLamp(p); if (p.lamp !== l0) done.push('히터 조절'); else if (p.temp < sp.temp[0] && !EQ(p).heat) warn.push(`${p.name} 히팅 램프 없음`); }   // 전체 관리: 온도가 벗어나면 히터 단계도 맞추긔
  }
  if (p.sick) warn.push(`${p.name} 아픔`);
  if (p.stuck) warn.push(`${p.name} 탈피 껍질`);
  return {done, warn};
}
function careAll(){
  let n = 0, cr = 0; const warn = [];
  S.pets.forEach(p => { const pre = careSnap(p); const r = careOne(p, 75); if (r.done.length){ n++; cr += careReward(p, pre); } warn.push(...r.warn); });
  if (n){ quest('feed'); quest('clean'); }
  const fishCare=careTanks();
  save(); renderAll();
  if (!$('vAqua').hidden) renderAqua();
  toast('사육장 '+n+'마리 돌봄'+(cr?' · +'+cr+'코인':'')+' / 어항 '+fishCare+(warn.length?' / '+warn.slice(0,3).join(', '):''));
}
function boarded(target,h=S.gh){ return target.hotel && h < target.hotel.until; }
const HOTEL_CARE={pet0:'습도 맞춤 관리',pet1:'조용한 적응실',pet2:'활동 풍부화',aq0:'수초 정원 관리',aq1:'수질 집중 관리'};
function hotelService(t){
  const h=t.hotel;if(!h?.special)return;
  const key=h.shop;
  if(key==='pet0')t.hum=clamp((t.hum+prefH(t))/2);
  if(key==='pet1')t.mood=clamp(t.mood+5);
  if(key==='pet2'){t.mood=clamp(t.mood+2);if(FIGHT[t.sp]&&t.stage>=2)t.bxp=(t.bxp||0)+.5;}
  if(key==='aq0'){for(const o of t.scape)if(!o.pend&&AQD[o.k]?.plant)o.g=Math.min(1,(o.g||.6)+.06);for(const g of t.fish)g.mood=clamp(g.mood+2);}
  if(key==='aq1'){for(const k of ['nh3','no2','no3'])t.w[k]*=.85;t.algae*=.95;}
  h.visits=(h.visits||0)+1;projectProgress('hotel',key);
}
function checkoutHotel(t){const h=t.hotel;t.lastStay=h.name+' · '+(h.special?HOTEL_CARE[h.shop]+' '+(h.visits||0)+'회':'기본 돌봄');delete t.hotel;addLog(t.name+' 퇴실 · '+t.lastStay);}
function renderHotel(){
  const aq = storeKey.startsWith('aq'), el = $('shopG'), shop = aq ? AQUA_SHOPS[fishStore] : PET_SHOPS[petStore];
  const targets = aq ? aqInit().tanks.filter(t=>t.fish.length) : S.pets.filter(p=>shop.groups.includes(SPI[p.sp].g));
  const daily = (aq ? 40 : 28) - Math.floor(shopRelation(storeKey).xp/10);
  el.innerHTML='<div class="panel hotel"><h3>'+shop.n+' 호텔링</h3><p class="sub">'+'게임 하루 🪙'+daily+' · 먹이 포함</p><div id="hotelGuests"></div></div>';
  const list=$('hotelGuests');
  if(!targets.length) list.textContent=aq?'맡길 물고기가 있는 어항이 없긔.':'이 가게에서 맡을 수 있는 개체가 없긔.';
  for(const target of targets){
    const row=document.createElement('div');row.className='ib';
    const name=document.createElement('b');name.textContent=target.name;row.append(name);
    const actions=document.createElement('div');actions.className='bt';row.append(actions);list.append(row);
    if(boarded(target)){
      const h=target.hotel; const info=document.createElement('span');info.textContent=h.name+' · '+Math.ceil(h.until-S.gh)+'시간 남음';actions.append(info);
      if(h.shop===storeKey){const b=document.createElement('button');b.textContent='일찍 데려오기'; actions.append(b);b.onclick=()=>{checkoutHotel(target);save();renderShop();};}
    } else {const select=document.createElement('select'); select.setAttribute('aria-label','호텔 케어');select.innerHTML='<option>기본 돌봄</option><option>'+HOTEL_CARE[storeKey]+' · 하루 +12코인</option>';row.insertBefore(select,actions);if(target.lastStay){const memo=document.createElement('small');memo.textContent='지난 숙박 · '+target.lastStay;row.append(memo);}for(const days of [1,3,7]){
      const price=()=>days*(daily+12*select.selectedIndex),b=document.createElement('button');const quote=()=>{b.textContent=days+'일 🪙'+price();b.disabled=S.coins<price();};quote();select.addEventListener('change',quote);actions.append(b);
      b.onclick=()=>{const cost=price();if(boarded(target)||S.coins<cost)return;spendCoins(cost,'helper');target.hotel={shop:storeKey,name:shop.n,special:!!select.selectedIndex,nextService:S.gh+6,until:S.gh+24*days};shopTrade(storeKey);save();renderTop();renderShop();};}
    }
  }
}
function hotelTick(){
  for(const target of [...S.pets,...(S.aq?.tanks || [])]){
    if(!target.hotel)continue;
    if(target.hotel.special&&CUR_H>=Math.floor(target.hotel.nextService)&&Math.floor(target.hotel.nextService)<=Math.floor(target.hotel.until)){hotelService(target);target.hotel.nextService+=6;}
    if(!boarded(target,CUR_H)){checkoutHotel(target);continue;}
    if(target.fish){
      if(CUR_H%3===0)for(const g of target.fish)if(g.hun<55)g.hun=clamp(g.hun+35);
      if(CUR_H%24===10){for(const k of ['nh3','no2','no3'])target.w[k]*=.7;target.algae*=.75;}
    }else if(CUR_H%3===0){
      const sp=SPI[target.sp];
      if(target.food<55 && !((target.fast||0)>0 || (target.molt && target.molt.ph!=='done') || (sp.beetle && target.stage===1)))target.food=clamp(target.food+40);
      if(target.water<60)target.water=95;
      if(target.clean<65){target.clean=95;target.poop=0;}
      if(sp.g!=='rod' && target.hum<sp.hum[0])target.hum=sp.hum[0];
    }
  }
}
function helperOn(at=S.gh){ return S.helper && at < S.helper.until; }
function helperTick(){
  if (!helperOn(CUR_H)) { if (S.helper && !S.helper.ended){ S.helper.ended = 1; addLog('도우미 계약이 끝났긔. 연장하려면 각 샵에서 호텔링을 이용할 수 있긔'); } return; }
  if (CUR_H % 3 !== 0) return;
  let n = 0; const warn = new Set();
  S.pets.forEach(p => { if(boarded(p,CUR_H))return; const r = careOne(p, 45); if (r.done.length) n++; r.warn.forEach(w => warn.add(w)); });
  S.helper.n = (S.helper.n || 0) + n;
  if (warn.size && !S.helper.warned){ S.helper.warned = 1; addLog(`도우미 메모: ${[...warn].slice(0, 3).join(', ')}`); }
  if (!warn.size) S.helper.warned = 0;
}

function bestFood(p){ const sp = SPI[p.sp]; let diet = sp.diet; if (sp.beetle) diet = p.stage === 0 ? LARVA_DIET : {jelly:1, fruit:.7}; const pf = (p.pers || {}).fav; const ks = Object.keys(diet).filter(k => diet[k] > 0 && (S.inv[k] || 0) > 0).sort((a, b) => ((b === pf) - (a === pf)) || (diet[b] - diet[a])); return ks[0]; }
function renderXL(){
  const L2 = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K'];
  const rows = [['품번', '거래처', '품목', '재고율', '수분', '청결도', '만족도', '품질', '비고', '처리', '']];
  S.pets.forEach((p, i) => { const sp = SPI[p.sp]; rows.push([`P-${String(i + 1).padStart(3, '0')}`, p.name, sp.n, Math.round(p.food) + '%', sp.aq ? '-' : Math.round(p.water) + '%', Math.round(p.clean) + '%', Math.round(p.mood) + '%', Math.round(p.health) + '%', stat(p), {i, aq:sp.aq}, '']); });
  rows.push(Array(11).fill(''));
  rows.push(['기준일', `D+${dayOf()}`, `${String(hourOf()).padStart(2, '0')}:00`, '', '', '', '', '', '', '', '']);
  rows.push(['현금', '', '', Math.floor(S.coins).toLocaleString(), '', '', '', '', '', '', '']);
  rows.push(['평균 만족도', '', '', S.pets.length ? Math.round(S.pets.reduce((t, p) => t + p.mood, 0) / S.pets.length) + '%' : '-', '', '', '', '', '', '', '']);
  while (rows.length < 30) rows.push(Array(11).fill(''));
  let h = '<thead><tr><th></th>' + L2.map(c => `<th>${c}</th>`).join('') + '</tr></thead><tbody>';
  rows.forEach((r, ri) => {
    h += `<tr><td class="rn">${ri + 1}</td>`;
    r.forEach((v, ci) => {
      const ref = L2[ci] + (ri + 1), sel = xlSel === ref ? ' sel' : '';
      if (v && typeof v === 'object'){ h += `<td class="act${sel}" data-ref="${ref}"><span data-a="feed" data-i="${v.i}">급여</span>${v.aq ? `<span data-a="change" data-i="${v.i}">교체</span>` : `<span data-a="mist" data-i="${v.i}">분무</span><span data-a="clean" data-i="${v.i}">정리</span>`}<span data-a="handle" data-i="${v.i}">확인</span></td>`; return; }
      const num = typeof v === 'string' && /^[\d,.-]+%?$/.test(v);
      const red = ci === 8 && v && v !== '정상' && v !== '비고';
      h += `<td class="${ri === 0 && v ? 'hd' : ''}${num ? ' num' : ''}${red ? ' red' : ''}${sel}" data-ref="${ref}">${String(v).replace(/</g, '&lt;')}</td>`;
    });
    h += '</tr>';
  });
  $('xlTable').innerHTML = h + '</tbody>';
  $('xlSum').textContent = `개수: ${S.pets.length}   합계: ${Math.floor(S.coins).toLocaleString()}`;
}
$('xlTable').addEventListener('click', e => {
  const sp2 = e.target.closest('span[data-a]');
  if (sp2){ const i = +sp2.dataset.i, a = sp2.dataset.a; S.cur = i; if (a === 'feed'){ const f = bestFood(S.pets[i]); if (f) act('feed', f); else $('xlMsg').textContent = '메모: 재고 없음'; } else act(a); renderXL(); return; }
  const td = e.target.closest('td[data-ref]'); if (!td) return;
  xlSel = td.dataset.ref; $('xlRef').textContent = xlSel;
  const v = td.textContent; $('xlFormula').textContent = /%$/.test(v) ? `=ROUND(${xlSel.replace(/\d+/, '')}${xlSel.replace(/\D+/, '')}*100,0)&"%"` : v;
  renderXL();
});

/* ================= 루프 ================= */