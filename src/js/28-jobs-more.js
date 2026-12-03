/* ===== 가게별 새 알바 4종: 온실 분무(유리) · 애벌레 크기 분류(하루) · 수질 검사(민재) · 심판 보조(한카이) =====
   모두 체력 25, 끝나면 급여 + 그 가게 사장님 친밀도가 조금 오르긔 */
Object.assign(COST, {mist:25, larva:25, water:25, judge:25});
const SHOPJOB = {
  mist:{shop:'pet0', n:'온실 분무', secs:20, base:12, per:2, ico:'a-mist',
    help:'마른 화분(누렇게 변한 것)만 눌러서 분무하시긔! 촉촉한 걸 또 누르면 과습이긔',
    thanks:['덕분에 온실이 촉촉해졌어요. 고마워요!', '잎 색이 확 살아났네요. 손이 야무지시다.', '오늘 물 주기 완벽했어요!']},
  larva:{shop:'pet2', n:'애벌레 크기 분류', secs:20, base:12, per:2, ico:'a-weigh',
    help:'애벌레를 보고 소·중·대 통에 나눠 담으시긔. 뒤 눈금을 보면 쉽긔',
    thanks:['헤헤, 분류 깔끔하다! 이 정도면 바로 출하해도 되겠어.', '대 사이즈 고르는 눈이 있네~', '고마워! 매트 냄새는 좀 참아줘서 더 고마워.']},
  water:{shop:'aq1', n:'수질 검사', secs:30, base:14, per:3, ico:'a-observe',
    help:'검사지 색을 보고 맞는 조치를 고르시긔. 노랑=정상, 진초록=암모니아, 주황=산성, 초록 물=이끼',
    thanks:['정확하네요. 수조들이 한결 편안해 보입니다.', '검사지 읽는 눈이 좋으시군요.', '수고하셨습니다. 오늘 수질은 믿고 맡겨도 되겠어요.']},
  judge:{shop:'rival', n:'심판 보조', secs:20, base:12, per:2, ico:'a-fight',
    help:'두 곤충의 힘 막대를 보고 이길 쪽을 빨리 누르시긔. 상성 표시(▲)가 있으면 힘이 1.3배긔',
    thanks:['흥, 판정은 꽤 정확했어. 다음엔 경기로 붙자.', '오늘 심판 괜찮았다. …고맙다는 말은 안 할 거야.', '눈썰미는 인정. 내 곤충 얘기는 하지 마.']},
};
let MG = null;
function miniLeft(k){ return stam().v >= jobCost(k); }
function miniStart(k){
  const M = SHOPJOB[k]; if (MG || JOB || CJ || AJ) return;
  if (!miniLeft(k)){ toast(`체력이 부족하긔 (${stamNext()}분 뒤 +${STAM_RE.n})`); return; }
  const fat = useStam(jobCost(k)); if (!fat) return;
  MG = {k, t:M.secs, score:0, miss:0, fat, tick:0};
  modal(`<div class="job mg"><div class="jobst"><span>남은 시간 <b id="mgT">${M.secs}</b>초</span><span>${M.n} <b id="mgS">0</b></span></div><div class="tbar"><i id="mgBar" style="width:100%"></i></div><div id="mgBody"></div><div class="sub" id="mgFb">${M.help}</div></div>`);
  MINI_SETUP[k]();
  MG.timer = setInterval(() => { if (!MG) return; if (!$('mgBody')){ miniEnd(); return; } MG.t -= .1; MG.tick++; if (MINI_TICK[k]) MINI_TICK[k]();
    $('mgT').textContent = Math.ceil(MG.t); $('mgBar').style.width = Math.max(0, MG.t / M.secs * 100) + '%'; if (MG.t <= 0) miniEnd(); }, 100);
}
function miniHit(ok, good, bad){ if (!MG) return; if (ok){ MG.score++; $('mgFb').textContent = pick(good); } else { MG.score = Math.max(0, MG.score - 1); MG.miss++; $('mgFb').textContent = bad; } $('mgS').textContent = MG.score; }
function miniEnd(){
  if (!MG) return; clearInterval(MG.timer); const k = MG.k, M = SHOPJOB[k], sc = MG.score, miss = MG.miss, fat = MG.fat; MG = null;
  const pay = Math.round((M.base + sc * M.per) * fat); addCoins(pay, 'job_' + k); bump('job_' + k); quest('job');
  const N = NPC[M.shop], g = sc > 0 ? vnGain(shopRelation(M.shop), 6) : 0;
  addLog(`${M.n} 알바 끝! ${sc}점, ${pay}코인 받았긔${g ? ` · ${N.name} 친밀도 +${g}` : ''}`);
  save(); renderTop(); renderJob();
  modal(`<h2>${M.n} 끝!</h2>${vnPic(M.shop)}<p><b>${N.name}</b> ${sc > 0 ? pick(M.thanks) : '음… 오늘은 좀 힘들었죠? 다음엔 잘할 거예요.'}</p><p style="margin:0">${sc}점${miss ? ` (실수 ${miss}번)` : ''} · 기본급 ${M.base} + 점수당 ${M.per}${fat < 1 ? ` · 피곤 ${Math.round(fat * 100)}%` : ''} = <b>${pay}코인</b>${g ? ` · 친밀도 +${g}` : ''}</p><p class="sub" style="margin:0">남은 체력 ${stam().v}</p><button id="mClose" class="hi">퇴근하기</button>`);
}
/* 픽셀 그리기 도우미 */
function mgCv(w, h){ const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function mgRect(g, x, y, w, h, c){ g.fillStyle = c; g.fillRect(x, y, w, h); }

const MINI_SETUP = {
  /* 온실 분무: 화분 9개가 점점 마르긔. 마른 것만 분무 */
  mist(){ const B = $('mgBody'); B.className = 'cgrid mg3'; MG.pl = [];
    for (let i = 0; i < 9; i++){ const b = document.createElement('button'), cv = mgCv(24, 24); b.appendChild(cv); B.appendChild(b);
      const p = {m:55 + rnd() * 45, r:5 + rnd() * 9, cv, b, fx:0}; MG.pl.push(p);
      b.onclick = () => { if (!MG) return; const dry = p.m < 35, wet = p.m >= 70;
        if (dry) miniHit(true, ['칙칙~ 촉촉해졌긔', '잎이 펴지긔!', '딱 좋긔']); else if (wet) miniHit(false, [], '이미 촉촉하긔! 과습이면 뿌리가 썩긔 −1');
        p.m = 100; p.fx = 6; mistDraw(p); }; mistDraw(p); } },
  /* 애벌레 크기 분류: 한 마리씩 보고 소·중·대 */
  larva(){ const B = $('mgBody'); B.innerHTML = '<canvas id="lvCv" width="96" height="48" style="width:100%;image-rendering:pixelated;background:#3A2A1E;border-radius:8px"></canvas><div class="opts mg-opts" style="grid-template-columns:repeat(3,1fr)"><button data-lv="0">소</button><button data-lv="1">중</button><button data-lv="2">대</button></div>';
    B.querySelectorAll('[data-lv]').forEach(b => b.onclick = () => { if (!MG) return; const ok = +b.dataset.lv === MG.lv;
      miniHit(ok, ['쏙, 맞는 통이긔', '정확하긔!', '하루가 고개를 끄덕이긔'], `그건 ${['소', '중', '대'][MG.lv]} 사이즈였긔 −1`); larvaNext(); });
    larvaNext(); },
  /* 수질 검사: 검사지 3칸을 보고 조치 고르기 */
  water(){ const B = $('mgBody'); B.innerHTML = '<canvas id="wtCv" width="96" height="40" style="width:100%;image-rendering:pixelated;background:#E8F2F6;border-radius:8px"></canvas><div class="mg-wl"><span>암모니아</span><span>pH</span><span>이끼</span></div><div class="opts mg-opts"><button data-wt="ok">그대로 두기</button><button data-wt="nh3">부분 환수</button><button data-wt="ph">pH 올리기</button><button data-wt="algae">유리 닦기·조명 줄이기</button></div>';
    B.querySelectorAll('[data-wt]').forEach(b => b.onclick = () => { if (!MG) return; const ok = b.dataset.wt === MG.wt;
      miniHit(ok, ['맞는 조치긔!', '민재가 메모하긔', '물고기들이 편해 보이긔'], `틀렸긔, ${({ok:'정상이었긔', nh3:'암모니아가 높았긔', ph:'산성이었긔', algae:'이끼가 문제였긔'})[MG.wt]} −1`); waterNext(); });
    waterNext(); },
  /* 심판 보조: 두 곤충 중 이길 쪽 */
  judge(){ const B = $('mgBody'); B.innerHTML = '<div class="mg-duel"><button data-jd="0"><canvas width="48" height="36"></canvas><span class="mg-pw"><i></i></span><em></em></button><b>VS</b><button data-jd="1"><canvas width="48" height="36"></canvas><span class="mg-pw"><i></i></span><em></em></button></div>';
    B.querySelectorAll('[data-jd]').forEach(b => b.onclick = () => { if (!MG) return; const ok = +b.dataset.jd === MG.win;
      miniHit(ok, ['정확한 판정이긔!', '관중이 박수 치긔', '한카이가 흠 하고 넘어가긔'], '판정 실수! 반대쪽이 이겼긔 −1'); judgeNext(); });
    judgeNext(); },
};
const MINI_TICK = {
  mist(){ MG.pl.forEach(p => { p.m = Math.max(0, p.m - p.r * .1 * (MG.t < 8 ? 1.5 : 1)); if (p.fx > 0) p.fx--; if (MG.tick % 3 === 0 || p.fx) mistDraw(p); }); },
};
function mistDraw(p){ const g = p.cv.getContext('2d'); g.clearRect(0, 0, 24, 24); const k = p.m / 100;
  const leaf = mix('#C8A04A', '#4EA84A', Math.min(1, k * 1.3)), dk = shade(leaf, -.25);
  mgRect(g, 7, 17, 10, 6, '#B8643A'); mgRect(g, 6, 16, 12, 2, '#D07A48'); mgRect(g, 8, 17, 8, 1, '#5A3A22');
  const droop = k < .35 ? 3 : 0;
  [[11, 6, 2, 11], [6, 9 + droop, 5, 3], [13, 8 + droop, 5, 3], [8, 4 + droop, 3, 3], [14, 3 + droop, 3, 3]].forEach(([x, y, w, h], i) => mgRect(g, x, y, w, h, i ? leaf : dk));
  if (k < .35){ mgRect(g, 19, 2, 3, 3, '#FF6B5A'); }
  if (p.fx) for (let i = 0; i < 6; i++) mgRect(g, 4 + ((i * 7 + p.fx * 3) % 16), 2 + ((i * 5 + p.fx * 2) % 12), 1, 2, '#8CCBF0');
  p.b.className = k < .35 ? 'pp' : ''; }
function larvaNext(){ MG.lv = Math.floor(rnd() * 3); const g = $('lvCv').getContext('2d'); g.clearRect(0, 0, 96, 48);
  mgRect(g, 0, 0, 96, 48, '#3A2A1E'); for (let i = 0; i < 60; i++) mgRect(g, Math.floor(hash(i, MG.tick, 3) * 96), Math.floor(hash(i, MG.tick, 5) * 48), 1, 1, '#5A4230');
  for (let x = 4; x <= 92; x += 8){ mgRect(g, x, 40, 1, x % 24 === 4 ? 6 : 3, '#E8D49A'); }
  const s = [.5, .75, 1][MG.lv] * (.92 + rnd() * .16), L = Math.round(40 * s), H = Math.round(16 * s), x0 = 48 - L / 2, y0 = 22 - H / 2;
  for (let i = 0; i < L; i++){ const t = i / L, h = Math.round(H * (.55 + .45 * Math.sin(t * Math.PI))), yy = y0 + (H - h) / 2 + Math.round(Math.sin(t * Math.PI) * -3 * s);
    mgRect(g, x0 + i, yy, 1, h, i % Math.max(2, Math.round(5 * s)) ? '#F2E8CC' : '#D8C8A0'); }
  mgRect(g, x0 + L - Math.round(6 * s), y0 + 1, Math.round(6 * s), Math.round(7 * s), '#C87A3A'); }
function waterNext(){ const pr = ['ok', 'nh3', 'ph', 'algae'], wt = MG.wt = pr[Math.floor(rnd() * 4)], g = $('wtCv').getContext('2d');
  mgRect(g, 0, 0, 96, 40, '#E8F2F6'); mgRect(g, 6, 6, 84, 28, '#FFFFFF'); mgRect(g, 6, 33, 84, 1, '#B8C8D0');
  const pads = [wt === 'nh3' ? '#2E8A4A' : '#E8D84A', wt === 'ph' ? '#F0883A' : '#7AC85A', wt === 'algae' ? '#4E9A3A' : '#D8ECF0'];
  pads.forEach((c, i) => { mgRect(g, 12 + i * 26, 10, 20, 20, c); mgRect(g, 12 + i * 26, 10, 20, 1, 'rgba(0,0,0,.15)'); });
}
function judgeNext(){ const ids = Object.keys(FIGHT).filter(id => SPI[id]), a = pick(ids); let b = pick(ids); if (b === a) b = pick(ids);
  const pa = 50 + rnd() * 50, pb = pa * (rnd() < .5 ? 1 : -1) * (.06 + rnd() * .2) + pa, adv = rnd() < .35 ? Math.floor(rnd() * 2) : -1;
  const ea = pa * (adv === 0 ? 1.3 : 1), eb = pb * (adv === 1 ? 1.3 : 1); MG.win = ea >= eb ? 0 : 1;
  $('mgBody').querySelectorAll('[data-jd]').forEach((bt, i) => { const id = i ? b : a, p = i ? pb : pa; try { drawThumb(bt.querySelector('canvas'), id, false, 0, 2); } catch (e){}
    bt.querySelector('i').style.width = Math.min(100, p) + '%'; bt.querySelector('em').textContent = adv === i ? '▲ 상성 유리' : ''; }); }

