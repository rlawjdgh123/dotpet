/* ================= 어항 2.0: 레이아웃 소품 · 이벤트 · 애어 · 콘테스트 ================= */
Object.assign(AQD, {
  lava:{n:'라바스톤', price:22, hard:1, w:8, h:9, d(g, x, y){ E(g, x, y - 4, 8, 5, '#3A2A28'); for (let i = 0; i < 10; i++) R(g, x - 6 + (i * 7) % 12, y - 8 + (i * 3) % 7, 1, 1, '#1A1210'); R(g, x - 5, y - 8, 4, 1, '#5A4440'); }},
  ohko:{n:'오호코석', price:35, hard:1, ph:.1, w:11, h:15, d(g, x, y){ E(g, x, y - 6, 11, 7, '#9A6A42'); E(g, x - 3, y - 11, 6, 5, '#B07A4A'); for (let i = 0; i < 6; i++) E(g, x - 7 + i * 3, y - 6 + (i % 2) * 3, 1.2, 1, '#5A3A22'); R(g, x - 6, y - 14, 4, 1, '#C8925A'); }},
  branch:{n:'가지 유목', price:34, hard:1, ph:-.1, w:18, h:26, d(g, x, y){ const L = [[0, 0, -4, -14], [-4, -14, -10, -24], [-4, -14, 2, -22], [2, -22, 6, -26], [0, 0, 8, -10], [8, -10, 14, -16]]; L.forEach(([a, b, c, d]) => { for (let t = 0; t <= 1; t += .08){ const px = x + a + (c - a) * t, py = y + b + (d - b) * t; R(g, px, py, 2, 2, '#5A3E26'); R(g, px, py, 1, 1, '#7A5A3A'); } }); }},
  castle:{n:'미니 성 장식', price:40, hard:1, hide:1, w:10, h:20, d(g, x, y){ R(g, x - 8, y - 14, 16, 14, '#B8A890'); R(g, x - 10, y - 20, 6, 20, '#C8B8A0'); R(g, x + 4, y - 20, 6, 20, '#C8B8A0'); for (let i = 0; i < 3; i++){ R(g, x - 10 + i * 2, y - 22, 1, 2, '#C8B8A0'); R(g, x + 4 + i * 2, y - 22, 1, 2, '#C8B8A0'); } R(g, x - 3, y - 8, 6, 8, '#2A2A32'); E(g, x, y - 8, 3, 2, '#2A2A32'); R(g, x - 8, y - 15, 2, 2, '#2A2A32'); R(g, x + 6, y - 15, 2, 2, '#2A2A32'); }},
  ship:{n:'난파선', price:55, hard:1, hide:1, w:18, h:14, d(g, x, y){ g.fillStyle = '#6A4A2E'; g.beginPath(); g.moveTo(x - 18, y - 9); g.lineTo(x + 16, y - 6); g.lineTo(x + 12, y); g.lineTo(x - 14, y); g.fill(); for (let i = -14; i < 12; i += 4) R(g, x + i, y - 7, 1, 7, '#4A3220'); R(g, x - 2, y - 22, 2, 15, '#4A3220'); R(g, x - 1, y - 20, 8, 6, '#C8BFA8'); R(g, x - 8, y - 4, 4, 3, '#1A1A22'); }},
  pot:{n:'토분 은신처', price:14, hard:1, hide:1, w:8, h:7, d(g, x, y){ R(g, x - 8, y - 7, 16, 7, '#B8643A'); R(g, x - 8, y - 7, 16, 1, '#D8844A'); E(g, x - 6, y - 3, 2.5, 3, '#2A1A14'); R(g, x + 5, y - 6, 2, 6, '#9A5030'); }},
  java:{n:'자바 펀', price:16, plant:'mid', easy:1, cover:1, w:8, h:14, d(g, x, y, gr){ const s = .6 + gr * .5; [[-6, -10], [-2, -14], [3, -12], [6, -8], [0, -6]].forEach(([a, b], i) => { for (let t = 0; t < 1; t += .1){ const px = x + a * s * t, py = y + b * s * t; R(g, px, py, 2, 1, i % 2 ? '#2E6A2A' : '#3E8A3A'); } R(g, x + a * s - 1, y + b * s, 3, 2, '#4EA04A'); }); }},
  bucep:{n:'부세팔란드라', price:28, plant:'mid', cover:1, w:7, h:6, d(g, x, y, gr){ const s = .6 + gr * .4; for (let i = 0; i < 7; i++) E(g, x - 6 * s + i * 2 * s, y - 2 - (i % 3) * 1.5 * s, 1.6, 1.1, i % 2 ? '#3A5A4A' : '#5A3A5A'); R(g, x - 7, y - 1, 14, 1, '#4A3A2A'); }},
  hair:{n:'헤어그라스', price:20, plant:'fg', co2:.3, cover:1, w:12, h:7, d(g, x, y, gr){ const w = Math.round(6 + gr * 8); for (let i = -w; i <= w; i++){ const h = 2 + ((i * 7 + 3) % 4) + Math.round(gr * 3); R(g, x + i, y - h, 1, h, i % 3 ? '#5AB04A' : '#7ACC5A'); } }},
  ludwig:{n:'루드위지아 (빨간 유경초)', price:20, plant:'bg', red:1, cover:1, w:8, h:28, d(g, x, y, gr){ const h = 8 + gr * 18; for (let k = -2; k <= 2; k += 2){ for (let j = 0; j < h; j += 2){ R(g, x + k, y - j, 1, 2, '#6A8A3A'); if (j % 4 === 0){ R(g, x + k - 2, y - j, 2, 1, j > h * .5 ? '#C84A3A' : '#8A7A3A'); R(g, x + k + 1, y - j - 1, 2, 1, j > h * .5 ? '#E85A4A' : '#9A8A4A'); } } } }},
  amazon:{n:'아마존 소드', price:24, plant:'bg', easy:1, cover:1.4, w:12, h:30, d(g, x, y, gr){ const h = 12 + gr * 18; [[-10, -.8], [-5, -1], [0, -1.1], [5, -1], [10, -.8]].forEach(([a, k]) => { for (let t = 0; t < 1; t += .06){ const px = x + a * t, py = y - h * Math.abs(k) * t; R(g, px - (t > .3 && t < .9 ? 1 : 0), py, t > .3 && t < .9 ? 3 : 1, 1, t > .5 ? '#4EA04A' : '#3E8A3A'); } }); }},
  lotus:{n:'타이거 로투스', price:26, plant:'mid', red:1, cover:1, w:10, h:12, d(g, x, y, gr){ const s = .6 + gr * .5; [[-7, -6], [0, -10], [7, -7], [-3, -4], [4, -3]].forEach(([a, b], i) => { E(g, x + a * s, y + b * s, 3 * s, 2 * s, i % 2 ? '#8A2A3A' : '#B83A4A'); R(g, x + a * s - 1, y + b * s, 1, 1, '#4A1A20'); }); R(g, x, y - 3, 1, 3, '#6A3A2A'); }},
  frogbit:{n:'프로그빗', price:10, plant:'float', easy:1, cover:.6, w:14, h:3, d(g, x, y, gr){ for (let i = 0; i < 5 + 4 * gr; i++){ const px = x - 12 + (i * 7) % 26, py = 3 + (i % 2); E(g, px, py, 2.4, 1.1, '#5AB04A'); R(g, px - 1, py, 2, 1, '#7ACC5A'); R(g, px, py + 1, 1, 3 + (i % 3), '#C8D8B8'); } }},
});
QCAT.hard[1].push('lava', 'ohko', 'branch', 'castle', 'ship', 'pot'); QCAT.fg[1].push('hair'); QCAT.mid[1].push('java', 'bucep', 'lotus'); QCAT.bg[1].push('ludwig', 'amazon'); QCAT.bg[1].push('frogbit');
/* 어항 이벤트 */
function aqEvent(tk){ if (!tk.fish.length || rnd() > .008) return; const A = aqInit(), has = id => tk.fish.find(g => g.sp === id), pl = tk.scape.filter(o => AQD[o.k] && AQD[o.k].plant);
  const evs = [];
  if (pl.length >= 3 && tk.eq.plight) evs.push(() => { tk.fish.forEach(g => g.mood = clamp((g.mood || 60) + 8)); return '수초에서 기포가 송글송글 올라오긔! 광합성이 최고조이긔 (물고기 기분 +8)'; });
  const shrimp = tk.fish.find(g => FSI[g.sp].spr && FSI[g.sp].spr.k === 'shrimp'); if (shrimp) evs.push(() => `${FSI[shrimp.sp].n}가 탈피했긔! 투명한 허물이 떠다니긔`);
  const school = tk.fish.find(g => FSI[g.sp].sch >= 6 && g.n >= 8); if (school) evs.push(() => { school.mood = clamp((school.mood || 60) + 10); return `${FSI[school.sp].n} ${school.n}마리가 한 몸처럼 군영했긔! 장관이긔`; });
  const bubble = tk.fish.find(g => ['betta', 'honey', 'pearl', 'gourami'].includes(g.sp)); if (bubble) evs.push(() => `${FSI[bubble.sp].n} 수컷이 수면에 거품 둥지를 만들었긔. 컨디션이 좋다는 뜻이긔`);
  const snail = tk.fish.find(g => ['nerite', 'mystery'].includes(g.sp)); if (snail) evs.push(() => `${FSI[snail.sp].n}가 유리에 알을 붙여 놨긔. ${snail.sp === 'nerite' ? '민물에선 부화하지 않긔' : '분홍색 알 덩어리가 귀엽긔'}`);
  if (tk.w.no3 > 30 && tk.eq.plight) evs.push(() => { tk.algae = Math.min(100, tk.algae + 15); return '질산염이 높아서 이끼가 확 피었긔! 환수와 이끼 청소가 필요하긔'; });
  const clown = has('clown'); if (clown) evs.push(() => '크라운 로치가 옆으로 누워서 꼼짝 안 하긔… 알고 보니 그냥 자는 거였긔');
  const oscar = has('oscar'); if (oscar) evs.push(() => '오스카가 유리 앞으로 와서 꼬리를 흔들긔. 주인 얼굴을 알아보는 것 같긔');
  const named = tk.fish.find(g => g.pet); if (named) evs.push(() => { named.mood = clamp((named.mood || 60) + 6); return `★${named.pet.name}이(가) 먹이 주는 손을 졸졸 따라다니긔`; });
  if (!evs.length) return; const m = pick(evs)(); aqLog(`${tk.name} · ${m}`); if (curView && curView() === 'vAqua' && A.tanks[A.cur] === tk) toast(m);
}
/* 애어: 무리에서 한 마리에게 이름 붙이기 */
function aqNameFish(tk, gi){ const g = tk.fish[gi], f = FSI[g.sp]; if (!g) return;
  modal(`<h2>애어 이름 짓기</h2><p class="sub" style="margin:0">${f.n} 무리 중 한 마리에게 이름을 붙여 특별히 지켜보긔. 이름이 붙은 애는 어항 이벤트에 등장하고, 관상 사진에도 남긔.</p><div class="row"><input type="text" id="fnIn" maxlength="10" value="${g.pet ? g.pet.name.replace(/"/g, '') : ''}" placeholder="이름"><button class="hi" id="fnOk">정하기</button></div>${g.pet ? '<button id="fnDel">이름 떼기</button>' : ''}<button id="mClose">닫기</button>`);
  $('fnOk').onclick = () => { const v = $('fnIn').value.trim().slice(0, 10); if (!v) return; const first = !g.pet; g.pet = {name:v, day:(g.pet && g.pet.day) || dayOf()}; if (first){ aqLog(`${f.n} 한 마리에게 「${v}」라는 이름을 붙였긔`); vnNews('fish'); } save(); closeModal(); renderAll(); };
  if ($('fnDel')) $('fnDel').onclick = () => { delete g.pet; save(); closeModal(); renderAll(); }; }
