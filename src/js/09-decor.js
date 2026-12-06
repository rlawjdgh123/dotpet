/* ================= 꾸미기 소품 ================= */
function R(g, x, y, w, h, c){ g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); }
function E(g, cx, cy, rx, ry, c){ g.fillStyle = c; for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++){ const dx = (x + .5 - cx) / rx, dy = (y + .5 - cy) / ry; if (dx * dx + dy * dy <= 1) g.fillRect(x, y, 1, 1); } }
/* ================= 비바리움 소품 2.0 =================
   소품을 크기별로 1픽셀 단위로 새로 그리고(늘려서 뭉개지지 않게), 생물과 같은 명암·외곽선을 입히긔.
   tag: 1 몸통(명암) · 2 보조색(명암) · 6 입구(어두움, 명암X) · 9 디테일(외곽선X) */
Buf.prototype.del = function(x, y){ x = Math.floor(x); y = Math.floor(y); if (x < 0 || y < 0 || x >= this.w || y >= this.h) return; const i = y * this.w + x; this.c[i] = null; this.t[i] = 0; this._cv = null; };
Buf.prototype.cut = function(y0){ for (let y = Math.max(0, Math.floor(y0)); y < this.h; y++) for (let x = 0; x < this.w; x++) this.del(x, y); };
Buf.prototype.paint = function(fn){ this.each((x, y, i, t) => { const c = fn(x, y, this.c[i], t); if (c) this.c[i] = c; }); this._cv = null; };
// 나뭇결·돌결 같은 질감
function grain(b, seed, amt = .12, tags = [1, 2]){ b.paint((x, y, c, t) => tags.includes(t) ? shade(c, (hash(x, y, seed) - .5) * amt * 2) : null); }
const DSZ = {S:1, M:1.3, L:1.7}, DSZN = {S:'소', M:'중', L:'대'}, DPR = {S:.8, M:1, L:1.4};
// art(b, cx, by, k, f): cx=가운데, by=바닥선(벽걸이는 매다는 점, 천장 소품은 위쪽 시작점)
const DECOR = {
  /* ---------- 은신처 ---------- */
  cork:{n:'코르크 은신처', price:30, w:10, h:8, perch:1, art(b, cx, by, k){
    const R = 10 * k, H = 8 * k;
    b.ell(cx, by, R, H, '#7A4E2C', 1);
    b.paint((x, y, c) => { const r = Math.floor((x + Math.sin(y * .7) * 1.2) / Math.max(2, 2.4 * k)); return r % 3 === 0 ? '#5A361C' : r % 3 === 1 && hash(x, y, 3) < .5 ? '#94643A' : null; });
    b.ell(cx + 1, by, R * .6, H * .86, '#2A1A0E', 6); b.ell(cx + 1, by + 1, R * .48, H * .72, '#140C06', 6);
    for (let i = 0; i < 3 + k * 2; i++){ const a = -2.4 + i * .5, x = cx + Math.cos(a) * R * .85, y = by + Math.sin(a) * H * .9; b.ell(x, y, 1.2 * k, .9 * k, i % 2 ? '#5E9A3A' : '#4E8A30', 2); }
    b.cut(by + 1);
  }},
  log:{n:'반 통나무', price:35, w:12, h:7, perch:1, art(b, cx, by, k){
    const L = 12 * k, H = 7 * k;
    for (let y = 0; y < H; y++){ const yy = by - y; b.line(cx - L, yy, cx + L - 3 * k, yy, '#6A4428', 1); }
    b.ell(cx - L + 1, by - H / 2, 2 * k, H / 2, '#5A3A20', 1);
    b.paint((x, y, c, t) => t === 1 && (Math.floor((by - y) / Math.max(2, 1.6 * k)) % 2 === 0) && hash(Math.floor(x / 3), y, 9) < .7 ? '#7E5432' : null);
    for (let i = 0; i < 4; i++) b.ell(cx - L * .6 + i * L * .4, by - H * .55, 1.2 * k, .5 * k, '#4A2E18', 1);
    b.ell(cx + L - 3 * k, by - H / 2, 3.4 * k, H / 2 + .4, '#C8A070', 2);
    b.ell(cx + L - 3 * k, by - H / 2, 2.8 * k, H / 2 - k * .4, '#B08A5A', 2);
    b.ell(cx + L - 3 * k, by - H / 2 + .5, 2.4 * k, H / 2 - k * .8, '#1A1008', 6);
    b.cut(by + 1);
  }},
  skull:{n:'해골 은신처', price:70, w:9, h:10, perch:1, art(b, cx, by, k){
    const R = 9 * k, H = 10 * k;
    b.ell(cx, by - H * .55, R, H * .55, '#E4DCC8', 1);
    b.rect(Math.round(cx - R * .62), Math.round(by - H * .3), Math.round(R * 1.24), Math.round(H * .3), '#DCD2BC', 1);
    [-1, 1].forEach(s => { b.ell(cx + s * R * .4, by - H * .55, R * .24, H * .17, '#2A2018', 5); b.ell(cx + s * R * .4, by - H * .55 + 1, R * .14, H * .1, '#0E0A06', 5); });
    b.ell(cx, by - H * .33, .9 * k, 1.1 * k, '#2A2018', 5);
    for (let i = -3; i <= 3; i++) b.rect(Math.round(cx + i * R * .16), Math.round(by - H * .2), Math.max(1, Math.round(k * .8)), Math.max(2, Math.round(1.4 * k)), i % 2 ? '#F2EEE0' : '#C8C0A8', 2);
    b.ell(cx, by, R * .52, H * .32, '#140E0A', 6);
    b.line(cx - R * .5, by - H * .95, cx - R * .3, by - H * .75, '#A8A08C', 9); b.line(cx - R * .3, by - H * .75, cx - R * .35, by - H * .6, '#A8A08C', 9);
    b.cut(by + 1);
  }},
  wethide:{n:'습식 은신처', price:45, w:9, h:10, art(b, cx, by, k, f){
    const R = 9 * k, H = 8 * k;
    b.ell(cx, by, R, H, '#4E7A5A', 1); b.paint((x, y, c, t) => t === 1 && y < by - H * .5 && hash(x, y, 4) < .25 ? '#5E8E68' : null);
    b.ell(cx, by - H + 1, R * .7, 2 * k, '#2E4A36', 2); b.ell(cx, by - H + 1, R * .58, 1.3 * k, '#5AA8D8', 9); b.set(cx - R * .3, by - H + 1, '#E8F6FF', 9); b.set(cx + (f % 16) / 16 * R * .6 - R * .3, by - H + 1, '#A8D8F2', 9);
    b.ell(cx, by, R * .58, H * .8, '#1A2418', 6);
    [[-.7, -.5], [.75, -.35], [-.5, -.15]].forEach(([a, c]) => { b.set(cx + a * R, by + c * H, '#BFE6FF', 9); b.set(cx + a * R, by + c * H + 1, '#8AC8F0', 9); });
    b.cut(by + 1);
  }},
  house:{n:'나무 집', price:30, w:10, h:13, art(b, cx, by, k){
    const W = 9 * k, H = 8 * k, RH = 5 * k;
    b.rect(Math.round(cx - W), Math.round(by - H), Math.round(W * 2), Math.round(H), '#D8945E', 1);
    for (let y = by - H + 2; y < by; y += Math.max(2, Math.round(1.8 * k))) b.line(cx - W, y, cx + W - 1, y, '#B87244', 1);
    for (let i = 0; i <= RH; i++){ const w = W + 2 - i * (W + 2) / RH; b.line(cx - w, by - H - i, cx + w, by - H - i, i % 2 ? '#A8483A' : '#C25A44', 2); }
    b.rect(Math.round(cx + W * .45), Math.round(by - H - RH * .9), Math.max(2, Math.round(1.6 * k)), Math.round(RH * .7), '#8A3A2A', 2);
    b.ell(cx - W * .15, by, W * .5, H * .86, '#2A160C', 6);
    b.rect(Math.round(cx + W * .4), Math.round(by - H * .72), Math.max(2, Math.round(2.6 * k)), Math.max(2, Math.round(2.6 * k)), '#3A2A1E', 5); b.set(cx + W * .4 + 1.3 * k, by - H * .72, '#C8A070', 5);
    b.cut(by + 1);
  }},
  rockcave:{n:'슬레이트 동굴', price:50, w:11, h:9, perch:1, art(b, cx, by, k){
    const W = 11 * k, H = 9 * k;
    b.ell(cx - W * .25, by - H * .18, W * .55, H * .22, '#6E6A64', 1); b.ell(cx + W * .45, by - H * .2, W * .45, H * .22, '#7A746C', 1);
    b.ell(cx + W * .05, by - H * .82, W * .95, H * .24, '#8A847A', 2); b.ell(cx - W * .1, by - H * 1.02, W * .6, H * .14, '#9A948A', 2);
    b.rect(Math.round(cx - W * .36), Math.round(by - H * .6), Math.round(W * .8), Math.round(H * .6), '#120E0A', 6);
    b.ell(cx + W * .05, by - H * .82, W * .95, H * .24, '#8A847A', 2);
    b.paint((x, y, c, t) => (t === 1 || t === 2) && hash(x, y, 12) < .08 ? '#C2C8A0' : null);
    b.cut(by + 1);
  }},
  coco:{n:'코코넛 은신처', price:25, w:8, h:7, art(b, cx, by, k){
    const R = 8 * k, H = 7 * k;
    b.ell(cx, by, R, H, '#5A3A22', 1);
    b.paint((x, y, c, t) => t === 1 && hash(x, Math.floor(y / 2), 5) < .3 ? '#8A6A44' : t === 1 && hash(x, y, 6) < .2 ? '#3E2614' : null);
    b.ell(cx + R * .15, by, R * .64, H * .86, '#F2EEDC', 2); b.ell(cx + R * .15, by, R * .54, H * .74, '#120C08', 6);
    b.cut(by + 1);
  }},
  tunnel:{n:'나무 터널', price:30, w:12, h:7, art(b, cx, by, k){
    const W = 12 * k, H = 7 * k;
    b.ell(cx, by, W, H, '#C89A5A', 1); for (let x = -W; x <= W; x += Math.max(3, 2.6 * k)) b.line(cx + x, by - H, cx + x, by, '#A8783E', 1);
    b.ell(cx, by, W * .62, H * .7, '#2A1A0E', 6); b.cut(by + 1);
  }},
  /* ---------- 지형·돌·나무 ---------- */
  rock:{n:'바스킹 돌무더기', price:20, w:8, h:12, perch:1, art(b, cx, by, k){
    b.ell(cx - 2 * k, by - 3 * k, 7 * k, 3.4 * k, '#77777F', 1); b.ell(cx + 4 * k, by - 2.5 * k, 4.5 * k, 2.6 * k, '#6A6A72', 1);
    b.ell(cx + 1 * k, by - 7 * k, 5.6 * k, 2.8 * k, '#8A8A92', 2); b.ell(cx, by - 10.4 * k, 3.4 * k, 2 * k, '#9A9AA2', 1);
    grain(b, 21, .1); b.paint((x, y, c, t) => hash(x, y, 22) < .05 ? '#B8C47A' : null);
    b.line(cx - 4 * k, by - 3 * k, cx - 2 * k, by - 1, '#55555C', 9); b.cut(by + 1);
  }},
  slate:{n:'슬레이트 판', price:25, w:12, h:4, perch:1, art(b, cx, by, k){
    b.ell(cx, by - 1.5 * k, 12 * k, 2.2 * k, '#5E5A56', 1); b.ell(cx - k, by - 3 * k, 10 * k, 1.6 * k, '#7A746E', 2); grain(b, 31, .08);
    for (let i = 0; i < 3; i++) b.set(cx - 6 * k + i * 5 * k, by - 3 * k, '#9A948C', 9); b.cut(by + 1);
  }},
  drift:{n:'유목', price:40, w:15, h:14, perch:1, art(b, cx, by, k){
    const C = '#A88A6A';
    b.line(cx - 15 * k, by - 1, cx + 2 * k, by - 6 * k, C, 1, 3 * k); b.line(cx - 2 * k, by - 5 * k, cx + 6 * k, by - 14 * k, C, 1, 2.4 * k); b.line(cx + 1 * k, by - 6 * k, cx + 14 * k, by - 8 * k, C, 1, 2 * k); b.line(cx - 8 * k, by - 3 * k, cx - 11 * k, by - 9 * k, C, 1, 1.6 * k);
    b.paint((x, y, c, t) => t === 1 && (x + y * 2) % 5 === 0 ? '#C8AA88' : t === 1 && hash(x, y, 7) < .12 ? '#8A6E52' : null);
    b.ell(cx - 3 * k, by - 4 * k, .9 * k, .7 * k, '#6A5040', 9);
  }},
  litter:{n:'낙엽 더미', price:15, w:12, h:4, dig:1, art(b, cx, by, k){
    const cols = ['#8A4A1E', '#C88A3A', '#6A3A1A', '#B8682E', '#A87A3A'];
    for (let i = 0; i < 26 * k; i++){ const x = cx + (hash(i, 1, 40) - .5) * 24 * k, y = by - hash(i, 2, 40) * hash(i, 3, 40) * 5 * k; b.ell(x, y, 1.6 * k, .8 * k, cols[i % 5], 1); b.set(x, y, shade(cols[i % 5], -.3), 1); }
    b.cut(by + 1);
  }},
  moss:{n:'이끼 언덕', price:20, w:9, h:5, art(b, cx, by, k){
    b.ell(cx, by, 9 * k, 4.4 * k, '#3E7A30', 1); b.ell(cx - k, by - .5, 7 * k, 3.6 * k, '#4E9A3A', 1);
    b.paint((x, y, c, t) => hash(x, y, 50) < .35 ? (hash(x, y, 51) < .5 ? '#6EB850' : '#356A2A') : null);
    for (let i = 0; i < 5 * k; i++){ const x = cx + (hash(i, 9, 52) - .5) * 14 * k; b.set(x, by - 3.6 * k - 1, '#9AD870', 2); }
    b.cut(by + 1);
  }},
  /* ---------- 식물 ---------- */
  monstera:{n:'몬스테라', price:60, w:10, h:20, art(b, cx, by, k){
    const lf = [[-6, -16, 6, 4.2, -.4], [6, -13, 5.4, 3.8, .3], [-7, -8, 5, 3.2, -.2], [4, -6, 4.2, 2.8, .2]];
    lf.forEach(([a, h]) => b.line(cx, by, cx + a * k * .7, by + h * k, '#3E6A30', 2, Math.max(1, k * .8)));
    lf.forEach(([a, h, rx, ry]) => { const x = cx + a * k, y = by + h * k; b.ell(x, y, rx * k, ry * k, '#2E7A3A', 1);
      for (let s = -2; s <= 2; s++) if (s) for (let j = 0; j < rx * k * .55; j++) b.del(x + Math.sign(a || 1) * (rx * k - j), y + s * ry * k * .3 - (j * .1));
      b.line(x - rx * k * .9, y, x + rx * k * .9, y, '#1E5A2A', 9); b.ell(x - rx * k * .35, y - ry * k * .4, rx * k * .3, ry * k * .2, '#58B060', 9); });
  }},
  fern:{n:'고사리', price:30, w:10, h:14, art(b, cx, by, k){
    [[-9, -9], [-4, -13], [2, -14], [7, -11], [10, -6], [-10, -4]].forEach(([a, c], j) => { for (let i = 0; i <= 14; i++){ const u = i / 14, x = cx + a * k * u, y = by + c * k * u + u * u * 4 * k; b.set(x, y, '#3E7A30', 1); if (i % 2 && i > 2){ const l = (1 - u) * 2.4 * k + .5; b.line(x, y, x - l, y - l * .6, j % 2 ? '#6EB850' : '#5E9A40', 2); b.line(x, y, x + l, y - l * .4, '#5E9A40', 2); } } });
  }},
  cactus:{n:'선인장', price:35, w:7, h:18, art(b, cx, by, k){
    const W = 2.6 * k, H = 15 * k;
    b.rect(Math.round(cx - W), Math.round(by - H), Math.round(W * 2), Math.round(H), '#4E9A4A', 1); b.ell(cx, by - H, W, W * .8, '#4E9A4A', 1);
    b.rect(Math.round(cx - W - 4 * k), Math.round(by - H * .6), Math.round(4 * k), Math.round(2 * k), '#4E9A4A', 1); b.rect(Math.round(cx - W - 4 * k), Math.round(by - H * .85), Math.round(2 * k), Math.round(H * .27), '#4E9A4A', 1);
    b.rect(Math.round(cx + W), Math.round(by - H * .45), Math.round(4 * k), Math.round(2 * k), '#4E9A4A', 1); b.rect(Math.round(cx + W + 2 * k), Math.round(by - H * .68), Math.round(2 * k), Math.round(H * .25), '#4E9A4A', 1);
    b.paint((x, y, c, t) => t === 1 && (x - cx + 20) % 2 === 0 ? '#5EAE52' : null);
    b.paint((x, y, c, t) => t === 1 && hash(x, y, 60) < .07 ? '#F2F0D0' : null);
    b.ell(cx, by - H - W * .6, 1.6 * k, 1.2 * k, '#F06AA0', 2); b.set(cx, by - H - W * .6 - 1, '#FFD0E0', 9);
  }},
  succ:{n:'다육이 로제트', price:28, w:7, h:7, art(b, cx, by, k){
    for (let r = 3; r >= 0; r--){ const n = 5 + r; for (let i = 0; i < n; i++){ const a = Math.PI + i / (n - 1) * Math.PI, d = (2 + r * 1.6) * k; b.ell(cx + Math.cos(a) * d, by - 1 + Math.sin(a) * d * .7, 1.6 * k, 1.1 * k, r > 1 ? '#7AA89A' : '#9AC8B0', 1); b.set(cx + Math.cos(a) * (d + 1.2 * k), by - 1 + Math.sin(a) * d * .7, '#D87A8A', 9); } }
    b.ell(cx, by - 2, 1.4 * k, 1 * k, '#B8E0C8', 2); b.cut(by + 1);
  }},
  mush:{n:'버섯 무리', price:25, w:7, h:9, art(b, cx, by, k){
    [[-4, 7, 4], [2, 5, 3], [6, 3, 2]].forEach(([a, h, r]) => { b.rect(Math.round(cx + a * k), Math.round(by - h * k), Math.max(1, Math.round(k)), Math.round(h * k), '#F2EEE0', 2); b.ell(cx + a * k + .5, by - h * k, r * k, r * k * .62, '#D8402A', 1); b.line(cx + a * k - r * k + 1, by - h * k + r * k * .4, cx + a * k + r * k, by - h * k + r * k * .4, '#F2D8C8', 9); b.set(cx + a * k - r * k * .3, by - h * k - r * k * .3, '#FFFFFF', 9); b.set(cx + a * k + r * k * .4, by - h * k - r * k * .1, '#FFFFFF', 9); });
  }},
  flower:{n:'꽃 화단', price:30, w:8, h:11, art(b, cx, by, k){
    [[-5, 7, '#F28AB8'], [0, 10, '#FFD24A'], [5, 6, '#B88AF2'], [-2, 4, '#FF8A6A'], [3, 3, '#FFFFFF']].forEach(([a, h, c]) => { b.line(cx + a * k, by, cx + a * k, by - h * k, '#4E9A3A', 2); for (let i = 0; i < 5; i++){ const ang = i / 5 * Math.PI * 2; b.ell(cx + a * k + Math.cos(ang) * 1.3 * k, by - h * k + Math.sin(ang) * 1.3 * k, .9 * k, .9 * k, c, 1); } b.set(cx + a * k, by - h * k, '#F2C84A', 9); });
    b.ell(cx - 3 * k, by - 2 * k, 2 * k, 1 * k, '#6EB850', 2);
  }},
  /* ---------- 장식·용품 ---------- */
  bowl:{n:'물그릇', price:20, w:8, h:4, anim:3, art(b, cx, by, k, f){
    b.ell(cx, by - 2 * k, 8 * k, 2.8 * k, '#B8B0A0', 1); b.rect(Math.round(cx - 7 * k), Math.round(by - 2 * k), Math.round(14 * k), Math.round(2 * k), '#9A9284', 1);
    b.ell(cx, by - 2.4 * k, 6.4 * k, 1.8 * k, '#4A98C8', 9); b.ell(cx - k, by - 2.8 * k, 4 * k, 1 * k, '#6AB8E0', 9);
    const r = (f % 8) / 8; b.set(cx + (r - .5) * 8 * k, by - 2.6 * k, '#E8F6FF', 9); b.set(cx - 3 * k, by - 3 * k, '#E8F6FF', 9); b.cut(by + 1);
  }},
  shell:{n:'소라 껍데기', price:30, w:7, h:6, art(b, cx, by, k){
    b.ell(cx, by - 4 * k, 6 * k, 4 * k, '#E8B898', 1); for (let i = 0; i < 24; i++){ const a = i * .5, r = (4.5 - i * .17) * k; b.set(cx - 1 + Math.cos(a) * r, by - 4.5 * k + Math.sin(a) * r * .7, '#C88A6A', 1); }
    b.ell(cx + 5 * k, by - 2 * k, 2.4 * k, 1.6 * k, '#F6D2BA', 2); b.ell(cx + 5.4 * k, by - 2 * k, 1.2 * k, .8 * k, '#C86A6A', 6); b.cut(by + 1);
  }},
  sign:{n:'이름 팻말', price:15, w:7, h:14, art(b, cx, by, k){
    b.rect(Math.round(cx), Math.round(by - 9 * k), Math.max(1, Math.round(k)), Math.round(9 * k), '#7A5232', 1);
    b.rect(Math.round(cx - 6 * k), Math.round(by - 14 * k), Math.round(13 * k), Math.round(6 * k), '#C89A5A', 1); for (let y = by - 13 * k; y < by - 8 * k; y += 2) b.line(cx - 6 * k, y, cx + 6 * k, y, '#B8884A', 1);
    for (let i = 0; i < 4; i++) b.rect(Math.round(cx - 4 * k + i * 2.4 * k), Math.round(by - 12 * k), Math.max(1, Math.round(k)), Math.max(1, Math.round(2 * k)), '#5A3A20', 9);
  }},
  /* ---------- 벽에 거는 소품 ---------- */
  branch:{n:'나뭇가지', price:30, wall:1, w:15, h:8, perch:1, art(b, cx, by, k){
    b.line(cx - 15 * k, by + 3 * k, cx + 15 * k, by - 4 * k, '#7A5232', 1, 2.2 * k); b.line(cx - 4 * k, by, cx - 7 * k, by - 6 * k, '#7A5232', 1, 1.4 * k); b.line(cx + 6 * k, by - 2 * k, cx + 9 * k, by - 7 * k, '#7A5232', 1, 1.2 * k);
    b.paint((x, y, c, t) => t === 1 && (x * 2 + y) % 6 === 0 ? '#9A7048' : null);
    [[-7, -6], [9, -7], [2, -3]].forEach(([a, c]) => { b.ell(cx + a * k + 1, by + c * k - 1, 1.6 * k, .9 * k, '#6EB850', 2); });
  }},
  ledge:{n:'코르크 선반', price:35, wall:1, w:11, h:6, perch:1, art(b, cx, by, k){
    b.ell(cx, by - 2 * k, 11 * k, 3 * k, '#8A5A34', 1); b.cut(by); b.paint((x, y, c, t) => t === 1 && (Math.floor(x / 2) + y) % 3 === 0 ? '#6A4428' : null);
    b.line(cx - 10 * k, by - 1, cx + 10 * k, by - 1, '#B07A48', 1); b.ell(cx - 8 * k, by - 4 * k, 1.6 * k, 1.2 * k, '#5E8A36', 2);
  }},
  hammock:{n:'해먹', price:40, wall:1, w:13, h:8, perch:1, art(b, cx, by, k){
    const W = 12 * k; [-1, 1].forEach(s => { b.ell(cx + s * W, by - 5 * k, 1.6 * k, 1.6 * k, '#D8E6EA', 1); b.set(cx + s * W, by - 5 * k, '#9AB0B8', 9); });
    for (let x = -W + 1; x <= W - 1; x++){ const y = by - 5 * k + (1 - (x / W) ** 2) * 5 * k; b.line(cx + x, y - 1, cx + x, y + 1, (Math.floor(x / 2) + Math.floor(y / 2)) % 2 ? '#3A8A7A' : '#4AA898', 1); }
  }},
  brom:{n:'브로멜리아드', price:55, wall:1, w:8, h:10, art(b, cx, by, k){
    [[-8, -3], [-6, -8], [0, -10], [6, -8], [8, -3], [-3, -6], [3, -6]].forEach(([a, c], i) => b.line(cx, by, cx + a * k, by + c * k, i > 4 ? '#C8304A' : '#3E7A30', 1, 1.6 * k));
    b.paint((x, y, c, t) => t === 1 && c === '#3E7A30' && Math.hypot(x - cx, y - by) > 5 * k ? '#C8304A' : null);
    b.ell(cx, by - 1, 2.4 * k, 1.6 * k, '#E8506A', 2); b.rect(Math.round(cx - 3 * k), Math.round(by), Math.round(6 * k), Math.max(2, Math.round(2 * k)), '#5A3A20', 2);
  }},
  /* ---------- 천장에서 늘어지는 소품 ---------- */
  pothos:{n:'스킨답서스 덩굴', price:45, top:1, w:5, h:36, anim:2, art(b, cx, y0, k, f){
    const H = 34 * k; for (let i = 0; i < H; i++){ const x = cx + Math.sin(i / 5 + f * .4) * 2; b.set(x, y0 + i, '#3E7A30', 1); if (i % Math.round(5 * k) === 2){ const s = (i / 5 | 0) % 2 ? -1 : 1; b.ell(x + s * 2.4 * k, y0 + i, 1.8 * k, 1.2 * k, '#5FB050', 2); b.set(x + s * 2.4 * k, y0 + i - 1, '#D8D86A', 9); } }
  }},
  vine:{n:'정글 바인', price:40, top:1, w:30, h:22, perch:1, anim:3, art(b, cx, y0, k, f){
    const pts = []; for (let i = 0; i <= 40; i++){ const u = i / 40; pts.push([cx - 30 * k + u * 60 * k, y0 + 2 + Math.sin(u * Math.PI) * 16 * k + Math.sin(u * 9 + f * .3) * 1.2]); }
    for (let i = 1; i < pts.length; i++) b.line(pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], '#6A5034', 1, 2 * k);
    b.paint((x, y, c, t) => t === 1 && (x + y) % 4 === 0 ? '#8A6A44' : null);
    for (let i = 4; i < pts.length; i += 6) b.ell(pts[i][0] + 1, pts[i][1] + 2 * k, 1.6 * k, 1 * k, i % 12 ? '#5FB050' : '#4E9A3A', 2);
  }},
  lights:{n:'꼬마전구', price:50, top:1, w:22, h:9, anim:6, art(b, cx, y0, k, f){
    for (let i = -22; i <= 22; i++){ const yy = y0 + 1 + Math.round((1 - (i / 22) ** 2) * 5); b.set(cx + i, yy, '#3A3A3A', 9); if (i % 5 === 0){ const cols = ['#FF6A6A', '#FFD24A', '#6AE8FF', '#B88AF2', '#8EE07A']; b.rect(cx + i, yy + 1, 2, 2, cols[(Math.floor((i + 22) / 5) + f) % 5], 9); } }
  }},
  /* ---------- 물속 ---------- */
  weed:{n:'수초 다발', price:25, w:6, h:15, anim:2, art(b, cx, by, k, f){
    for (let s = -2; s <= 2; s++){ const H = (14 - Math.abs(s) * 2) * k; for (let i = 0; i < H; i++) b.set(cx + s * 2 * k + Math.sin(i / 3 + f * .8 + s) * 1, by - i, s % 2 ? '#3E9A4A' : '#5EBA5A', 1); }
  }},
};
// 효과: hide 은신처 · climb 오르기 · perch 올라서기 · bask 바스킹 · plant 식물 · hum 습도 · wet 습식 · shed 탈피 · water 물그릇 · dig 파기 · rest 해먹
const DFX = {
  cork:{hide:1, t:'은신처: 야행성·겁쟁이 안정 · 위에 올라앉기'}, log:{hide:1, t:'은신처: 통나무 속에 쏙 · 위에 올라앉기'}, skull:{hide:1, t:'은신처: 해골 속 아지트 · 위에 올라앉기'},
  wethide:{hide:1, wet:1, hum:1, shed:1, t:'습식 은신처: 탈피 도움 · 습도↑'}, house:{hide:1, t:'은신처: 소동물 집'}, rockcave:{hide:1, bask:1, t:'돌 동굴: 숨기 + 위에서 일광욕'},
  coco:{hide:1, t:'은신처: 작은 친구 아지트'}, tunnel:{hide:1, t:'터널: 소동물이 들락날락'},
  rock:{bask:1, t:'바스킹 돌: 낮 활동 파충류 일광욕'}, slate:{bask:1, t:'슬레이트: 납작 엎드려 일광욕 · 발톱 정리'}, drift:{climb:1, t:'오르기: 나무 타는 친구·활발함↑'},
  litter:{dig:1, hum:1, t:'낙엽: 파고들기·사냥 놀이 · 습도↑'}, moss:{hum:1, shed:1, plant:1, t:'이끼: 습도 유지·탈피 도움'},
  monstera:{climb:1, hum:1, plant:1, t:'잎 그늘: 습도·은폐'}, fern:{plant:1, hum:1, t:'식물: 습도·은폐'}, cactus:{plant:1, t:'식물(사막)'}, succ:{plant:1, t:'식물(사막)'},
  mush:{clean:1, t:'분해: 청결이 조금 오래가긔'}, flower:{plant:1, t:'식물'}, bowl:{water:1, t:'물그릇: 물 마시기·몸 담그기'},
  shell:{t:'장식: 기분 +1'}, sign:{t:'장식: 기분 +1'}, lights:{t:'장식: 기분 +1'},
  branch:{climb:1, t:'오르기: 벽에 걸 수 있긔'}, ledge:{climb:1, perch:1, t:'선반: 나무 타는 친구 쉼터'}, hammock:{climb:1, rest:1, t:'해먹: 늘어져서 낮잠'}, brom:{plant:1, hum:1, t:'벽 식물: 습도·은폐'},
  pothos:{climb:1, plant:1, t:'덩굴: 나무 타는 친구↑'}, vine:{climb:1, t:'바인: 천장을 가로지르는 구름다리'}, weed:{water:1, plant:1, t:'수초: 물속 친구↑·수질 유지'},
};
const HSZ = {S:1.5, M:1.95, L:2.5}, HSZN = DSZN;
function dScale(k, sz){ return DFX[k] && DFX[k].hide ? HSZ[sz || 'M'] * .9 : DSZ[sz || 'M']; }
function dPrice(k, sz){ return Math.round(DECOR[k].price * DPR[sz || 'M']); }
const DART = new Map();
// 소품 한 장 굽기 → {b, cx, by, top(열별 윗면), door}
/* ===== 사육장 소품 도트 v3: 진한 외곽선 + 평면 3톤(왼쪽 위 빛) — 방 가구와 같은 화풍 ===== */
const DOL = '#2A1A12';
const LT = c => shade(c, .24), DK = c => shade(c, -.26);
// 3톤 타원 덩어리 (왼쪽 위에서 빛)
function blob(b, cx, cy, rx, ry, col, tag = 1){
  if (rx < .6 || ry < .6) return; const L = LT(col), D = DK(col);
  for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++){
    const nx = (x + .5 - cx) / rx, ny = (y + .5 - cy) / ry; if (nx * nx + ny * ny > 1) continue;
    const d = -.5 * nx - .9 * ny; b.set(x, y, d > .5 ? L : d < -.32 ? D : col, tag); }
}
// 3톤 상자 (윗줄 밝게, 오른쪽·아랫줄 어둡게)
function box3(b, x, y, w, h, col, tag = 1){ x = Math.round(x); y = Math.round(y); w = Math.max(1, Math.round(w)); h = Math.max(1, Math.round(h)); const L = LT(col), D = DK(col);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) b.set(x + i, y + j, j === 0 ? L : (i === w - 1 || j === h - 1) ? D : col, tag); }
// 굵은 선 (나중에 rim3 패스로 위 밝게·아래 어둡게)
function stick(b, x0, y0, x1, y1, col, th){ b.line(x0, y0, x1, y1, col, 3, Math.max(1, th)); }
function rim3(b){ const add = []; b.each((x, y, i, t) => { if (t !== 3) return; const c = b.c[i]; if (!b.get(x, y - 1)) add.push([x, y, LT(c)]); else if (!b.get(x, y + 1)) add.push([x, y, DK(c)]); }); add.forEach(([x, y, c]) => b.set(x, y, c, 3)); }
function capDome(b, cx, cy, rx, ry, col, tag = 2){ const L = LT(col), D = DK(col);
  for (let y = Math.floor(cy - ry); y <= Math.floor(cy); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++){ const nx = (x + .5 - cx) / rx, ny = (y + .5 - cy) / ry; if (nx * nx + ny * ny > 1) continue; const d = -.5 * nx - .9 * ny; b.set(x, y, y === Math.floor(cy) ? D : d > .5 ? L : col, tag); } }
