/* ================= 행동 모션 =================
   스프라이트의 부위 태그(2 머리·3 꼬리·4 다리·5 눈)를 실제로 움직여서 고개 들기·꼬리 흔들기·눈 깜빡이기를 만들고,
   여기에 몸 늘이기·뒤집기·회전·이펙트를 섞어서 종마다 다른 행동을 하긔 */
const VARC = new WeakMap();
function cloneBuf(b){ const n = new Buf(b.w, b.h); n.c = b.c.slice(); n.t = b.t.slice(); return n; }
function partSel(b, tags){ const sel = []; b.each((x, y, i, t) => { if (tags.includes(t)) sel.push([x, y, b.c[i], t]); else if (t === 8){ for (const [dx, dy] of [[0, -1], [-1, 0], [1, 0], [0, 1]]) if (tags.includes(b.tag(x + dx, y + dy))){ sel.push([x, y, b.c[i], t]); break; } } }); return sel; }
function movePart(b, tags, dx, dy, keep){ const n = cloneBuf(b), sel = partSel(b, tags); if (!keep) sel.forEach(([x, y]) => n.del(x, y)); sel.forEach(([x, y, c, t]) => n.set(x + dx, y + dy, c, t)); return n; }
function petVar(b, mod){
  if (!mod) return b; let m = VARC.get(b); if (!m){ m = new Map(); VARC.set(b, m); } let v = m.get(mod); if (v) return v;
  v = b; mod.split('+').forEach(op => {
    if (op === 'hu') v = movePart(v, [2, 5, 6], 0, -1, 1); else if (op === 'hu2') v = movePart(movePart(v, [2, 5, 6], 0, -1, 1), [2, 5, 6], 0, -1, 1); else if (op === 'hd') v = movePart(v, [2, 5, 6], 0, 1, 1);
    else if (op === 'hf') v = movePart(v, [2, 5, 6], 1, 0, 1); else if (op === 'tu') v = movePart(v, [3], 0, -1, 1); else if (op === 'td') v = movePart(v, [3], 0, 1, 1);
    else if (op === 'lu') v = movePart(v, [4], 0, -1, 1); else if (op === 'ls') v = movePart(v, [4], 0, 1, 1); else if (op === 'ls2') v = movePart(movePart(v, [4], 0, 1, 1), [4], 0, 1, 1);
    else if (op === 'hr'){ const body = []; v.each((x, y, i, t) => { if (t === 1) body.push([x, y, v.c[i]]); }); v = movePart(v, [2, 5, 6], -3, 1); body.forEach(([x, y, c]) => v.set(x, y, c, 1)); }
    else if (op === 'bl'){ const n = cloneBuf(v); v.each((x, y, i, t) => { if (t !== 5) return; let c = null; for (const [dx, dy] of [[0, -1], [-1, 0], [1, 0], [0, 1], [0, -2]]){ const tt = v.tag(x + dx, y + dy); if (tt === 2 || tt === 1){ c = v.get(x + dx, y + dy); break; } } n.c[i] = c ? shade(c, -.3) : '#2A2018'; }); v = n; }
  });
  m.set(mod, v); return v;
}
// 머리·입·눈 위치 (버퍼 좌표)
const HEADC = new WeakMap();
function headOf(b){ let h = HEADC.get(b); if (h) return h; let mx = -1, my = 0, ex = 0, ey = 0, en = 0, ty = 99;
  b.each((x, y, i, t) => { if (t === 2 || t === 5 || t === 6){ if (x > mx){ mx = x; my = y; } else if (x === mx) my = Math.max(my, y); ty = Math.min(ty, y); } if (t === 5){ ex += x; ey += y; en++; } });
  if (mx < 0){ b.each((x, y) => { if (x > mx){ mx = x; my = y; } ty = Math.min(ty, y); }); }
  const R = b.res || 1; h = {x:mx / R, y:my / R, ex:(en ? ex / en : mx - 2) / R, ey:(en ? ey / en : my - 2) / R, top:ty / R}; HEADC.set(b, h); return h; }
