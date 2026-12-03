/* ===== 화면 구성: 집(방 → 사육장) · 동네 지도(가게·알바·의뢰) · 도감 ===== */
(function uiProto(){
  document.body.classList.add('proto');
  const P = {
    home:["...........kkk..",".......kk..kBk..","......krRk.kBk..",".....krRRRkkBk..","....krHHRRRRBk..","...krRRRRRrrRrk.","..krHHHRrrrrRrrk",".kRrrrrRRRRrrrrk","..kBBBBBBBBBBBk.","..kwwwwwLLwwwwk.","..kwkkkwwkBBkwk.","..kktTkwLkBBkLk.","..kwTTkwLkBpkLk.","..kwkkkwLkBBkLk.",".kgGwwwwLkBBkGk.",".kkkkkkkkkkkkkk.",{"B":"#71412e","r":"#a64532","R":"#df6943","H":"#ffb568","p":"#f7bb59","w":"#ffe5ad","W":"#f1cc81","L":"#c79155","g":"#427c4c","G":"#81b74e","s":"#797784","S":"#a8b7b1","t":"#59aeb2","T":"#a1e0d0","b":"#367ba7"}],
    town:["................","....kkk....kkk..",".kkkwWWkkkkgGwkk",".kwggGWWWWgGGgwk",".kwgGGGwwggGGgwk",".kwggGsttttgggwk",".kwgssstbtggggwk",".kwgtttbbtgggrwk",".kwgtbbbttrrrrwk",".kwgtbbtgggrrgwk",".kwbbbtgggGGggwk",".kwbbtGGggGGggwk",".kwbtggGkkgGGgwk",".kkkggkk..kkwwkk","....kk......kk..","................",{"B":"#71412e","r":"#a64532","R":"#df6943","H":"#ffb568","p":"#f7bb59","w":"#ffe5ad","W":"#f1cc81","L":"#c79155","g":"#427c4c","G":"#81b74e","s":"#797784","S":"#a8b7b1","t":"#59aeb2","T":"#a1e0d0","b":"#367ba7"}],
    dex:["................","...kkkkkkkkkkk..","..krRRRRRRRRRkk.",".krRHHHHHHHHrBk.",".kRrRRRRRRRRrBk.",".kRrRRkkkRRRrBk.",".kRrRkgGGkRRrBk.",".kRrRkGGgkRRrBk.",".kRrRRkGkRRRrBk.",".kRrRHRkRRRRrBk.",".kRrRRRRRRRRrBk.",".kRrHHHHHHHHrBk.",".kkkkkkkkkkkkBk.",".kwwwwwwwwwWLkk.",".kLLLLLLrrLWWk..","..kkkkkkkrrkk...",{"B":"#71412e","r":"#a64532","R":"#df6943","H":"#ffb568","p":"#f7bb59","w":"#ffe5ad","W":"#f1cc81","L":"#c79155","g":"#427c4c","G":"#81b74e","s":"#797784","S":"#a8b7b1","t":"#59aeb2","T":"#a1e0d0","b":"#367ba7"}],
    todo:["....kkkkkk..","..kkBppppBkk",".kwwkppppkwk",".kwwkkkkkkwk",".kwggwwwwwLk",".kwgGgwwwLLk",".kwwgwwkkkLk",".kwwwwwwwwLk",".kwkkwwwkkLk",".kwwwwwwwLLk",".kLLLLLLLLLk","..kkkkkkkkk.",{"B":"#71412e","r":"#a64532","R":"#df6943","H":"#ffb568","p":"#f7bb59","w":"#ffe5ad","W":"#f1cc81","L":"#c79155","g":"#427c4c","G":"#81b74e","s":"#797784","S":"#a8b7b1","t":"#59aeb2","T":"#a1e0d0","b":"#367ba7"}],
    all:["............","..kk..kk....",".krRkkrRk...",".krRkkrRk.kk","..kk..kk.krk",".........kRk","....kkkk..k.","...kwppwk...","..kwppppwk..",".kwppppppwk.",".kpppkkpppk.","..kkk..kkk..",{"B":"#71412e","r":"#a64532","R":"#df6943","H":"#ffb568","p":"#f7bb59","w":"#ffe5ad","W":"#f1cc81","L":"#c79155","g":"#427c4c","G":"#81b74e","s":"#797784","S":"#a8b7b1","t":"#59aeb2","T":"#a1e0d0","b":"#367ba7"}],
    'shop':["..AAAAAAAA........",".AIIJJIIJIA.......",".AIKDDIJDJA.......",".AIKJDJVVJA.......",".AIJVJKVDKA.......",".AIVHKJJHJA.......",".AIJJJJIJJA.......",".AAEAAAAEEAAAAAAA.","ACBBBBBBBBBBAAAABA","ADDDDDDDDDDSCCCCCA","ADSRSSRSSRSRRCRRCA","ADSCDSCSSCSRRCRCCA","AKUUUUUUUUUUFFFFUA","AJIIKDDHJIIIIIIIIA","AVUUUUUUUUUUTTTTUA","ADSRRRRRRRSRRRRRCA",".ASRRRRRRRSCCCCCA.","..AAAAAAAAAAAAAA..",{"A":"#302637","B":"#526175","C":"#8babb2","D":"#dfefdd","E":"#744735","F":"#b37b4e","H":"#fff0bd","I":"#9d4149","J":"#e46554","K":"#ff9697","R":"#499eae","S":"#91d5cc","T":"#655281","U":"#ac7ea7","V":"#f1c4ad"}],
    'fish':["..........AAA.....","........AAMMMA....","......AAMMMAA.....",".....AMMMMLAA.....","....AMMMMLMMLA..A.","...AMMMMLMMLMA.AMA","..AMMMMMMMLMLMAMMA","..AMLFMLMLMMMMMMA.",".AMMLFMLMLMMMMMMA.",".AMMMMMLMMMMMMMMA.","AMMMMMMMMMMMMMMMA.","AMMMMMMMMMMMMMMMA.",".AMMMMMMMMMMMAAMA.","..AAMMMMMMMMA..AMA","....AMMMMMMA....A.",".....AAAMMAAA.....","........AAMMMA....","..........AAA.....",{"A":"#302637","F":"#b37b4e","L":"#ca903a","M":"#f5ce59"}],
    'bus':["..................","..................","..................","..................",".....AAAAAAAAAA...",".AAAADDDDDDDDDDAA.","AUCCCCCCCCCCCCCCCA","AAABBBBBBBBBBBBBBA","ARABRRRRRRRRRRRBBA","ARABRRRRRRRRRRRBEA","ARABBBBBBBBBBBBBBA","AABUUUUUUUUUUUUUFA","AFCCCCUUUUUUCCCCUA","AUCAAUCUUUUCUAACUA","ACBBUACUUUUCACBBCA",".AAABAAAAAAAABAAA.","...AAA......AAA...","..................",{"A":"#302637","B":"#526175","C":"#8babb2","D":"#dfefdd","E":"#744735","F":"#b37b4e","R":"#499eae","U":"#ac7ea7"}],
    viv:["............",".kkkkkkkkkk.",".kHHHHHHHHk.",".kTTTtttTTk.",".kTtTttggTk.",".kTtttkgGTk.",".kTggtgGGtk.",".kgGGgggggk.",".kwwLLLLwwk.",".kkkkkkkkkk.","..kk....kk..","............",{"B":"#71412e","r":"#a64532","R":"#df6943","H":"#ffb568","p":"#f7bb59","w":"#ffe5ad","W":"#f1cc81","L":"#c79155","g":"#427c4c","G":"#81b74e","s":"#797784","S":"#a8b7b1","t":"#59aeb2","T":"#a1e0d0","b":"#367ba7"}],
    deco:["............",".....kk..kk.","..kkkgkkgGk.",".kgGGGkgGk..","..kgGGkgk...","...kkGk.....",".....kk.....","..krrrrrrk..","..kRHHHHRk..","...kRrrRk...","...kRrrRk...","....kkkk....",{"B":"#71412e","r":"#a64532","R":"#df6943","H":"#ffb568","p":"#f7bb59","w":"#ffe5ad","W":"#f1cc81","L":"#c79155","g":"#427c4c","G":"#81b74e","s":"#797784","S":"#a8b7b1","t":"#59aeb2","T":"#a1e0d0","b":"#367ba7"}],
  };
  function sprite(rows, selected) {
    const size = rows.length - 1, pad = 2, canvas = document.createElement('canvas');
    canvas.width = canvas.height = size + pad * 2;
    const g = canvas.getContext('2d'), colors = {k:'#34252a', ...rows[size]};
    function paint(ink, dx, dy) {
      for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
        const c = rows[y][x];
        if (!colors[c]) continue;
        g.fillStyle = ink || colors[c];
        g.fillRect(x + pad + dx, y + pad + dy, 1, 1);
      }
    }
    if (selected) {
      for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) {
        if (Math.abs(x) + Math.abs(y) <= 3) paint('#da8a35', x, y);
      }
      for (let y = -1; y <= 1; y++) for (let x = -1; x <= 1; x++) paint('#ffdf77', x, y);
    }
    paint(null, 0, 0);
    return canvas.toDataURL();
  }
  const css = Object.entries(P).map(([key, rows]) => {
    const normal = '.pi-' + key + '{background-image:url(' + sprite(rows, false) + ')}';
    if (!['home','town','dex'].includes(key)) return normal;
    return normal + 'body.proto .nav button.on .pi-' + key + '{background-image:url(' + sprite(rows, true) + ')}';
  }).join('');
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const pi = k => `<i class="ic pi pi-${k}" aria-hidden="true"></i>`, ic = k => `<i class="ic pi ic-${k}" aria-hidden="true"></i>`;

  /* 위쪽 줄: 시간·코인 + 할 일 · 전체 돌봄 · 설정. 평판·엑셀은 설정 안으로 */
  const chips = document.querySelector('.top .chips'), set = $('bSetG'), bTodo = $('bTodo'), bAll = $('bAll');
  set.innerHTML = ic('controls') + '<span>설정</span>';
  set.title = '설정';
  $('bPetInfo').innerHTML = ic('a-info');
  bTodo.setAttribute('aria-label','오늘 할 일');
  bAll.innerHTML = pi('all') + '<span>전체 관리</span>';
  const qi = $('questInfo'); bTodo.innerHTML = pi('todo'); bTodo.appendChild(qi); bTodo.title = '오늘 할 일';
  [bTodo, bAll].forEach(b => { b.classList.add('mini', 'pbtn'); chips.insertBefore(b, set); });
  const setPanel = document.createElement('div'); setPanel.className = 'panel set'; setPanel.innerHTML = '<h3>더보기</h3><div class="row" id="protoSetRow"></div>';
  $('vSet').insertAdjacentHTML('beforeend', '<p class="sub">도트 아이콘 일부는 <a href="https://github.com/jdecked/twemoji" target="_blank" rel="noopener">Twemoji · Twitter 및 기여자</a>의 그림을 재가공했어요. <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></p>');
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
  // Coordinates mark the doorsteps in town-riverside.jpg. The building above each sign is tappable.
  const PLACES = [
    ['pet0',18,22,'초록 온실'], ['pet1',49,22,'파충류점'], ['bus',82,22,'정류장'],
    ['pet2',16,43,'생물상회'], ['work',48,43,'일꾼 공방'], ['rival',81,43,'대회장'],
    ['board',29,60,'게시판'], ['vet',69,60,'동물병원'],
    ['aq0',24,94,'물방울'], ['aq1',69,94,'강변 수족관'],
  ];
  const map = document.createElement('div');
  map.className = 'pmap';
  map.setAttribute('role', 'group');
  map.setAttribute('aria-label', '동네 지도');
  const art = document.createElement('img');
  art.src = 'town-riverside.jpg';
  art.alt = '';
  map.append(art);
  for (const [key, x, y, name] of PLACES) {
    const place = document.createElement('button');
    place.type = 'button';
    place.className = 'pplace';
    place.dataset.pl = key;
    place.style.left = x + '%';
    place.style.top = y + '%';
    const sign = document.createElement('span');
    sign.textContent = name;
    place.append(sign);
    map.append(place);
  }
  town.append(map);
  $('vSet').before(town);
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
    nav.querySelectorAll('button').forEach(b => {
      const active = b.dataset.pv === NAVOF[cur];
      b.classList.toggle('on', active);
      if (active) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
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