const DART3 = {
  /* ---------- 은신처 ---------- */
  cork(b, cx, by, k){ const R = 10 * k, H = 8 * k;
    blob(b, cx, by, R, H, '#8A5A34');
    const st = Math.max(2, Math.round(2.6 * k)); b.paint((x, y, c, t) => t === 1 && ((x - Math.round(cx) + 200) % st === 0) && y < by - 1 ? DK(c) : null);
    blob(b, cx - R * .35, by - H * .9, 2.6 * k, 1.3 * k, '#6AA84A', 2); blob(b, cx + R * .4, by - H * .75, 2 * k, 1.1 * k, '#5E9A40', 2);
    b.ell(cx + 1, by, R * .6, H * .86, '#4A3020', 6); b.ell(cx + 1, by + 1, R * .5, H * .74, '#1A0E08', 6); },
  log(b, cx, by, k){ const L = 12 * k, H = 7 * k, x0 = cx - L, x1 = cx + L - 3 * k;
    for (let y = Math.round(by - H); y < by; y++){ const u = (y - (by - H)) / H; const c = u < .22 ? '#946038' : u > .78 ? '#5A3820' : '#7A4E2C'; for (let x = Math.round(x0); x <= x1; x++) b.set(x, y, (y % 3 === 0 && (x + y) % 5 < 2) ? DK(c) : c, 1); }
    blob(b, x0 + 1, by - H / 2, 1.6 * k, H / 2, '#7A4E2C');
    b.ell(cx + L - 3 * k, by - H / 2, 3.4 * k, H / 2 + .4, '#D8B07A', 2); b.ell(cx + L - 3 * k, by - H / 2, 2.8 * k, H / 2 - k * .4, '#B88A5A', 2);
    b.ell(cx + L - 3 * k, by - H / 2 + .5, 2.4 * k, H / 2 - k * .8, '#1A1008', 6); },
  skull(b, cx, by, k){ const W = 9 * k, H = 10 * k;
    blob(b, cx, by - H * .55, W, H * .55, '#EFE6CE'); box3(b, cx - W * .7, by - H * .4, W * 1.4, H * .4, '#E2D8BC');
    blob(b, cx - W * .4, by - H * .62, W * .24, H * .17, '#3A2A22', 2); blob(b, cx + W * .4, by - H * .62, W * .24, H * .17, '#3A2A22', 2);
    b.set(cx - 1, by - H * .45, '#3A2A22', 2); b.set(cx + 1, by - H * .45, '#3A2A22', 2);
    b.line(cx + W * .2, by - H * 1.05, cx + W * .35, by - H * .85, '#B8AC90', 2);
    b.ell(cx, by, W * .52, H * .34, '#140E0A', 6); for (let i = -2; i <= 2; i++) b.set(cx + i * W * .18, by - H * .34, '#FFFBEE', 2); },
  wethide(b, cx, by, k, f){ const R = 9 * k, H = 9 * k;
    blob(b, cx, by, R, H, '#3E8A7A'); blob(b, cx, by - H * .9, R * .62, H * .14, '#62B4A2', 2); b.ell(cx, by - H * .92, R * .4, H * .07, '#2E5A2A', 2);
    for (let i = -2; i <= 2; i++) b.set(cx + i * R * .15, by - H * .96, '#7AC050', 2);
    b.ell(cx, by, R * .58, H * .8, '#16281F', 6); if (f % 4 === 0) b.set(cx - R * .55, by - H * .4, '#C8F0F8', 2); },
  house(b, cx, by, k){ const W = 10 * k, H = 13 * k, wh = H * .58, top = by - wh;
    box3(b, cx - W, top, W * 2, wh, '#C8844E'); for (let y = Math.round(top) + 3; y < by; y += 3) for (let x = Math.round(cx - W); x < cx + W - 1; x++) b.set(x, y, '#A86A3A', 1);
    for (let r = 0; r <= H - wh; r++){ const w = (W + 2 * k) * (r / (H - wh)), y = Math.round(by - H + r); for (let x = Math.round(cx - w); x <= Math.round(cx + w); x++) b.set(x, y, r < 2 ? '#D86A52' : r > H - wh - 2 ? '#7A2A22' : '#B04A3A', 1); }
    box3(b, cx + W * .45, by - H * .98, 2.2 * k, 3 * k, '#8A4A32');
    box3(b, cx + W * .35, top + wh * .25, 3.4 * k, 3 * k, '#F2E6C8'); b.rect(Math.round(cx + W * .35) + 1, Math.round(top + wh * .25) + 1, Math.max(1, Math.round(3.4 * k) - 2), Math.max(1, Math.round(3 * k) - 2), '#8ACDE8', 2);
    b.ell(cx - W * .25, by, W * .45, wh * .82, '#1E120A', 6); },
  rockcave(b, cx, by, k){ const W = 11 * k, H = 9 * k;
    b.rect(Math.round(cx - W * .36), Math.round(by - H * .6), Math.round(W * .8), Math.round(H * .6), '#120E0A', 6);
    blob(b, cx - W * .72, by - H * .3, W * .32, H * .32, '#7E7A74'); blob(b, cx + W * .74, by - H * .3, W * .3, H * .32, '#7E7A74');
    blob(b, cx + W * .05, by - H * .8, W * .98, H * .24, '#8E8A84'); blob(b, cx - W * .12, by - H * 1.02, W * .6, H * .15, '#A29E96');
    b.line(cx + W * .3, by - H * .86, cx + W * .5, by - H * .78, '#6A665E', 2); },
  coco(b, cx, by, k){ const R = 8 * k, H = 7 * k;
    blob(b, cx, by, R, H, '#6A4428'); b.paint((x, y, c, t) => t === 1 && (x * 3 + y * 5) % 9 === 0 ? '#8E623C' : null);
    b.ell(cx + R * .15, by, R * .64, H * .86, '#F4EEDC', 2); b.ell(cx + R * .15, by, R * .54, H * .74, '#120C08', 6); },
  tunnel(b, cx, by, k){ const W = 12 * k, H = 7.6 * k;
    blob(b, cx, by, W, H, '#C89A5A'); b.paint((x, y, c, t) => t === 1 && x % 3 === 0 ? DK(c) : t === 1 && x % 3 === 1 && y % 4 === 0 ? LT(c) : null);
    b.ell(cx, by, W * .62, H * .72, '#2A1A0E', 6); },
  /* ---------- 지형 ---------- */
  rock(b, cx, by, k){ const W = 8 * k, H = 12 * k;
    blob(b, cx - W * .4, by - H * .22, W * .62, H * .26, '#7E7A74'); blob(b, cx + W * .45, by - H * .2, W * .55, H * .22, '#86827A');
    blob(b, cx, by - H * .55, W * .8, H * .36, '#9A958C'); b.line(cx - W * .2, by - H * .5, cx, by - H * .4, '#6A665E', 2); b.line(cx + W * .3, by - H * .25, cx + W * .5, by - H * .12, '#5E5A54', 2); },
  slate(b, cx, by, k){ const W = 12 * k, H = 4 * k;
    blob(b, cx, by - H * .3, W, H * .34, '#6E6A66'); blob(b, cx + W * .12, by - H * .66, W * .86, H * .3, '#7E7A74'); blob(b, cx - W * .06, by - H * .96, W * .6, H * .24, '#8E8A84'); },
  drift(b, cx, by, k){ const W = 15 * k, H = 14 * k, c = '#BFA984';
    stick(b, cx - W, by - 1, cx + W * .25, by - H * .38, c, 3 * k); stick(b, cx + W * .2, by - H * .36, cx + W * .62, by - H * .95, c, 2 * k);
    stick(b, cx - W * .3, by - H * .18, cx - W * .42, by - H * .72, c, 1.6 * k); stick(b, cx + W * .25, by - H * .38, cx + W * .95, by - H * .45, c, 1.4 * k);
    stick(b, cx - W * .8, by - 2, cx - W * .95, by - H * .12, c, 1.2 * k); rim3(b); [[-.4, -.3], [.1, -.5], [.45, -.7]].forEach(([a, d]) => b.set(cx + W * a, by + H * d, '#7A6A50', 2)); },
  litter(b, cx, by, k){ const W = 12 * k, H = 4 * k, cs = ['#B8782E', '#D89A3A', '#8A5A22', '#C8862E', '#A86A2A', '#D4A040'];
    for (let i = 0; i < 11; i++){ const x = cx - W + (i * 2.2 * k) % (2 * W), y = by - 1 - ((i * 7) % 5) / 5 * H * .8, c = cs[i % cs.length]; blob(b, x, y, 2.4 * k, 1.1 * k, c, i % 2 ? 1 : 2); b.line(x - 1.6 * k, y, x + 1.6 * k, y, DK(c), 2); } },
  moss(b, cx, by, k){ const W = 9 * k, H = 5 * k;
    blob(b, cx, by, W, H * 1.05, '#4E8A34'); [[-.55, -.75], [-.1, -.95], [.4, -.8], [.75, -.45]].forEach(([a, d]) => blob(b, cx + W * a, by + H * d, 2 * k, 1.2 * k, '#6EAA4A', 2));
    [[-.3, -1.1], [.2, -1.15], [.6, -.95]].forEach(([a, d]) => { b.set(cx + W * a, by + H * d, '#4E8A34', 2); b.set(cx + W * a, by + H * d - 1, '#D8E070', 2); }); },
  /* ---------- 식물 ---------- */
  monstera(b, cx, by, k){
    const L = [[-7, -12, -1, .5], [6, -16, 1, -.4], [-2, -19, -1, .2], [7, -8, 1, .3], [-6, -5, -1, -.2]];
    L.forEach(([a, d]) => stick(b, cx, by - 1, cx + a * k * .55, by + d * k * .8, '#3E6E2A', 1.1 * k));
    L.forEach(([a, d, s, tilt]) => { const x = cx + a * k, y = by + d * k, rx = 5.6 * k, ry = 3.6 * k;
      for (let yy = Math.floor(y - ry); yy <= Math.ceil(y + ry); yy++) for (let xx = Math.floor(x - rx); xx <= Math.ceil(x + rx); xx++){ const nx = (xx + .5 - x) / rx, ny = (yy + .5 - y - nx * tilt * ry) / ry; if (nx * nx + ny * ny > 1) continue; const dd = -.5 * nx - .9 * ny; b.set(xx, yy, dd > .55 ? '#5EAA4E' : dd < -.35 ? '#2E6A2E' : '#3E8A3A', 1); }
      b.line(x - rx * .9 * s, y + tilt * ry * -.9 * s, x + rx * .9 * s, y + tilt * ry * .9 * s, '#6EBA5A', 2);
      [-.55, -.1, .35].forEach(q => { const sx = x + q * rx; for (let t = .45; t <= 1.05; t += .15){ b.del(sx, y - ry * t + q * tilt * ry); b.del(sx, y + ry * t + q * tilt * ry); } }); });
    blob(b, cx, by - 1, 3 * k, 1.4 * k, '#5A3A22'); rim3(b); },
  fern(b, cx, by, k){ const H = 14 * k;
    [[-1, .9], [-.55, 1.15], [0, 1.25], [.55, 1.15], [1, .9]].forEach(([dir, len], n) => { let px = cx, py = by - 1;
      for (let i = 1; i <= 12; i++){ const u = i / 12, x = cx + dir * 9 * k * u, y = by - 1 - H * len * (u * 1.6 - u * u * .85) * .9; b.line(px, py, x, y, '#3E7A2E', 3, 1); if (i % 2 === 0 && i < 12){ b.set(x - 1, y - 1, '#5EA845', 2); b.set(x + 1, y - 1, '#5EA845', 2); b.set(x, y - 2, '#7AC050', 2); } px = x; py = y; } });
    rim3(b); },
  cactus(b, cx, by, k){ const W = 7 * k, H = 18 * k, c = '#4E9A4A';
    blob(b, cx, by - H * .5, W * .42, H * .5, c); stick(b, cx - W * .4, by - H * .45, cx - W * .78, by - H * .45, c, 2 * k); blob(b, cx - W * .8, by - H * .58, W * .2, H * .16, c);
    stick(b, cx + W * .4, by - H * .32, cx + W * .72, by - H * .32, c, 2 * k); blob(b, cx + W * .74, by - H * .42, W * .18, H * .12, c);
    b.paint((x, y, cc, t) => (t === 1 || t === 3) && (x + Math.round(cx)) % 3 === 0 && y % 2 === 0 ? '#E8E0A0' : null);
    blob(b, cx, by - H - .5, 1.8 * k, 1.2 * k, '#F07AA0', 2); rim3(b); },
  succ(b, cx, by, k){ const R = 7 * k;
    const leaf = (a, len, wid, c, tag) => { const ex = cx + Math.cos(a) * len, ey = by - 1 - Math.sin(a) * len * .8; for (let t = 0; t <= 1; t += .08){ const x = cx + (ex - cx) * t, y = by - 1 + (ey - (by - 1)) * t, w = wid * Math.sin(Math.PI * Math.min(.95, t * .9 + .1)); blob(b, x, y, Math.max(.8, w), Math.max(.8, w * .8), c, tag); } b.set(ex, ey, '#E07A92', 2); };
    [.25, .6, 1, 1.4, 1.75, 2.15, 2.55, 2.9].forEach(a => leaf(a, R, 1.6 * k, '#5E9488', 1));
    [.5, 1.0, 1.57, 2.1, 2.65].forEach(a => leaf(a, R * .72, 1.4 * k, '#7EB4A6', 2));
    [1.0, 1.57, 2.1].forEach(a => leaf(a, R * .45, 1.2 * k, '#A2D4C0', 2)); },
  mush(b, cx, by, k){ [[-3.2, 7, 1], [1.8, 9, 1.25], [4.6, 5, .8]].forEach(([dx, h, s]) => { const x = cx + dx * k, top = by - h * k;
      box3(b, x - 1 * k * s, top + 1, Math.max(2, 2 * k * s), h * k - 1, '#EDE0C0'); capDome(b, x, top + 2, 3.2 * k * s, 2.6 * k * s, '#D84A3A');
      [[-1.4, -1.2], [1, -1.8], [.1, -.5]].forEach(([a, d]) => b.set(x + a * k * s, top + 2 + d * k * s, '#FFF6E8', 2)); }); },
  flower(b, cx, by, k){ const H = 11 * k;
    [[-3, 1], [0, 0], [3, 1]].forEach(([dx]) => stick(b, cx + dx * k * .5, by - 1, cx + dx * k, by - H * .7 - Math.abs(dx) * .3 * k, '#3E7A2E', 1));
    blob(b, cx - 3 * k, by - 2 * k, 2.6 * k, 1.4 * k, '#4E9A3A', 2); blob(b, cx + 3 * k, by - 2 * k, 2.6 * k, 1.4 * k, '#4E9A3A', 2);
    [[-3, '#F28AB0'], [0, '#F2D04A'], [3, '#B88AE8']].forEach(([dx, c]) => { const x = cx + dx * k, y = by - H * .78 - Math.abs(dx) * .3 * k; [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(([a, d]) => blob(b, x + a * 1.2 * k, y + d * 1.2 * k, 1.1 * k, 1.1 * k, c, 2)); b.set(x, y, '#F8E89A', 2); b.set(x, y, '#C8862E', 2); });
    rim3(b); },
  /* ---------- 소품 ---------- */
  bowl(b, cx, by, k, f){ const W = 8 * k, H = 4.6 * k;
    for (let y = Math.round(by - H); y < by; y++){ const u = (y - (by - H)) / H, w = W * (1 - u * .22); for (let x = Math.round(cx - w); x <= Math.round(cx + w); x++) b.set(x, y, u < .2 ? '#C4BEB4' : x > cx + w * .6 || u > .8 ? '#7E786E' : '#A29C92', 1); }
    b.ell(cx, by - H + 1.4 * k, W * .82, H * .28, '#3E8AC0', 2); b.ell(cx - W * .1, by - H + 1.2 * k, W * .5, H * .14, '#5AA8DA', 2);
    b.set(cx - W * .35 + (f % 3), by - H + 1 * k, '#E2F6FF', 2); },
  shell(b, cx, by, k){ const W = 7 * k, H = 6 * k;
    blob(b, cx, by, W, H, '#F0C4A4'); b.paint((x, y, c, t) => t === 1 && Math.round((Math.atan2(by - y, x - cx) * 7)) % 2 === 0 ? DK('#F0C4A4') : null);
    box3(b, cx - 1.5 * k, by - 1.5 * k, 3 * k, 1.5 * k, '#D8A888'); b.cut(by); },
  sign(b, cx, by, k){ const W = 7 * k, H = 14 * k;
    box3(b, cx - 1 * k, by - H * .6, 2 * k, H * .6, '#7A5232'); box3(b, cx - W, by - H, W * 2, H * .46, '#C89A5A');
    for (let i = 0; i < 2; i++) b.line(cx - W * .6, by - H * (.86 - i * .14), cx + W * .5 - i * W * .3, by - H * (.86 - i * .14), '#7A5232', 2);
    b.set(cx - W + 1, by - H + 1, '#5A3A22', 2); b.set(cx + W - 2, by - H + 1, '#5A3A22', 2); },
  /* ---------- 벽 ---------- */
  branch(b, cx, by, k){ const W = 15 * k, c = '#7A5232';
    stick(b, cx - W, by + 3 * k, cx + W, by - 4 * k, c, 2.2 * k); stick(b, cx - 4 * k, by, cx - 7 * k, by - 6 * k, c, 1.3 * k); stick(b, cx + 6 * k, by - 2 * k, cx + 9 * k, by - 7 * k, c, 1.2 * k); rim3(b);
    [[-7, -6.5], [9, -7.5], [2, -3.5], [-12, 1]].forEach(([a, d]) => blob(b, cx + a * k, by + d * k, 1.8 * k, 1 * k, '#6EB850', 2)); },
  ledge(b, cx, by, k){ const W = 11 * k, H = 6 * k;
    for (let y = Math.round(by - H); y <= by; y++){ const u = (y - (by - H)) / H, w = W * Math.sqrt(Math.max(0, 1 - u * u)); for (let x = Math.round(cx - w); x <= Math.round(cx + w); x++) b.set(x, y, u < .16 ? '#B07A4A' : (x + y) % 4 === 0 ? '#6A4428' : '#8A5A34', 1); }
    blob(b, cx - W * .4, by - H - .5, 1.8 * k, .8 * k, '#6AA84A', 2); },
  hammock(b, cx, by, k){ const W = 13 * k, H = 8 * k;
    for (let i = 0; i <= 40; i++){ const u = i / 40, x = cx - W + u * 2 * W, y = by - H + Math.sin(u * Math.PI) * H * .9; for (let t = 0; t < 2.2 * k; t++) b.set(x, y + t, (Math.round(x) + Math.round(y + t)) % 3 === 0 ? '#2E6E7A' : '#4E9AAA', 1); }
    stick(b, cx - W, by - H, cx - W - 2 * k, by - H - 3 * k, '#5A4A3A', 1); stick(b, cx + W, by - H, cx + W + 2 * k, by - H - 3 * k, '#5A4A3A', 1); rim3(b); },
  brom(b, cx, by, k){ const W = 8 * k, H = 10 * k;
    [[-1, .35, '#3E7A3A'], [1, .35, '#3E7A3A'], [-.7, .8, '#4E8E44'], [.7, .8, '#4E8E44'], [-.3, 1, '#D84050'], [.3, 1, '#D84050'], [0, .95, '#F06070']].forEach(([dx, h, c]) => stick(b, cx, by - 1, cx + dx * W, by - H * h, c, 1.6 * k));
    rim3(b); blob(b, cx, by - 1.5 * k, 2.4 * k, 1.6 * k, '#C83040', 2); },
  /* ---------- 천장 ---------- */
  pothos(b, cx, y0, k, f){ const H = 34 * k; let px = cx, py = y0;
    for (let i = 0; i <= H; i += 2){ const x = cx + Math.sin(i / 6 + f * .4) * 2 * k, y = y0 + i; b.line(px, py, x, y, '#3E6E2A', 3, 1); px = x; py = y;
      if (i % Math.round(5 * k) === 0 && i > 2){ const s = (i / 5 | 0) % 2 ? -1 : 1; blob(b, x + s * 2.2 * k, y + .5, 1.9 * k, 1.5 * k, '#4E9A3A', 2); b.set(x + s * 2.6 * k, y, '#8AD070', 2); } } rim3(b); },
  vine(b, cx, y0, k, f){ const pts = []; for (let i = 0; i <= 40; i++){ const u = i / 40; pts.push([cx - 30 * k + u * 60 * k, y0 + 2 + Math.sin(u * Math.PI) * 16 * k + Math.sin(u * 9 + f * .3) * 1.2]); }
    for (let i = 1; i < pts.length; i++) stick(b, pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], '#6A5034', 2 * k); rim3(b);
    pts.forEach(([x, y], i) => { if (i % 4 === 2) blob(b, x, y + (i % 8 === 2 ? -2 : 2) * k, 1.6 * k, 1.1 * k, '#5EA845', 2); }); },
  lights(b, cx, y0, k, f){ const W = 22 * k, H = 9 * k, cs = ['#FFD24A', '#FF8A8A', '#7ACFFF', '#9AE88A', '#D8A8FF'];
    let px = cx - W, py = y0 + 1; for (let i = 0; i <= 44; i++){ const u = i / 44, x = cx - W + u * 2 * W, y = y0 + 1 + Math.sin(u * Math.PI) * H; b.line(px, py, x, y, '#3A3A44', 1); px = x; py = y; }
    for (let i = 1; i < 9; i++){ const u = i / 9, x = cx - W + u * 2 * W, y = y0 + 2 + Math.sin(u * Math.PI) * H, on = (i + (f >> 1)) % 4, c = cs[i % cs.length]; b.rect(Math.round(x), Math.round(y), 1, 1, '#5A5A64', 2); blob(b, x + .5, y + 2.2 * k, 1.5 * k, 1.9 * k, on ? c : shade(c, -.3), 2); if (on) b.set(x - .4 * k, y + 1.6 * k, '#FFFFFF', 2); } },
  weed(b, cx, by, k, f){ const H = 15 * k;
    [[-3, .8], [-1, 1], [1.4, .9], [3.2, .7], [0, .6]].forEach(([dx, h], n) => { let px = cx + dx * k, py = by - 1; for (let i = 1; i <= 10; i++){ const u = i / 10, x = cx + dx * k + Math.sin(u * 3 + f * .5 + n) * 1.4 * k * u, y = by - 1 - H * h * u; stick(b, px, py, x, y, n % 2 ? '#3E9A4A' : '#5AB85A', 1.6 * k * (1 - u * .5)); px = x; py = y; } }); rim3(b); },
};