/* 주간 레이아웃 콘테스트 (다온·민재 심사) */
const AQ_THEMES = [
  {n:'정글', d:'수초를 빽빽하게! 후경 수초 2개 이상', f:tk => { const p = tk.scape.filter(o => AQD[o.k] && AQD[o.k].plant); return Math.min(40, p.length * 5 + p.filter(o => AQD[o.k].plant === 'bg').length * 6); }},
  {n:'이와구미 (돌 정원)', d:'돌 3개 이상, 유목은 빼고, 전경 수초로 바닥을 덮기', f:tk => { const s = tk.scape.filter(o => AQD[o.k]); const st = s.filter(o => AQD[o.k].hard && !['wood', 'branch', 'ship', 'castle', 'pot', 'cave'].includes(o.k)).length, wd = s.filter(o => ['wood', 'branch'].includes(o.k)).length; return Math.max(0, Math.min(40, st * 10 + s.filter(o => AQD[o.k].plant === 'fg').length * 6 - wd * 15)); }},
  {n:'레드 포인트', d:'빨간 수초(로탈라·루드위지아·로투스)로 포인트 주기', f:tk => Math.min(40, tk.scape.filter(o => AQD[o.k] && AQD[o.k].red).length * 14)},
  {n:'군영의 바다', d:'같은 군영어 많이 · 한 종 10마리 이상이면 고득점', f:tk => Math.min(40, Math.max(0, ...tk.fish.filter(g => FSI[g.sp].sch >= 4).map(g => g.n * 3)))},
  {n:'미니멀', d:'소품은 5개 이하 · 이끼 0에 가깝게', f:tk => { const n = tk.scape.filter(o => AQD[o.k]).length; return Math.max(0, (n && n <= 5 ? 25 : 0) + (tk.algae < 10 ? 15 : 0)); }},
  {n:'모험의 바다', d:'난파선·성·토분 같은 장식 소품과 은신처', f:tk => Math.min(40, tk.scape.filter(o => AQD[o.k] && AQD[o.k].hide).length * 12)},
];
function aqWeek(){ return Math.floor((dayOf() - 1) / 7); }
function aqContestRender(){ const el = $('aqContest'); const A = aqInit(), tk = A.tanks[A.cur]; if (!el || !tk) return; const wk = aqWeek(), T = AQ_THEMES[wk % AQ_THEMES.length], C = A.contest || {};
  const sc = aqScore(tk).score * .6 + T.f(tk), done = C.wk === wk;
  el.innerHTML = `<details class="aqWater" ${done ? '' : 'open'}><summary>🏆 이번 주 레이아웃 콘테스트 · ${T.n}</summary><div class="sub" style="line-height:1.6">${T.d}<br>심사: 다온·민재 · 예상 점수 ${Math.round(sc)}점 (레이아웃 ${aqScore(tk).score}×0.6 + 테마 ${Math.round(T.f(tk))}/40) · 남은 ${7 - (dayOf() - 1) % 7}일</div>${done ? `<div class="sub">이번 주 출품 완료 · ${C.rank}위 · ${C.tank}</div>` : '<button class="hi" id="aqEnter">이 어항으로 출품하기</button>'}</details>`;
  if ($('aqEnter')) $('aqEnter').onclick = () => { if ((A.contest || {}).wk === wk) return; const seed = k => { const x = Math.sin(wk * 31.7 + k * 7.3) * 9999; return x - Math.floor(x); };
    const rivals = [['수초 동호회 회장', 62 + seed(1) * 30], ['강변 단골 할아버지', 50 + seed(2) * 30], ['초보 아쿠아리스트', 35 + seed(3) * 30]], me = Math.round(sc), all = [...rivals.map(r => [r[0], Math.round(r[1])]), ['나', me]].sort((a, b) => b[1] - a[1]), rank = all.findIndex(r => r[0] === '나') + 1;
    const prize = [400, 200, 100, 30][rank - 1]; A.contest = {wk, rank, tank:tk.name}; addCoins(prize, 'aq_sale'); S.rep ||= {xp:0}; S.rep.xp += [20, 10, 5, 2][rank - 1];
    const dl = rank === 1 ? '다온: "이 어항 엽서로 그려도 돼요? 진짜 1등이에요!" 민재: "…말이 필요 없네요."' : rank === 2 ? '다온: "조금만 더 다듬으면 1등이었어요!" 민재: "테마를 잘 읽었어요."' : rank === 3 ? '다온: "물고기들 표정이 좋아요." 민재: "다음 주가 기대되네요."' : '다온: "출품한 것만으로도 멋져요!" 민재: "처음은 다 그래요. 같이 다듬어요."';
    ['aq0', 'aq1'].forEach(k => { const r = vnRel(k); vnGain(r, (rank === 1 ? 8 : 4)); });
    aqLog(`레이아웃 콘테스트 「${T.n}」 ${rank}위 · ${prize}코인`); save();
    modal(`<h2>🏆 콘테스트 결과 · ${T.n}</h2>${all.map((r, i) => `<div class="sub">${i + 1}위 · ${r[0]} ${r[1]}점</div>`).join('')}<p>${dl}</p><p class="sub">상금 ${prize}코인 · 다온·민재 친밀도 +${rank === 1 ? 8 : 4}</p><button id="mClose">닫기</button>`); renderAll(); };
}
function aqScore(tk){
  const sc = tk.scape.filter(o => !o.pend && AQD[o.k]), L = [];
  const add = (t, ok, tip) => L.push({t, ok, tip});
  const hard = sc.filter(o => AQD[o.k].hard), pl = sc.filter(o => AQD[o.k].plant);
  add('메인 돌·유목', hard.length >= 1, '돌이나 유목으로 뼈대를 잡으면 레이아웃이 살아나긔');
  add('황금 분할 배치', hard.some(o => Math.abs(o.x / AQW - .38) < .1 || Math.abs(o.x / AQW - .62) < .1), '메인 돌을 정가운데가 아니라 1/3 지점에 두면 자연스럽긔');
  add('전경·중경·후경', ['fg', 'mid', 'bg'].every(l => pl.some(o => AQD[o.k].plant === l)), '앞에 낮은 수초, 가운데 중간, 뒤에 키 큰 수초를 심으면 깊이감이 생기긔');
  add('수초 풍성함', pl.reduce((t, o) => t + (o.g || .5), 0) >= 4, '수초가 충분히 자라야 풍성해 보이긔');
  add('깔끔함 (이끼 30% 미만)', tk.algae < 30, '이끼를 닦아주시긔');
  add('바닥재', !!tk.sub, '바닥재를 깔아주시긔');
  const ok = L.filter(x => x.ok).length, score = Math.round(ok / L.length * 100);
  return {L, score, grade:score >= 90 ? 'S' : score >= 70 ? 'A' : score >= 50 ? 'B' : score >= 30 ? 'C' : 'D'};
}
function openAqBuild(){
  const tk = curTank(); qSel = -1;
  modal(`<h2>레이아웃 꾸미기 <span class="sub">${tk.name}</span></h2><div class="bwrap"><canvas id="qCv" width="${AQW}" height="${AQH}" style="display:block;width:100%;image-rendering:pixelated;touch-action:none"></canvas></div><div class="bsel" id="qSelB"></div><div class="vscore" id="qScore"></div><div class="tabseg" id="qSeg" style="grid-template-columns:repeat(3,1fr)">${Object.entries(QCAT).map(([k, [n]]) => `<button data-c="${k}">${n}</button>`).join('')}</div><div class="decoGrid" id="qGrid"></div><button id="mClose" class="hi">다 꾸몄긔</button>`);
  $('mClose').onclick = () => { tk.scape = tk.scape.filter(o => !o.pend); delete tk._psub; save(); closeModal(); renderAqua(); };
  document.querySelectorAll('#qSeg button').forEach(b => b.onclick = () => { qTab = b.dataset.c; renderAqBuild(); });
  const cv = $('qCv'), pos = ev => { const r = cv.getBoundingClientRect(); return [(ev.clientX - r.left) / r.width * cv.width, (ev.clientY - r.top) / r.height * AQH]; };
  cv.onpointerdown = ev => { const [x, y] = pos(ev); let hit = -1; for (let i = tk.scape.length - 1; i >= 0; i--){ const o = tk.scape[i], D = AQD[o.k]; if (!D) continue; const oy = D.plant === 'float' ? 16 : (o.y != null ? o.y : AQY + 2); const h = D.plant === 'bg' ? 12 + (o.g || .6) * 20 : D.h; if (x > tankX(tk,o.x) - D.w - 2 && x < tankX(tk,o.x) + D.w + 2 && y > oy - h - 2 && y < oy + 3){ hit = i; break; } } qSel = hit; if (hit >= 0){ qDrag = {dx:tankX(tk,tk.scape[hit].x) - x}; cv.setPointerCapture(ev.pointerId); } renderAqBuild(); };
  cv.onpointermove = ev => { if (!qDrag || qSel < 0) return; const [x] = pos(ev); tk.scape[qSel].x = Math.max(6,Math.min(cv.width-6,x+qDrag.dx))*AQW/cv.width; aqDraw(cv, tk, 'build'); };
  cv.onpointerup = () => { if (qDrag){ qDrag = null; save(); renderAqBuild(); } };
  renderAqBuild();
}
function renderAqBuild(){
  const tk = curTank(), A = aqInit(); if (!$('qCv')) return; A.dinv = A.dinv || {};
  aqDraw($('qCv'), tk, 'build');
  if (qSel >= 0 && tk.scape[qSel]){ const g = $('qCv').getContext('2d'), o = tk.scape[qSel], D = AQD[o.k]; g.fillStyle = '#FFD447'; const oy = D.plant === 'float' ? 16 : AQY + 2; for (let x = tankX(tk,o.x) - D.w; x <= tankX(tk,o.x) + D.w; x += 2) g.fillRect(x, oy + 1, 1, 1); }
  document.querySelectorAll('#qSeg button').forEach(b => b.classList.toggle('sel', b.dataset.c === qTab));
  const sel = $('qSelB');
  if (tk._psub){ const Q = AQSUB[tk._psub]; sel.innerHTML = `<b>${Q.n}</b> <span class="sub">미리보기</span><span class="bb"><button class="hi" id="qBuy" ${S.coins < Q.price ? 'disabled' : ''}>깔기 ${Q.price}코인</button><button id="qCancel">취소</button></span>`; $('qBuy').onclick = () => { if (S.coins < Q.price) return; spendCoins(Q.price, 'aquarium'); if (tk.sub) A.dinv['sub:' + tk.sub] = (A.dinv['sub:' + tk.sub] || 0) + 1; tk.sub = tk._psub; delete tk._psub; save(); renderTop(); renderAqBuild(); }; $('qCancel').onclick = () => { delete tk._psub; renderAqBuild(); }; }
  else if (qSel >= 0 && tk.scape[qSel]){ const o = tk.scape[qSel], D = AQD[o.k];
    if (o.pend){ sel.innerHTML = `<b>${D.n}</b> <span class="sub">미리보기</span><span class="bb"><button class="hi" id="qBuy" ${S.coins < D.price ? 'disabled' : ''}>구매 ${D.price}코인</button><button id="qCancel">취소</button></span>`; $('qBuy').onclick = () => { if (S.coins < D.price) return; spendCoins(D.price, 'shop'); delete o.pend; save(); renderTop(); renderAqBuild(); }; $('qCancel').onclick = () => { tk.scape.splice(qSel, 1); qSel = -1; renderAqBuild(); }; }
    else { sel.innerHTML = `<b>${D.n}</b> <span class="sub">${D.plant ? `자람 ${Math.round((o.g || .5) * 100)}%${D.co2 && !tk.eq.co2 ? ' · CO2 없으면 잘 안 자라긔' : ''}` : D.ph ? (D.ph > 0 ? 'pH를 살짝 올리긔' : 'pH를 살짝 낮추긔') : ''}</span><span class="bb"><button id="qDel">↩ 보관함으로</button></span>`; $('qDel').onclick = () => { tk.scape.splice(qSel, 1); A.dinv[o.k] = (A.dinv[o.k] || 0) + 1; qSel = -1; save(); renderAqBuild(); }; }
  } else sel.innerHTML = '<span class="sub">소품을 고르면 미리보기로 놓이긔. 끌어서 옮기고 마음에 들면 구매! 수초는 시간이 지나면 자라긔</span>';
  const v = aqScore(tk);
  $('qScore').innerHTML = `<div class="vg g${v.grade}">${v.grade}</div><div style="flex:1;min-width:0"><div class="vt">레이아웃 점수 ${v.score}</div><div class="tbar"><i style="width:${v.score}%;background:var(--good)"></i></div><div class="vl">${v.L.map(x => `<span class="${x.ok ? 'ok' : 'bd'}">${x.ok ? '✓' : '✗'} ${x.t}</span>`).join('')}</div>${v.L.filter(x => !x.ok).slice(0, 1).map(x => `<div class="sub" style="margin-top:4px">💡 ${x.tip}</div>`).join('')}</div>`;
  const grid = $('qGrid'); grid.innerHTML = '';
  if(qTab==='screen'){
    S.dinv=S.dinv||{};
    Object.entries(BGW).filter(([,w])=>w.scene).forEach(([key,w])=>{
      const item='bgw:'+key, installed=tk.bgw===key, owned=S.dinv[item]||0;
      const b=document.createElement('button');b.className='dc'+(installed?' sel':'');
      const cv=document.createElement('canvas');cv.width=64;cv.height=48;
      const ctx=cv.getContext('2d');ctx.imageSmoothingEnabled=false;ctx.drawImage(bg(w.scene),0,0,64,48);
      b.append(cv,w.n);const label=document.createElement('span');
      label.textContent=installed?'설치됨 · 떼기':owned?'보관 중 · 달기':w.price+'코인 · 구매';b.append(label);
      b.disabled=!installed&&!owned&&S.coins<w.price;
      b.onclick=()=>{
        if(!installed&&!owned){if(S.coins<w.price)return;spendCoins(w.price,'aquarium');}
        else if(!installed)S.dinv[item]--;
        storeBackscreen(tk);if(!installed)tk.bgw=key;
        save();renderTop();renderAqBuild();
      };grid.append(b);
    });return;
  }
  if (qTab === 'sub'){
    Object.entries(AQSUB).forEach(([k, Q]) => { const own = A.dinv['sub:' + k] || 0, b = document.createElement('button'); b.className = 'dc' + (tk.sub === k ? ' sel' : ''); const cv = document.createElement('canvas'); cv.width = 40; cv.height = 34; const g = cv.getContext('2d'); g.fillStyle = '#7AC0E8'; g.fillRect(0, 0, 40, 34); g.fillStyle = Q.col[0]; g.fillRect(0, 20, 40, 14); for (let i = 0; i < 60; i++){ g.fillStyle = Q.col[1]; g.fillRect(Math.floor(hash(i, 5) * 40), 20 + Math.floor(hash(i, 6) * 14), k === 'gravel' ? 2 : 1, 1); } b.appendChild(cv);
      b.insertAdjacentHTML('beforeend', `${Q.n}<small class="fxs">${k === 'soil' ? '수초 성장↑ · pH↓' : k === 'gravel' ? '청소 쉬움 · pH 살짝↑' : '바닥 뒤지는 물고기가 좋아함'}</small><span>${tk.sub === k ? '깔려 있음' : own ? `보관 ${own} · 무료` : `<i class="coin"></i>${Q.price}`}</span>`);
      b.disabled = tk.sub === k || (!own && S.coins < Q.price);
      b.onclick = () => { if (own){ A.dinv['sub:' + k]--; if (tk.sub) A.dinv['sub:' + tk.sub] = (A.dinv['sub:' + tk.sub] || 0) + 1; tk.sub = k; save(); renderAqBuild(); return; } tk._psub = k; qSel = -1; renderAqBuild(); };
      grid.appendChild(b); });
    return;
  }
  if (qTab === 'inv'){
    const keys = Object.keys(A.dinv).filter(k => A.dinv[k] > 0 && AQD[k]);
    if (!keys.length){ grid.innerHTML = '<span class="sub" style="grid-column:1/-1">보관함이 비어 있긔</span>'; return; }
    keys.forEach(k => { const D = AQD[k], b = document.createElement('div'); b.className = 'dc'; const cv = document.createElement('canvas'); cv.width = 40; cv.height = 34; const g = cv.getContext('2d'); g.fillStyle = '#7AC0E8'; g.fillRect(0, 0, 40, 34); D.d(g, 20, D.plant === 'float' ? 0 : 32, 1); b.appendChild(cv); b.insertAdjacentHTML('beforeend', `${D.n} ×${A.dinv[k]}<span class="bb"><button data-put="1">놓기</button><button data-sell="1">팔기 +${Math.round(D.price * .8)}</button></span>`); b.querySelector('[data-put]').onclick = () => { A.dinv[k]--; tk.scape.push({k, x:40 + Math.round(rnd() * 80), g:.6}); qSel = tk.scape.length - 1; save(); renderAqBuild(); }; b.querySelector('[data-sell]').onclick = () => { A.dinv[k]--; addCoins(Math.round(D.price * .8), 'refund'); save(); renderTop(); renderAqBuild(); }; grid.appendChild(b); });
    return;
  }
  QCAT[qTab][1].forEach(k => { const D = AQD[k], b = document.createElement('button'); b.className = 'dc'; const cv = document.createElement('canvas'); cv.width = 40; cv.height = 34; const g = cv.getContext('2d'); g.fillStyle = '#7AC0E8'; g.fillRect(0, 0, 40, 34); D.d(g, 20, D.plant === 'float' ? 0 : 32, 1); b.appendChild(cv);
    b.insertAdjacentHTML('beforeend', `${D.n}<small class="fxs">${D.plant ? ({fg:'전경', mid:'중경', bg:'후경', float:'수면'}[D.plant]) + (D.easy ? ' · 쉬움' : '') + (D.co2 ? ' · CO2 필요' : '') : '하드스케이프'}</small><span>${A.dinv[k] ? `보관 ${A.dinv[k]} · ` : ''}<i class="coin"></i>${D.price}</span>`);
    b.disabled = tk.scape.filter(o => !o.pend).length >= 16;
    b.onclick = () => { tk.scape = tk.scape.filter(o => !o.pend); tk.scape.push({k, x:40 + Math.round(rnd() * 80), g:.6, pend:1}); qSel = tk.scape.length - 1; renderAqBuild(); };
    grid.appendChild(b); });
}
function renderFishDex(){
  const el = $('fishDex'); if (!el) return; const A = aqInit();
  $('fishDexInfo').textContent = `${Object.keys(A.dex).length}/${FISH.length}`;
  el.innerHTML = FISH.map(f => `<button class="dx${A.dex[f.id] ? ' got' : ''}" data-f="${f.id}"><canvas width="48" height="30"></canvas>${A.dex[f.id] ? f.n : '???'}</button>`).join('');
  el.querySelectorAll('[data-f]').forEach(b => { const f = FSI[b.dataset.f], cv = b.querySelector('canvas'), g = cv.getContext('2d'); fishSprite(f.id, 0, Math.min(1.2, fishScale(f)), 1).draw(g, 0, 0); if (!A.dex[f.id]){ g.globalCompositeOperation = 'source-atop'; g.fillStyle = '#1A1630'; g.fillRect(0, 0, 48, 30); g.globalCompositeOperation = 'source-over'; } b.onclick = () => { if (!A.dex[f.id]) return; modal(`<h2>${f.n}</h2><p class="sub" style="margin:0"><i>${f.sci}</i> · ${f.from}</p><dl class="kv"><dt>수온</dt><dd>${f.t[0]}~${f.t[1]}°C</dd><dt>pH</dt><dd>${f.ph[0]}~${f.ph[1]}</dd><dt>크기</dt><dd>${f.sz}cm</dd><dt>성격</dt><dd>${{peace:'온순', semi:'약간 사나움', aggr:'공격적'}[f.tm]}${f.sch > 1 ? ` · ${f.sch}마리 이상 무리` : ''}</dd><dt>번식</dt><dd>${{live:'새끼를 낳음', egg:'알을 낳음', colony:'저절로 불어남', none:'수조에선 번식 안 됨'}[f.br]}</dd><dt>먹이</dt><dd>${Object.keys(f.diet).map(k => AQFOOD[k].n).join(', ')}</dd><dt>품종</dt><dd>${f.morphs.map(m => m.n).join(', ')}</dd></dl><div class="fact">${f.fact}</div><button id="mClose">닫기</button>`); }; });
}

