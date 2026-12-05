/* ================= UI 정리 1차 =================
   - 위쪽 줄 설정은 작은 톱니 아이콘만(줄바꿈으로 한 줄을 통째로 먹던 문제)
   - 업적·알림창은 위쪽에서 작게 잠깐 내려왔다 사라지게(화면 가운데를 가리지 않게)
   - 집 화면 왼쪽 위에 「오늘 할 일」 쪽지(안 한 것 3개까지)
   - 동네는 날짜에 따라 장소가 하나씩 열리긔(1일: 파충류점·생물상회·게시판·동물병원 / 2일: 초록 온실·일꾼 공방 / 3일: 물방울·강변 수족관·정류장 / 4일: 대회장).
     예전 기록이나 테스트(S.noGuide)는 처음부터 다 열려 있긔 */
/* 동네 장소 열림: 현실 날짜 기준(처음 시작한 날부터). 곤충 쪽(숲속 생물상회·대회장)은 2일 뒤, 아쿠아리움 쪽(물방울·강변 수족관)은 4일 뒤 */
const TOWN_OPEN = {pet2:2, rival:2, aq0:4, aq1:4};
const realDayN = () => Math.floor((Date.now() + 9 * 3600e3) / 864e5);
function townDays(){ if (S.firstDay == null) S.firstDay = realDayN(); return realDayN() - S.firstDay; }
function placeOpen(k){ return !!(S.townAll || S.noGuide || townDays() >= (TOWN_OPEN[k] || 0)); }
function placeWait(k){ return Math.max(1, (TOWN_OPEN[k] || 0) - townDays()); }
function paintTownLocks(){
  document.querySelectorAll('#vTown [data-pl]').forEach(b => {
    const k = b.dataset.pl, open = placeOpen(k), sp = b.querySelector('span'); if (!sp) return;
    if (!sp.dataset.n) sp.dataset.n = sp.textContent;
    b.classList.toggle('locked', !open);
    b.setAttribute('aria-label', open ? sp.dataset.n : `${sp.dataset.n} · ${placeWait(k)}일 뒤 열림`);
    b.title = b.getAttribute('aria-label');
  });
}
(function(){
  // 예전 기록: 이미 며칠 지났거나 생물이 여럿이면 동네 전체를 열어두긔
  if (!S.townAll && (dayOf() >= 5 || (S.pets || []).length > 2 || (S.tut && S.tut.done))) S.townAll = 1;
  const set = $('bSetG'); if (set){ set.innerHTML = set.querySelector('i') ? set.querySelector('i').outerHTML : '⚙'; set.classList.add('gear'); set.setAttribute('aria-label', '설정'); }
  document.querySelectorAll('#vTown [data-pl]').forEach(b => {
    const go = b.onclick;
    b.onclick = e => { const k = b.dataset.pl; if (!placeOpen(k)){ toast(`${b.querySelector('span').dataset.n || ''}은(는) ${placeWait(k)}일 뒤에 문을 열긔 (현실 날짜 기준)`); return; } go && go.call(b, e); };
  });
  paintTownLocks();
  const nav = document.querySelector('.nav');
  if (nav) nav.addEventListener('click', () => setTimeout(paintTownLocks, 0));
  // 오늘 할 일 쪽지 (집 화면)
  const stage = document.querySelector('#vRoom .pstage');
  if (stage){ const n = document.createElement('button'); n.type = 'button'; n.id = 'pNote'; n.className = 'pnote'; stage.appendChild(n); n.onclick = () => $('bTodo') && $('bTodo').click(); }
})();
const _renderQuests0 = renderQuests;
renderQuests = function(){
  _renderQuests0();
  const n = $('pNote'); if (!n) return; const left = QUESTS.filter(q => !S.q[q[0]]);
  n.innerHTML = '<b>오늘 할 일</b>' + (left.length ? left.slice(0, 3).map(([k, t]) => `<span>□ ${t}</span>`).join('') : '<span>✓ 다 했긔!</span>');
  paintTownLocks();
};
