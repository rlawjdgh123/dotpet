/* ================= 사육장 화면 또렷하게 =================
   사육장 캔버스(128×96·128×170)를 화면에 1.76배처럼 딱 안 떨어지는 배율로 늘리면 픽셀마다 크기가 달라져서 도트가 깨져 보이긔.
   기기 픽셀 기준으로 정수 배율(2·3·4…배)이 되도록 화면 크기를 맞추긔. 남는 폭은 가운데 정렬. */
function fitLcd(){
  const c = $('lcd'); if (!c || !c.parentElement) return;
  const dpr = window.devicePixelRatio || 1, W = c.width, H = c.height;
  const boxW = c.parentElement.clientWidth || 360, tall = c.classList.contains('tall-enclosure');
  const maxH = tall ? Math.max(Math.min(innerHeight * .46, 380), H / dpr) : 1e9;
  const k = Math.max(1, Math.floor(Math.min(boxW * dpr / W, maxH * dpr / H)));
  const w = k * W / dpr + 'px', h = k * H / dpr + 'px';
  if (c.style.width !== w) c.style.width = w;
  if (c.style.height !== h) c.style.height = h;
  c.style.marginLeft = c.style.marginRight = 'auto';
}
(function(){
  const c = $('lcd'); if (!c) return;
  new MutationObserver(fitLcd).observe(c, {attributes:true, attributeFilter:['width', 'height', 'class']});
  if (window.ResizeObserver && c.parentElement) new ResizeObserver(fitLcd).observe(c.parentElement);
  addEventListener('resize', fitLcd);
  fitLcd();
})();

/* ================= 사육장 확대·축소 + 생물 터치 판정 =================
   배율은 1·1.5·2배만(2배 캔버스에서 그림 1픽셀이 2·3·4칸으로 딱 떨어져서 안 뭉개지긔). 확대하면 화면이 생물을 따라가긔.
   +/− 버튼, 두 손가락 벌리기·좁히기로 바꾸긔. 사육장을 눌렀을 때는 생물 그림 위를 눌렀을 때만 만지는 걸로 치긔. */
const ZOOMS = [1, 1.5, 2];
const cam = {x:0, y:0, z:1};
function zoomK(){ return ZOOMS[Math.max(0, Math.min(ZOOMS.length - 1, S.zoomI || 0))]; }
function applyZoom(extraH, hasPet){
  const z = hasPet ? zoomK() : 1, H = 96 + extraH, R = RES;
  if (z === 1){ cam.x = cam.y = 0; }
  else {
    const fx = actor.x ?? 64, fy = (actor.lastY ?? 80) + extraH - 12;
    const tx = Math.max(0, Math.min(128 - 128 / z, fx - 64 / z)), ty = Math.max(0, Math.min(H - H / z, fy - H / z * .6));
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
  const wx = (e.clientX - r.left) / r.width * 128 / z + (cam.ox || 0), wy = (e.clientY - r.top) / r.height * H / z + (cam.oy || 0) - (actor.extraH || 0);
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
