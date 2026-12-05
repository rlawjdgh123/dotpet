/* ================= 사육장 화면 또렷하게 =================
   사육장 캔버스(128×96·128×170)를 화면에 1.76배처럼 딱 안 떨어지는 배율로 늘리면 픽셀마다 크기가 달라져서 도트가 깨져 보이긔.
   기기 픽셀 기준으로 정수 배율(2·3·4…배)이 되도록 화면 크기를 맞추긔. 남는 폭은 가운데 정렬. */
/* 도트 화면 표시 방식 (샤프 스케일링)
   그림을 정수배로 또렷하게 크게 그린 다음, 화면 폭에 딱 맞게 살짝만 부드럽게 줄이긔.
   칸 두께가 고르고(정수배), 화면을 100% 채우긔(남는 폭 버리지 않음). */
/* 화면은 폭 390 기준으로 고정하고 폰 폭에 맞춰 통째로 확대·축소하긔(viewport width=390). 그래서 CSS 1px이 실제 화면 픽셀 몇 개인지는
   devicePixelRatio × (폰 실제 폭 ÷ 390)이긔. 도트를 정수배로 그릴 때 이 값을 써야 안 뭉개지긔 */
function realDpr(){
  const d = window.devicePixelRatio || 1;
  if (!matchMedia('(pointer:coarse)').matches) return d;   // 컴퓨터는 viewport 설정을 안 따르니 그대로
  const land = innerWidth > innerHeight, sw = land ? Math.max(screen.width, screen.height) : Math.min(screen.width, screen.height);
  const k = sw / (document.documentElement.clientWidth || innerWidth || 390);
  return d * (k > .5 && k < 4 ? k : 1);
}
function fitLcd(){
  const c = $('lcd'); if (!c || !c.parentElement) return;
  const dpr = realDpr(), W = c.width / RES, H = c.height / RES;
  const par = c.parentElement, ps = getComputedStyle(par), boxW = (par.clientWidth - parseFloat(ps.paddingLeft || 0) - parseFloat(ps.paddingRight || 0)) || 360, tall = c.classList.contains('tall-enclosure');
  const cssW = tall ? Math.min(boxW, Math.min(innerHeight * .46, 380) * W / H) : boxW;
  const R = Math.max(4, 4 * Math.ceil(cssW * dpr / (W * 4)));   // 4의 배수: 1.5배 확대에서도 정수 칸
  if (R !== RES){ RES = R; if (typeof drawScene === 'function') try { drawScene(); } catch (e){} }
  const w = cssW + 'px', h = cssW * (c.height / RES) / W + 'px';
  if (c.style.width !== w) c.style.width = w;
  if (c.style.height !== h) c.style.height = h;
  c.style.marginLeft = c.style.marginRight = 'auto';
}
/* 작은 그림 캔버스(src)를 보이는 캔버스(dst)에 같은 방식으로 옮기긔: 정수배 확대 → 화면 크기로 부드럽게 맞춤 */
var PRES_TMP;   // 위쪽 파일에서 먼저 불려도 되게 var + 지연 생성
function presentPixels(src, dst){
  if (!src || !dst || !src.width || !src.height) return;
  const dpr = realDpr(), cw = dst.clientWidth, ch = dst.clientHeight; if (!cw || !ch) return;
  const D = Math.round(cw * dpr), Dh = Math.round(ch * dpr); if (dst.width !== D) dst.width = D; if (dst.height !== Dh) dst.height = Dh;
  const k = Math.max(1, Math.ceil(Math.max(D / src.width, Dh / src.height)));
  PRES_TMP = PRES_TMP || new WeakMap(); let t = PRES_TMP.get(dst); if (!t){ t = document.createElement('canvas'); PRES_TMP.set(dst, t); }
  if (t.width !== src.width * k) t.width = src.width * k; if (t.height !== src.height * k) t.height = src.height * k;
  const tg = t.getContext('2d'); tg.imageSmoothingEnabled = false; tg.clearRect(0, 0, t.width, t.height); tg.drawImage(src, 0, 0, t.width, t.height);
  const g = dst.getContext('2d'); g.imageSmoothingEnabled = true; g.clearRect(0, 0, D, Dh); g.drawImage(t, 0, 0, D, Dh);
}
/* 사진(일기·포즈)은 예전 크기(2배)로 줄여서 저장하긔: 저장 용량이 커지지 않게 */
function lcdShot(){ const c = $('lcd'), k = RES / 2, t = document.createElement('canvas'); t.width = Math.round(c.width / k); t.height = Math.round(c.height / k);
  const g = t.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(c, 0, 0, t.width, t.height); return t.toDataURL('image/png'); }
(function(){
  const c = $('lcd'); if (!c) return;
  new MutationObserver(fitLcd).observe(c, {attributes:true, attributeFilter:['width', 'height', 'class']});
  if (window.ResizeObserver && c.parentElement) new ResizeObserver(fitLcd).observe(c.parentElement);
  addEventListener('resize', fitLcd);
  fitLcd();
})();

