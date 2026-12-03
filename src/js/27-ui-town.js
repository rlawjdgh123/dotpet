/* ===== 화면 구성: 집(방 → 사육장) · 동네 지도(가게·알바·의뢰) · 도감 ===== */
(function uiProto(){
  document.body.classList.add('proto');
  const P = {
    home:['...kk...', '..kook..', '.kooook.', 'kooooook', '.kowwok.', '.kowwok.', '.kowwok.', '.kkkkkk.', {o:'#E8904A', w:'#5A3A22'}],
    town:['kkkkkkkk', 'kgggwggk', 'kgggwggk', 'kwwwwwwk', 'kgowgggk', 'kgggwgok', 'kgggwggk', 'kkkkkkkk', {g:'#6EB850', w:'#E8D49A', o:'#FF8A5A'}],
    dex:['.kkkkkk.', 'kowwwwk.', 'kowkkwk.', 'kowwwwk.', 'kowkkwk.', 'kowwwwk.', 'kowwwwk.', '.kkkkkk.', {o:'#5AB0F0', w:'#F2EEDC'}],
    todo:['.......k', '......ko', 'k....ko.', 'ok..ko..', '.okko...', '..oo....', '........', '........', {o:'#8EE07A'}],
    all:['.k.k.k..', 'kokokok.', 'kokokok.', 'kooooook', 'kooooook', '.koooook', '..koook.', '...kkk..', {o:'#F2C8A0'}],
    shop:['kkkkkkkk', 'owowowow', 'owowowow', 'kkkkkkkk', '.k....k.', '.k.ww.k.', '.k.ww.k.', '.kkkkkk.', {o:'#FF8A5A', w:'#F2EEDC'}],
    fish:['........', '.....k..', '.kkkkok.', 'kooooook', 'kowooook', '.kkkkok.', '.....k..', '........', {o:'#5AB0F0', w:'#F2EEDC'}],
    bus:['.kkkkkk.', 'kwwwwwwk', 'kwkwwkwk', 'kooooook', 'kooooook', 'kkkkkkkk', '.k....k.', '........', {o:'#FFD447', w:'#BFE6FF'}],
    viv:['kkkkkkkk', 'kwwwwwwk', 'kwwwowwk', 'kwwooowk', 'kwgggggk', 'kggggggk', 'kkkkkkkk', '.k....k.', {o:'#C8884A', w:'#BFE6D2', g:'#6EB850'}],
    deco:['...k....', '..kok...', '.kokok..', 'kok.kok.', '...k....', '..kkk...', '.kwwwk..', '.kkkkk..', {o:'#6EB850', w:'#C8784A'}],
  };
  const css = Object.entries(P).map(([k, rows]) => {
    const pal = Object.assign({k:'#1A1410'}, rows[8]), cv = document.createElement('canvas'); cv.width = cv.height = 8; const g = cv.getContext('2d');
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++){ const ch = rows[y][x]; if (!ch || ch === '.') continue; g.fillStyle = pal[ch] || '#F4EEDC'; g.fillRect(x, y, 1, 1); }
    return `.pi-${k}{background-image:url(${cv.toDataURL()})}`;
  }).join('');
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const pi = k => `<i class="ic pi pi-${k}" aria-hidden="true"></i>`, ic = k => `<i class="ic pi ic-${k}" aria-hidden="true"></i>`;

  /* 위쪽 줄: 시간·코인 + 할 일 · 전체 돌봄 · 설정. 평판·엑셀은 설정 안으로 */
  const chips = document.querySelector('.top .chips'), set = $('bSetG'), bTodo = $('bTodo'), bAll = $('bAll');
  bAll.textContent = '전체 관리';
  const qi = $('questInfo'); bTodo.innerHTML = pi('todo'); bTodo.appendChild(qi); bTodo.title = '오늘 할 일';
  [bTodo, bAll].forEach(b => { b.classList.add('mini', 'pbtn'); chips.insertBefore(b, set); });
  const setPanel = document.createElement('div'); setPanel.className = 'panel set'; setPanel.innerHTML = '<h3>더보기</h3><div class="row" id="protoSetRow"></div>';
  $('vSet').prepend(setPanel); $('protoSetRow').append($('bRep'), $('bXL'));

  /* 돌아가기 줄 */
  const backBar = document.createElement('button'); backBar.id = 'pBack'; backBar.className = 'pback'; backBar.hidden = true;
  document.querySelector('.top-care').after(backBar);

  /* 아래 탭: 집 · 동네 · 도감 */
  const nav = document.querySelector('.nav .in');
  nav.innerHTML = `<button data-pv="vRoom">${pi('home')}<span>집</span></button><button data-pv="vTown">${pi('town')}<span>동네</span></button><button data-pv="vDex">${pi('dex')}<span>도감</span></button>`;
  nav.querySelectorAll('button').forEach(b => b.onclick = () => show(b.dataset.pv));

  /* 동네 지도 */
  const town = document.createElement('section'); town.id = 'vTown'; town.hidden = true;
  const PLACES = [
    ['pet0', 18, 17, 'shop', '초록 온실'], ['pet1', 54, 13, 'shop', '파충류점'], ['bus', 86, 17, 'bus', '정류장'],
    ['pet2', 17, 43, 'shop', '생물상회'], ['work', 52, 38, 'tool', '일꾼 공방'], ['rival', 84, 44, 'fight', '대회장'],
    ['board', 36, 61, 'note', '게시판'], ['vet', 70, 61, 'vet', '동물병원'],
    ['aq0', 24, 89, 'fish', '물방울'], ['aq1', 72, 89, 'fish', '강변 수족관'],
  ];
  const icoOf = k => k === 'tool' ? activityIcon('tool') : k === 'note' ? activityIcon('note') : k === 'fight' ? ic('a-fight') : k === 'vet' ? ic('a-vet') : pi(k);
  town.innerHTML = `<div class="pmap"><canvas id="pMapCv" width="120" height="160" aria-label="동네 지도"></canvas>${PLACES.map(([k, x, y, ico, n]) => `<button class="pplace" data-pl="${k}" style="left:${x}%;top:${y}%">${icoOf(ico)}<span>${n}</span></button>`).join('')}</div>`;
  $('vSet').before(town);
  (function drawMap(){
    const g = $('pMapCv').getContext('2d'), W = 120, H = 160, R = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
    R(0, 0, W, H, '#5E9446');
    for (let i = 0; i < 260; i++) R(Math.floor(hash(i, 1, 7) * W), Math.floor(hash(i, 2, 7) * H), 1, 1, hash(i, 3, 7) < .5 ? '#6EA852' : '#527F3C');
    const road = '#CDB27A', roadD = '#B39660';
    R(0, 44, W, 6, road); R(0, 86, W, 6, road); R(40, 0, 6, 120, road); R(80, 0, 6, 120, road);
    R(0, 50, W, 1, roadD); R(0, 92, W, 1, roadD);
    R(0, 116, W, 14, '#4A90C8'); for (let x = 0; x < W; x += 6) R(x + (x % 12 ? 2 : 0), 120, 3, 1, '#8CC8EE');
    R(38, 114, 10, 18, '#9A7A50'); R(78, 114, 10, 18, '#9A7A50');
    R(0, 130, W, 30, '#5E9446'); R(0, 136, W, 5, road);
    PLACES.forEach(([k, x, y], i) => { const px = Math.round(x / 100 * W) - 8, py = Math.round(y / 100 * H) - 14;
      const roof = ['#C8584A', '#7A5AA8', '#3E8A5A', '#4A78B8', '#C88A3A'][i % 5];
      R(px + 1, py + 6, 14, 8, '#EADCC0'); R(px, py + 2, 16, 5, roof); R(px + 2, py, 12, 3, roof); R(px + 6, py + 9, 4, 5, '#5A3A22'); R(px + 1, py + 14, 14, 1, '#3A5A2A'); });
    for (let i = 0; i < 40; i++){ const x = Math.floor(hash(i, 5, 9) * W), y = Math.floor(hash(i, 6, 9) * 112);
      if ((x > 37 && x < 48) || (x > 77 && x < 88) || (y > 41 && y < 52) || (y > 83 && y < 94)) continue;
      if (PLACES.some(([, px, py]) => Math.abs(px / 100 * W - x) < 12 && Math.abs(py / 100 * H - y) < 14)) continue;
      R(x, y, 4, 4, '#2F5A2A'); R(x + 1, y + 4, 2, 2, '#5A3A22'); }
  })();
  /* 건물을 누르면 화면이 살짝 어두워지고, 건물 위에 선택지가 뜨긔: 알바 / 사장님 / 가게 */
  /* 가게마다 알바 하나: [버튼 id 또는 새 알바 키, 아이콘, 이름] */
  const JOBAT = {pet1:['bJob', 'chat', '상담 알바'], aq0:['bJob3', 'net', '뜰채 알바'], work:['bJob2', 'broom', '청소 알바'],
    pet0:['mist', 'a-mist', '분무 알바'], pet2:['larva', 'a-weigh', '분류 알바'], aq1:['water', 'a-observe', '수질 검사'], rival:['judge', 'a-fight', '심판 보조']};
  const ownerOf = k => k === 'rival' ? '한카이' : k === 'work' ? '태오' : k.startsWith('aq') ? AQUA_SHOPS[+k.slice(2)].owner : PET_SHOPS[+k.slice(3)].owner;
  function setStoreCtx(k){ storeKey = k; if (k.startsWith('aq')) fishStore = +k.slice(2); else if (k.startsWith('pet')) petStore = +k.slice(3); }
  function placeOpts(k){
    if (k === 'bus') return [[activityIcon('map'), '국내 채집', () => { show('vJob'); selectJobPane('travel'); }], [pi('bus'), '해외 원정', () => { show('vJob'); selectJobPane('travel'); const b = [...document.querySelectorAll('#colL button')].find(x => x.textContent.includes('해외 원정')); if (b) b.click(); }]];
    if (k === 'board') return [[activityIcon('note'), '의뢰 보기', () => { show('vJob'); selectJobPane('orders'); }]];
    if (k === 'vet') return [[ic('a-vet'), '공사 중', () => toast('동물병원은 아직 공사 중이긔')]];
    const o = [k === 'rival' ? [ic('a-fight'), '대회장', () => enterStore('rival')] : [pi('shop'), '가게', () => enterStore(k)]];
    if (JOBAT[k]){ const [id, ico, n] = JOBAT[k];
      o.push(SHOPJOB[id] ? [ic(ico), `${n}<small class="pcost">체력 ${jobCost(id)}</small>`, () => miniStart(id)]
        : [activityIcon(ico), n, () => { renderJob(); const bt = $(id); if (bt.disabled){ toast(bt.textContent); return; } bt.click(); }]); }
    return o;
  }
  function openOwner(k, fromMap){ setStoreCtx(k); modal('<div id="pRel"></div><div class="row" style="margin-top:10px"><button id="pRelX">닫기</button></div>'); shopTrustPanel($('pRel'), k.startsWith('aq'));
    $('pRelX').onclick = () => { closeModal(); if (fromMap) storeKey = ''; else renderShop(); }; }
  /* 가게 안: 맨 위에 가게 그림 + 주인 + 말풍선. 주인을 누르면 대화창 */
  const oShop2 = renderShop;
  renderShop = function(){ oShop2(); const top = $('storeTop'); if (!storeKey || !top || top.hidden) return;
    const k = storeKey, inS = NPC[k] ? npcStatus(k).in : true, shop = k === 'rival' ? {line:'오늘도 한 판 붙어볼까?'} : k === 'work' ? {line:'작업대 한쪽, 비워 뒀어요.'} : k.startsWith('aq') ? AQUA_SHOPS[fishStore] : PET_SHOPS[petStore];
    const line = inS ? shop.line : npcStatus(k).txt, hd = top.querySelector('.store-heading h2');
    const hero = document.createElement('button'); hero.className = 'phero' + (inS ? '' : ' out'); hero.setAttribute('aria-label', ownerOf(k) + '와 대화');
    hero.innerHTML = vnPic(k) + `<span class="pbub"><b>${ownerOf(k)}</b>${line}</span>${inS ? '' : '<span class="psign">자리 비움</span>'}`;
    hero.onclick = () => openOwner(k, false);
    top.prepend(hero); if (hd) hero.insertAdjacentHTML('afterbegin', `<span class="pname">${hd.textContent}</span>`); };

  const dim = document.createElement('div'); dim.className = 'pdim'; dim.hidden = true; document.body.appendChild(dim);
  dim.onclick = e => { if (e.target === dim) dim.hidden = true; };
  town.querySelectorAll('[data-pl]').forEach(b => b.onclick = () => {
    const k = b.dataset.pl, r = b.getBoundingClientRect(), opts = placeOpts(k);
    if (opts.length === 1){ opts[0][2](); return; }
    dim.innerHTML = `<div class="pmenu" style="left:${Math.min(Math.max(r.left + r.width / 2, 120), innerWidth - 120)}px;top:${r.top < 220 ? r.bottom + 6 : r.top - 6}px;transform:translate(-50%,${r.top < 220 ? '0' : '-100%'})"><b>${b.textContent}</b><div class="pmenu-o">${opts.map(([i, n], j) => `<button data-po="${j}">${i}<span>${n}</span></button>`).join('')}</div></div>`;
    dim.querySelectorAll('[data-po]').forEach(x => x.onclick = () => { dim.hidden = true; opts[+x.dataset.po][2](); });
    dim.hidden = false; });
  shopDirectory = function(){ storeKey = ''; show('vTown'); };

  /* 활동 화면은 채집·의뢰만 (알바는 가게 안으로) */
  const oSel = selectJobPane;
  selectJobPane = function(key){ if (key === 'jobs') key = 'travel'; oSel(key); ['bJob2', 'bJob3', 'bJob'].forEach(id => $(id).closest('.panel').hidden = true); $('jobRec').closest('.panel').hidden = true; };

  /* 집 = 방 전체가 배경. 옆에 작은 버튼(사육장 목록 · 방 꾸미기), 방 안의 사육장을 누르면 바로 들어가긔 */
  const roomP = $('vRoom').querySelector('.panel'), decoP = $('vRoom').querySelectorAll('.panel')[1], rwrap = roomP.querySelector('.rwrap');
  roomP.classList.add('proomP'); decoP.classList.add('pdecoP');
  const stage = document.createElement('div'); stage.className = 'pstage'; const inner = document.createElement('div'); inner.className = 'pinner';
  rwrap.before(stage); stage.appendChild(inner); inner.appendChild($('roomCv')); rwrap.remove();
  /* 집 화면은 폰 화면 비율에 맞춘 세로 캔버스(pHouse)에 방을 그리긔: 방 전체 너비를 맞추고 위는 벽, 아래는 바닥으로 늘리긔.
     꾸미기 모드에서는 원래 방 캔버스(roomCv)를 보여주긔 */
  const hcv = document.createElement('canvas'); hcv.id = 'pHouse'; hcv.width = RW; hcv.height = RH; inner.insertBefore(hcv, inner.firstChild);
  const HS = {H:RH, y0:0, key:'', bare:null};
  function houseSize(){ const w = inner.clientWidth, h = inner.clientHeight; if (!w || !h) return false; const H = Math.max(RH, Math.round(RW * h / w));
    if (H !== HS.H){ HS.H = H; hcv.height = H; } HS.y0 = Math.round((H - RH) * .4); return true; }
  function paintHouse(){ const src = $('roomCv'); if (!src || $('vRoom').hidden || !houseSize()) return; const g = hcv.getContext('2d'), {H, y0} = HS, r = S.room;
    const key = r.wall + '|' + r.floor; if (HS.key !== key || !HS.bare){ const off = HS.bare || document.createElement('canvas'); off.width = RW; off.height = RH; const it = r.items; r.items = []; try { oDrawRoom(off, true); } catch (e){} r.items = it; HS.bare = off; HS.key = key; }
    g.imageSmoothingEnabled = false;
    for (let y = 0; y < y0; y++) g.drawImage(HS.bare, 0, 0, RW, 1, 0, y, RW, 1);
    for (let y = y0 + RH; y < H; y += 14) g.drawImage(HS.bare, 0, RH - 14, RW, 14, 0, y, RW, 14);
    g.drawImage(src, 0, y0); }
  const oDrawRoom = drawRoom;
  drawRoom = function(cv){ const r = oDrawRoom.apply(this, arguments); if (!cv || cv === $('roomCv')) paintHouse(); return r; };
  addEventListener('resize', () => { if (!$('vRoom').hidden){ paintHouse(); paintShelf(); } });
  const side = document.createElement('div'); side.className = 'pside';
  side.innerHTML = `<button id="pSideCase" title="사육장">${pi('viv')}<span>사육장</span></button><button id="pSideDeco" title="방 꾸미기">${pi('deco')}<span>꾸미기</span></button>`;
  stage.after(side);
  const drawer = document.createElement('div'); drawer.className = 'pdrawer'; drawer.hidden = true; side.after(drawer);
  /* 사육장 버튼: 고르지 않고 바로 사육장 화면으로 (마지막에 보던 친구, 없으면 어항, 둘 다 없으면 동네) */
  $('pSideCase').onclick = () => { document.body.classList.remove('pdeco-open'); drawer.hidden = true;
    if (S.pets.length){ S.cur = Math.min(Math.max(0, S.cur || 0), S.pets.length - 1); S.zone = 'viv'; show('vHome'); renderAll(); }
    else if (S.aq && S.aq.tanks.length){ S.zone = 'aq'; show('vAqua'); } else show('vTown'); };
  $('pSideDeco').onclick = () => { document.body.classList.toggle('pdeco-open'); drawer.hidden = true; };
  const goPet = i => { S.cur = i; S.zone = 'viv'; show('vHome'); renderAll(); }, goTank = i => { S.aq.cur = i; S.zone = 'aq'; show('vAqua'); };
  function paintShelf(){
    houseSize(); const pets = S.pets.map((p, i) => ({p, i})), tanks = (S.aq ? S.aq.tanks : []).map((t, i) => ({t, i}));
    /* 방 안의 사육장·어항은 방 그림이 직접 그리긔(꾸미기에서 끌어 옮김). 여기서는 따로 그리지 않긔 */
    /* 옆 버튼 목록 */
    drawer.innerHTML = pets.map(({p, i}) => `<button class="pcase${petAlert(p) ? ' al' : ''}" data-pc="${i}"><canvas width="48" height="36"></canvas><span>${p.name}</span></button>`).join('')
      + tanks.map(({t, i}) => `<button class="pcase tank${aqAlert(t) ? ' al' : ''}" data-pt="${i}">${pi('fish')}<span>${t.name}</span></button>`).join('')
      + `<button class="pcase add" data-padd="1">${pi('town')}<span>입양하러</span></button>`;
    drawer.querySelectorAll('[data-pc]').forEach(b => { const p = S.pets[+b.dataset.pc]; try { drawThumb(b.querySelector('canvas'), p.sp, false, p.morph, p.stage); } catch (e){} b.onclick = () => goPet(+b.dataset.pc); });
    drawer.querySelectorAll('[data-pt]').forEach(b => b.onclick = () => goTank(+b.dataset.pt));
    drawer.querySelector('[data-padd]').onclick = () => show('vTown');
  }

  /* 화면 전환 */
  const NAVOF = {vRoom:'vRoom', vHome:'vRoom', vAqua:'vRoom', vTown:'vTown', vShop:'vTown', vJob:'vTown', vDex:'vDex', vSet:''};
  const BACK = {vHome:['vRoom', '집'], vAqua:['vRoom', '집'], vShop:['vTown', '동네'], vJob:['vTown', '동네']};
  const oShow = show;
  show = function(v){
    if (v === 'vTown'){ oShow('vSet'); $('vSet').hidden = true; town.hidden = false; storeKey = ''; }
    else { town.hidden = true; oShow(v); }
    const cur = v === 'vTown' ? 'vTown' : curView();
    nav.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.pv === NAVOF[cur]));
    const bk = BACK[cur]; backBar.hidden = !bk; if (bk){ backBar.innerHTML = `‹ ${bk[1]}`; backBar.onclick = () => show(bk[0]); }
    if (cur === 'vRoom'){ requestAnimationFrame(() => { paintHouse(); paintShelf(); }); }
  };
  const oRA = renderAll;
  renderAll = function(){ oRA(); if (!$('vRoom').hidden) paintShelf(); };

  /* 알바를 마치면 그 가게 사장님 친밀도가 조금 오르긔 */
  const jobRel = (f, key) => function(){ const c0 = S.coins, r = f.apply(this, arguments); if (S.coins > c0){ const g = vnGain(shopRelation(key), 6); if (NPC[key]) addLog(`${NPC[key].name} 친밀도 +${g} (같이 일함)`); save(); } return r; };
  endJob = jobRel(endJob, 'pet1'); endAqJob = jobRel(endAqJob, 'aq0'); endJob2 = jobRel(endJob2, 'work');

  show('vRoom'); renderAll();
})();
