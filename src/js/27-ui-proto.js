/* ===== UI 시제품 2차 (ui-proto 브랜치 전용): 집(방 → 사육장) · 동네 지도(가게·알바·의뢰) · 도감 ===== */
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
  bAll.innerHTML = pi('all'); bAll.title = '전체 돌봄'; bAll.setAttribute('aria-label', '전체 돌봄');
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
  const JOBAT = {pet1:['bJob', 'chat', '상담 알바'], aq0:['bJob3', 'net', '뜰채 알바'], work:['bJob2', 'broom', '청소 알바']};
  const ownerOf = k => k === 'rival' ? '한카이' : k === 'work' ? '태오' : k.startsWith('aq') ? AQUA_SHOPS[+k.slice(2)].owner : PET_SHOPS[+k.slice(3)].owner;
  function setStoreCtx(k){ storeKey = k; if (k.startsWith('aq')) fishStore = +k.slice(2); else if (k.startsWith('pet')) petStore = +k.slice(3); }
  function placeOpts(k){
    if (k === 'bus') return [[activityIcon('map'), '국내 채집', () => { show('vJob'); selectJobPane('travel'); }], [pi('bus'), '해외 원정', () => { show('vJob'); selectJobPane('travel'); const b = [...document.querySelectorAll('#colL button')].find(x => x.textContent.includes('해외 원정')); if (b) b.click(); }]];
    if (k === 'board') return [[activityIcon('note'), '의뢰 보기', () => { show('vJob'); selectJobPane('orders'); }]];
    if (k === 'vet') return [[ic('a-vet'), '공사 중', () => toast('동물병원은 아직 공사 중이긔')]];
    const o = [];
    if (JOBAT[k]){ const [id, ico, n] = JOBAT[k]; o.push([activityIcon(ico), n, () => { renderJob(); const bt = $(id); if (bt.disabled){ toast(bt.textContent); return; } bt.click(); }]); }
    o.push([ic('a-mate'), ownerOf(k), () => { setStoreCtx(k); modal('<div id="pRel"></div><div class="row" style="margin-top:10px"><button id="pRelX">닫기</button></div>'); shopTrustPanel($('pRel'), k.startsWith('aq')); $('pRelX').onclick = () => { closeModal(); storeKey = ''; }; }]);
    o.push(k === 'rival' ? [ic('a-fight'), '배틀', () => enterStore('rival')] : [pi('shop'), '가게', () => enterStore(k)]);
    return o;
  }
  const dim = document.createElement('div'); dim.className = 'pdim'; dim.hidden = true; document.body.appendChild(dim);
  dim.onclick = e => { if (e.target === dim) dim.hidden = true; };
  town.querySelectorAll('[data-pl]').forEach(b => b.onclick = () => {
    const k = b.dataset.pl, r = b.getBoundingClientRect(), opts = placeOpts(k);
    dim.innerHTML = `<div class="pmenu" style="left:${Math.min(Math.max(r.left + r.width / 2, 120), innerWidth - 120)}px;top:${r.top < 220 ? r.bottom + 6 : r.top - 6}px;transform:translate(-50%,${r.top < 220 ? '0' : '-100%'})"><b>${b.textContent}</b><div class="pmenu-o">${opts.map(([i, n], j) => `<button data-po="${j}">${i}<span>${n}</span></button>`).join('')}</div></div>`;
    dim.querySelectorAll('[data-po]').forEach(x => x.onclick = () => { dim.hidden = true; opts[+x.dataset.po][2](); });
    dim.hidden = false; });
  shopDirectory = function(){ storeKey = ''; show('vTown'); };

  /* 활동 화면은 채집·의뢰만 (알바는 가게 안으로) */
  const oSel = selectJobPane;
  selectJobPane = function(key){ if (key === 'jobs') key = 'travel'; oSel(key); ['bJob2', 'bJob3', 'bJob'].forEach(id => $(id).closest('.panel').hidden = true); $('jobRec').closest('.panel').hidden = true; };

  /* 집 = 방. 방 아래 진열장에서 사육장·어항으로 들어가긔 */
  const roomP = $('vRoom').querySelector('.panel'), decoP = $('vRoom').querySelectorAll('.panel')[1];
  const shelf = document.createElement('div'); shelf.id = 'pShelf'; shelf.className = 'pshelf';
  roomP.querySelector('.rwrap').after(shelf);
  const decoBtn = document.createElement('button'); decoBtn.className = 'pdeco'; decoBtn.innerHTML = pi('deco') + '<span>방 꾸미기</span>';
  decoBtn.onclick = () => { document.body.classList.toggle('pdeco-open'); };
  roomP.appendChild(decoBtn); decoP.classList.add('pdecoP');
  function paintShelf(){
    const pets = S.pets.map((p, i) => ({p, i})), tanks = (S.aq ? S.aq.tanks : []).map((t, i) => ({t, i}));
    shelf.innerHTML = pets.map(({p, i}) => `<button class="pcase${petAlert(p) ? ' al' : ''}" data-pc="${i}"><canvas width="48" height="36"></canvas><span>${p.name}</span></button>`).join('')
      + tanks.map(({t, i}) => `<button class="pcase tank${aqAlert(t) ? ' al' : ''}" data-pt="${i}">${pi('fish')}<span>${t.name}</span></button>`).join('')
      + `<button class="pcase add" data-padd="1">${pi('town')}<span>입양하러</span></button>`;
    shelf.querySelectorAll('[data-pc]').forEach(b => { const p = S.pets[+b.dataset.pc]; try { drawThumb(b.querySelector('canvas'), p.sp, false, p.morph, p.stage); } catch (e){}
      b.onclick = () => { S.cur = +b.dataset.pc; S.zone = 'viv'; show('vHome'); renderAll(); }; });
    shelf.querySelectorAll('[data-pt]').forEach(b => b.onclick = () => { S.aq.cur = +b.dataset.pt; S.zone = 'aq'; show('vAqua'); });
    shelf.querySelector('[data-padd]').onclick = () => show('vTown');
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
    if (cur === 'vRoom') paintShelf();
  };
  const oRA = renderAll;
  renderAll = function(){ oRA(); if (!$('vRoom').hidden) paintShelf(); };

  show('vRoom'); renderAll();
})();
