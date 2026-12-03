/* ===== UI 시제품 (ui-proto 브랜치 전용): 그림 위주 · 글씨 최소 ===== */
(function uiProto(){
  document.body.classList.add('proto');
  const P = {
    home:['...kk...', '..kook..', '.kooook.', 'kooooook', '.kowwok.', '.kowwok.', '.kowwok.', '.kkkkkk.', {o:'#E8904A', w:'#5A3A22'}],
    room:['........', '.kkkkkk.', '.kooook.', 'kkookkok', 'kokkkkok', 'kooooook', 'kkkkkkkk', '.k....k.', {o:'#B88AF2'}],
    shop:['kkkkkkkk', 'owowowow', 'owowowow', 'kkkkkkkk', '.k....k.', '.k.ww.k.', '.k.ww.k.', '.kkkkkk.', {o:'#FF8A5A', w:'#F2EEDC'}],
    work:['..kkkk..', '..k..k..', 'kkkkkkkk', 'kooooook', 'kkkwwkkk', 'kooooook', 'kooooook', 'kkkkkkkk', {o:'#C8884A', w:'#FFD447'}],
    dex:['.kkkkkk.', 'kowwwwk.', 'kowkkwk.', 'kowwwwk.', 'kowkkwk.', 'kowwwwk.', 'kowwwwk.', '.kkkkkk.', {o:'#5AB0F0', w:'#F2EEDC'}],
    bolt:['....kk..', '...kok..', '..kok...', '.kooook.', '...kok..', '..kok...', '..kk....', '........', {o:'#8EE07A'}],
    todo:['.......k', '......ko', 'k....ko.', 'ok..ko..', '.okko...', '..oo....', '........', '........', {o:'#8EE07A'}],
    all:['.k.k.k..', 'kokokok.', 'kokokok.', 'kooooook', 'kooooook', '.koooook', '..koook.', '...kkk..', {o:'#F2C8A0'}],
    more:['........', '........', '........', 'kk.kk.kk', 'ww.ww.ww', '........', '........', '........', {w:'#F4EEDC'}],
    viv:['kkkkkkkk', 'kwwwwwwk', 'kwwwowwk', 'kwwooowk', 'kwgggggk', 'kggggggk', 'kkkkkkkk', '.k....k.', {o:'#C8884A', w:'#BFE6D2', g:'#6EB850'}],
    fish:['........', '.....k..', '.kkkkok.', 'kooooook', 'kowooook', '.kkkkok.', '.....k..', '........', {o:'#5AB0F0', w:'#F2EEDC'}],
    back:['...k....', '..kk....', '.kwkkkkk', 'kwwwwwwk', '.kwkkkkk', '..kk....', '...k....', '........', {w:'#F4EEDC'}],
  };
  const css = Object.entries(P).map(([k, rows]) => {
    const pal = Object.assign({k:'#1A1410'}, rows[8]), cv = document.createElement('canvas'); cv.width = cv.height = 8; const g = cv.getContext('2d');
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++){ const ch = rows[y][x]; if (!ch || ch === '.') continue; g.fillStyle = pal[ch] || '#F4EEDC'; g.fillRect(x, y, 1, 1); }
    return `.pi-${k}{background-image:url(${cv.toDataURL()})}`;
  }).join('');
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const pi = k => `<i class="ic pi pi-${k}" aria-hidden="true"></i>`;

  /* 아래 탭: 그림 + 짧은 이름 */
  const NAV = {vHome:['home', '사육장'], vRoom:['room', '방'], vShop:['shop', '샵'], vJob:['work', '활동'], vDex:['dex', '도감']};
  document.querySelectorAll('.nav button').forEach(b => { const n = NAV[b.dataset.v]; if (n) b.innerHTML = pi(n[0]) + `<span>${n[1]}</span>`; });

  /* 위쪽 줄: 시간·코인 + 할 일 · 전체 돌봄 · 설정만. 평판·엑셀은 설정 안으로 */
  const chips = document.querySelector('.top .chips'), set = $('bSetG');
  const bTodo = $('bTodo'), bAll = $('bAll');
  bAll.innerHTML = pi('all'); bAll.setAttribute('aria-label', '전체 돌봄'); bAll.title = '전체 돌봄';
  const qi = $('questInfo'); bTodo.innerHTML = pi('todo'); bTodo.appendChild(qi); bTodo.title = '오늘 할 일';
  [bTodo, bAll].forEach(b => { b.classList.add('mini', 'pbtn'); chips.insertBefore(b, set); });
  const setPanel = document.createElement('div'); setPanel.className = 'panel set'; setPanel.innerHTML = '<h3>더보기</h3><div class="row" id="protoSetRow"></div>';
  $('vSet').prepend(setPanel); const row = $('protoSetRow'); row.append($('bRep'), $('bXL'));

  /* 활동: 알바·채집·의뢰를 그림 타일 하나로 */
  const vJob = $('vJob'), tiles = document.createElement('div'); tiles.id = 'pTiles'; tiles.className = 'ptiles';
  vJob.querySelector('.stam').after(tiles);
  const back = document.createElement('button'); back.id = 'pBack'; back.className = 'pback'; back.innerHTML = pi('back') + '<span>활동</span>'; back.onclick = () => selectJobPane('jobs');
  tiles.before(back);
  const JT = [['bJob2', 'broom', '청소', 'job2'], ['bJob3', 'net', '뜰채', 'job3'], ['bJob', 'chat', '상담', 'job']];
  function paintTiles(){
    tiles.innerHTML = JT.map(([id, ico, n, c]) => `<button class="ptile" data-pj="${id}" ${$(id).disabled ? 'aria-disabled="true"' : ''}>${activityIcon(ico)}<b>${n}</b><small>${pi('bolt')}${jobCost(c)}</small></button>`).join('')
      + `<button class="ptile" data-pp="travel">${activityIcon('map')}<b>채집</b><small>원정</small></button><button class="ptile" data-pp="orders">${activityIcon('note')}<b>의뢰</b><small>주문</small></button>`
      + `<button class="ptile ptool" data-pt="1">${activityIcon('tool')}<b>장비</b></button>`;
    tiles.querySelectorAll('[data-pj]').forEach(b => b.onclick = () => { const t = $(b.dataset.pj); if (t.disabled){ toast(t.textContent); return; } t.click(); });
    tiles.querySelectorAll('[data-pp]').forEach(b => b.onclick = () => selectJobPane(b.dataset.pp));
    tiles.querySelector('[data-pt]').onclick = () => enterStore('work');
  }
  const oSel = selectJobPane;
  selectJobPane = function(key){ oSel(key); vJob.dataset.pane = key; ['bJob2', 'bJob3', 'bJob'].forEach(id => $(id).closest('.panel').hidden = true); $('jobRec').closest('.panel').hidden = true; };
  const oRJ = renderJob;
  const stamP = vJob.querySelector('.stam'); stamP.classList.add('pstam'); stamP.querySelector('h3 span').innerHTML = pi('bolt');
  renderJob = function(){ oRJ(); paintTiles(); };

  /* 사육장/어항 전환: 큰 설명 카드 대신 작은 그림 버튼 */
  const oRZ = renderZone;
  renderZone = function(){ oRZ(); const bar = $('zoneBar'); if (!bar || bar.hidden) return;
    const aqN = S.aq ? S.aq.tanks.reduce((t, tk) => t + fishCount(tk), 0) : 0, aqAl = S.aq ? S.aq.tanks.filter(aqAlert).length : 0, vAl = S.pets.filter(petAlert).length;
    bar.innerHTML = `<button data-z="viv" class="pz ${zone() === 'viv' ? 'on' : ''}" title="사육장">${pi('viv')}<span>${S.pets.length}</span>${vAl ? `<em>!${vAl}</em>` : ''}</button><button data-z="aq" class="pz ${zone() === 'aq' ? 'on' : ''}" title="어항">${pi('fish')}<span>${aqN}</span>${aqAl ? `<em>!${aqAl}</em>` : ''}</button>`;
    bar.querySelectorAll('[data-z]').forEach(b => b.onclick = () => setZone(b.dataset.z)); };

  /* 사육장: 돌봄 버튼만 보이고 나머지는 ⋯ 안으로 */
  const more = document.createElement('button'); more.id = 'pMore'; more.className = 'pmore'; more.innerHTML = pi('more') + '<span>더보기</span>';
  more.onclick = () => { document.body.classList.toggle('pm-open'); more.querySelector('span').textContent = document.body.classList.contains('pm-open') ? '접기' : '더보기'; };
  document.querySelector('#vHome .dock').after(more);

  renderAll();
})();
