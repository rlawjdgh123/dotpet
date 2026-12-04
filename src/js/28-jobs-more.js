/* ===== 가게별 새 알바 4종: 온실 분무(유리) · 애벌레 크기 분류(하루) · 수질 검사(민재) · 심판 보조(한카이) =====
   모두 체력 25, 끝나면 급여 + 그 가게 사장님 친밀도가 조금 오르긔 */
Object.assign(COST, {mist:25, larva:25, water:25, judge:25, build:25});
const SHOPJOB = {
  mist:{shop:'pet0', n:'온실 습도 맞추기', secs:20, base:15, per:2, ico:'a-mist',
    help:'습도 바늘을 초록 칸(60~80%) 안에 붙잡아 두시긔. 「분무」로 올리고, 너무 뿌리면 과습이긔',
    thanks:['덕분에 온실이 촉촉해졌어요. 고마워요!', '잎 색이 확 살아났네요. 손이 야무지시다.', '오늘 물 주기 완벽했어요!']},
  larva:{shop:'pet2', n:'애벌레 크기 분류', secs:25, base:15, per:2, ico:'a-weigh',
    help:'애벌레 길이를 아래 색 막대(소·중·대)에 맞춰 보고 통에 나눠 담으시긔',
    thanks:['헤헤, 분류 깔끔하다! 이 정도면 바로 출하해도 되겠어.', '대 사이즈 고르는 눈이 있네~', '고마워! 매트 냄새는 좀 참아줘서 더 고마워.']},
  water:{shop:'aq1', n:'수질 검사', secs:30, base:20, per:3.5, ico:'a-observe',
    help:'검사지 색을 보고 맞는 조치를 고르시긔. 노랑=정상, 진초록=암모니아, 주황=산성, 초록 물=이끼',
    thanks:['정확하네요. 수조들이 한결 편안해 보입니다.', '검사지 읽는 눈이 좋으시군요.', '수고하셨습니다. 오늘 수질은 믿고 맡겨도 되겠어요.']},
  judge:{shop:'rival', n:'심판 보조', secs:20, base:18, per:3, ico:'a-fight',
    help:'두 곤충의 힘 막대를 보고 이길 쪽을 빨리 누르시긔. 상성 표시(▲)가 있으면 힘이 1.3배긔',
    thanks:['흥, 판정은 꽤 정확했어. 다음엔 경기로 붙자.', '오늘 심판 괜찮았다. …고맙다는 말은 안 할 거야.', '눈썰미는 인정. 내 곤충 얘기는 하지 마.']},
  build:{shop:'work', n:'사육장 조립', secs:25, base:16, per:1.5, ico:'a-gear',
    help:'바닥판 → 유리 벽 → 앞문 → 메쉬 뚜껑 → 조명 순서로 부품을 끼우시긔. 하나 다 만들면 보너스긔',
    thanks:['오, 실리콘 마감까지 깔끔하네요. 손 야무지다.', '이 속도면 주문 밀린 거 금방 빼겠어요.', '조립 잘하시네. 다음에 또 부탁해요.']},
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
function bad0(miss, sc){ return miss > sc; }
function miniEnd(){
  if (!MG) return; clearInterval(MG.timer); const k = MG.k, M = SHOPJOB[k], sc = MG.score, miss = MG.miss, fat = MG.fat; MG = null;
  const pay = Math.round((M.base + sc * M.per) * (bad0(miss, sc) ? .7 : 1) * fat); addCoins(pay, 'job_' + k); bump('job_' + k); quest('job');
  const N = NPC[M.shop], bad = miss > sc, g = bad ? vnGain(shopRelation(M.shop), -2) : sc > 0 ? vnGain(shopRelation(M.shop), 6) : 0;
  addLog(`${M.n} 알바 끝! ${sc}점, ${pay}코인 받았긔${g ? ` · ${N.name} 친밀도 ${g > 0 ? '+' : ''}${g}` : ''}`);
  save(); renderTop(); renderJob();
  modal(`<h2>${M.n} 끝!</h2>${vnPic(M.shop)}<p><b>${N.name}</b> ${bad ? '실수가 좀 많았네요… 다음엔 천천히 해봐요.' : sc > 0 ? pick(M.thanks) : '음… 오늘은 좀 힘들었죠? 다음엔 잘할 거예요.'}</p><p style="margin:0">${sc}점${miss ? ` (실수 ${miss}번)` : ''} · 기본급 ${M.base} + 점수당 ${M.per}${fat < 1 ? ` · 피곤 ${Math.round(fat * 100)}%` : ''} = <b>${pay}코인</b>${g ? ` · 친밀도 ${g > 0 ? '+' : ''}${g}` : ''}</p><p class="sub" style="margin:0">남은 체력 ${stam().v}</p><button id="mClose" class="hi">퇴근하기</button>`);
}
/* 픽셀 그리기 도우미 */
function mgCv(w, h){ const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function mgRect(g, x, y, w, h, c){ g.fillStyle = c; g.fillRect(x, y, w, h); }

const MINI_SETUP = {
  /* 온실 습도 맞추기: 습도가 계속 떨어지고 가끔 환풍기 바람이 불긔. 초록 칸(60~80%)에 1초 있을 때마다 +1, 92% 넘기면 과습 −1 */
  mist(){ const B = $('mgBody'); MG.h = 70; MG.dr = 1.2; MG.wet = 0;
    B.innerHTML = '<canvas id="msCv" width="96" height="40" style="width:100%;image-rendering:pixelated;border-radius:8px"></canvas><div class="mg-hum"><i class="band"></i><i class="ndl" id="msN"></i><span style="left:60%">60</span><span style="left:80%">80</span></div><div class="opts mg-opts" style="grid-template-columns:1fr"><button id="msGo">💦 분무</button></div>';
    $('msGo').onclick = () => { if (!MG) return; MG.h = Math.min(100, MG.h + 11); MG.fx = 5; mistPaint(); };
    mistPaint(); },
  /* 애벌레 크기 분류: 한 마리씩 보고 소·중·대 */
  larva(){ const B = $('mgBody'); B.innerHTML = '<canvas id="lvCv" width="96" height="48" style="width:100%;image-rendering:pixelated;background:#3A2A1E;border-radius:8px"></canvas><div class="opts mg-opts" style="grid-template-columns:repeat(3,1fr)"><button data-lv="0" style="border-bottom:4px solid #7AC85A">소</button><button data-lv="1" style="border-bottom:4px solid #E8C84A">중</button><button data-lv="2" style="border-bottom:4px solid #E8784A">대</button></div>';
    B.querySelectorAll('[data-lv]').forEach(b => b.onclick = () => { if (!MG) return; const ok = +b.dataset.lv === MG.lv;
      miniHit(ok, ['쏙, 맞는 통이긔', '정확하긔!', '하루가 고개를 끄덕이긔'], `그건 ${['소', '중', '대'][MG.lv]} 사이즈였긔 −1`); larvaNext(); });
    larvaNext(); },
  /* 수질 검사: 검사지 3칸을 보고 조치 고르기 */
  water(){ const B = $('mgBody'); B.innerHTML = '<canvas id="wtCv" width="96" height="40" style="width:100%;image-rendering:pixelated;background:#E8F2F6;border-radius:8px"></canvas><div class="mg-wl"><span>암모니아</span><span>pH</span><span>이끼</span></div><div class="opts mg-opts"><button data-wt="ok">그대로 두기</button><button data-wt="nh3">부분 환수</button><button data-wt="ph">pH 올리기</button><button data-wt="algae">유리 닦기·조명 줄이기</button></div>';
    B.querySelectorAll('[data-wt]').forEach(b => b.onclick = () => { if (!MG) return; const ok = b.dataset.wt === MG.wt;
      miniHit(ok, ['맞는 조치긔!', '민재가 메모하긔', '물고기들이 편해 보이긔'], `틀렸긔, ${({ok:'정상이었긔', nh3:'암모니아가 높았긔', ph:'산성이었긔', algae:'이끼가 문제였긔'})[MG.wt]} −1`); waterNext(); });
    waterNext(); },
  build(){ const B = $('mgBody'); MG.st = 0;
    B.innerHTML = '<canvas id="bdCv" width="96" height="48" style="width:100%;image-rendering:pixelated;background:#3A3026;border-radius:8px"></canvas><div class="opts mg-opts" id="bdO" style="grid-template-columns:1fr 1fr"></div>';
    buildNext(); },
  /* 심판 보조: 두 곤충 중 이길 쪽 */
  judge(){ const B = $('mgBody'); B.innerHTML = '<div class="mg-duel"><button data-jd="0"><canvas width="48" height="36"></canvas><span class="mg-pw"><i></i></span><em></em></button><b>VS</b><button data-jd="1"><canvas width="48" height="36"></canvas><span class="mg-pw"><i></i></span><em></em></button></div>';
    B.querySelectorAll('[data-jd]').forEach(b => b.onclick = () => { if (!MG) return; const ok = +b.dataset.jd === MG.win;
      miniHit(ok, ['정확한 판정이긔!', '관중이 박수 치긔', '한카이가 흠 하고 넘어가긔'], '판정 실수! 반대쪽이 이겼긔 −1'); judgeNext(); });
    judgeNext(); },
};
const MINI_TICK = {
  mist(){ if (MG.tick % 25 === 0) MG.dr = .8 + rnd() * (MG.t < 8 ? 1.6 : 1.1); if (MG.tick % 40 === 20 && rnd() < .35){ MG.h -= 9; $('mgFb').textContent = '환풍기 바람이 불었긔! 습도가 뚝 떨어졌긔'; }
    MG.h = Math.max(0, MG.h - MG.dr * .1 * 2.2); if (MG.fx > 0) MG.fx--;
    if (MG.tick % 10 === 0){ if (MG.h > 92) miniHit(false, [], '과습이긔! 잎에 곰팡이 생기긔 −1'); else if (MG.h >= 60 && MG.h <= 80) miniHit(true, ['딱 좋은 습도긔', '촉촉하긔', '잎이 반짝이긔'], ''); }
    mistPaint(); },
};
function mistPaint(){ const c = $('msCv'); if (!c || !MG) return; const g = c.getContext('2d'), k = MG.h / 100;
  mgRect(g, 0, 0, 96, 40, mix('#E8E0C8', '#CFE6EE', k)); mgRect(g, 0, 32, 96, 8, '#6A4A30');
  for (let i = 0; i < 6; i++){ const x = 6 + i * 15, leaf = MG.h > 92 ? '#5E7A4A' : mix('#C8A04A', '#4EA84A', Math.min(1, k * 1.4)); mgRect(g, x + 2, 26, 8, 6, '#B8643A'); mgRect(g, x + 5, 14, 2, 12, shade(leaf, -.25)); mgRect(g, x, 16 + (k < .5 ? 3 : 0), 5, 3, leaf); mgRect(g, x + 7, 15 + (k < .5 ? 3 : 0), 5, 3, leaf); mgRect(g, x + 3, 11 + (k < .5 ? 3 : 0), 5, 3, leaf); }
  if (MG.fx) for (let i = 0; i < 24; i++) mgRect(g, (i * 13 + MG.fx * 7) % 96, (i * 7 + MG.fx * 5) % 30, 1, 2, '#8CCBF0');
  g.fillStyle = `rgba(255,255,255,${Math.max(0, k - .75) * 1.6})`; g.fillRect(0, 0, 96, 32);
  const n = $('msN'); if (n){ n.style.left = Math.max(0, Math.min(100, MG.h)) + '%'; n.className = 'ndl' + (MG.h > 92 ? ' over' : MG.h >= 60 && MG.h <= 80 ? ' in' : ''); } }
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
  [[.45, '#7AC85A'], [.72, '#E8C84A'], [1, '#E8784A']].forEach(([f, c], i) => mgRect(g, 8, 38 + i * 3, Math.round(80 * f), 2, c));
  const s = [.45, .72, 1][MG.lv] * (.97 + rnd() * .06), L = Math.round(80 * s), H = Math.round(16 * Math.sqrt(s)), x0 = 8, y0 = 20 - H / 2;
  for (let i = 0; i < L; i++){ const t = i / L, h = Math.round(H * (.55 + .45 * Math.sin(t * Math.PI))), yy = y0 + (H - h) / 2 + Math.round(Math.sin(t * Math.PI) * -3 * s);
    mgRect(g, x0 + i, yy, 1, h, i % Math.max(2, Math.round(5 * s)) ? '#F2E8CC' : '#D8C8A0'); }
  mgRect(g, x0 + L - Math.round(6 * s), y0 + 1, Math.round(6 * s), Math.round(7 * s), '#C87A3A'); }
function waterNext(){ const pr = ['ok', 'nh3', 'ph', 'algae'], wt = MG.wt = pr[Math.floor(rnd() * 4)], g = $('wtCv').getContext('2d');
  mgRect(g, 0, 0, 96, 40, '#E8F2F6'); mgRect(g, 6, 6, 84, 28, '#FFFFFF'); mgRect(g, 6, 33, 84, 1, '#B8C8D0');
  const pads = [wt === 'nh3' ? '#2E8A4A' : '#E8D84A', wt === 'ph' ? '#F0883A' : '#7AC85A', wt === 'algae' ? '#4E9A3A' : '#D8ECF0'];
  pads.forEach((c, i) => { mgRect(g, 12 + i * 26, 10, 20, 20, c); mgRect(g, 12 + i * 26, 10, 20, 1, 'rgba(0,0,0,.15)'); });
}
const BUILD_PARTS = ['바닥판', '유리 벽', '앞문', '메쉬 뚜껑', '조명'];
function buildNext(){ const O = $('bdO'); if (!O || !MG) return; const want = MG.st, opts = shuffle([want, ...shuffle([0, 1, 2, 3, 4].filter(i => i !== want)).slice(0, 3)]);
  O.innerHTML = opts.map(i => `<button data-bd="${i}">${BUILD_PARTS[i]}</button>`).join('');
  O.querySelectorAll('[data-bd]').forEach(b => b.onclick = () => { if (!MG) return; const ok = +b.dataset.bd === MG.st;
    if (ok){ MG.st++; if (MG.st >= BUILD_PARTS.length){ MG.score += 1; MG.st = 0; miniHit(true, ['한 대 완성! 보너스 +1긔', '태오가 엄지 척 하긔'], ''); } else miniHit(true, ['딸깍, 잘 맞았긔', '좋긔!', '실리콘 쓱'], ''); }
    else miniHit(false, [], `순서가 틀렸긔! 지금은 「${BUILD_PARTS[MG.st]}」 차례긔 −1`);
    buildPaint(); buildNext(); }); buildPaint(); }
function buildPaint(){ const c = $('bdCv'); if (!c || !MG) return; const g = c.getContext('2d'), st = MG.st;
  mgRect(g, 0, 0, 96, 48, '#3A3026'); mgRect(g, 0, 42, 96, 6, '#5A4836');
  if (st > 0){ mgRect(g, 18, 38, 60, 4, '#2A2A2A'); mgRect(g, 18, 38, 60, 1, '#4A4A4A'); }
  if (st > 1){ mgRect(g, 18, 12, 2, 26, '#9FC8D8'); mgRect(g, 76, 12, 2, 26, '#9FC8D8'); mgRect(g, 20, 12, 56, 26, 'rgba(159,200,216,.25)'); }
  if (st > 2){ mgRect(g, 20, 20, 27, 18, 'rgba(200,230,240,.35)'); mgRect(g, 49, 20, 27, 18, 'rgba(200,230,240,.35)'); mgRect(g, 47, 20, 2, 18, '#2A2A2A'); }
  if (st > 3){ mgRect(g, 18, 10, 60, 2, '#555'); for (let x = 19; x < 78; x += 2) mgRect(g, x, 11, 1, 1, '#888'); }
  for (let i = 0; i < 5; i++) mgRect(g, 4 + i * 5, 3, 3, 3, i < st ? '#9CF08A' : '#6A5A48'); }
function judgeNext(){ const ids = Object.keys(FIGHT).filter(id => SPI[id]), a = pick(ids); let b = pick(ids); if (b === a) b = pick(ids);
  const pa = 50 + rnd() * 50, pb = pa * (rnd() < .5 ? 1 : -1) * (.06 + rnd() * .2) + pa, adv = rnd() < .35 ? Math.floor(rnd() * 2) : -1;
  const ea = pa * (adv === 0 ? 1.3 : 1), eb = pb * (adv === 1 ? 1.3 : 1); MG.win = ea >= eb ? 0 : 1;
  $('mgBody').querySelectorAll('[data-jd]').forEach((bt, i) => { const id = i ? b : a, p = i ? pb : pa; try { drawThumb(bt.querySelector('canvas'), id, false, 0, 2); } catch (e){}
    bt.querySelector('i').style.width = Math.min(100, p) + '%'; bt.querySelector('em').textContent = adv === i ? '▲ 상성 유리' : ''; }); }