// 작은 픽셀 기호
const GLY = {'!':['1', '1', '1', '0', '1'], '?':['111', '001', '010', '000', '010'], n:['0011', '0101', '0100', '1100', '1100'], z:['111', '001', '010', '100', '111'], '*':['101', '010', '101']};
function glyph(g, x, y, k, c){ g.fillStyle = 'rgba(16,14,30,.6)'; const G = GLY[k]; g.fillRect(Math.round(x) - 1, Math.round(y) - 1, G[0].length + 2, G.length + 2); g.fillStyle = c; G.forEach((r, j) => [...r].forEach((v, i) => { if (v === '1') g.fillRect(Math.round(x) + i, Math.round(y) + j, 1, 1); })); }
const GECKO = new Set(['crested', 'gargoyle', 'frogeye', 'dune', 'viper', 'pristurus', 'leo', 'fattail', 'halma', 'tokay', 'dayg', 'leachie', 'chahoua', 'satanic']);
const TONGUE = new Set(['savannah', 'ackie', 'tegu', 'bts']), BOBBER = new Set(['beardie', 'uro', 'iguana', 'dayg']);
// 행동 목록: T 길이(프레임, 8fps), w 가중치(종·상황), run 매 프레임 계산
const ACTS = {
  look:{n:'두리번', T:34, w:(sp) => !sp.aq ? 3 : 1, run(t, a, M){ if (t < 8 || (t > 16 && t < 24)) M.mod = 'hu'; if ((t >= 8 && t < 16) || (t >= 24 && t < 30)) M.flipT = 1; }},
  blink:{n:'깜빡', T:5, w:(sp) => sp.g === 'snake' || sp.spr.k === 'tara' || sp.g === 'arth' ? 0 : 3, run(t, a, M){ if (t >= 1 && t <= 3) M.mod = 'bl'; }},
  yawn:{n:'하품', T:22, w:(sp) => ['liz', 'rod', 'turt', 'snake'].includes(sp.g) ? 1.5 : 0, run(t, a, M){ if (t > 3 && t < 19) M.mod = 'hu'; const s = t < 12 ? (t - 3) / 3 : (19 - t) / 2.5; if (s > .5) M.fx.push((g, H) => { g.fillStyle = '#3A1418'; g.fillRect(H.mx, H.my - Math.round(s) + 1, 2, Math.round(s) + 1); g.fillStyle = '#E87A8A'; g.fillRect(H.mx, H.my, 2, 1); }); }},
  stretch:{n:'기지개', T:28, w:(sp) => ['rod', 'liz', 'turt'].includes(sp.g) ? 1.5 : 0, run(t, a, M){ if (t > 4 && t < 24) M.mod = t > 9 && t < 19 ? 'hf+hu+ls' : 'hf'; }},
  breathe:{n:'숨쉬기', T:32, sleep:1, w:() => 0, run(){ }},
  sniff:{n:'킁킁', T:30, w:(sp) => sp.g === 'rod' || sp.g === 'turt' || TONGUE.has(sp.id) ? 3 : 0, run(t, a, M){ M.mod = (t >> 1) % 2 ? 'hd' : ''; if (t % 4 < 2) M.fx.push((g, H) => { g.fillStyle = 'rgba(255,255,255,.7)'; g.fillRect(H.mx + 2 * H.d, H.my - 1, 1, 1); g.fillRect(H.mx + 3 * H.d, H.my - 2, 1, 1); }); }},
  tongue:{n:'혀 날름', T:18, w:(sp) => sp.g === 'snake' ? 4 : TONGUE.has(sp.id) ? 3 : 0, run(t, a, M, C){ if (t % 6 < 4){ const blue = C.sp.id === 'bts'; M.fx.push((g, H) => { if(GECKO.has(C.sp.id)){
      const x=Math.round(H.mx),y=Math.round(H.my),d=H.d;
      g.fillStyle='#D83A5A';for(let i=0;i<4;i++)g.fillRect(x+i*d,y-(i>1?1:0),1,2);
      g.fillStyle='#F49AAB';g.fillRect(x+2*d,y-1,1,1);g.fillRect(x+4*d,y-1,1,1);return;
    }const L2 = t % 6 < 2 ? 3 : 4; g.fillStyle = blue ? '#3A5AD8' : '#D83A5A'; for (let i = 1; i <= L2; i++) g.fillRect(H.mx + i * H.d, H.my, 1, blue ? 2 : 1); g.fillRect(H.mx + (L2 + 1) * H.d, H.my - 1, 1, 1); g.fillRect(H.mx + (L2 + 1) * H.d, H.my + 1, 1, 1); }); } }},
  lick:{n:'눈 핥기', T:12, w:(sp) => GECKO.has(sp.id) ? 3 : sp.spr.k === 'frog' ? 1 : 0, run(t, a, M){ if (t > 2 && t < 10){ M.mod = 'hu'; M.fx.push((g, H) => { g.fillStyle = '#F28AA0'; g.fillRect(H.mx, H.my, H.d > 0 ? 2 : -1, 1); const n = Math.min(t - 2, 5); for (let i = 0; i < n; i++){ const u = i / 5; g.fillRect(Math.round(H.mx + H.d * (1 - u * 2)), Math.round(H.my - u * (H.my - H.ey) - Math.sin(u * 3) * 1), 1, 1); } }); } }},
  bob:{n:'헤드보빙', T:20, w:(sp) => BOBBER.has(sp.id) ? 4 : 0, run(t, a, M){ M.mod = Math.floor(t / 2) % 2 ? 'hd' : 'hu'; }},
  pushup:{n:'팔굽혀펴기', T:24, w:(sp) => BOBBER.has(sp.id) ? 3 : sp.g === 'liz' && sp.act === 'd' ? 1 : 0, run(t, a, M){ const up = Math.floor(t / 3) % 2; if (up){ M.dy = -2; M.mod = 'ls2+hu'; } }},
  wave:{n:'손 흔들기', T:30, w:(sp) => sp.id === 'beardie' ? 3 : 0, run(t, a, M){ M.mod = t % 8 < 4 ? 'lu+hu' : 'hu'; }},
  tailwag:{n:'꼬리 살랑', T:20, w:(sp) => sp.g === 'liz' ? 2 : sp.g === 'rod' && sp.id !== 'hedge' ? 1 : 0, run(t, a, M){ M.mod = t % 4 < 2 ? 'tu' : 'td'; }},
  tailup:{n:'꼬리 치켜들기', T:30, w:(sp) => sp.spr.k === 'scorp' || sp.id === 'pristurus' ? 4 : 0, run(t, a, M){ if (t > 4 && t < 26) M.mod = 'tu+hu'; }},
  hop:{n:'폴짝', T:10, w:(sp) => sp.spr.k === 'frog' ? 4 : sp.spr.jump ? 5 : ['robo', 'dwarf', 'mouse', 'gerbil'].includes(sp.id) ? 1.5 : 0, run(t, a, M, C){ M.dy = -Math.round(Math.sin(Math.PI * t / 10) * (C.sp.spr.jump ? 9 : 6)); actor.x = Math.max(14, Math.min(SW - 14, actor.x + actor.dir * (t < 9 ? 1 : 0))); }},
  popcorn:{n:'팝콘 점프', T:16, w:(sp) => sp.id === 'guinea' || sp.id === 'chin' || sp.id === 'degu' ? 3 : 0, run(t, a, M){ const u = t % 8; M.dy = -Math.round(Math.sin(Math.PI * u / 8) * 7); if (t === 8) actor.dir *= -1; }},
  spin:{n:'빙글빙글', T:16, w:(sp) => sp.g === 'rod' ? 1.5 : 0, run(t, a, M){ M.flipT = Math.floor(t / 4) % 2; }},
  shake:{n:'부르르', T:10, w:(sp) => sp.g === 'rod' ? 2 : sp.g === 'turt' && sp.aq ? 1 : 0, run(t, a, M){ M.dx = t % 2 ? 1 : -1; if (t > 3) M.fx.push((g, H) => { g.fillStyle = 'rgba(200,230,255,.8)'; g.fillRect(H.cx - 8 + (t * 3) % 16, H.top - 2, 1, 1); g.fillRect(H.cx + 6 - (t * 5) % 12, H.top, 1, 1); }); }},
  groom:{n:'세수', T:36, w:(sp) => sp.g === 'rod' && sp.id !== 'hedge' ? 4 : sp.spr.k === 'mantis' || sp.spr.k === 'tara' ? 1.5 : 0, run(t, a, M){ M.mod = t % 6 < 3 ? 'hd+lu' : 'lu'; M.dy = t % 6 < 3 ? 0 : -1; }},
  stand:{n:'두 발로 서기', T:40, w:(sp) => ['syrian', 'dwarf', 'robo', 'gerbil', 'mouse', 'degu', 'chin'].includes(sp.id) ? 3 : sp.id === 'tegu' || sp.id === 'savannah' ? 1 : 0, run(t, a, M){ const up = t > 5 && t < 35; M.mod = up ? 'hu2+ls+lu' : ''; M.dy = up ? -2 : 0; }},
  dig:{n:'땅 파기', T:36, w:(sp, p, C) => (sp.g === 'rod' || (sp.g === 'turt' && !sp.aq) || ['uro', 'leo', 'fattail', 'bts', 'tiger'].includes(sp.id) || ['rose', 'cobalt', 'pulchra'].includes(sp.id)) ? (C.dig ? 6 : 1.5) : 0, run(t, a, M, C){ M.mod = t % 4 < 2 ? 'hd+lu' : 'hd'; M.dy = 1; const col = (SUBOF(C.p) || {col:['#8A6A4A', '#6A4A2A']}).col || ['#8A6A4A', '#6A4A2A']; M.fx.push((g, H) => { for (let i = 0; i < 4; i++){ const u = ((t * 2 + i * 5) % 12) / 12; g.fillStyle = col[i % 2]; g.fillRect(Math.round(H.cx - H.d * (6 + u * 14)), Math.round(H.foot - 2 - Math.sin(u * Math.PI) * 8), 1, 1); } }); }},
  throat:{n:'목 울대', T:30, w:(sp) => sp.spr.k === 'frog' ? 4 : 0, run(t, a, M){ const r = t % 8 < 4 ? 2 : 1; M.fx.push((g, H) => { g.fillStyle = 'rgba(242,238,220,.85)'; g.fillRect(H.mx - 2 * H.d - (H.d < 0 ? r : 0), H.my + 1, r + 1, r); }); }},
  croak:{n:'개굴', T:30, w:(sp) => sp.spr.k === 'frog' && !sp.aq && isNight() ? 4 : 0, run(t, a, M){ const r = t % 6 < 3 ? 3 : 1; M.fx.push((g, H) => { g.fillStyle = 'rgba(242,238,220,.9)'; g.fillRect(H.mx - 3 * H.d - (H.d < 0 ? r : 0), H.my, r + 1, r + 1); glyph(g, H.cx + 6, H.top - 8 - (t % 15) / 3, 'n', '#F4EEDC'); }); }},
  coil:{n:'똬리 조이기', T:36, w:() => 0, run(){ }},
  periscope:{n:'고개 쭉', T:40, w:(sp) => sp.g === 'snake' ? 3 : 0, run(t, a, M){ if (t > 5 && t < 35) M.mod = t > 10 && t < 30 ? 'hu2+hf' : 'hu'; }},
  playdead:{n:'죽은 척', T:70, w:(sp, p) => sp.id === 'hognose' ? .6 : 0, run(t, a, M){ if (t > 6 && t < 62){ M.rot = Math.PI; M.py = 4; M.fx.push((g, H) => { g.fillStyle = '#D83A5A'; g.fillRect(H.cx + 8 * H.d, H.foot - 2, 1, 3); }); } else M.dx = t % 2 ? 1 : -1; }},
  retract:{n:'목 쏙', T:40, w:(sp) => sp.g === 'turt' ? 3 : 0, run(t, a, M){ if (t > 5 && t < 34) M.mod = 'hr'; }},
  neck:{n:'목 쭉', T:30, w:(sp) => sp.g === 'turt' ? 3 : 0, run(t, a, M){ if (t > 4 && t < 26) M.mod = 'hf+hu'; }},
  paddle:{n:'헤엄', T:24, w:(sp) => sp.aq ? 5 : 0, run(t, a, M){ M.mod = t % 4 < 2 ? 'lu' : 'ls'; M.dy = Math.round(Math.sin(t / 4) * 2); }},
  glass:{n:'유리벽 타기', T:70, wall:1, w:(sp) => (sp.arb && sp.g !== 'rod') || sp.g === 'snake' || ['whites', 'redeye'].includes(sp.id) ? 2.5 : 0, run(t, a, M, C){
    const wx = a.wx; actor.wait = 0; if (Math.abs(actor.x - wx) > 2){ actor.tx = wx; a.t--; if (a.t < -200) a.t = 99; return; }
    actor.dir = wx > SW / 2 ? 1 : -1; const u = Math.min(1, (t - 2) / 8), cl = t < 50 ? Math.min(t - 10, 22) : Math.max(0, 22 - (t - 50) * 1.4);
    M.rot = -Math.PI / 2 * u * actor.dir; M.dy = -Math.max(0, cl); M.dx = actor.dir * -2 * u; if (t > 20 && t < 46 && t % 12 < 6) M.mod = 'hu'; }},
  zoom:{n:'우다다', T:44, w:(sp) => sp.g === 'rod' ? 2 : 0, run(t, a, M){ if (t % 11 === 1) actor.tx = actor.x < SW / 2 ? SW - 32 + rnd() * 16 : 16 + rnd() * 16; actor.wait = 0; M.dy = -(Math.floor(t / 2) % 2); }},
  anoint:{n:'셀프 안팅', T:40, w:(sp) => sp.id === 'hedge' ? 3 : 0, run(t, a, M){ M.dx = Math.floor(t / 3) % 2; M.fx.push((g, H) => { g.fillStyle = '#F8F8F0'; for (let i = 0; i < Math.min(8, t / 4); i++) g.fillRect(Math.round(H.cx - 6 + hash(i, 3) * 12), Math.round(H.top + hash(i, 4) * 4), 1, 1); }); }},
  huff:{n:'후욱', T:12, w:(sp) => sp.id === 'hedge' ? 2 : 0, run(t, a, M){ M.dx = t % 2; M.mod = 'hd'; }},
  threat:{n:'위협 자세', T:30, w:(sp) => sp.spr.k === 'tara' && !sp.spr.jump ? 1.5 : sp.spr.k === 'scorp' ? 1.5 : 0, run(t, a, M){ const up = t > 3 && t < 27; M.mod = up ? 'lu+hu2' : ''; M.dy = up ? -1 : 0; }},
  wave2:{n:'앞다리 흔들기', T:24, w:(sp) => sp.spr.jump ? 4 : 0, run(t, a, M){ M.mod = t % 6 < 3 ? 'lu' : ''; if (t === 12) actor.dir *= -1; }},
  web:{n:'거미줄 치기', T:40, w:(sp) => sp.spr.k === 'tara' ? 2 : 0, run(t, a, M){ M.mod = t % 6 < 3 ? 'td' : ''; M.fx.push((g, H) => { g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = 1; g.beginPath(); for (let i = 0; i < 3; i++){ g.moveTo(H.cx - H.d * 6, H.foot - 4); g.lineTo(H.cx - H.d * (10 + i * 5), H.foot - (t / 40) * (10 + i * 6)); } g.stroke(); }); }},
  sway:{n:'흔들흔들', T:48, w:(sp) => ['mantis', 'stick', 'leafins'].includes(sp.spr.k) || sp.id === 'veiled' ? 5 : 0, run(t, a, M){ M.dx = Math.round(Math.sin(t / 48 * Math.PI * 4) * 1.5); }},
  raise:{n:'낫 들기', T:24, w:(sp) => sp.spr.k === 'mantis' ? 3 : 0, run(t, a, M){ if (t > 3 && t < 21) M.mod = 'lu+hu'; }},
  curious:{n:'갸웃', T:24, w:(sp) => !sp.aq ? 1.2 : 0, run(t, a, M){ M.mod = t > 6 && t < 18 ? 'hu2' : 'hu'; M.fx.push((g, H) => glyph(g, H.cx + 2, H.top - 9, '?', '#FFD447')); }},
  startle:{n:'깜짝', T:12, w:() => .6, run(t, a, M){ M.dy = t < 3 ? -2 : 0; M.fx.push((g, H) => glyph(g, H.cx + 3, H.top - 9, '!', '#FF6B7F')); }},
  nap:{n:'꾸벅', T:50, w:(sp) => !sp.aq && sp.g !== 'arth' ? .8 : 0, run(t, a, M){ M.mod = 'bl' + (t > 12 && t < 40 ? '+hd' : ''); if (t > 14) M.fx.push((g, H) => glyph(g, H.cx + 6 + ((t >> 3) % 3) * 2, H.top - 8 - ((t >> 3) % 3) * 2, 'z', '#F4EEDC')); }},
  // 잘 때
  dream:{n:'잠꼬대', T:10, sleep:1, w:(sp) => sp.g === 'rod' || sp.g === 'liz' ? 2 : .5, run(t, a, M){ M.mod = t % 4 < 2 ? 'tu' : 'td'; M.dx = t === 4 ? 1 : 0; }},
  rollover:{n:'뒤척', T:30, sleep:1, w:(sp) => sp.g === 'rod' || sp.g === 'liz' ? 1.5 : 0, run(t, a, M){ if (t === 15) actor.dir *= -1; }},
  // 소품에서 하는 행동
  drink:{n:'물 마시기', T:36, spot:'bowl', w:() => 0, run(t, a, M, C){ if (t === 30 && C.p) C.p.water = Math.min(100, (C.p.water || 0) + 40); M.mod = t > 4 && t < 32 ? 'hd+bl' : ''; if (t > 6 && t < 32 && t % 6 < 3) M.fx.push((g, H) => { g.fillStyle = '#E8F6FF'; const r = (t % 6) + 2; g.fillRect(H.mx + H.d - r, H.foot - 2, 1, 1); g.fillRect(H.mx + H.d + r, H.foot - 2, 1, 1); }); }},
  soak:{n:'반신욕', T:90, spot:'bowl', w:() => 0, run(t, a, M, C){ if (t === 80 && C.p){ C.p.water = Math.min(100, (C.p.water || 0) + 30); if (C.p.shed > 0) C.p.shed = Math.max(0, C.p.shed - 1); } M.under = a.o; }},
  bask:{n:'일광욕', T:70, spot:'bask', w:() => 0, run(){}},
  burrow:{n:'파고들기', T:60, spot:'dig', w:() => 0, run(t, a, M, C){ ACTS.dig.run(t, a, M, C); if (t > 30) M.dy = Math.min(6, (t - 30) / 3 | 0); M.under = a.o; }},
  rub:{n:'허물 비비기', T:30, w:(sp, p) => p.shed > 0 ? 6 : 0, run(t, a, M){ M.dx = Math.floor(t / 3) % 2 ? 1 : -1; M.fx.push((g, H) => { g.fillStyle = '#F2EEE0'; g.fillRect(Math.round(H.cx - 6 + hash(t, 1) * 12), Math.round(H.foot - 2 - (t % 6)), 1, 1); }); }},
  hunt:{n:'사냥 자세', T:36, w:(sp) => ['liz', 'amph'].includes(sp.g) && sp.diet && (sp.diet.cricket || sp.diet.dubia || sp.diet.meal) ? 3 : 0, run(t, a, M){ M.mod = 'hd' + (t > 6 && t % 3 === 0 ? '+tu' : t > 6 && t % 3 === 1 ? '+td' : ''); M.dy = 1; if (t > 30) M.dx = actor.dir; }},
  tailvib:{n:'꼬리 흔들어 위협', T:40, w:(sp) => sp.id === 'viper' ? 4 : ['leo', 'fattail', 'frogeye'].includes(sp.id) ? .6 : 0, run(t, a, M){ M.mod = 'hu+' + (Math.floor(t / 4) % 2 ? 'tu' : 'td'); }},
  dew:{n:'물방울 핥기', T:26, w:(sp) => sp.mist || sp.arb ? 2 : 0, run(t, a, M){ M.mod = 'hu'; if (t % 8 < 4) M.fx.push((g, H) => { g.fillStyle = '#8AD0F2'; g.fillRect(H.mx + 2 * H.d, H.my - 3, 1, 2); g.fillStyle = '#F28AA0'; if (t % 8 < 2) g.fillRect(H.mx + H.d, H.my - 1, 1, 1); }); }},
  scratch:{n:'긁적긁적', T:20, w:(sp) => sp.g === 'rod' ? 2.5 : sp.g === 'liz' ? .8 : 0, run(t, a, M){ M.mod = (t % 4 < 2 ? 'ls' : 'ls2') + '+hd'; }},
  sneeze:{n:'에취', T:14, w:(sp) => ['turt', 'liz', 'rod'].includes(sp.g) ? .6 : 0, run(t, a, M){ if (t < 6) M.mod = 'hu'; else if (t < 9){ M.mod = 'hd'; M.fx.push((g, H) => { g.fillStyle = 'rgba(255,255,255,.8)'; g.fillRect(H.mx + 2 * H.d, H.my, 1, 1); g.fillRect(H.mx + 3 * H.d, H.my - 1, 1, 1); g.fillRect(H.mx + 3 * H.d, H.my + 1, 1, 1); }); } }},
  jaw:{n:'턱 맞추기', T:24, w:(sp) => sp.g === 'snake' ? 1 : 0, run(t, a, M){ if (t > 4 && t < 20){ M.mod = 'hu2'; const o = t < 12 ? t - 4 : 20 - t; M.fx.push((g, H) => { g.fillStyle = '#4A1A20'; g.fillRect(H.mx, H.my, 2 * H.d || 2, Math.min(4, Math.max(1, o >> 1))); }); } }},
  swallow:{n:'눈 꾹 (삼키기)', T:12, w:(sp) => sp.spr.k === 'frog' ? 1 : 0, run(t, a, M){ if (t > 2 && t < 10) M.mod = 'bl+hd'; }},
  cheeks:{n:'볼주머니 정리', T:28, w:(sp) => ['syrian', 'dwarf', 'robo'].includes(sp.id) ? 2 : 0, run(t, a, M){ M.mod = t % 6 < 3 ? 'lu+hd' : 'lu'; if (t > 6 && t < 22) M.fx.push((g, H) => { g.fillStyle = '#F2C8A0'; g.fillRect(H.mx - 2 * H.d, H.my + 1, 2, 2); }); }},
  leggroom:{n:'다리 손질', T:30, w:(sp) => sp.g === 'arth' && !sp.beetle ? 2 : 0, run(t, a, M){ M.mod = t % 6 < 3 ? 'lu' : 'hd'; }},
  stalk:{n:'살금살금', T:40, w:(sp) => ['mantis', 'tara', 'scorp', 'centi'].includes(sp.spr.k) || sp.g === 'snake' ? 1.5 : 0, run(t, a, M){ M.mod = 'hd'; if (t % 6 === 0) actor.x = Math.max(14, Math.min(SW - 14, actor.x + actor.dir)); }},
  curlup:{n:'꼬리 말고 자기', T:60, sleep:1, w:(sp) => GECKO.has(sp.id) || sp.g === 'rod' ? 1.5 : 0, run(t, a, M){ M.mod = t > 6 ? 'td+hd' : 'td'; }},
  lookup:{n:'천장 쳐다보기', T:30, w:(sp) => !sp.aq && sp.g !== 'snake' ? 1 : 0, run(t, a, M){ if (t > 3 && t < 27) M.mod = 'hu2'; if (t === 15 && rnd() < .5) M.flipT = 1; }},
  peekout:{n:'빼꼼', T:40, w:(sp) => !sp.aq ? 2 : 0, run(t, a, M){ if (t > 6 && t < 34) M.mod = 'hu'; }},
  wingflick:{n:'날개 펴기', T:18, w:(sp) => sp.beetle ? 1.5 : 0, run(t, a, M){ if (t > 3 && t < 15) M.fx.push((g, H) => { g.fillStyle = 'rgba(220,200,160,.55)'; const w = Math.min(5, t - 3); g.fillRect(Math.round(H.cx - w), H.top + 1, w, 3); g.fillRect(Math.round(H.cx), H.top + 1, w, 3); }); }},
  snakestretch:{n:'몸 쭉 펴기', T:30, w:(sp) => sp.g === 'snake' ? 1.5 : 0, run(t, a, M){ if (t > 4 && t < 26){ M.mod = 'hu'; M.dx = actor.dir * Math.min(3, (t - 4) >> 2); } }},
  bellyflat:{n:'배 깔고 납작', T:50, w:(sp) => sp.g === 'liz' || sp.g === 'turt' ? 1 : 0, run(t, a, M){ if (t > 4) { M.mod = 'hd'; M.dy = 1; } }},
  zoomies2:{n:'신나서 뛰어다니기', T:30, w:(sp) => ['guinea', 'degu', 'gerbil', 'chin'].includes(sp.id) ? 2 : 0, run(t, a, M){ actor.x = Math.max(14, Math.min(SW - 14, actor.x + actor.dir * 2)); if (actor.x <= 14 || actor.x >= SW - 14) actor.dir *= -1; if (t % 6 < 2) M.dy = -2; }},
  shellbask:{n:'등껍질 데우기', T:60, w:(sp) => sp.g === 'turt' ? 1.5 : 0, run(t, a, M){ M.mod = t > 8 ? 'hu' : ''; }}
};
/* 상황 판단: 지금 어디 있는지(은신처 안·높은 곳·바닥) + 상태(배고픔·목마름·탈피·막 먹음·막 깸)로 할 행동을 고르긔.
   같은 행동은 한동안 다시 안 하고, 행동 사이엔 쉬는 틈이 있어서 정신없이 굴지 않긔 */
