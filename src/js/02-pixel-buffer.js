/* ================= 픽셀 버퍼 ================= */
class Buf {
  constructor(w, h, res = 1){ this.w = w; this.h = h; this.res = res; this.c = new Array(w * h).fill(null); this.t = new Uint8Array(w * h); }
  set(x, y, col, tag = 1){ x = Math.floor(x); y = Math.floor(y); if (x < 0 || y < 0 || x >= this.w || y >= this.h) return; const i = y * this.w + x; this.c[i] = col; this.t[i] = tag; this._cv = null; }
  get(x, y){ if (x < 0 || y < 0 || x >= this.w || y >= this.h) return null; return this.c[y * this.w + x]; }
  tag(x, y){ if (x < 0 || y < 0 || x >= this.w || y >= this.h) return 0; return this.t[y * this.w + x]; }
  ell(cx, cy, rx, ry, col, tag = 1){
    rx = Math.max(.5, rx); ry = Math.max(.5, ry);
    for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++){
      const dx = (x + .5 - cx) / rx, dy = (y + .5 - cy) / ry; if (dx * dx + dy * dy <= 1) this.set(x, y, col, tag);
    }
  }
  rect(x, y, w, h, col, tag = 1){ for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.set(x + i, y + j, col, tag); }
  line(x0, y0, x1, y1, col, tag = 1, th = 1){
    const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1) * 2;
    for (let i = 0; i <= n; i++){ const x = x0 + (x1 - x0) * i / n, y = y0 + (y1 - y0) * i / n; if (th <= 1.2) this.set(x, y, col, tag); else this.ell(x, y, th / 2, th / 2, col, tag); }
  }
  each(fn){ for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++){ const i = y * this.w + x; if (this.c[i]) fn(x, y, i, this.t[i]); } }
  outline(col){
    const add = [];
    for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++){
      if (this.c[y * this.w + x]) continue;
      let nc = null;
      for (const [dx, dy] of [[0, -1], [-1, 0], [1, 0], [0, 1]]){ const t = this.tag(x + dx, y + dy); if (t && t !== 9){ nc = this.get(x + dx, y + dy); break; } }
      if (nc) add.push([x, y, col === OUT ? mix(shade(nc, -.62), OUT, .4) : col]);
    }
    add.forEach(([x, y, c]) => this.set(x, y, c, 8));
  }
  shade3d(){
    const w = this.w, h = this.h, out = this.c.slice(), em = i => !this.c[i] || this.t[i] === 8 || this.t[i] === 9;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++){
      const i = y * w + x, c = this.c[i], t = this.t[i];
      if (!c || t === 5 || t === 6 || t === 8 || t === 9) continue;
      const up = y === 0 || em(i - w), dn = y === h - 1 || em(i + w), dn2 = y >= h - 2 || em(i + 2 * w), lf = x === 0 || em(i - 1);
      if (up) out[i] = shade(c, .26); else if (dn) out[i] = shade(c, -.24); else if (dn2) out[i] = shade(c, -.1); else if (lf) out[i] = shade(c, .1);
    }
    this.c = out; this._cv = null;
  }
  recolor(fn){ this.each((x, y, i, t) => { const c = fn(x, y, this.c[i], t); if (c) this.c[i] = c; }); this._cv = null; }
  // 픽셀을 한 번만 오프스크린 캔버스에 구워두고, 매 프레임은 drawImage 한 번으로 그리긔
  bake(){
    const mk = flip => { const cv = document.createElement('canvas'); cv.width = this.w; cv.height = this.h; const g = cv.getContext('2d'); let last = null;
      for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++){ const c = this.c[y * this.w + x]; if (!c) continue; if (c !== last){ g.fillStyle = c; last = c; } g.fillRect(flip ? this.w - 1 - x : x, y, 1, 1); }
      return cv; };
    return mk;
  }
  draw(ctx, ox, oy, flip = false, alpha = 1){
    if (!this._cv) this._cv = [];
    const k = flip ? 1 : 0; if (!this._cv[k]) this._cv[k] = this.bake()(flip);
    ctx.imageSmoothingEnabled = false;
    if (alpha !== 1) ctx.globalAlpha = alpha;
    const R = this.res || 1;   // 2배 해상도 그림은 논리 크기(w/2)로 그려서, 2배 캔버스에서 1:1 픽셀이 되게
    if (R === 1) ctx.drawImage(this._cv[flip ? 1 : 0], Math.round(ox), Math.round(oy));
    else ctx.drawImage(this._cv[flip ? 1 : 0], Math.round(ox * R) / R, Math.round(oy * R) / R, this.w / R, this.h / R);
    if (alpha !== 1) ctx.globalAlpha = 1;
  }
}