function decoArt(k, sz, f){
  const D = DECOR[k], s = dScale(k, sz), fr = D.anim ? Math.floor((f || 0) / D.anim) % 8 : 0, key = k + '|' + (sz || 'M') + '|' + fr;
  let A = DART.get(key); if (A) return A;
  const W = Math.ceil((D.w + 3) * s * 2) + 8, H = Math.ceil((D.h + 3) * s) + 8, b = new Buf(W, H), cx = Math.floor(W / 2), by = D.top ? 2 : D.wall ? Math.ceil((D.h + 1) * s) + 3 : H - 3;
  if (habitatPatterns[k]){
    const width=Math.max(1,Math.round(2*D.w*s)), height=Math.max(1,Math.round(D.h*s));
    const left=cx-Math.floor(width/2), topY=D.top ? by : by-height+1;
    stampHabitat(k,width,height,fr,(x,y,color,tag)=>b.set(left+x,topY+y,color,tag));
    b.outline('#392c31');
  }
  else if (typeof DART3 !== 'undefined' && DART3[k]){ DART3[k](b, cx, by, s, fr); if (!D.top && !D.wall) b.cut(Math.floor(by) + 1); b.outline(DOL); }
  else { D.art(b, cx, by, s, fr); grain(b, k.length * 7, .06); b.shade3d(); b.outline(OUT); }
  const top = new Array(W).fill(null); let door = null;
  b.each((x, y, i, t) => { if (top[x] == null || y < top[x]) top[x] = y; if (t === 6){ if (!door) door = {x0:x, y0:y, x1:x + 1, y1:y + 1}; else { door.x0 = Math.min(door.x0, x); door.y0 = Math.min(door.y0, y); door.x1 = Math.max(door.x1, x + 1); door.y1 = Math.max(door.y1, y + 1); } } });
  let x0 = W, x1 = 0, y0 = H; b.each((x, y) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); });
  A = {b, cx, by, W, H, top, door, box:{x0, x1:x1 + 1, y0}}; DART.set(key, A); if (DART.size > 600) DART.clear(); return A;
}
function decoY(sp){ return sp.aq ? 88 : GROUND[sp.hab] + 1; }
// 앞줄(z=1)에 놓으면 생물보다 앞에 그려져서 몸을 가리긔
function decoYo(o, sp, extra=0){ if (DECOR[o.k] && DECOR[o.k].top) return -extra; if (o.y != null && DECOR[o.k] && DECOR[o.k].wall) return o.y; return decoY(sp) + (o.z ? 7 : 0); }
function decoDraw(g, o, y, f){ const D = DECOR[o.k]; if (!D) return; const A = decoArt(o.k, o.sz, f); A.b.draw(g, Math.round(o.x - (o.fl ? A.W - 1 - A.cx : A.cx)), Math.round(y - A.by), !!o.fl); }
// 화면에서 소품이 차지하는 상자
function decoBox(o, sp, extra=0){ const A = decoArt(o.k, o.sz, 0), y = decoYo(o, sp,extra), ox = o.x - (o.fl ? A.W - 1 - A.cx : A.cx), oy = y - A.by; const bx0 = o.fl ? A.W - A.box.x1 : A.box.x0, bx1 = o.fl ? A.W - A.box.x0 : A.box.x1; return {x0:ox + bx0, x1:ox + bx1, y0:oy + A.box.y0, y1:oy + A.H - (DECOR[o.k].top ? 0 : 2), ox, oy, A}; }
function doorAt(o, sp){ const A = decoArt(o.k, o.sz, 0), bx = decoBox(o, sp); const d = A.door || {x0:A.cx - 3, x1:A.cx + 3, y0:A.by - 6, y1:A.by}; const x0 = o.fl ? A.W - d.x1 : d.x0, x1 = o.fl ? A.W - d.x0 : d.x1; return {x:bx.ox + x0, y:bx.oy + d.y0, w:x1 - x0, h:d.y1 - d.y0}; }
// 윗면 높이: 그림에서 직접 읽어서 울퉁불퉁한 돌 위에도 정확히 올라서긔
function perchY(o, sp, extra=0){ const D = DECOR[o.k]; if (!D || !D.perch) return null; const A = decoArt(o.k, o.sz, 0), bx = decoBox(o, sp,extra); const cx = o.fl ? A.W - 1 - A.cx : A.cx; const t = A.top[Math.round(cx)]; return t == null ? null : bx.oy + t + 1; }
const PERCH = Object.fromEntries(Object.keys(DECOR).filter(k => DECOR[k].perch).map(k => [k, 1]));
function idealHide(sp, st){ const z = sizeOf(sp) + (st === 0 ? -1 : 0); return z <= 1 ? 'S' : z === 2 ? 'M' : 'L'; }
function hideFits(o, p){ const sp = SPI[p.sp], want = idealHide(sp, p.stage), order = ['S', 'M', 'L']; const d = order.indexOf(o.sz || 'M') - order.indexOf(want); return d < 0 ? 'small' : d === 0 ? 'ok' : 'big'; }
// layer: 'back' 생물 뒤 / 'front' 생물 앞(앞줄 소품 + 천장 소품)
function drawDecor(g, p, sp, front){ const e=encOf(p); (e?.decor || []).forEach(o => { const D = DECOR[o.k]; if (!D || o.pend) return; const isF = !!D.top || !!o.z; const inUse=actor.pid===p.id && actor.spot?.visited && (actor.spot.bowl===o || actor.spot.hide===o || actor.spot.object===o);
    if ((inUse && !D.top ? false : isF) !== !!front) return; decoDraw(g, o, decoYo(o, sp,enclosureExtra(e)), frame); }); }

