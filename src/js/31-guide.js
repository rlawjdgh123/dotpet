/* ===== 처음 하는 사람을 위한 안내: 돌보는 법 카드 · 단계별 안내 · 새 기능 알림 · 목표 수첩 ===== */

/* 1) 돌보는 법 카드: 종마다 처음 데려오면 한 번, 그리고 개체 정보(i)에서 언제든 */
const HANDLE_TIP = {
  love:['<i aria-hidden="true" class="ic guide-pixel ic-a-handle"></i> 만져주면 좋아하긔', '하루 한두 번 「만지기」로 교감하면 금방 친해지긔'],
  ok:['<i aria-hidden="true" class="ic guide-pixel ic-a-handle"></i> 가볍게 만지는 건 괜찮긔', '자주 만지진 말고, 깨어 있을 때 잠깐씩만'],
  hate:['<i aria-hidden="true" class="ic guide-pixel ic-a-observe"></i> 만지는 걸 싫어하긔', '꼭 필요할 때(청소·병원)만 잠깐. 대신 「지켜보기」만 해도 조금씩 친해지긔'],
  no:['<i aria-hidden="true" class="ic guide-pixel ic-a-observe"></i> 만지면 안 되긔', '보는 게 이 친구랑 지내는 방법이긔. 손으로 잡으면 다치거나 스트레스를 받긔'],
  roll:['<i aria-hidden="true" class="ic guide-pixel ic-a-observe"></i> 건드리면 동그랗게 말리긔', '놀라서 그런 거니 살짝만, 자주는 하지 마시긔'],
  run:['<i aria-hidden="true" class="ic guide-pixel ic-a-observe"></i> 건드리면 도망가긔', '손을 피하는 게 정상이긔. 쫓아다니지 마시긔'],
  dead:['<i aria-hidden="true" class="ic guide-pixel ic-a-observe"></i> 건드리면 죽은 척하긔', '진짜 죽은 게 아니니 놀라지 마시긔. 금방 다시 움직이긔'],
};
function careCard(sp){
  const act = {n:['<i aria-hidden="true" class="ic guide-pixel ic-moon"></i> 야행성', '낮엔 자고 저녁~새벽에 움직이긔. 밥이랑 관찰은 밤에 하시긔'], d:['<i aria-hidden="true" class="ic guide-pixel ic-sun"></i> 주행성', '낮에 움직이긔. 밤엔 조명을 끄고 쉬게 해주시긔'], c:['<i aria-hidden="true" class="ic guide-pixel ic-sun"></i> 새벽·저녁형', '해 뜰 때랑 질 때 제일 활발하긔']}[sp.act] || ['', ''];
  const fav = Object.entries(sp.beetle ? {jelly:1} : sp.diet).filter(([, v]) => v >= 1).map(([k]) => FOODS[k].n).join('·');
  const ban = Object.entries(sp.diet || {}).filter(([, v]) => v === -1).map(([k]) => FOODS[k].n);
  const H = HANDLE_TIP[sp.handle] || HANDLE_TIP.ok, needUV = (sp.g === 'liz' || sp.g === 'turt' || sp.g === 'amph') && sp.act === 'd';
  const rows = [H,
    act,
    ['<i aria-hidden="true" class="ic guide-pixel ic-a-feed"></i> 먹이', `${fav || '여러 가지'}를 제일 잘 먹긔. 「포만」 막대가 절반 아래로 내려가면 주시긔${ban.length ? ` · ${ban.join('·')}는 절대 안 되긔` : ''}`],
    ['<i aria-hidden="true" class="ic guide-pixel ic-thermo"></i> 온도·습도', `${sp.temp[0]}~${sp.temp[1]}°C${sp.aq ? ' · 물속에 사는 친구' : ` · 습도 ${sp.hum[0]}~${sp.hum[1]}%`}. 「환경」 칸이 빨개지면 바로 맞춰주시긔${sp.temp[0] > 23 ? ' (히팅 램프 필요)' : ''}${needUV ? ' · UVB 조명 필요' : ''}`]];
  if (sp.calc) rows.push(['<i aria-hidden="true" class="ic guide-pixel ic-calc"></i> 칼슘', sp.g === 'turt' ? '채소에 칼슘 파우더를 뿌려 주거나 칼슘이 든 거북 펠렛을 주시긔 (먹이 칸 아래 칼슘 파우더 켜두기). 낮에 활동하면 UVB 조명도 필수긔' : '곤충·채소를 줄 때 칼슘 파우더를 묻혀야 뼈가 튼튼하긔 (먹이 칸 아래 「더스팅」 켜두기)']);
  if (sp.mist) rows.push(['<i aria-hidden="true" class="ic guide-pixel ic-a-mist"></i> 분무', '하루에 한두 번 분무해서 습도를 올려주시긔']);
  return `<div class="care-card">${rows.map(([t, d]) => `<div><b>${t}</b><span>${d}</span></div>`).join('')}</div>`;
}
function showCareCard(sp){ modal(`<h2>${sp.n} 돌보는 법</h2>${careCard(sp)}<p class="sub" style="margin:6px 0 0">이 카드는 사육장의 ⓘ 버튼에서 언제든 다시 볼 수 있긔.</p><button id="mClose" class="hi">알겠긔</button>`); }
const _openInfoG = openInfo;
openInfo = function(id, p){ const r = _openInfoG.apply(this, arguments); const h = document.querySelector('#mbox h2'); if (h && SPI[id]) h.insertAdjacentHTML('afterend', `<details class="care-wrap" open><summary>돌보는 법</summary>${careCard(SPI[id])}</details>`); guideFlag('info'); return r; };