var CUR_H = 0;
function advance(hours){
  let lastH = Math.floor(S.gh);
  S.gh += hours;
  while (lastH < Math.floor(S.gh)){ lastH++; CUR_H = lastH; vnHour(lastH); if (S.isoMarket) for (const k in S.isoMarket) S.isoMarket[k] = Math.min(1, S.isoMarket[k] + .025); mktHour(); S.pets.slice().forEach(hourTick); nurseryTick(); farmTick(); hotelTick(); helperTick(); aqTick(); cohabTick(); if (lastH % 24 === 0) dayTick(); }
}
// 자리 비운 시간 반영
(function offline(){
  if (!S.pets.length) return;
  const mins = (Date.now() - (S.saved || Date.now())) / 60000;
  const hrs = Math.min(12, mins * S.speed);
  if (hrs >= 1){
    const b0 = {coins:S.coins, nurs:S.nursery.filter(n => n.ready).length, sick:S.pets.filter(p => p.sick).length, pets:S.pets.length, farm:Object.values(S.farm || {}).reduce((t, F) => t + F.pop, 0), col:S.pets.reduce((t, p) => t + (p.colony || 0), 0), help:(S.helper && S.helper.n) || 0, logN:S.log.length, log0:S.log[0]};
    advance(hrs); addLog(`자리 비운 사이 ${Math.floor(hrs)}시간이 지났긔`);
    const L = [];
    const dc = Math.round(S.coins - b0.coins); if (dc) L.push(`코인 ${dc > 0 ? '+' : ''}${dc}`);
    const hatch = S.nursery.filter(n => n.ready).length - b0.nurs; if (hatch > 0) L.push(`새끼 ${hatch}건이 태어났긔 (사육장 탭 아래 육아실)`);
    const dcol = Math.round(S.pets.reduce((t, p) => t + (p.colony || 0), 0) - b0.col); if (dcol) L.push(`등각류 ${dcol > 0 ? '+' : ''}${dcol}마리`);
    const df = Math.round(Object.values(S.farm || {}).reduce((t, F) => t + F.pop, 0) - b0.farm); if (df) L.push(`먹이농장 ${df > 0 ? '+' : ''}${df}마리`);
    const dh = ((S.helper && S.helper.n) || 0) - b0.help; if (dh > 0) L.push(`도우미가 ${dh}번 챙겨줬긔`);
    const hungry = S.pets.filter(p => p.food < 30).map(p => p.name), sick = S.pets.filter(p => p.sick).map(p => p.name);
    if (hungry.length) L.push(`<span style="color:var(--warn)">배고픈 친구: ${hungry.slice(0, 4).join(', ')}</span>`);
    if (sick.length) L.push(`<span style="color:var(--bad)">아픈 친구: ${sick.slice(0, 4).join(', ')}</span>`);
    if (S.pets.length < b0.pets) L.push(`<span style="color:var(--bad)">무지개다리를 건넌 친구가 있긔…</span>`);
    const bakD = Math.floor((Date.now() - (S.bak || S.bak0 || Date.now())) / 864e5);
    if (S.pets.length >= 3 && bakD >= 3) L.push(`백업 안 한 지 ${bakD}일 · 설정 → 세이브 코드 만들기`);
    setTimeout(() => { modal(`<h2>다녀오셨긔!</h2><p class="sub" style="margin:0">자리 비운 사이 ${Math.floor(hrs)}시간이 흘렀긔${mins * S.speed > 12 ? ' (최대 12시간까지만 흘러가긔)' : ''}</p><div style="line-height:1.9;margin:10px 0">${L.length ? L.map(x => '· ' + x).join('<br>') : '· 별일 없었긔. 다들 잘 지냈긔'}</div><div class="row" style="display:flex;gap:6px"><button class="hi" id="mCare">전체 관리 하기</button><button id="mClose">닫기</button></div>`); $('mCare').onclick = () => { closeModal(); careAll(); }; }, 300);
  }
})();
if (!S.bak0) S.bak0 = Date.now();