// 비바리움 점수: 핫/쿨존 은신처, 습식 은신처, 바스킹, 오를 곳, 식물, 배경판, 바닥재
// 비바리움 점수: 종마다 중요하게 여기는 게 달라서 항목별 가중치(★)가 다르긔
function vivCheck(p){
  const sp = SPI[p.sp], e = encOf(p) || {decor:[]}, dec = (e.decor || []).filter(o => !o.pend), sub = SUBOF(p), E2 = ENC[e.type] || {};
  const fx = o => DFX[o.k] || {}, hides = dec.filter(o => fx(o).hide), fit = hides.filter(o => hideFits(o, p) !== 'small'), L = [];
  const add = (t, w, ok, tip) => { if (w > 0) L.push({t, w, ok, tip}); };
  const noct = sp.act !== 'd', rep = REP(sp.g), shy = noct || (p.pers || {}).trait === '겁쟁이';
  if (!sp.aq){
    add('쿨존 은신처', shy ? 3 : sp.arb && !noct ? 1 : 2, fit.some(o => o.x < encW(e) * .4), '왼쪽(쿨존)에 몸에 맞는 은신처를 놓으면 더울 때 숨을 곳이 생기긔');
    if (sp.temp[0] > 22) add('핫존 은신처', shy ? 3 : 1, fit.some(o => o.x > encW(e) * .6), '오른쪽(히터 아래)에도 은신처가 있으면 숨은 채로 몸을 데울 수 있긔');
    if (hides.length) add(`은신처 크기 (${HSZN[idealHide(sp, p.stage)]} 사이즈가 딱)`, shy ? 2 : 1, hides.some(o => hideFits(o, p) === 'ok'), `이 친구 몸집엔 ${HSZN[idealHide(sp, p.stage)]} 사이즈 은신처가 제일 안정되긔. 너무 크면 불안하고 작으면 못 들어가긔`);
    if (sp.shed && sp.g !== 'turt' && !sp.colony) add('습식 은신처', sp.g === 'liz' && noct ? 3 : 2, dec.some(o => fx(o).wet) || dec.some(o => o.k === 'moss' && hides.some(h => Math.abs(h.x - o.x) < 14)), '습식 은신처나 은신처 옆 이끼가 있으면 탈피가 깔끔해지긔');
    if (sp.act === 'd' && rep) add('바스킹 자리', 3, dec.some(o => fx(o).bask && o.x > encW(e) * .6), '오른쪽 히터 아래에 돌을 놓아주면 올라가서 일광욕하긔');
    if (sp.arb) add('오를 곳', 3, dec.filter(o => fx(o).climb).length >= 2 || (e.bgw === 'cork' && dec.some(o => fx(o).climb)), '나뭇가지·선반·덩굴을 2개 이상 (코르크 배경판이면 1개)');
    if (!sp.colony && !E2.rack) add('식물·은폐물', sp.hab === 'trop' || sp.hab === 'forest' ? 2 : sp.hab === 'desert' ? 1 : 0, dec.filter(o => fx(o).plant).length >= 2, sp.hab === 'desert' ? '선인장 같은 식물 2개면 충분하긔' : '식물이 2개 이상이면 숨을 곳이 많아 안정감이 생기긔');
    if (sp.hab !== 'cage' && !E2.rack){ const want = sp.arb ? 'cork' : sp.hab === 'desert' ? 'rock' : sp.hab === 'trop' ? 'moss' : 'cork'; add(`배경판 (${BGW[want].n.replace(' 배경판', '')} 선호)`, sp.arb ? 2 : 1, e.bgw === want || (!!e.bgw && !sp.arb), `${BGW[want].n}이 이 친구 서식지랑 제일 비슷하긔`); }
    if (!sp.colony && !E2.rack && sp.g !== 'rod') add('물그릇', sp.g === 'snake' || sp.g === 'amph' || sp.g === 'turt' ? 2 : 1, dec.some(o => fx(o).water), '물그릇이 있으면 물을 마시고, 뱀·개구리는 몸을 담그기도 하긔');
    add('맞는 바닥재', 2, !!(sub && sub.hab && sub.hab.includes(sp.hab)), '이 친구 서식지에 맞는 바닥재를 깔아주시긔');
  } else {
    add('수초', 2, dec.some(o => o.k === 'weed'), '수초가 있으면 물속 친구가 안정되고 수질도 좋아지긔');
    add('숨을 곳', 2, hides.length > 0 || dec.some(o => o.k === 'drift' || o.k === 'rock'), '유목·돌·은신처로 숨을 곳을 만들어주시긔');
  }
  add('사육장 크기·형태', sizeOf(sp) >= 3 ? 3 : 2, encFit(p).mood >= 0, E2.rack ? '렉은 좁고 심심해서 넓은 사육장을 더 좋아하긔' : sp.arb ? '세로형 사육장이면 더 좋아하긔' : '');
  add('여유 공간', sizeOf(sp) >= 3 ? 2 : 1, dec.length <= (sizeOf(sp) >= 3 ? 6 : 8), '소품이 너무 많으면 움직일 공간이 없어서 답답해하긔');
  const tot = L.reduce((t, x) => t + x.w, 0), got = L.reduce((t, x) => t + (x.ok ? x.w : 0), 0), score = Math.round(got / (tot || 1) * 100);
  return {L, score, grade:score >= 90 ? 'S' : score >= 75 ? 'A' : score >= 55 ? 'B' : score >= 35 ? 'C' : 'D'};
}
function decoFx(p){
  const sp = SPI[p.sp], e = encOf(p), dec = e ? e.decor : [], tr = (p.pers || {}).trait, has = k => dec.some(o => DFX[o.k] && DFX[o.k][k]);
  const v = vivCheck(p);
  let m = Math.round(v.score / 100 * 10) + (tr === '겁쟁이' && has('hide') ? 2 : 0) + (tr === '활발함' && has('climb') ? 2 : 0);
  if (e && e.bgw === 'moss' && !sp.aq) m += 1;
  m += encFit(p).mood;
  return {mood:Math.max(-6, Math.min(14, m)), hum:has('hum') || (e && e.bgw === 'moss') ? .8 : 1, clean:(has('clean') ? .92 : 1) * (has('water') && sp.aq ? .85 : 1), shed:has('shed'), hide:has('hide'), viv:v};
}
// 배경판 (사육장 뒷벽)
const BGW = {cork:{n:'코르크 배경판', price:60, t:'나무 타는 친구가 벽을 타고 다니긔'}, rock:{n:'바위 배경판', price:70, t:'사막·바위 지형 느낌, 바스킹 열을 머금긔'}, moss:{n:'이끼 벽', price:90, t:'습도를 오래 붙잡고 열대 느낌 최고'}};
Object.assign(BGW,{
  dunes:{n:'노을 사구',price:85,scene:'desert'}, canopy:{n:'열대 수관',price:100,scene:'trop'},
  woodland:{n:'이끼 숲길',price:95,scene:'forest'}, brook:{n:'물빛 강가',price:85,scene:'aqua'}
});
function drawBackWall(g, k, hab, extra=0){
  const y1 = (SUBY[hab] || 80)+extra;
  if(BGW[k]?.scene){
    drawHabitatScenery(g,BGW[k].scene,y1);
    return;
  }
  drawWallTiles(g,k,y1);
  g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(0, y1 - 2, 128, 2);
}
function storeBackscreen(e){
  if(!e.bgw) return;
  S.dinv = S.dinv || {}; const key='bgw:'+e.bgw;
  S.dinv[key]=(S.dinv[key]||0)+1; e.bgw=null;
}
let mgTab = 'eq';
/* 비바리움 꾸미기: 드래그로 자유 배치 */
const BCAT = {sub:['바닥재', []], hide:['은신처', ['cork', 'log', 'rockcave', 'skull', 'wethide', 'coco', 'house', 'tunnel']], wood:['지형·유목', ['rock', 'slate', 'drift', 'litter', 'branch', 'ledge', 'hammock', 'vine']], plant:['식물', ['moss', 'fern', 'monstera', 'pothos', 'brom', 'flower', 'cactus', 'succ', 'mush', 'weed']], deco:['용품·장식', ['bowl', 'shell', 'lights', 'sign']], bg:['백스크린', []], inv:['보관함', []]};
let bTab = 'hide', bSel = -1, bDrag = null;
const invKey = (k, sz) => k + ':' + (sz || 'M');
var BUILD_E = null;
const HABN = {desert:'사막', trop:'열대우림', forest:'숲', cage:'소동물', aqua:'물속'};
function ghostPet(e){ const ok = SP.filter(s => encOK(s, e.type)); if (!ok.length) return null; if (!e.hab || !ok.some(s => s.hab === e.hab)) e.hab = ok[0].hab; const sp = ok.find(s => s.hab === e.hab && !s.colony) || ok.find(s => s.hab === e.hab); return {id:'__view', name:'빈 사육장', sp:sp.id, morph:0, stage:2, cohab:e.id, pers:{}, known:{}, tail:1, _ghost:1}; }
function buildPet(){ return BUILD_E ? ghostPet(BUILD_E) : curPet(); }
function openEncSetup(e, tab){ if (!e) return; tab = tab || 'eq'; const ft = famOf(e.type);
  const items = tab === 'eq' ? Object.entries(EQUIP).filter(([k, q]) => (!q.only || q.only.includes(ft)) && (!q.no || !q.no.includes(ft))) : Object.entries(SUBS).filter(([k, q]) => q.only.includes(ft));
  modal(`<h2>빈 사육장 세팅 <span class="sub">${ENC[e.type].n}</span></h2><p class="sub" style="margin:0;line-height:1.5">친구를 데려오기 전에 장비·바닥재·꾸미기를 미리 해둘 수 있긔. 입양하면 빈 사육장부터 채워 쓰긔.</p>
    <div class="tabseg" style="grid-template-columns:repeat(3,1fr)"><button data-st="eq" class="${tab === 'eq' ? 'sel' : ''}">장비</button><button data-st="sub" class="${tab === 'sub' ? 'sel' : ''}">바닥재</button><button data-st="deco">꾸미기</button></div>
    <div class="encbuy">${items.map(([k, q]) => { const has = tab === 'eq' ? !!e.eq[k] : e.sub === k; return `<div class="eb"><div class="en" style="grid-column:1/3"><b>${q.n}</b><span class="d">${q.d.split(' · ').map(uiChip).join('')}</span></div>${has ? `<span class="tagok">설치됨</span>` : `<button class="${S.coins >= q.price ? 'hi' : ''}" data-sb="${k}" ${S.coins < q.price ? 'disabled' : ''}><i class="coin"></i> ${q.price}</button>`}</div>`; }).join('') || '<div class="sub">이 사육장엔 고를 게 없긔</div>'}</div><button id="mClose">닫기</button>`);
  if(tab==='eq') document.querySelectorAll('#modal .encbuy .eb .en b').forEach((b,i)=>b.prepend(equipmentIcon(items[i][0])));
  document.querySelectorAll('[data-st]').forEach(b => b.onclick = () => b.dataset.st === 'deco' ? openBuild(e) : openEncSetup(e, b.dataset.st));
  document.querySelectorAll('[data-sb]').forEach(b => b.onclick = () => { const k = b.dataset.sb, q = tab === 'eq' ? EQUIP[k] : SUBS[k]; if (S.coins < q.price) return; spendCoins(q.price, 'shop'); if (tab === 'eq') e.eq[k] = 1; else e.sub = k; save(); renderTop(); openEncSetup(e, tab); });
  $('mClose').onclick = () => { closeModal(); renderShop(); };
}
function clearDecorPreview(e){
  e.decor=(e.decor||[]).filter(o=>!o.pend);delete e._psub;delete e._pv;
}
function openBuild(e0){
  BUILD_E = e0 && e0.decor && S.encs.includes(e0) ? e0 : null; const p = buildPet(); if (!p) return; const e = encOf(p); if (!e) return;
  clearDecorPreview(e);bSel=-1;bDrag=null;
  try { if (!localStorage.getItem('dotpet-decor-hint')){toast('소품을 골라 끌어 배치하고 구매하시긔');localStorage.setItem('dotpet-decor-hint','1');} } catch {}
  modal(`<h2>${BUILD_E ? '빈 사육장 꾸미기' : '비바리움 꾸미기'} <span class="sub">${ENC[e.type].n}</span></h2>
    ${BUILD_E ? `<div class="bt" style="flex-wrap:wrap;align-items:center">${[...new Set(SP.filter(s => encOK(s, e.type)).map(s => s.hab))].map(h => `<button class="mini${e.hab === h ? ' on' : ''}" data-hab="${h}">${HABN[h] || h}</button>`).join('')}</div>` : ''}
    <div class="build-head"><button id="mClose" class="hi">완료</button></div><div class="bwrap"><canvas id="decorCanvas" width="128" height="96"></canvas></div>
    <div class="placed-items" id="placedItems" aria-label="배치된 소품"></div><div class="bsel" id="bSel"></div>
    <details><summary>사육 환경 점수</summary><div class="vscore" id="vScore"></div></details>
    <div class="tabseg" id="bSeg" style="grid-template-columns:repeat(4,1fr)">${Object.entries(BCAT).map(([k, [n]]) => `<button data-b="${k}">${n}</button>`).join('')}</div>
    <div class="decoGrid" id="bGrid"></div>
`);
  document.querySelectorAll('#bSeg button').forEach(b => b.onclick = () => { clearDecorPreview(e);bSel=-1;bTab=b.dataset.b;renderBuild(); });
  document.querySelectorAll('[data-hab]').forEach(b => b.onclick = () => { e.decor = e.decor.filter(o => !o.pend); e.hab = b.dataset.hab; openBuild(e); });
  $('bGrid').addEventListener('click',()=>{if(bSel>=0 || e._psub || e._pv)$('bSel').scrollIntoView({block:'nearest'});});
  const wasE = BUILD_E;
  $('mClose').onclick = () => { e.decor = e.decor.filter(o => !o.pend); delete e._pv; delete e._psub; bSel = -1; save(); closeModal(); renderAll(); if (wasE) openEncSetup(wasE, 'eq');else if(curPet())actor.spot=null; };
  const cv = $('decorCanvas'), extraH=enclosureExtra(e);syncEncW(e);fitEnclosure(cv,e);cv.style.setProperty('--scene-ratio',String(cv.width/cv.height));
  const pos = ev => { const r = cv.getBoundingClientRect(); return [(ev.clientX - r.left) / r.width * cv.width, (ev.clientY - r.top) / r.height * cv.height-extraH]; };
  cv.onpointerdown = ev => {
    const [x, y] = pos(ev), sp = SPI[p.sp]; let hit = -1;
    // 앞줄·천장 소품부터 (위에 그려진 것 먼저)
    const order = e.decor.map((o, i) => i).reverse().sort((a, b) => (+!!(e.decor[b].z || (DECOR[e.decor[b].k] || {}).top)) - (+!!(e.decor[a].z || (DECOR[e.decor[a].k] || {}).top)));
    for (const i of order){ const o = e.decor[i]; if (!DECOR[o.k]) continue; const bx = decoBox(o, sp,extraH); if (x > bx.x0 - 1 && x < bx.x1 + 1 && y > bx.y0 - 1 && y < bx.y1 + 2){ hit = i; break; } }
    if(hit<0 && bSel>=0 && e.decor[bSel]){placeDecor(e.decor[bSel],sp,x,y,extraH);if(!e.decor[bSel].pend)save();renderBuild();return;}
    bSel = hit; if (hit >= 0){ const o = e.decor[hit]; bDrag = {dx:o.x - x, dy:decoYo(o, sp,extraH) - y}; cv.setPointerCapture(ev.pointerId); }
    renderBuild();
  };
  cv.onpointermove = ev => {
    if (!bDrag || bSel < 0) return; const [x, y] = pos(ev), o = e.decor[bSel], sp = SPI[p.sp];
    placeDecor(o,sp,x+bDrag.dx,y+bDrag.dy,extraH);
    drawBuild();
  };
  cv.onpointerup = cv.onpointercancel = () => { if (bDrag){ bDrag = null; if(!e.decor[bSel]?.pend)save(); renderBuild(); } };
  renderBuild();
}
function placeDecor(o,sp,x,y,extraH){
  const d=DECOR[o.k],W=$('decorCanvas')?$('decorCanvas').width:SW;o.x=Math.round(Math.max(4,Math.min(W-4,x)));
  if(d.wall)o.y=Math.round(Math.max(14-extraH,Math.min(decoY(sp)-2,y)));
  else if(!d.top&&!sp.aq)o.z=Number(y>decoY(sp)+4);
}
function drawBuild(){
  const p = buildPet(), e = encOf(p), sp = SPI[p.sp], cv = $('decorCanvas'); if (!cv) return; const g = cv.getContext('2d');
  const extraH=enclosureExtra(e),W=encW(e);g.drawImage(bg2(sp.hab,e._psub||e.sub,e._pv||e.bgw,extraH,W),0,0);paintEquipment(g,e);g.save();g.translate(0,extraH);
  const lay = front => e.decor.forEach(o => { const D = DECOR[o.k]; if (!D || (!!D.top || !!o.z) !== front) return; if (o.pend) g.globalAlpha = .65; decoDraw(g, o, decoYo(o, sp,extraH), frame); g.globalAlpha = 1; });
  lay(false);
  if (!p._ghost){ const b = petSprite(p, 1, 'idle', {}); const gy = sp.aq ? 66 : GROUND[sp.hab]; g.globalAlpha = .5; b.draw(g, W / 2 - 42, (TOPV.has(sp.spr.k) ? gy - 38 : gy - 46)); g.globalAlpha = 1; }
  lay(true);
  if (!sp.aq){
    g.fillStyle = 'rgba(120,180,255,.10)'; g.fillRect(0,-extraH,W*.375,96+extraH); g.fillStyle = 'rgba(255,150,70,.12)'; g.fillRect(W*.625,-extraH,W*.375,96+extraH);
    g.fillStyle = '#FFE8A0'; g.fillRect(W-16,-extraH,12,2);
    const t = (x, y, txt, c) => { g.fillStyle = 'rgba(16,14,30,.75)'; g.fillRect(x - 1, y - 1, txt.length * 4 + 2, 7); g.fillStyle = c; pixText(g, x, y, txt); };
    t(4, 5-extraH, 'COOL', '#8AC8FF'); t(W - 24, 5-extraH, 'HOT', '#FFB070');
    g.fillStyle = 'rgba(255,255,255,.18)'; for (let x = 0; x < W; x += 4) g.fillRect(x, GROUND[sp.hab] + 5, 2, 1);
  }
  if (bSel >= 0 && e.decor[bSel]){ const bx = decoBox(e.decor[bSel], sp,extraH); g.fillStyle = '#FFD447'; for (let x = bx.x0 - 1; x <= bx.x1; x += 2){ g.fillRect(x, bx.y0 - 2, 1, 1); g.fillRect(x, bx.y1 + 1, 1, 1); } for (let y = bx.y0 - 2; y <= bx.y1 + 1; y += 2){ g.fillRect(bx.x0 - 2, y, 1, 1); g.fillRect(bx.x1 + 1, y, 1, 1); } }
  g.restore();drawEnclosureFrame(g,e);
}
// 3x5 픽셀 글자 (영문 대문자 몇 개만)
const PXF = {C:'111100100100111', O:'111101101101111', L:'100100100100111', H:'101101111101101', T:'111010010010010'};
function pixText(g, x, y, s){ [...s].forEach((ch, k) => { const m = PXF[ch]; if (!m) return; for (let i = 0; i < 15; i++) if (m[i] === '1') g.fillRect(x + k * 4 + i % 3, y + Math.floor(i / 3), 1, 1); }); }
function decorEffects(k,sp){
  const use=spotUse(k,sp);
  if(use) return uiChip(use);
  const fx=DFX[k]||{}, labels=Object.entries({hide:'은신',shed:'탈피 도움',bask:'일광욕',climb:'등반',dig:'굴 파기',hum:'습도 유지',rest:'휴식',clean:'청결 유지',water:'물',plant:'식물'}).filter(([key])=>fx[key]).map(([,v])=>v);
  if(k==='cork'||k==='log')labels.push('등반');
  return (labels.length?labels:['장식']).slice(0,2).map(uiChip).join('');
}
function decoThumb(k, sz){ const cv = document.createElement('canvas'), A = decoArt(k, sz || 'M', 0); cv.width = 48; cv.height = 36; const g = cv.getContext('2d'); g.imageSmoothingEnabled = false; const s = Math.min(1, 44 / A.W, 34 / A.H); g.save(); g.translate(24, DECOR[k].top ? 1 : 34); g.scale(s, s); A.b.draw(g, -A.cx, DECOR[k].top ? 0 : -(A.H - 2)); g.restore(); return cv; }
function renderBuild(){
  const p = buildPet(), e = encOf(p), sp = SPI[p.sp]; if (!$('decorCanvas')) return;
  drawBuild();
  const placed=$('placedItems');placed.replaceChildren();
  e.decor.forEach((o,i)=>{const b=document.createElement('button');b.textContent=DECOR[o.k].n+(o.pend?' · 미리보기':'');b.classList.toggle('sel',i===bSel);b.onclick=()=>{delete e._psub;delete e._pv;bSel=i;renderBuild();};placed.append(b);});
  document.querySelectorAll('#bSeg button').forEach(b => b.classList.toggle('sel', b.dataset.b === bTab));
  const sel = $('bSel');
  S.dinv = S.dinv || {};
  const lim = ENC[e.type].rack ? 1 : 10;
  if (e._psub){ const Q = SUBS[e._psub]; sel.innerHTML = `<b>${Q.n}</b> <span class="sub">미리보기</span><span class="bb"><button class="hi" id="bBuy" ${S.coins < Q.price ? 'disabled' : ''}>깔기 ${Q.price}코인</button><button id="bCancel">취소</button></span>`;
    $('bBuy').onclick = () => { if (S.coins < Q.price) return; spendCoins(Q.price, 'deco'); if (e.sub) S.dinv['sub:' + e.sub] = (S.dinv['sub:' + e.sub] || 0) + 1; e.sub = e._psub; delete e._psub; save(); renderTop(); renderBuild(); say(`${Q.n} 깔았긔!`, p); };
    $('bCancel').onclick = () => { delete e._psub; renderBuild(); }; }
  else if (e._pv){ const W = BGW[e._pv]; sel.innerHTML = `<b>${W.n}</b> <span class="sub">미리보기</span><span class="bb"><button class="hi" id="bBuy" ${S.coins < W.price ? 'disabled' : ''}>구매 ${W.price}코인</button><button id="bCancel">취소</button></span>`; $('bBuy').onclick = () => { if (S.coins < W.price) return; spendCoins(W.price, 'deco'); if (e.bgw) S.dinv['bgw:' + e.bgw] = (S.dinv['bgw:' + e.bgw] || 0) + 1; e.bgw = e._pv; delete e._pv; quest('deco'); save(); renderTop(); renderBuild(); }; $('bCancel').onclick = () => { delete e._pv; renderBuild(); }; }
  else if (bSel >= 0 && e.decor[bSel]){
    const o = e.decor[bSel], D = DECOR[o.k], isH = DFX[o.k] && DFX[o.k].hide, cost = dPrice(o.k, o.sz);
    const szb = `<span class="szb">${['S', 'M', 'L'].map(z => `<button data-sz="${z}" class="${(o.sz || 'M') === z ? 'sel' : ''}">${DSZN[z]}</button>`).join('')}</span>` + (isH ? `<span class="sub">${{ok:'딱 맞긔 ✓', big:'좀 헐렁하긔', small:'너무 작아서 못 들어가긔'}[hideFits(o, p)]}</span>` : '');
    const tools = `<button data-fl="1" title="좌우 뒤집기">좌우 반전</button>${!D.top && !D.wall && !sp.aq ? `<button data-row="1" class="${o.z ? 'sel' : ''}">${o.z ? '앞줄' : '뒷줄'}</button>` : ''}`;
    if (o.pend){
      sel.innerHTML = `<b>${D.n}</b> <span class="sub">미리보기</span>${szb}<span class="bb">${tools}<button class="hi" id="bBuy" ${S.coins < cost ? 'disabled' : ''}>구매 ${cost}</button><button id="bCancel">취소</button></span>`;
      $('bBuy').onclick = () => { if (S.coins < cost) return; spendCoins(cost, 'shop'); delete o.pend; quest('deco'); save(); renderBuild(); renderTop(); };
      $('bCancel').onclick = () => { e.decor.splice(bSel, 1); bSel = -1; renderBuild(); };
    } else {
      sel.innerHTML = `<b>${D.n}</b> <span class="sub">${DSZN[o.sz || 'M']} · ${(DFX[o.k] || {}).t || ''}</span>${isH ? szb.replace(/<span class="szb">.*?<\/span>/, '') : ''}<span class="bb">${tools}<button id="bDel">↩ 보관</button></span>`;
      $('bDel').onclick = () => { e.decor.splice(bSel, 1); const key = invKey(o.k, o.sz); S.dinv[key] = (S.dinv[key] || 0) + 1; bSel = -1; save(); renderBuild(); };
    }
    sel.querySelectorAll('[data-sz]').forEach(b => b.onclick = () => { o.sz = b.dataset.sz; renderBuild(); });
    sel.querySelectorAll('[data-fl]').forEach(b => b.onclick = () => { o.fl = o.fl ? 0 : 1; save(); renderBuild(); });
    sel.querySelectorAll('[data-row]').forEach(b => b.onclick = () => { o.z = o.z ? 0 : 1; save(); renderBuild(); });
  }
  else sel.innerHTML = `<span class="sub">${e.decor.filter(o => !o.pend).length}/${lim}개</span>`;
  // 점수
  const v = vivCheck(p);
  $('vScore').innerHTML = `<div class="vg g${v.grade}">${v.grade}</div><div style="flex:1;min-width:0"><div class="vt">비바리움 점수 ${v.score} <span class="sub">· 기분 +${Math.round(v.score / 10)}</span></div><div class="tbar"><i style="width:${v.score}%;background:var(--good)"></i></div><div class="vl">${v.L.map(x => `<span class="${x.ok ? 'ok' : 'bd'}" title="${x.tip}">${x.ok ? '✓' : '✗'} ${x.t}${x.w >= 3 ? ' ★' : ''}</span>`).join('')}</div>${v.L.filter(x => !x.ok).sort((a, b) => b.w - a.w).slice(0, 1).map(x => `<div class="sub" style="margin-top:4px">💡 ${x.tip}</div>`).join('')}</div>`;
  const grid = $('bGrid'); grid.innerHTML = '';
  if (bTab === 'sub'){
    const ft = famOf(e.type), cur = e._psub || e.sub;
    Object.entries(SUBS).filter(([k, q]) => q.only.includes(ft)).forEach(([k, q]) => {
      const b = document.createElement('button'), good = q.hab && q.hab.includes(sp.hab), own = S.dinv['sub:' + k] || 0; b.className = 'dc' + (e.sub === k ? ' sel' : '');
      const cv = document.createElement('canvas'); cv.width = 48; cv.height = 36; cv.getContext('2d').drawImage(bg2(sp.hab, k), 40, 64, 48, 32, 0, 4, 48, 32); b.appendChild(cv);
      b.insertAdjacentHTML('beforeend', `${q.n}<small class="fxs">${good ? '<span style="color:var(--good)">이 친구 서식지에 딱</span> · ' : ''}${q.d.split(' · ').map(uiChip).join('')}</small><span>${e.sub === k ? '깔려 있음' : own ? `보관 ${own} · 무료` : `<i class="coin"></i>${q.price}`}</span>`);
      b.disabled = e.sub === k || (!own && S.coins < q.price);
      b.onclick = () => { if (own){ S.dinv['sub:' + k]--; if (e.sub) S.dinv['sub:' + e.sub] = (S.dinv['sub:' + e.sub] || 0) + 1; e.sub = k; save(); renderBuild(); return; } e._psub = k; delete e._pv; bSel = -1; renderBuild(); };
      grid.appendChild(b);
    });
    return;
  }
  if (bTab === 'bg'){
    if (ENC[e.type].rack){ grid.innerHTML = '<span class="sub" style="grid-column:1/-1">이 사육장에는 배경판을 달 수 없긔</span>'; return; }
    Object.entries(BGW).filter(([,W]) => W.scene || (!sp.aq && sp.hab !== 'cage')).forEach(([k, W]) => {
      const b = document.createElement('button'); b.className = 'dc' + (e.bgw === k ? ' sel' : '');
      const cv = document.createElement('canvas'); cv.width = 40; cv.height = 30; const g = cv.getContext('2d'); g.scale(40 / 128, 30 / 80); drawBackWall(g, k, 'trop'); b.appendChild(cv);
      const key = 'bgw:' + k, own = S.dinv[key] || 0;
      b.insertAdjacentHTML('beforeend', `${W.n}<small class="fxs">${W.t || '뒷면에 붙이는 풍경 백스크린'}</small><span>${e.bgw === k ? '설치됨 (누르면 떼기)' : own ? `보관 ${own} · 무료로 달기` : `<i class="coin"></i>${W.price}`}</span>`);
      b.disabled = e.bgw !== k && !own && S.coins < W.price;
      b.onclick = () => { delete e._pv; delete e._psub; if (e.bgw === k){ S.dinv[key] = own + 1; e.bgw = null; } else if (!own){ e._pv = k; bSel = -1; renderBuild(); return; } else { S.dinv[key]--; if (e.bgw) S.dinv['bgw:' + e.bgw] = (S.dinv['bgw:' + e.bgw] || 0) + 1; e.bgw = k; quest('deco'); } save(); renderBuild(); renderTop(); };
      grid.appendChild(b);
    });
    return;
  }
  if (bTab === 'inv'){
    const keys = Object.keys(S.dinv).filter(k => S.dinv[k] > 0 && !k.startsWith('bgw:') && !k.startsWith('sub:') && DECOR[k.split(':')[0]]);
    if (!keys.length){ grid.innerHTML = '<span class="sub" style="grid-column:1/-1">보관 중인 소품이 없긔.</span>'; return; }
    keys.forEach(key => {
      const [k, sz] = key.split(':'), D = DECOR[k], refund = Math.round(dPrice(k, sz) * .8);
      const b = document.createElement('div'); b.className = 'dc';
      b.appendChild(decoThumb(k, sz));
      b.insertAdjacentHTML('beforeend', `${D.n} (${DSZN[sz || 'M']}) ×${S.dinv[key]}<span class="bb"><button data-put="1">놓기</button><button data-sell="1">팔기 +${refund}</button></span>`);
      b.querySelector('[data-put]').onclick = () => { if (e.decor.filter(o => !o.pend).length >= lim) return; S.dinv[key]--; e.decor.push({k, x:Math.round((40 + rnd() * 48) * encW(e) / 128), y:D.wall ? decoY(sp) - 22 : null, sz:sz || 'M'}); bSel = e.decor.length - 1; save(); renderBuild(); };
      b.querySelector('[data-sell]').onclick = () => { S.dinv[key]--; addCoins(refund, 'refund'); save(); renderBuild(); renderTop(); };
      grid.appendChild(b);
    });
    return;
  }
  BCAT[bTab][1].forEach(k => {
    const D = DECOR[k]; if (!D) return; if (k === 'weed' && !sp.aq) return; if (sp.aq && (D.wall || D.top || k === 'bowl' || k === 'litter')) return;
    const b = document.createElement('button'); b.className = 'dc';
    b.appendChild(decoThumb(k, 'M'));
    const own = Object.keys(S.dinv).filter(x => x.split(':')[0] === k).reduce((t, x) => t + S.dinv[x], 0);
    b.insertAdjacentHTML('beforeend', `${D.n}<small class="fxs">${decorEffects(k,sp)}</small><span>${own ? `보관 ${own} · ` : ''}<i class="coin"></i>${D.price}~</span>`);
    b.disabled = e.decor.filter(o => !o.pend).length >= lim;
    b.onclick = () => { e.decor = e.decor.filter(o => !o.pend); delete e._pv; delete e._psub; if (e.decor.length >= lim) return; const gy = decoY(sp); e.decor.push({k, x:Math.round((40 + rnd() * 48) * encW(e) / 128), y:D.wall ? gy - 22 : null, pend:1, sz:DFX[k] && DFX[k].hide ? idealHide(sp, p.stage) : 'M'}); bSel = e.decor.length - 1; renderBuild(); };
    grid.appendChild(b);
  });
}