/* 2) 단계별 안내 */
const TUT = [
  {t:'집에서 오른쪽 위 「사육장」 버튼을 눌러 첫 친구를 보러 가시긔', go:() => show('vRoom'), ok:() => curView() === 'vHome'},
  {t:'사육장 아래 「먹이」 버튼으로 밥을 줘보시긔', go:() => show('vHome'), ok:() => S.q && S.q.feed},
  {t:'이름 옆 ⓘ 버튼을 누르면 이 친구 돌보는 법이 나오긔. 한 번 보시긔', go:() => show('vHome'), ok:() => G_FLAG('info')},
  {t:'「환경」 칸에서 온도를 적정 범위로 맞춰보시긔 (＋/− 버튼)', go:() => show('vHome'), ok:() => S.q && S.q.temp},
  {t:'똥이 보이면 「청소」를 눌러주시긔. 더러우면 아프긔', go:() => show('vHome'), ok:() => S.q && S.q.clean},
  {t:'아래 「동네」 탭에서 마을 지도를 보시긔', go:() => show('vTown'), ok:() => G_FLAG('town')},
  {t:'지도에서 파충류점에 들어가 「상담 알바」로 코인을 벌어보시긔. 처음 3번은 쉬운 질문만 나오고 틀려도 괜찮긔', go:() => show('vTown'), ok:() => jobsDone() > 0},
  {t:'가게에 들어가 사장님 그림을 누르면 이야기를 나눌 수 있긔. 생물상회에 가보시긔', go:() => { show('vTown'); enterStore('pet2'); }, ok:() => G_FLAG('owner')},
  {t:'위쪽 날짜를 누르면 달력이 나오긔. 축제·박람회 날을 확인해보시긔', go:() => openCalendar(0), ok:() => G_FLAG('cal')},
  {t:'아래 「도감」 탭의 목표 수첩에서 앞으로 할 일들을 한눈에 보시긔', go:() => show('vDex'), ok:() => G_FLAG('dex')},
];
function tut(){ return S.tut || (S.tut = {done:true}); }
function G_FLAG(k){ return !!(S.tut && S.tut.f && S.tut.f[k]); }
function guideFlag(k){ const T = S.tut; if (!T || T.done) return; T.f ||= {}; if (!T.f[k]){ T.f[k] = 1; guideCheck(); } }
function jobsDone(){ const st = S.stat || {}; return (st.job2 || 0) + (st.job3 || 0) + ((S.job && S.job.shifts) || 0) + ['mist', 'larva', 'water', 'judge', 'build'].reduce((t, k) => t + (st['job_' + k] || 0), 0); }
const tutBar = document.createElement('div'); tutBar.id = 'tutBar'; tutBar.hidden = true; document.body.appendChild(tutBar);
function guideCheck(){ const T = S.tut; if (!T || T.done || !S.started || S.noGuide){ tutBar.hidden = true; return; }
  let moved = false; while (T.step < TUT.length && TUT[T.step].ok()){ T.step++; moved = true; }
  if (T.step >= TUT.length){ T.done = true; tutBar.hidden = true; addCoins(50, 'quest'); addLog('처음 안내를 다 끝냈긔! (+50코인) 이제 하나씩 목표를 세워보시긔'); toast('처음 안내 완료! +50코인'); save(); return; }
  if (moved) save();
  tutBar.hidden = false; tutBar.innerHTML = `<b>안내 ${T.step + 1}/${TUT.length}</b><span>${TUT[T.step].t}</span><button id="tutGo" class="hi">가기</button><button id="tutSkip" aria-label="안내 끄기">✕</button>`;
  $('tutGo').onclick = () => TUT[S.tut.step].go();
  $('tutSkip').onclick = () => { S.tut.done = true; tutBar.hidden = true; save(); toast('안내를 껐긔. 설정에서 다시 켤 수 있긔'); };
}
/* 3) 새로 할 수 있게 된 것 알림 (한 번씩) */
const HINTS = [
  {id:'insect', ok:() => S.pets.some(canFight), t:'곤충 대회장이 열렸긔!', d:'곤충이 성충이 되면 동네 「대회장」에서 배틀을 할 수 있긔. 동호회 8곳에서 완장을 모으면 큰 대회에 나갈 수 있고, 아레나의 「기술 슬롯」에서 쓸 기술 3개를 고르긔.'},
  {id:'tank', ok:() => S.aq && S.aq.tanks.length > 0, t:'어항으로 돈도 벌 수 있긔!', d:'강변 수족관 「세팅 의뢰」에서 손님 조건과 예산에 맞춰 어항을 꾸며 납품하면 돈을 받긔. 계절마다 9일·23일 아쿠아 박람회 날엔 꾸민 어항을 비싸게 팔 수 있긔.'},
  {id:'lic', ok:() => Object.keys(LICENSES).some(id => !hasLic(id) && licReady(id)), t:'자격증을 딸 수 있긔!', d:'생물 가게 목록 맨 아래 「사육 자격증」에서 발급받으면 희귀종이 가게에 들어오기 시작하긔.'},
  {id:'breed', ok:() => S.pets.some(p => p.stage === 2 && !SPI[p.sp].colony), t:'다 컸긔! 이제 번식도 할 수 있긔', d:'같은 종 암수가 다 크면 짝을 지어줄 수 있긔. 알·새끼는 사육장의 「보관함」에서 돌보고, 모프(무늬)를 모아 도감을 채워보시긔.'},
  {id:'expo', ok:() => typeof isAqExpo === 'function' && isAqExpo() && S.aq && S.aq.tanks.length > 0, t:'오늘은 아쿠아 박람회 날이긔!', d:'어항 화면의 「박람회에서 팔기」로 꾸민 어항을 평소보다 1.3배 값에 팔 수 있긔.'},
];
function hintCheck(){ if (!S.started || S.noGuide || !$('modal').hidden) return; S.hint ||= {}; const h = HINTS.find(x => !S.hint[x.id] && x.ok()); if (!h) return; S.hint[h.id] = 1; save();
  modal(`<h2>${h.t}</h2><p style="line-height:1.7">${h.d}</p><button id="mClose" class="hi">알겠긔</button>`); }