const BURROW = new Set(['uro', 'leo', 'fattail', 'bts', 'tiger', 'rose', 'cobalt', 'pulchra', 'sulcata', 'russian', 'hermann']);
function ctxW(id, sp, p, C){
  const A = ACTS[id]; let w = A.w(sp, p, C) || 0; if (!w) return 0;
  if (C.inHide) return ['blink', 'look'].includes(id) ? w * .6 : id === 'peekout' ? w * 2 : 0;                      // 은신처 안: 눈만 깜빡·두리번
  if (C.onPerch && ['dig', 'glass', 'zoom', 'popcorn', 'playdead', 'web', 'spin', 'shake', 'hop'].includes(id) && !(id === 'hop' && sp.spr.jump)) return 0; // 높은 데선 땅 파기 등 X
  if (id === 'dig') w = (BURROW.has(sp.id) || sp.g === 'rod') && !C.onPerch ? w * (C.dig ? 1.5 : .6) : 0;
  if (id === 'tongue') w *= C.hungry || C.foodNear ? 1.5 : C.arrived ? .8 : .08;      // 혀는 냄새 맡을 이유가 있을 때
  if (id === 'sniff') w *= C.hungry || C.arrived ? 1.5 : .3;
  if (id === 'lick') w *= C.justAte ? 6 : .25;                                          // 먹고 나서 입·눈 핥기
  if (id === 'groom') w *= C.justAte ? 3 : .6;
  if (id === 'yawn' || id === 'stretch') w *= C.justWoke ? 6 : .2;                      // 막 깼을 때 하품·기지개
  if (id === 'look' || id === 'curious') w *= C.arrived ? 2 : .6;                        // 새 자리에 오면 두리번
  if (id === 'bob' || id === 'pushup' || id === 'wave') w *= C.onPerch || C.bask ? 2.5 : .5; // 높은 데서 과시
  if (id === 'zoom' || id === 'popcorn' || id === 'spin') w *= (p.mood || 0) > 70 && !C.hungry ? 1 : 0;
  if (id === 'glass') w *= (p.mood || 0) < 45 ? 2 : .25;                                  // 유리벽 타기는 답답할 때
  if (id === 'nap') w *= C.hungry || C.justWoke ? 0 : 1;
  if (id === 'peekout') return 0;                                                          // 빼꼼은 은신처 안에서만
  if (id === 'hunt' || id === 'stalk') w *= C.foodNear ? 8 : C.hungry ? 1.2 : .1;          // 먹이가 보이면 사냥 자세
  if (id === 'dew') w *= C.misted ? 8 : .05;                                               // 분무한 직후에만 물방울 핥기
  if (id === 'jaw' || id === 'swallow' || id === 'cheeks') w *= C.justAte ? 6 : .1;        // 먹고 나서
  if (id === 'bellyflat' || id === 'shellbask') w *= C.bask ? 4 : .2;                       // 바스킹 자리에서
  if (id === 'scratch' || id === 'sneeze') w *= C.arrived ? .5 : 1;
  if (id === 'zoomies2') w *= (p.mood || 0) > 70 ? 1 : 0;
  if (id === 'startle') w *= .3;
  if (id === 'rub') w *= C.onPerch ? 0 : 1;
  return w;
}
function startAct(p, sp, aw, spot, C){
  actor.cd = actor.cd || {};
  if (spot && aw){
    if (spot.bowl){ return actor.act = {id:bathSpecies(sp) ? 'soak' : 'drink', t:0, o:spot.bowl}; }
    if (spot.bask) return actor.act = {id:'bask', t:0};
    if (spot.dig && !C.onPerch) return actor.act = {id:'burrow', t:0, o:spot.dig};
  }
  if (frame < (actor.nextAct || 0)) return null;
  const list = Object.keys(ACTS).filter(k => !ACTS[k].spot && !!ACTS[k].sleep === !aw && frame - (actor.cd[k] || -1e9) > (k === 'blink' ? 40 : 480)).map(k => [k, ctxW(k, sp, p, C)]).filter(x => x[1] > 0);
  if (!list.length) return null;
  let r = rnd() * list.reduce((t, x) => t + x[1], 0), id = list[0][0]; for (const [k, w] of list){ r -= w; if (r <= 0){ id = k; break; } }
  const a = {id, t:0}; if (ACTS[id].wall) a.wx = actor.x < SW / 2 ? 12 : SW - 12;
  actor.cd[id] = frame; actor.nextAct = frame + (id === 'blink' ? 16 : 48 + Math.floor(rnd() * 80));
  return actor.act = a;
}
// 걸음걸이: 종마다 이동할 때 모양이 다르긔
function gait(sp, M, walking){
  if (!walking) return;
  if (sp.g === 'rod') M.dy -= Math.floor(frame / 2) % 2;
  else if (sp.spr.k === 'frog'){ const u = frame % 8; M.dy -= Math.round(Math.sin(Math.PI * u / 8) * 3); }
  else if (sp.g === 'turt' && !sp.aq) M.dy -= Math.floor(frame / 4) % 2;
}
/* 전설 모프: 몸 위에서 별빛이 반짝반짝 (위치는 1초마다 바뀌고 하나씩 피었다 지긔) */
function legendSparkle(g, h){
  const W = h.x1 - h.x0 - 6, H = h.y1 - h.y0 - 6; if (W < 2 || H < 2) return;
  for (let i = 0; i < 5; i++){ const t = (frame + i * 5) % 22, k = Math.floor((frame + i * 5) / 22);
    if (t > 16) continue; const x = Math.round(h.x0 + 3 + hash(k, i, 71) * W), y = Math.round(h.y0 + 3 + hash(k, i, 72) * H), r = t < 4 || t > 12 ? 0 : 1;
    g.fillStyle = '#FFFFFF'; g.fillRect(x, y, 1, 1); g.fillStyle = 'rgba(255,240,170,.9)';
    if (r){ g.fillRect(x - 1, y, 1, 1); g.fillRect(x + 1, y, 1, 1); g.fillRect(x, y - 1, 1, 1); g.fillRect(x, y + 1, 1, 1); if (t > 6 && t < 10){ g.fillRect(x - 2, y, 1, 1); g.fillRect(x + 2, y, 1, 1); g.fillRect(x, y - 2, 1, 1); g.fillRect(x, y + 2, 1, 1); } } }
}
function drawPetM(b, x, oy, flip, M, alpha = 1){
  const foot = oy + (M.top ? 38 : 46);
  if (M.sx === 1 && M.sy === 1 && !M.rot){ b.draw(L, x - 42, oy, flip, alpha); return; }
  L.save(); L.translate(Math.round(x), Math.round(foot - (M.py || 0))); if (M.rot) L.rotate(Math.round(M.rot / (Math.PI / 2)) * (Math.PI / 2)); b.draw(L, -42, -(foot - oy) + (M.py || 0), flip, alpha); L.restore();
}
// 생물 한 마리 장면 (군체 제외)
function actorScene(p, sp, pose, extra, aw, gy){
  if (actor.meal && drawMeal(p,sp,extra,gy)) return;
  const moment=p.ev?.k, portrait=aw && pose==='idle' && (moment==='yawn'||moment==='lick') && (!portraitMoments.has(p.ev)||frame-portraitMoments.get(p.ev).frame<12);
  if (!aw) actor.act=null;
  const previousX=actor.x;
  const dec = encOf(p)?.decor || [];
  const oldSpot=actor.spot;
  const item=oldSpot && (oldSpot.object || oldSpot.hide || oldSpot.bowl || oldSpot.dig);
  if(item && (item.pend || !dec.includes(item))){ actor.spot=null;actor.act=null;actor.wait=0; }
  const act0 = actor.act, A0 = act0 && ACTS[act0.id];
  const moving = aw && (pose === 'idle' || pose === 'shed') && !wheelT && !(sp.handle === 'hate' && angryT);
  let gyy = sp.aq ? 66 + Math.sin(frame / 10) * 3 : gy;
  /* 자는 동안: 목적지를 고르지 않고 잠자리에 그대로 (은신처가 있으면 그 앞, 없으면 있던 자리). 깨면 다시 돌아다니긔.
     예전엔 자는 생물도 목적지를 골라놓고 못 움직여서 사육장 한가운데(물그릇 위)에 굳어 있었긔 */
  if (!aw && !sp.aq){
    if (actor.sleepX == null){ const h = dec.find(o => !o.pend && DFX[o.k] && DFX[o.k].hide), W = encW(encOf(p)); actor.sleepX = h ? Math.max(14, Math.min(W - 14, h.x + (h.x > W / 2 ? -16 : 16))) : actor.x; }
    actor.x = actor.tx = actor.sleepX; actor.spot = null; actor.onBranch = false;
  } else actor.sleepX = null;
  if (aw && (!actor.spot || actor.spot.pid!==p.id || actor.spot.aw!==aw)){
    if (actor.spot || actor.scanAt==null || frame>=actor.scanAt){
      actor.spot=pickSpot(p,sp,dec.filter(o=>!o.pend && DECOR[o.k]),aw);
      actor.scanAt=frame+16;
    }
  }
  const sp0 = portrait ? null : actor.spot;
  if (sp0 && !target0() && !(act0 && A0.wall)){ actor.tx = sp0.x; if (!aw && Math.abs(actor.x - actor.tx) <= 1) actor.wait = 99; }
  const nearSpot=sp0 && Math.abs(actor.x-sp0.x)<=2;
  const climbing=aw && sp0?.climb && sp.arb && sp0.y!=null;
  const descending=aw && actor.onBranch && !climbing && actor.lastY<gy;
  if(descending){actor.wait=2;actor.act=null;}
  actor.onBranch=climbing||descending;
  const atSpot=nearSpot && !descending && (!climbing || actor.lastY===sp0.y);
  if(descending)gyy=Math.min(gy,actor.lastY+2);
  else if(climbing){
    const from=actor.lastY??gy;
    const dest=nearSpot?sp0.y:gy;
    gyy=from+Math.sign(dest-from)*Math.min(2,Math.abs(dest-from));
    if(nearSpot&&!atSpot){actor.act=null;actor.wait=2;}
  }else if (atSpot && sp0.y != null) gyy = sp0.y; else if (atSpot && sp0.hide) gyy = gy;
  else if (sp.arb && sp0 && sp0.y != null){ const t = Math.min(1, Math.abs(actor.x - sp0.x) / 30); gyy = sp0.y * (1 - t) + gy * t; }
  if(atSpot && sp0.damp && (p.shed>0 || p.molt?.ph==='pre' || p.shedT<=3))actor.wait=8;
  if(atSpot && aw && !sp0.visited){
    sp0.visited=true;
    useSpot(p,sp0);
  }
  const target = foodItems[0];
  if (target && aw && pose === 'idle'){ actor.tx = target.x - actor.dir * 10; if (actor.act && !ACTS[actor.act.id].spot) actor.act = null; }
  const busy = actor.act && !['zoom', 'glass', 'hop'].includes(actor.act.id);
  if (moving && !busy){
    if (actor.wait > 0) actor.wait--;
    else if (Math.abs(actor.x - actor.tx) > 1){ const spd = (sp.id === 'robo' ? 1.2 : sp.g === 'rod' ? .8 : .5) * (actor.act && actor.act.id === 'zoom' ? 2.4 : 1); actor.dir = actor.tx > actor.x ? 1 : -1; actor.x += actor.dir * spd; }
    else if (!actor.act && sp0 && atSpot && !sp0.stay){ sp0.stay = 1; actor.wait = sp.act==='n' && isNight() ? 25+Math.floor(rnd()*40) : 70+Math.floor(rnd()*90); }   // 목적지에 왔으면 한동안 머물긔
    else if (!actor.act){ actor.wait = 30 + Math.floor(rnd() * 50); actor.spot = rnd() < .6 ? pickSpot(p, sp, dec.filter(o=>!o.pend && DECOR[o.k]), aw) : null; if (!actor.spot){ const zz = sp.aq ? 'mid' : zoneOf(p); actor.tx = zz === 'hot' ? SW - 46 + rnd() * 24 : zz === 'cool' ? 22 + rnd() * 26 : 34 + rnd() * (SW - 68); } }
  }
  if (aw && target && Math.abs(actor.x + actor.dir * 10 - target.x) < 6){ target.t = 0; actor.ate = frame; actor.act = null; }
  const runningWheel=aw && pose==='idle' && wheelT>0 && sp.hab==='cage';
  if (runningWheel){ actor.x = SW - 28; gyy = 72; }
  if (aw) actor.lastY=gyy;
  else gyy=actor.lastY ?? (sp.aq ? 66 : gy);
  const walking = moving && (actor.x !== previousX || (climbing && nearSpot && !atSpot));
  if (actor.wasAw === false && aw) actor.woke = frame; actor.wasAw = aw;
  if (atSpot && actor.lastSpot !== sp0){ actor.lastSpot = sp0; actor.arrive = frame; } else if (!atSpot && !walking && actor.wait === 1) actor.arrive = frame;
  const C = {misted:frame - (actor.mist || -9999) < 360, p, sp, dec, sp0, dig:atSpot && !!(sp0 && sp0.dig), onPerch:!!(atSpot && sp0 && sp0.y != null), inHide:!!(atSpot && sp0 && sp0.hide), bask:!!(atSpot && sp0 && sp0.bask),
    hungry:(p.food || 0) < 45, thirsty:!sp.aq && (p.water || 0) < 45, foodNear:!!foodItems.length, justAte:frame - (actor.ate || -1e9) < 200, justWoke:frame - (actor.woke || -1e9) < 160, arrived:frame - (actor.arrive || -1e9) < 60};
  // 새 행동 고르기
  if (!descending && aw && !actor.act && !target && pose === 'idle' && frame % 2 === 0){
    const spotHere = atSpot && sp0 && (sp0.bowl || sp0.bask || sp0.dig) ? sp0 : null;
    if (spotHere && aw && !sp0.done){ sp0.done = 1; startAct(p, sp, aw, spotHere, C); }
    else if (!walking && !(atSpot && (sp0.climb||sp0.bask||sp0.damp||sp0.bowl)) && rnd() < (aw ? .08 : .02)) startAct(p, sp, aw, null, C);
  }
  const M = {mod:'', dx:0, dy:0, sx:1, sy:1, rot:0, flipT:0, fx:[], under:null, top:TOPV.has(sp.spr.k), py:0};
  if(portrait){
    pose='idle';
    if(moment==='yawn')ACTS.yawn.run(10+frame%3,{},M,C);
    else ACTS.tongue.run(frame%2,{},M,C);
  }else if (actor.act){ const a = actor.act, A = ACTS[a.id]; a.t++; if (A) A.run(a.t, a, M, C); if (!A || a.t >= A.T || (!aw && !A.sleep)) actor.act = null; }
  gait(sp, M, walking);
  // 뱀·모니터는 걸어다니며 혀로 냄새를 맡긔 (가만히 있을 땐 이유가 있을 때만)
  if (!portrait && walking && (sp.g === 'snake' || TONGUE.has(sp.id)) && frame % 30 < 4 && !actor.act) ACTS.tongue.run(1, {}, M, C);
  let f = !aw ? 0 : walking || runningWheel ? Math.floor(frame / 2) : (frame % 48 < 2 ? 0 : 1 + Math.floor(frame / 12) % 3);
  /* 동작을 처음부터 끝까지 이어서 그린 그림(seq)은 행동 진행도에 맞춰 한 장씩 넘기긔 */
  if (aw && !walking && actor.act && ACTS[actor.act.id] && referencePets[p.sp] && referencePets[p.sp].seq) f = Math.min(47, Math.floor(actor.act.t / ACTS[actor.act.id].T * 48));
  const activity = portrait ? moment : actor.act?.id;
  extra.artAction = walking || runningWheel ? 'walk' : activity === 'lick' ? 'tongue' : activity === 'hunt' ? 'eat' : activity || 'idle';
  const scaling=climbing && nearSpot && !atSpot;
  const resting=atSpot && !walking && aw && !portrait;
  if(resting && sp0.bask){extra.artAction='sleep';f=0;M.dy=1;}
  if(scaling || descending){extra.artAction='walk';f=Math.floor(frame/2);}
  if(resting && sp0.climb){extra.artAction='idle';actor.dir=sp0.object.fl?-1:1;}
  if(resting && sp0.bowl && actor.act?.id==='soak')M.dy=decoYo(sp0.bowl,sp)-gy;
  const tucked=resting && sp0.damp && sp0.hide;
  const b0 = petSprite(p, f, resting&&sp0.bask?'sleep':pose, extra), b = b0.referenceArt ? b0 : petVar(b0, portrait || aw || (actor.act && ACTS[actor.act.id] && ACTS[actor.act.id].sleep) ? M.mod : '');
  if (!aw && !actor.act && !sp.aq){ if (Math.floor(frame / 9) % 4 === 0) M.dy += 1; if (frame % 420 === 210) actor.dir = -actor.dir; }   // 자는 동안 숨쉬기(1칸 오르내림) + 가끔 몸 돌리기
  let flip = actor.dir < 0; if (M.flipT) flip = !flip;
  const oy = (M.top ? gyy - 38 : gyy - 46) + M.dy, px = actor.x + M.dx;
  if (!sp.aq && !M.rot){
    if (b.artW){ const sw = Math.round(b.artW * .72 * M.sx); L.fillStyle = 'rgba(30,20,10,.3)'; L.fillRect(Math.round(actor.x - sw / 2), Math.round(gyy), sw, 1); L.fillStyle = 'rgba(30,20,10,.14)'; L.fillRect(Math.round(actor.x - sw / 2 + 2), Math.round(gyy) + 1, Math.max(2, sw - 4), 1); }   // 새 도트는 몸 크기만큼 그림자
    else { L.fillStyle = 'rgba(30,20,10,.22)'; L.fillRect(Math.round(actor.x - 10 * M.sx), Math.round(gyy), Math.round(20 * M.sx), 1); }
  }
  if(!tucked)drawPetM(b,px,oy,flip,M);
  actor.hit=petHitBox(b,px,oy,flip,M);
  if(resting && sp0.bask)heatWaves(L,actor.hit,px,gyy);
  { const mo = sp.morphs[p.morph]; if (mo && (mo.c.shine || /전설/.test(mo.n)) && actor.hit) legendSparkle(L, actor.hit); }   // 터치 판정용: 생물 그림이 있는 자리
  // 물그릇·낙엽 속에 들어가 있으면 앞쪽을 다시 그려서 몸이 잠긴 것처럼
  if (M.under){ const o = M.under, A2 = decoArt(o.k, o.sz, frame), y = decoYo(o, sp), ox = Math.round(o.x - (o.fl ? A2.W - 1 - A2.cx : A2.cx)), oy2 = Math.round(y - A2.by), cut = o.k === 'bowl' ? A2.by - 3 * dScale(o.k, o.sz) : A2.by - 3;
    L.save(); L.beginPath(); L.rect(ox, oy2 + cut, A2.W, A2.H); L.clip(); A2.b.draw(L, ox, oy2, !!o.fl); L.restore(); }
  if(M.under?.k==='bowl')waterLine(L,M.under,sp,actor.hit);
  // 은신처로 걸어 들어가면 은신처 앞면이 몸을 가리고, 입구로는 안에 있는 모습이 살짝 보이긔
  if (!descending && sp0 && sp0.hide && !sp.aq){ const hb = decoBox(sp0.hide, sp);
    if (actor.x > hb.x0 + 3 && actor.x < hb.x1 - 3){
      decoDraw(L, sp0.hide, decoYo(sp0.hide, sp), frame);
      const dr = doorAt(sp0.hide, sp);
      L.save(); L.beginPath(); L.rect(dr.x, dr.y, dr.w, dr.h); L.clip(); L.fillStyle = 'rgba(10,8,6,.55)'; L.fillRect(dr.x, dr.y, dr.w, dr.h); drawPetM(b, px, oy, flip, M, atSpot ? .75 : 1); L.restore();
      if(tucked) {
        actor.hit={x0:dr.x,x1:dr.x+dr.w,y0:dr.y,y1:dr.y+dr.h};
        wetShelter(L,dr,hb);
      }
      if (!tucked && aw && atSpot && frame % 90 < 40){ // 입구로 빼꼼
        const hh = headOf(b), hx = flip ? px - 42 + (83 - hh.x) : px - 42 + hh.x; L.save(); L.beginPath(); L.rect(dr.x - 1, dr.y, dr.w + 2, dr.h); L.clip(); L.fillStyle = '#FFFFFF'; L.fillRect(Math.round((dr.x + dr.w / 2) + (flip ? -2 : 1)), Math.round(dr.y + dr.h * .45), 1, 1); L.fillRect(Math.round((dr.x + dr.w / 2) + (flip ? -4 : 3)), Math.round(dr.y + dr.h * .45), 1, 1); L.restore(); }
    }
  }
  // 이펙트 (머리 위치 기준)
  if (M.fx.length && !M.rot){ const h = headOf(b), d = flip ? -1 : 1, X = bx => flip ? px - 42 + (83 - bx) : px - 42 + bx;
    const H = {mx:Math.round(X(h.x) + (flip ? -1 : 1)), my:Math.round(oy + h.y), ex:Math.round(X(h.ex)), ey:Math.round(oy + h.ey), top:Math.round(oy + h.top), cx:Math.round(px), foot:Math.round(oy + (M.top ? 38 : 46)), d};
    M.fx.forEach(fn => fn(L, H)); }
  else if (M.fx.length && actor.act && actor.act.id === 'playdead'){ const H = {mx:px, my:gyy, ex:px, ey:gyy, top:gyy - 12, cx:Math.round(px), foot:Math.round(gyy), d:flip ? -1 : 1}; M.fx.forEach(fn => fn(L, H)); }
  if (atSpot && sp0.hide && !sp.aq && !aw && frame % 40 < 30){ L.fillStyle = '#F4EEDC'; const bx = decoBox(sp0.hide, sp); const zx = sp0.x + 4, zy = bx.y0 - 4 - (Math.floor(frame / 10) % 3) * 2; [[0, 0], [1, 0], [2, 0], [1, 1], [0, 2], [1, 2], [2, 2]].forEach(([a, c]) => L.fillRect(zx + a, zy + c, 1, 1)); }
  // 반응 이펙트
  const hx = actor.x + (flip ? -8 : 8), hy = oy + 18;
  if (heartT > 0 && frame % 4 < 3) heart(hx, hy - (14 - heartT), '#FF6B8A');
  if (angryT > 0){ L.fillStyle = '#FF3B4A'; L.fillRect(hx, hy - 6, 1, 4); L.fillRect(hx + 2, hy - 7, 1, 4); L.fillRect(hx + 1, hy - 1, 1, 1); }
  if (!aw && pose === 'sleep' && frame % 24 < 18 && !(atSpot && sp0.hide)){ L.fillStyle = '#F4EEDC'; const z = Math.floor(frame / 8) % 3; [[0, 0], [1, 0], [2, 0], [1, 1], [0, 2], [1, 2], [2, 2]].forEach(([a, c]) => L.fillRect(hx + 2 + z * 3 + a, hy - 8 - z * 3 + c, 1, 1)); }
  // 지금 하는 행동 이름 (화면 아래)
  if (actor.act && ACTS[actor.act.id] && !['blink', 'breathe'].includes(actor.act.id)){ const nm = ACTS[actor.act.id].n; if ($('pDo') && $('pDo').textContent !== nm) $('pDo').textContent = nm; }
  else if ($('pDo') && frame % 8 === 0) $('pDo').textContent = walking ? '어슬렁' : !aw ? '쿨쿨' : atSpot && sp0.hide ? '은신처 안' : atSpot && sp0.y != null ? '올라앉음' : '';
}