/* ================= 사육장 확대·축소 + 생물 터치 판정 =================
   배율은 1·1.5·2배만(RES가 4의 배수라 그림 1픽셀이 늘 정수 칸으로 떨어져서 안 뭉개지긔). 확대하면 화면이 생물을 따라가긔.
   +/− 버튼, 두 손가락 벌리기·좁히기로 바꾸긔. 사육장을 눌렀을 때는 생물 그림 위를 눌렀을 때만 만지는 걸로 치긔. */
const ZOOMS = [1, 1.5, 2];
const cam = {x:0, y:0, z:1};
function zoomK(){ return ZOOMS[Math.max(0, Math.min(ZOOMS.length - 1, S.zoomI || 0))]; }
function applyZoom(extraH, hasPet){
  const z = hasPet ? zoomK() : 1, H = 96 + extraH, R = RES;
  if (z === 1){ cam.x = cam.y = 0; }
  else {
    const fx = actor.x ?? SW / 2, fy = (actor.lastY ?? 80) + extraH - 12;
    const tx = Math.max(0, Math.min(SW - SW / z, fx - SW / 2 / z)), ty = Math.max(0, Math.min(H - H / z, fy - H / z * .6));
    if (cam.z !== z){ cam.x = tx; cam.y = ty; } else { cam.x += (tx - cam.x) * .15; cam.y += (ty - cam.y) * .15; }
  }
  cam.z = z;
  const ox = Math.round(cam.x), oy = Math.round(cam.y);
  L.setTransform(R * z, 0, 0, R * z, -ox * R * z, -oy * R * z); L.imageSmoothingEnabled = false;
  cam.ox = ox; cam.oy = oy;
}
function setZoom(d){ const i = Math.max(0, Math.min(ZOOMS.length - 1, (S.zoomI || 0) + d)); if (i === (S.zoomI || 0)) return; S.zoomI = i; const zb = $('zoomBar'); if (zb){ $('bZoomOut').disabled = i === 0; $('bZoomIn').disabled = i === ZOOMS.length - 1; } }
const HITC = new WeakMap();
function bufBox(b){
  let h = HITC.get(b); if (h) return h; let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1;
  for (let y = 0; y < b.h; y++) for (let x = 0; x < b.w; x++) if (b.c[y * b.w + x]){ if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  const R = b.res || 1; h = x1 < 0 ? null : {x0:x0 / R, x1:(x1 + 1) / R, y0:y0 / R, y1:(y1 + 1) / R, w:b.w / R}; HITC.set(b, h); return h;
}
function petHitBox(b, px, oy, flip, M){
  const h = bufBox(b); if (!h) return null; const sx = M.sx || 1, sy = M.sy || 1;
  let x0 = flip ? h.w - h.x1 : h.x0, x1 = flip ? h.w - h.x0 : h.x1;
  x0 = px - 42 + x0; x1 = px - 42 + x1; const cx = (x0 + x1) / 2; x0 = cx + (x0 - cx) * sx; x1 = cx + (x1 - cx) * sx;
  return {x0:x0 - 3, x1:x1 + 3, y0:oy + h.y0 * sy - 3, y1:oy + h.y1 + 3};
}
function lcdHitsPet(e){
  const p = curPet(); if (!p) return false; const sp = SPI[p.sp]; if (sp.colony || !actor.hit) return true;   // 무리 생물은 사육장 어디를 눌러도
  const r = lcd.getBoundingClientRect(), H = lcd.height / RES, z = cam.z || 1;
  const wx = (e.clientX - r.left) / r.width * SW / z + (cam.ox || 0), wy = (e.clientY - r.top) / r.height * H / z + (cam.oy || 0) - (actor.extraH || 0);
  const b = actor.hit; return wx >= b.x0 && wx <= b.x1 && wy >= b.y0 && wy <= b.y1;
}
let pinch = null;
function pinchOn(){ return !!pinch; }
(function(){
  const c = $('lcd'); if (!c) return;
  const pts = new Map();
  c.addEventListener('pointerdown', e => { pts.set(e.pointerId, [e.clientX, e.clientY]); if (pts.size === 2){ const [a, b] = [...pts.values()]; pinch = {d:Math.hypot(a[0] - b[0], a[1] - b[1])}; } });
  c.addEventListener('pointermove', e => { if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, [e.clientX, e.clientY]); if (pinch && pts.size >= 2){ const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (d / pinch.d > 1.3){ setZoom(1); pinch.d = d; } else if (d / pinch.d < .77){ setZoom(-1); pinch.d = d; } } });
  const up = e => { pts.delete(e.pointerId); if (pts.size === 0) setTimeout(() => { pinch = null; }, 50); };
  c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
  if ($('bZoomIn')){ $('bZoomIn').onclick = () => setZoom(1); $('bZoomOut').onclick = () => setZoom(-1); setZoom(0); $('bZoomOut').disabled = !(S.zoomI > 0); }
})();