/* 처음 데려온 종이면 돌보는 법 카드 */
function careCheck(){ if (!S.started || S.noGuide || !$('modal').hidden) return; S.careSeen ||= {}; const p = S.pets.find(q => SPI[q.sp] && !S.careSeen[q.sp]); if (!p) return; S.careSeen[p.sp] = 1; save(); showCareCard(SPI[p.sp]); }
/* 예전 기록이면 안내는 끈 채로, 이미 키우는 종 카드는 본 것으로 */
if (!S.started && !S.tut) S.tut = {step:0, f:{}};
if (S.started && !S.tut) S.tut = {done:true};
if (S.started && !S.careSeen){ S.careSeen = {}; S.pets.forEach(p => S.careSeen[p.sp] = 1); }
if (S.started && !S.hint){ S.hint = {}; }
const _starterG = starter;
starter = function(){ S.tut = {step:0, f:{}}; return _starterG.apply(this, arguments); };
const _showG = show;
show = function(v){ const r = _showG.apply(this, arguments); if (v === 'vTown') guideFlag('town'); if (v === 'vDex') guideFlag('dex'); guideCheck(); return r; };
const _shopTrustG = shopTrustPanel;
shopTrustPanel = function(){ const r = _shopTrustG.apply(this, arguments); guideFlag('owner'); return r; };
const _calG = openCalendar;
openCalendar = function(){ const r = _calG.apply(this, arguments); guideFlag('cal'); return r; };
const _raG = renderAll;
renderAll = function(){ const r = _raG.apply(this, arguments); guideCheck(); setTimeout(() => { careCheck(); hintCheck(); }, 0); return r; };
setInterval(() => { guideCheck(); careCheck(); hintCheck(); }, 4000);
{ const row = $('protoSetRow'); if (row){ const b = document.createElement('button'); b.textContent = '처음 안내 다시 보기'; b.onclick = () => { S.tut = {step:0, f:{}}; S.hint = {}; save(); show('vRoom'); toast('처음 안내를 다시 시작했긔'); }; row.appendChild(b); } }