function drawEnclosureFrame(g, enc){
  if (!enc) return;
  const type = ENC[enc.type];
  g.save();
  if (type.vert){
    const h=96+enclosureExtra(enc);
    const W=encW(enc);g.strokeStyle='#42594e';g.lineWidth=2;g.strokeRect(1,1,W-2,h-2);
    g.fillStyle='#62766d';g.fillRect(0,0,W,3);g.fillRect(0,h-3,W,3);g.fillRect(W-6,h>>1,3,8);
    for(let x=5;x<W-4;x+=4)g.fillRect(x,3,2,1);
  } else if (type.rack){
    const W = encW(enc); g.fillStyle = '#534F56'; g.fillRect(0,0,W,5); g.fillRect(0,g.canvas.height-5,W,5);
    g.fillStyle = '#B0A6A5'; g.fillRect(49,g.canvas.height-4,30,2);
  } else {
    g.strokeStyle = '#384A43'; g.lineWidth = type.cap >= 3 ? 4 : 2;
    const W = encW(enc); g.strokeRect(2,2,W-4,92+enclosureExtra(enc));
    if (type.fam === 'cage'){
      g.fillStyle = 'rgba(32,42,41,.28)';
      for (let x = 9; x < W - 1; x += 10) g.fillRect(x,3,1,89);
    }
  }
  g.restore();
}
var displayedEvent=null;
const portraitMoments=new WeakMap();
function drawScene(){
  const p = curPet(), enc0=encOf(p), extraH=enclosureExtra(enc0);
  SW = encW(enc0); syncEncW(enc0);
  fitEnclosure(L.canvas,enc0); actor.extraH = extraH; applyZoom(extraH, !!p);
  if (!p){ L.fillStyle = '#C9DDB4'; L.fillRect(0, 0, SW, 96); L.fillStyle = '#1D2B1A'; for (let i = 0; i < 6; i++) L.fillRect(40 + i * 8, 46, 4, 4); return; }
  if (actor.pid !== p.id) resetActor();
  const sp = SPI[p.sp];
  L.save();L.drawImage(bg2(sp.hab,enc0?.sub,enc0?.bgw,extraH,SW),0,0);paintEquipment(L,enc0);L.translate(0,extraH);
  drawDecor(L, p, sp, false);
  const gy = GROUND[sp.hab];
  const aw = awake(sp) && p.fastK !== 'brum';
  // 똥
  for (let i = 0; i < p.poop; i++){ const x = 30 + ((i * 37) % (SW - 68)), y = (sp.aq ? 88 : gy + 2) + (i % 2); L.fillStyle = '#4A3020'; L.fillRect(x, y, 2, 1); L.fillRect(x + 1, y - 1, 1, 1); }
  if (sp.aq && p.clean < 50){ L.fillStyle = `rgba(90,110,40,${(50 - p.clean) / 50 * .35})`; L.fillRect(0, 0, SW, 96); }
  // 먹이
  foodItems.forEach(fi => {
    if (fi.k === 'bug'){ fi.x += fi.vx; if (fi.x < 12 || fi.x > SW - 12) fi.vx *= -1; L.fillStyle = fi.col; L.fillRect(Math.round(fi.x), Math.round(fi.y) - 1, 3, 2); L.fillStyle = '#1A1410'; L.fillRect(Math.round(fi.x) + (fi.vx > 0 ? 3 : -1), Math.round(fi.y) - 2, 1, 1); }
    else if (fi.k === 'worm'){ fi.y = Math.min(fi.y + .6, sp.aq ? 86 : gy); L.fillStyle = fi.col; L.fillRect(Math.round(fi.x), Math.round(fi.y), 4, 1); L.fillRect(Math.round(fi.x) + 1, Math.round(fi.y) + 1, 2, 1); }
    else { L.fillStyle = '#E8E4DC'; L.fillRect(fi.x - 5, fi.y - 2, 10, 3); L.fillStyle = fi.col; L.fillRect(fi.x - 4, fi.y - 3, 8, 2); L.fillStyle = '#1A1410'; L.fillRect(fi.x - 5, fi.y + 1, 10, 1); }
    fi.t--;
  });
  foodItems = foodItems.filter(fi => fi.t > 0);
  // 포즈
  let pose = aw && p.fastK !== 'brum' ? 'idle' : 'sleep';
  if (p.shed > 0 || p.stuck) pose = 'shed';
  if (p.molt && p.molt.ph === 'molt') pose = 'molt';
  if (curlT > 0) pose = 'curl';
  const extra = {noTail:!p.tail, glow:uvOn && (sp.id === 'scorp' || sp.morphs[p.morph].c.gfp), cheek:cheekT > 0, hiss:hissT > 0, beard:angryT > 0 && sp.id === 'beardie'};
  // 군체
  if (sp.colony){
    const n = Math.min(16, Math.max(3, Math.round(Math.sqrt(p.colony) * 1.6)));
    for (let i = 0; i < n; i++){
      const a = swarm[i];
      const rolled = rollT > 0 && sp.handle === 'roll';
      if (!rolled && aw){
        const sp2 = runT > 0 ? 1.4 : .35;
        const dx = a.tx - a.x, dy = a.ty - a.y, d = Math.hypot(dx, dy);
        if (d < 1){ a.tx = 14 + rnd() * (SW - 28); a.ty = 68 + rnd() * 22; } else { a.x += dx / d * sp2; a.y += dy / d * sp2 * .6; }
        if (frame % 2 === 0) a.f++;
      }
      const b = petSprite(p, aw ? a.f : 0, aw ? 'idle' : 'sleep', {rolled,artAction:aw && !rolled ? 'walk' : 'idle'});
      b.draw(L, a.x - 8, a.y - 6, a.tx < a.x);
    }
  } else { drawMates(p, sp, aw, gy); if (!isMissing(p)) actorScene(p, sp, pose, extra, aw, gy); else actor.hit=null; }
  // 분무
  if (mistT > 0){ L.fillStyle = 'rgba(220,240,255,.9)'; for (let i = 0; i < 24; i++) L.fillRect(Math.floor(hash(i, frame) * SW), Math.floor(hash(i + 5, frame) * (80+extraH))-extraH, 1, 2); }
  if (p.hum > 75 && !sp.aq){ L.fillStyle = 'rgba(230,245,255,.55)'; for (let i = 0; i < 18; i++) L.fillRect(Math.floor(hash(i, 9) * SW), Math.floor(hash(i, 10) * (70+extraH))-extraH, 1, 1); }
  if (sparkT > 0){ L.fillStyle = '#FFFFFF'; for (let i = 0; i < 8; i++){ const x = Math.floor(hash(i, sparkT) * (SW - 8)) + 4, y = 60 + Math.floor(hash(i + 3, sparkT) * 30); L.fillRect(x, y - 1, 1, 3); L.fillRect(x - 1, y, 3, 1); } }
  drawDecor(L, p, sp, true);
  // 히터
  if (p.lamp > 0){ const a = .07 * p.lamp; L.fillStyle = `rgba(255,170,80,${a})`; for (let r = 30; r > 0; r -= 6) L.fillRect(SW - 10 - r, -extraH, r * 2, r); L.fillStyle = '#FFE8A0'; L.fillRect(SW - 16, -extraH, 12, 2); }
  if (p.lamp < 0){ L.fillStyle = 'rgba(120,180,255,.12)'; L.fillRect(0, -extraH, SW, 96+extraH); }
  // 밤
  if (isNight()){ L.fillStyle = uvOn ? 'rgba(40,10,80,.5)' : 'rgba(18,20,60,.36)'; L.fillRect(0, -extraH, SW, 96+extraH); }
  else if (uvOn){ L.fillStyle = 'rgba(80,20,140,.35)'; L.fillRect(0, -extraH, SW, 96+extraH); }
  // 형광체는 어둠 위에 다시 그리기
  if (uvOn && extra.glow && !sp.colony){ const b = petSprite(p, Math.floor(frame / 12) % 4, pose, extra); const oy = (sp.aq ? 66 : gy) - 46; b.draw(L, actor.x - 42, oy, actor.dir < 0, .85); }
  L.restore();
  drawEnclosureFrame(L, enc0);
  // 상태 아이콘
  if (p.sick){ L.fillStyle = '#FF3B4A'; L.fillRect(4, 4, 7, 2); L.fillRect(6, 2, 3, 6); }
  if (p.molt && p.molt.ph !== 'done'){ L.fillStyle = '#FFE070'; L.fillRect(SW - 10, 86, 6, 6); L.fillStyle = '#1A1410'; L.fillRect(SW - 8, 87, 2, 3); L.fillRect(SW - 8, 91, 2, 1); }
  displayedEvent=p.ev ? {pet:p,event:p.ev} : null;
  if(p.ev && ['yawn','lick'].includes(p.ev.k) && !portraitMoments.has(p.ev))portraitMoments.set(p.ev,{frame,image:lcdShot()});
}