let lastT = performance.now(), uiAcc = 0, saveAcc = 0;
function tick(now){
  const dt = Math.min(.25, (now - lastT) / 1000); lastT = now;
  if ((S.pets.length || S.nursery.length || (S.aq && S.aq.tanks.length)) && S.started !== false) advance(dt * S.speed / 60);
  uiAcc += dt; saveAcc += dt;
  if (uiAcc > .125){
    uiAcc = 0; frame++;
    [mistT, sparkT, heartT, angryT, reactT, rollT, runT, curlT, hissT, wheelT, cheekT] = [mistT, sparkT, heartT, angryT, reactT, rollT, runT, curlT, hissT, wheelT, cheekT].map(v => Math.max(0, v - 1));
    drawScene(); roomTick();
    if (!$('vAqua').hidden){ const tk = curTank(); if (tk) aqDraw($('aqCv'), tk, true); if (frame % 40 === 0) renderAqua(); }
    if (frame % 8 === 0){ renderTop(); if (!$('vHome').hidden && frame % 16 === 0) renderHud(); if (!$('vHome').hidden && frame % 16 === 0) renderPetLight(); if (XL && frame % 16 === 0) renderXL(); if (frame % 40 === 0 && !$('vHome').hidden) renderNursery(); }
    if (!$('vShop').hidden && lastShopSlot !== stockSlot() && $('modal').hidden) renderShop();
    if (bubT && now > bubT){ $('bubble').classList.add('off'); bubT = 0; }
  }
  if (saveAcc > 8){ saveAcc = 0; save(); }
  requestAnimationFrame(tick);
}
let lastSig = '';
function renderHud(){
  const p = curPet(); if (!p){ $('hud').innerHTML = ''; return; }
  const sp = SPI[p.sp], gauge = !!EQ(p).gauge, z = zoneT(p);
  const tc = (z.hot >= sp.temp[0] && z.cool <= sp.temp[1]) ? 'ok' : 'wn', hc = rng(p.hum, sp.hum);
  let h = gauge ? `<span class="hc ${tc}">♨${z.hot.toFixed(0)}° ❄${z.cool.toFixed(0)}°</span>` : `<span class="hc">온도 ?</span>`;
  if (!sp.aq) h += gauge ? `<span class="hc ${hc}">💧${Math.round(p.hum)}%</span>` : '';
  if (FIRE.has(sp.id)) h += `<span class="hc fire${fireLv(p) > 0 ? ' up' : fireLv(p) < 0 ? ' dn' : ''}">${fireLv(p) > 0 ? '파이어업' : fireLv(p) < 0 ? '파이어다운' : '보통'}</span>`;
  $('hud').innerHTML = h;
}
let homeTab = 'env';
document.querySelectorAll('#homeSeg button').forEach(b => b.onclick = () => { homeTab = b.dataset.h; renderHomeTab(); });
function renderHomeTab(){
  $('homePane').dataset.tab = homeTab;
  document.querySelectorAll('#homeSeg button').forEach(b => b.classList.toggle('sel', b.dataset.h === homeTab));
  renderStoredEnclosures();const nn = S.nursery.length+storedEnclosures().length; $('hsNest').textContent = nn ? `보관함 ${nn}` : '보관함';
  $('nestEmpty').hidden = !$('nurseryPanel').hidden||storedEnclosures().length>0;
  if (homeTab === 'diary') renderDiary();
}
function roomTick(){ if (!$('vRoom').hidden && frame % 4 === 0) drawRoom(); }
function renderPetLight(){
  const p = curPet(); if (!p) return;
  const sig = [S.cur, p.gravid ? Math.ceil(p.gravid.t) : 0, S.coins > 0, Math.round(p.food), Math.round(p.water), Math.round(p.clean), Math.round(p.mood), Math.round(p.bond || 0), bondLv(p), Math.round(p.health), Math.round(p.calc), p.temp.toFixed(1), Math.round(p.hum), p.stage, p.sick, p.stuck, p.shed > 0, p.molt && p.molt.ph, Math.floor(p.colony), awake(SPI[p.sp]), S.pets.length].join(',');
  if (sig === lastSig) return; lastSig = sig;
  const fbOpen = !$('foodBox').hidden, dbOpen = !$('decoBox').hidden;
  renderPet(); renderTabs(); renderHud();
  $('foodBox').hidden = !fbOpen; $('decoBox').hidden = !dbOpen;
}
document.addEventListener('visibilitychange', () => { if (document.hidden) save(); });
window.addEventListener('pagehide', save);
let swX = null, swiped = false;
lcd.addEventListener('pointerdown', e => { swX = pinchOn() ? null : e.clientX; swiped = false; });
lcd.addEventListener('pointerup', e => { if (swX == null || pinchOn()) return; const dx = e.clientX - swX; swX = null; if (Math.abs(dx) > 45 && S.pets.length > 1){ swiped = true; stepPet(dx < 0 ? 1 : -1); } });
lcd.addEventListener('click', e => { if (swiped){ swiped = false; return; } if (!curPet()) return; if (lcdHitsPet(e)) act('handle'); });   // 생물을 눌렀을 때만 만지긔

/* 인연 훅: 소식·우연한 만남 */
{ const _b = bump; bump = function(k, n){ _b(k, n); const m = {cup:'cup', wcabr:'abr', order:'order', job2:'job', job3:'job', combo:'job', photo:'photo'}[k]; if (m) vnNews(m); };
  const _r = rainbow; rainbow = function(p){ vnNews('rainbow'); return _r(p); };
  const _c = colEnd; colEnd = function(){ const C = COL && COL.C; const r = _c.apply(this, arguments); vnEnc(C && C.area === 'abr' ? 'expo' : 'trip'); return r; };
  const wj = f => function(){ const r = f.apply(this, arguments); vnEnc('job'); return r; }; endJob = wj(endJob); endJob2 = wj(endJob2); endAqJob = wj(endAqJob);
  const _ra = renderAqua; renderAqua = function(){ const r = _ra.apply(this, arguments); aqContestRender(); return r; };
  const _t = tripReport; tripReport = function(){ const r = _t.apply(this, arguments); vnEnc('expo'); return r; }; }

renderAll();
if (!S.pets.length && !S.aq?.tanks.length) starter();
else {
  S.started = true;
  if (S.pets.length) resetActor();
  if (S.zone === 'aq' || !S.pets.length) show('vAqua');
}