/* 4) 목표 수첩: 도감 탭 맨 위에서 모든 목표를 한눈에, 누르면 그곳으로 */
function goalRows(){
  const dexN = SP.filter(s => S.dex[s.id]).length, fishN = S.aq ? Object.keys(S.aq.dex || {}).length : 0, lic = Object.keys(LICENSES).filter(hasLic).length, bands = club().bands, cups = Object.keys(S.cups || {}).length, P = aqPro();
  const rels = VN_KEYS.map(k => vnRel(k)), endN = rels.filter(r => r.ending).length, best = Math.max(0, ...rels.map(r => r.xp)), ach = ACH.filter(a => S.ach && S.ach[a[0]]).length;
  const insectP = S.pets.find(canFight);
  return [
    ['생물 도감', 'pi-dex', dexN, SP.length, `${dexN}/${SP.length}종`, () => { document.getElementById('dexG').scrollIntoView({behavior:'smooth'}); }],
    ['물고기 도감', 'pi-fish', fishN, FISH.length, `${fishN}/${FISH.length}종`, () => { document.getElementById('fishDex').scrollIntoView({behavior:'smooth'}); }],
    ['사육 자격증', 'pi-todo', lic, Object.keys(LICENSES).length, `${lic}/${Object.keys(LICENSES).length} · 생물 가게 맨 아래`, () => { show('vTown'); enterStore('pet0'); }],
    ['동호회 완장', 'ic-trophy', bands, 8, `${bands}/8${insectP ? '' : ' · 곤충 성충이 있어야 도전'}`, () => { if (insectP) openArena(insectP); else { show('vTown'); enterStore('rival'); } }],
    ['곤충 대회 우승', 'ic-trophy', cups, 4, `${cups}/4 (동네·구·전국·세계)`, () => { if (insectP) openArena(insectP); else { show('vTown'); enterStore('rival'); } }],
    ['수족관 평판', 'pi-viv', Math.min(P.rep, 30), 30, `평판 ${P.rep} · 납품 ${P.done}건${P.rep < 30 ? ' · 30부터 시내 의뢰' : ''}`, () => { show('vTown'); enterStore('aq1'); shopSeg = 'aqjob'; renderShop(); }],
    ['인연', 'ic-mood', best, VN_MAX, `가장 친한 사이 ♥${best}/${VN_MAX} · 엔딩 ${endN}/${VN_KEYS.length}`, () => vnNotebook()],
    ['업적', 'ic-trophy', ach, ACH.length, `${ach}/${ACH.length}`, () => { document.getElementById('achList').scrollIntoView({behavior:'smooth'}); }],
  ];
}
function renderGoals(){ const v = $('vDex'); if (!v) return; let el = $('goalBook'); if (!el){ el = document.createElement('div'); el.id = 'goalBook'; el.className = 'panel'; v.prepend(el); }
  const R = goalRows(); el.innerHTML = '<h3>목표 수첩</h3>' + R.map(([t, icon, c, m, s], i) => `<button class="goal" data-g="${i}"><span class="gt"><i class="ic goal-icon ${icon}" aria-hidden="true"></i>${t}</span><span class="gb"><i style="width:${Math.min(100, c / m * 100)}%"></i></span><small>${s}</small></button>`).join('');
  el.querySelectorAll('[data-g]').forEach(b => b.onclick = () => R[+b.dataset.g][5]()); }
const _dexG = renderDex;
renderDex = function(){ const r = _dexG.apply(this, arguments); renderGoals(); return r; };
