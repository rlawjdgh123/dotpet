/* ================= 스프라이트 ================= */
const OUT = '#1A1410';
function cellDot(x, y, n, seed, thr = 1, w = 1){
  const cx = Math.floor(x / n), cy = Math.floor(y / n);
  if (hash(cx, cy, seed + 1) > thr) return false;
  const px = cx * n + Math.floor(hash(cx, cy, seed) * Math.max(1, n - w)), py = cy * n + Math.floor(hash(cy, cx, seed + 7) * Math.max(1, n - 1));
  return x >= px && x < px + w && y === py;
}
function patColor(pat, x, y, base, c, by, bh, s){
  const k = Math.max(1, s);
  switch (pat){
    case 'ocell': return cellDot(x, y, 4, 17, .55) ? c.light : (cellDot(x + 2, y + 2, 4, 17, .35) ? c.dark : null);
    case 'ackie': return cellDot(x, y, 3, 19, .7) ? c.light : ((x + y) % 3 === 0 ? c.dark : null);
    case 'tegu': return Math.floor((x + 1) / (3.5 * k)) % 2 === 0 ? (cellDot(x, y, 2, 23, .5) ? c.light : null) : (y < by && (x + y) % 3 !== 0 ? c.light : null);
    case 'cham': return Math.floor((x + 3) / (4.2 * k)) % 3 === 0 ? c.light : (y > by + bh * .2 && x % 3 === 0 ? c.dark : null);
    case 'jband': return Math.floor((x + 2) / Math.max(3, 3.4 * k)) % 2 === 0 ? c.dark : null;
    case 'harpin': return (y < by - bh * .55) ? c.light : ((y > by && hash(Math.floor(x / 3), Math.floor(y / 2), 3) < .45) ? c.light : null);
    case 'harle': return (y > by && hash(Math.floor(x / 3), Math.floor(y / 2), 3) < .45) ? c.light : null;
    case 'dalma': return cellDot(x, y, 4, 7, .6) ? c.dark : null;
    case 'pin': return (y < by - bh * .55) ? c.light : null;
    case 'lily': return hash(Math.floor(x / 3), Math.floor(y / 3), 5) < .25 ? '#F6F2EA' : null;
    case 'retic': return ((x + y) % 4 === 0 || (x - y + 40) % 5 === 0) ? c.dark : null;
    case 'stripeR': return (y < by - bh * .45) ? c.dark : ((x + y) % 6 === 0 ? c.dark : null);
    case 'blotch': return hash(Math.floor(x / 3), Math.floor(y / 2), 9) < .3 ? c.light : null;
    case 'bandsF': return (Math.floor(x / (3 * k)) % 2 === 0 && y < by + bh * .3) ? c.dark : null;
    case 'spots': return cellDot(x, y, 3, 11, .75) ? c.dark : null;
    case 'leo': return cellDot(x, y, 3, 13, .9) || cellDot(x, y - 1, 3, 13, .4) ? c.dark : null;
    case 'leoS': return cellDot(x, y, 4, 13, .55) ? c.dark : null;
    case 'bandsW': return Math.floor((x + 1) / (3.5 * k)) % 2 === 0 ? c.dark : null;
    case 'bandsS': return y < by - bh * .5 ? c.light : (Math.floor((x + 1) / (3.5 * k)) % 2 === 0 ? c.dark : null);
    case 'bandsB': return Math.floor(x / (3 * k)) % 2 === 0 ? c.dark : null;
    case 'tokay': return cellDot(x, y, 3, 17, .85) ? c.light : (cellDot(x, y, 4, 3, .5) ? '#F2F0EC' : null);
    case 'tokay2': return cellDot(x, y, 3, 17, .7) ? c.light : null;
    case 'day': return (y < by && cellDot(x, y, 3, 21, .7)) ? c.dark : null;
    case 'mossy': return cellDot(x, y, 3, 23, .8) ? c.dark : cellDot(x, y, 3, 29, .6) ? c.light : null;
    case 'veins': return ((x * 2 + y) % 7 === 0) ? c.light : null;
    case 'tiger': return hash(Math.floor(x / (2.5 * k)), Math.floor(y / (2.5 * k)), 61) < .38 ? c.light : null;
    case 'fire': return hash(Math.floor(x / (2.2 * k)), Math.floor(y / (2.2 * k)), 63) < .42 ? c.light : null;
    case 'emperor': return (y < by - bh * .6 || (Math.abs(y - by + bh * .1) < .6 && x % 2 === 0)) ? c.light : null;
    default: return null;
  }
}

function makeLiz(d, c, s, f, pose, extra = {}){
  const W = 84, H = 52, Gy = 46, b = new Buf(W, H);
  const S = v => v * s;
  const sleep = pose === 'sleep';
  const bl = S(d.bl), bh = S(d.bh) * 1.06 + (f % 4 < 2 ? 0 : .25), hx = S(d.hx) * 1.14, hy = S(d.hy) * 1.12, leg = S(d.leg) * (sleep ? .4 : 1);
  const bx = 38, by = Gy - leg - bh * .55;
  const dark = c.dark, base = c.base;
  // 꼬리
  const tx = bx - bl * .85, ty = by + bh * .05, tl = S(d.tl), tw = S(d.tw);
  const sway = sleep ? 0 : ((f % 4) - 1.5) * .5;
  const tail = extra.noTail ? 'none' : d.tail;
  if (tail === 'none'){ b.ell(tx, ty, Math.max(1, 1.6 * s), Math.max(1, tw * .7), base, 3); }
  else {
    const N = Math.max(4, Math.round(tl * 2));
    for (let i = 0; i <= N; i++){
      const u = i / N; let x, y, th;
      if (tail === 'curl'){ const a = u * Math.PI * 1.15, r = tl * .42; x = tx - r * Math.sin(a) - u * 1.5; y = ty - r * (1 - Math.cos(a)); th = tw * (1 - u * .7) + .5; }
      else if (tail === 'pre'){ x = tx - u * tl + (u > .72 ? (u - .72) * tl * .9 : 0); y = ty + u * 2 * s + (u > .72 ? (u - .72) * tl * .9 : 0) + Math.sin(u * 3) * sway * u; th = tw * (1 - u) + .55; }
      else if (tail === 'thick'){ x = tx - u * tl; y = ty + u * 1.5 * s + sway * u; th = tw * Math.sqrt(1 - u * .92) + .2; }
      else if (tail === 'leaf'){ x = tx - u * tl; y = ty + u * 1.5 * s + sway * u * .5; th = u < .25 ? tw * .28 + .4 : tw * Math.sin(Math.PI * (u - .25) / .75) * .9 + .45 + ((i % 3 === 0 && u > .3) ? .5 : 0); }
      else if (tail === 'stub'){ x = tx - u * tl; y = ty + u * s; th = tw * (1 - u * .4); }
      else { x = tx - u * tl; y = ty + u * 2.4 * s + Math.sin(u * 4 + f) * sway * u; th = tw * (1 - u) + .5; }
      b.ell(x, y, th / 2 + .3, th / 2 + .2, base, 3);
      if (tail === 'fin' && u > .05){ const fh = tw * .9 * (1 - u * .6); b.line(x, y - th / 2 - fh, x, y + th / 2 + fh * .6, mix(base, c.light || base, .5), 4); }
    }
  }
  // 다리 (먼쪽)
  const step = sleep ? 0 : (f % 2 ? 1.2 : -1.2) * s;
  const legT = Math.max(1.4, 1.7 * s);
  const legCol = shade(base, -.2);
  const fxp = bx + bl * .55, bxp = bx - bl * .5;
  const limb = (x0, y0, fx, col, back) => { const ex = x0 + (back ? -1.3 : 1.3) * s, ey = y0 + (Gy - y0) * .5; b.line(x0, y0, ex, ey, col, 4, legT); b.line(ex, ey, fx, Gy - .5, col, 4, Math.max(1.2, legT * .85)); };
  if (!d.nolegs){ limb(fxp + 1.5, by + bh * .2, fxp + 2.5 - step, legCol); limb(bxp + 1.5, by + bh * .2, bxp + .5 + step, legCol, true); }
  // 몸통 & 목 & 머리
  b.ell(bx, by, bl, bh, base, 1);
  const hcx = bx + bl * .86 + hx * (d.neck ? .95 : .4), hcy = by - bh * (d.neck ? .5 : .38);
  b.ell(bx + bl * .7, by - bh * .12, hx * .7, Math.min(hy, bh) * .9, base, 1);
  if (d.neck) b.ell(bx + bl * .95, by - bh * .3, hx * .7, Math.min(hy, bh) * .75, base, 1);
  b.ell(hcx, hcy, hx, hy, base, 2);
  b.ell(hcx + hx * .5, hcy + hy * .16, hx * .56, hy * .64, base, 2);
  // 배
  if (c.belly) b.recolor((x, y, col, t) => (t === 1 || t === 3) && y > by + bh * .38 ? c.belly : null);
  // 무늬
  if (c.pat && c.pat !== 'none') b.recolor((x, y, col, t) => (t === 1 || t === 3 || (t === 2 && /retic|mossy|dalma|leo|spots|tokay|veins|tiger|fire/.test(c.pat))) && col !== c.belly ? patColor(c.pat, x, y, base, c, by, bh, s) : null);
  // 다리 (가까운쪽)
  if (!d.nolegs){ limb(fxp, by + bh * .35, fxp + step, base); limb(bxp, by + bh * .35, bxp - step, base, true); }
  if (!d.nolegs && d.toe === 'pad'){ [fxp + step, bxp - step].forEach(x => b.rect(x - 1, Gy, 3, 1, shade(base, .18), 4)); }
  else if (!d.nolegs && d.toe === 'claw'){ [fxp + step, bxp - step].forEach(x => { b.set(x + 1, Gy, base, 4); b.set(x - 1, Gy, base, 4); }); }
  // 특징
  if (d.crest === 1){ for (let x = Math.floor(bx - bl * .6); x < hcx + hx * .2; x += 2){ let y = 0; while (y < H && !b.get(x, y)) y++; if (y < H) b.set(x, y - 1, shade(base, .1), 1); } b.set(hcx + hx * .1, hcy - hy - 1, shade(base, .2), 2); b.set(hcx + hx * .35, hcy - hy - 1, shade(base, .2), 2); }
  if (d.casque){ for (let i = 0; i < 5; i++) b.line(hcx - hx * (.9 - i * .18), hcy - hy * .3, hcx - hx * (.75 - i * .1), hcy - hy - S(3.2) + i * S(.55), shade(base, .05), 2, 1); }
  if (d.dewlap){ b.ell(hcx - hx * .05, hcy + hy * .95, hx * .5, hy * .62, mix(base, c.light, .35), 2); }
  if (d.crest === 2){ for (let x = Math.floor(bx - bl * .5); x < bx + bl * .9; x += 2){ let y = 0; while (y < H && !b.get(x, y)) y++; if (y < H){ b.set(x, y - 1, shade(base, .15), 1); b.set(x, y - 2, shade(base, .25), 1); } } }
  if (d.spiny){ for (let i = 2; i < 12; i += 2){ const x = Math.floor(tx - i * s * 1.1); let y = 0; while (y < H && !b.get(x, y)) y++; if (y < H) b.set(x, y - 1, shade(base, -.15), 3); } }
  if (d.bumps){ b.ell(hcx - hx * .55, hcy - hy * .75, 1.2 * s + .3, 1.1 * s + .3, shade(base, -.05), 2); }
  if (d.brow){ b.set(hcx + hx * .2, hcy - hy - 1, base, 2); b.set(hcx + hx * .45, hcy - hy - 1.5, base, 2); }
  if (d.spikes){ for (let x = Math.floor(bx - bl * .7); x < bx + bl * .8; x += 2){ b.set(x, by + bh * .2 + bh * .75, shade(base, -.1), 1); } for (let i = 0; i < 4; i++) b.set(hcx - hx * .2 + i * 1.4, hcy + hy + .5, extra.beard ? '#1A1A1A' : shade(base, -.25), 2); }
  if (d.warts){ for (let x = Math.floor(bx - bl * .7); x < bx + bl * .7; x += 2) b.set(x, by + bh * .05, c.light, 1); }
  if (d.gills){ const gc = c.gill || '#E8506A'; [-1, 0, 1].forEach(k => { const gx = hcx - hx * .6, gy = hcy - hy * .2 + k * 1.6 * s; b.line(gx, gy, gx - 3 * s * (d.gillK || 1), gy - 2.2 * s * (d.gillK || 1) + k * 1.2 * s, gc, 5); b.set(gx - 3 * s * (d.gillK || 1) - 1, gy - 2.2 * s * (d.gillK || 1) + k * 1.2 * s - 1, gc, 5); b.set(gx - 1.5 * s, gy - 1.6 * s + k * s, shade(gc, .3), 5); }); }
  // 눈
  const er = Math.max(1.1, S(d.eye) * 1.2), ex = hcx + hx * .18, ey = hcy - hy * .25;
  const blink = sleep || (f % 24 === 0 && d.pupil !== 'dot');
  const dk = shade(base, -.48);
  if (blink){ b.line(ex - er, ey + .4, ex + er, ey + .4, dk, 6); b.set(ex - er, ey - .4, dk, 6); b.set(ex + er, ey - .4, dk, 6); }
  else {
    if (er >= 1.5) b.ell(ex, ey, er + .7, er + .7, shade(base, -.3), 6);
    const ec = c.eye || '#C8B060';
    b.ell(ex, ey, er, er, ec, 5);
    if (er >= 1.6) b.ell(ex, ey + er * .5, er * .85, er * .45, shade(ec, -.2), 5);
    const pd = '#120E0A';
    if (d.pupil === 'round' || d.pupil === 'dot') b.ell(ex + (er > 1.3 ? .3 : 0), ey, Math.max(.6, er * .5), Math.max(.6, er * .5), pd, 5);
    else b.line(ex + .3, ey - er + .6, ex + .3, ey + er - .6, pd, 5);
    b.set(ex - er * .4, ey - er * .45, '#FFFFFF', 5);
    if (er >= 2) { b.set(ex - er * .4 + 1, ey - er * .45, '#FFFFFF', 5); b.set(ex + er * .45, ey + er * .4, '#FFFFFF', 5); }
  }
  // 콧구멍 & 입(미소)
  b.set(hcx + hx * 1.0, hcy - hy * .02, dk, 6);
  const mx0 = hcx + hx * 1.03, my = hcy + hy * .36;
  b.line(mx0, my, hcx - hx * .02, my + (d.gills ? .6 : .2), dk, 6);
  b.set(hcx - hx * .1, my - .6, dk, 6);
  if (d.tongue && !sleep && f % 8 < 2){ b.line(mx0 + 1, my, mx0 + 3.5 * s, my - .5, '#3A6AE8', 9); b.set(mx0 + 3.5 * s, my - 1, '#2A4AC8', 9); }
  if (d.fork && !sleep && f % 6 < 2){ b.line(mx0 + 1, my - .5, mx0 + 4 * s, my - .5, '#E8607A', 9); b.set(mx0 + 4 * s + 1, my - 1.5, '#E8607A', 9); b.set(mx0 + 4 * s + 1, my + .5, '#E8607A', 9); }
  if (pose === 'shed') b.recolor((x, y, col, t) => t && t !== 5 ? mix(col, '#E8E4DC', .5) : null);
  if (extra.glow){ b.recolor((x, y, col, t) => t !== 5 ? mix(col, '#7CFF9A', .55) : null); }
  b.outline(extra.glow ? '#1E8A4A' : OUT);
  return b;
}

function frogPat(c, x, y, t, by, h, s){
  const k = Math.max(1, s), back = y < by + h * .35;
  switch (c.pat){
    case 'blotch': return back && hash(Math.floor(x / 3), Math.floor(y / 2), 31) < .38 ? (hash(Math.floor(x / 3), 0, 2) < .5 ? c.dark : c.light) : null;
    case 'spots': return cellDot(x, y, 3, 41, .8) || cellDot(x + 1, y, 3, 41, .8) ? c.dark : null;
    case 'bands': return Math.floor((x + y * .6) / (2.6 * k)) % 2 === 0 ? c.dark : null;
    case 'milk': return back && Math.floor((x - y * .5) / (2.8 * k)) % 3 === 0 ? c.dark : null;
    case 'redeye': return (t === 1 && y > by + h * .05 && y < by + h * .45) ? (x % 4 === 0 ? '#F2E26A' : c.light) : null;
    case 'stripes': return y < by - h * .45 ? c.light : cellDot(x, y, 3, 43, .5) ? c.dark : null;
    case 'tomato': return y < by - h * .35 ? c.dark : null;
    default: return null;
  }
}
function makeFrog(d, c, s, f, pose, extra = {}){
  const W = 84, H = 52, Gy = 46, b = new Buf(W, H);
  const S = v => v * s, sleep = pose === 'sleep';
  const ty = d.type || 'round';
  const w = S(d.w) * 1.22, h = S(d.h) * 1.22 * (f % 4 < 2 ? 1 : 1.04), cx = 40;
  const legC = shade(c.base, -.14);
  const by = Gy - h * (ty === 'flat' ? .8 : .96);
  // 뒷발 + 정강이
  const foot = ty === 'dart' || ty === 'tree' ? w * .8 : w * .6;
  b.line(cx - w * .35, Gy - .5, cx - w * .35 - foot, Gy - .5, legC, 4, Math.max(1.2, 1.4 * s));
  b.line(cx - w * .2, Gy - h * .35, cx - w * .45, Gy - 1, legC, 4, Math.max(1.5, 1.9 * s));
  // 몸 + 머리
  inkPart(b,ty === 'tree' || ty === 'dart' ? 'treeFrog' : 'bullfrog',cx - w * .12, by, w * .78, h, c.base, 1);
  inkPart(b,'frogJaw',cx + w * .5, by + h * .2, w * .56, h * .72, c.base, 2);
  // 허벅지
  inkPart(b,'haunch',cx - w * .42, Gy - h * .5, w * .38, h * .42, legC, 4);
  b.recolor((x, y, col, t) => (t === 1 || t === 2) && y > by + h * .42 ? c.belly : null);
  if (c.pat && c.pat !== 'none') b.recolor((x, y, col, t) => (t === 1 || t === 2 || t === 4) && col !== c.belly ? frogPat(c, x, y, t, by, h, s) : null);
  // 앞발
  const ax = cx + w * .55;
  b.line(ax - S(.5), by + h * .45, ax + S(1.2), Gy - .5, c.base, 4, Math.max(1.3, 1.6 * s));
  if (d.pads){ const pc = c.pad || shade(c.base, .3); b.ell(ax + S(1.2) + .5, Gy - .3, S(.9) + .4, S(.6) + .2, pc, 4); b.ell(cx - w * .35 - foot, Gy - .3, S(.8) + .4, S(.6) + .2, pc, 4); }
  // 눈 돌기
  const er = Math.max(1.6, S(d.eye || 1.8) * 1.3), ex = cx + w * .5, ey = by - h * .55 + (ty === 'flat' ? h * .45 : 0);
  b.ell(ex, ey + er * .35, er + S(.7), er + S(.5), c.base, 2);
  if (d.horn){ b.set(ex - 1, ey - er - 1.5, c.base, 2); b.set(ex, ey - er - 2.2, c.base, 2); }
  if (d.ridge) b.line(ex - er - 1, ey - er - .5, ex + er, ey - er - .5, shade(c.base, .15), 2);
  // 입 & 콧구멍
  const dk = shade(c.base, -.5);
  const mw = ty === 'round' || ty === 'flat' ? w * 1.0 : w * .55;
  b.line(cx + w * 1.03, by + h * .32, cx + w * 1.03 - mw, by + h * .42, dk, 6);
  b.set(cx + w * 1.03 - mw - .8, by + h * .3, dk, 6);
  b.set(cx + w * .96, by + h * .02, dk, 6);
  // 눈
  if (sleep){ b.line(ex - er, ey + .5, ex + er, ey + .5, dk, 6); }
  else {
    b.ell(ex, ey, er + .6, er + .6, shade(c.base, -.3), 6);
    b.ell(ex, ey, er, er, c.eye, 5);
    if (d.pupil === 'v') b.ell(ex + .2, ey, Math.max(.6, er * .32), er * .75, '#120E0A', 5);
    else if (d.pupil === 'round') b.ell(ex + .2, ey, er * .66, er * .66, '#120E0A', 5);
    else b.ell(ex + .2, ey + .2, er * .6, Math.max(.6, er * .38), '#120E0A', 5);
    b.set(ex - er * .4, ey - er * .45, '#FFFFFF', 5);
    if (er >= 2) b.set(ex - er * .4 + 1, ey - er * .45, '#FFFFFF', 5);
  }
  if (extra.glow) b.recolor((x, y, col, t) => mix(col, '#7CFF9A', .5));
  b.outline(OUT);
  return b;
}

function makeRod(d, c, s, f, pose, extra = {}){
  const W = 84, H = 52, Gy = 46, b = new Buf(W, H);
  const S = v => v * s, sleep = pose === 'sleep';
  const bl = S(d.bl) * (sleep ? .9 : 1), bh = S(d.bh) * (f % 4 < 2 ? 1 : 1.03), hx = S(d.hx), hy = S(d.hy);
  const bx = 40, by = Gy - bh * .95;
  // 꼬리
  if (d.tail === 'long'){ const tl = S(d.tl); for (let i = 0; i <= tl * 2; i++){ const u = i / (tl * 2); b.set(bx - bl * .9 - u * tl, by + bh * .4 + u * (sleep ? 1 : -2) * s + Math.sin(u * 5 + f) * .8, d.tuft && u > .75 ? c.dark : mix(c.base, '#F0B0A8', .5), 3); } if (d.tuft) b.ell(bx - bl * .9 - tl, by + bh * .4 - 2 * s, 1.2, 1, c.dark, 3); }
  else if (d.tail === 'bushy'){ const tl = S(d.tl); for (let i = 0; i <= 8; i++){ const u = i / 8; b.ell(bx - bl * .85 - u * tl, by - bh * .1 - Math.sin(u * 2.2) * tl * .35, S(1.5) + u * S(.9), S(1.5) + u * S(.9), c.base, 3); } }
  else if (d.tail !== 'none') b.ell(bx - bl * .92, by + bh * .3, 1, 1, mix(c.base, '#F0B0A8', .4), 3);
  // 몸
  inkPart(b,d.tuft || d.fluff ? 'fluffy' : 'fur',bx, by, bl, bh, c.base, 1);
  const hcx = bx + bl * .78, hcy = by - bh * .25 + (sleep ? bh * .3 : 0);
  if (!sleep) inkPart(b,'geckoFace',hcx, hcy, hx, hy, c.base, 2); else inkPart(b,'fur',hcx - hx * .3, hcy, hx * .9, hy * .9, c.base, 2);
  b.ell(hcx + hx * .65, hcy + hy * .2, hx * .55, hy * .55, c.base, 2);
  if (extra.cheek){ b.ell(hcx + hx * .1, hcy + hy * .5, hx * .7, hy * .6, mix(c.base, c.belly, .3), 2); }
  // 귀
  const er = S(d.ear);
  inkPart(b,'ear',hcx - hx * .25, hcy - hy * .85, er, er * 1.1, c.base, 2); b.ell(hcx - hx * .25, hcy - hy * .85, Math.max(.5, er * .55), Math.max(.5, er * .6), '#F2A8A8', 6);
  // 무늬
  b.recolor((x, y, col, t) => {
    if (t !== 1 && t !== 2) return null;
    if (c.pat === 'belly' && y > by + bh * .2) return c.belly;
    if (c.pat === 'dorsal'){ if (y > by + bh * .25) return c.belly; if (Math.abs(y - (by - bh * .75)) < 1 && t === 1) return c.dark; }
    if (c.pat === 'panda' && t === 1 && Math.abs(x - bx) < bl * .45) return c.dark;
    if (c.pat === 'panda' && t === 2 && x < hcx) return c.dark;
    if (c.pat === 'broken' && hash(Math.floor(x / 3), Math.floor(y / 3), 41) < .35) return c.dark;
    if (c.pat === 'brow'){ if (y > by + bh * .15) return c.belly; if (t === 2 && y < hcy - hy * .2 && x > hcx) return c.belly; }
    if (c.pat === 'face'){ if (y > by + bh * .15 || (t === 2 && x > hcx - hx * .2)) return c.belly; }
    return null;
  });
  if (c.fluffy){ const add = []; b.each((x, y, i, t) => { if ((t === 1) && hash(x, y, 5) < .3) add.push([x + (hash(x, y, 1) < .5 ? -1 : 1), y - 1]); }); add.forEach(([x, y]) => { if (!b.get(x, y)) b.set(x, y, c.base, 1); }); }
  // 발
  if (!sleep){ const st = (f % 2 ? 1 : -1) * .8 * s; [[bx + bl * .45 + st, 0], [bx - bl * .4 - st, 0]].forEach(([x]) => b.rect(x - 1, Gy - 1, 2, 2, '#F2B0A8', 4)); }
  // 눈/코
  const ex = hcx + hx * .35, ey = hcy - hy * .15;
  if (sleep || f % 20 === 0) b.line(ex - 1, ey, ex + 1, ey, '#2A1A14', 5);
  else { const ers = Math.max(.8, S(.9) * (d.eyeK || 1)); b.ell(ex, ey, ers, ers, c.red ? '#C8283A' : '#120E0A', 5); if (s > .7 || d.eyeK) b.set(ex - .5, ey - .7, '#FFFFFF', 5); }
  b.set(hcx + hx * 1.15, hcy + hy * .15, '#E87A8A', 5);
  if (!sleep){ b.set(hcx + hx * 1.15 + 1, hcy + hy * .05, '#D8D0C8', 9); b.set(hcx + hx * 1.15 + 2, hcy + hy * .25, '#D8D0C8', 9); }
  b.outline(OUT);
  return b;
}

function makeHedge(c, s, f, pose){
  const W = 84, H = 52, Gy = 46, b = new Buf(W, H), S = v => v * s, sleep = pose === 'sleep';
  const bl = S(8), bh = S(5.5) * (f % 4 < 2 ? 1 : 1.03), bx = 40, by = Gy - bh * .9;
  inkPart(b,'quills',bx, by, bl, bh, c.base, 1);
  b.recolor((x, y) => { const h = hash(x, y, 51); return (x + y) % 3 === 0 ? c.light : h < .35 ? c.dark : null; });
  if (!sleep){
    const fx = bx + bl * .85;
    inkPart(b,'muzzle',fx, by + bh * .3, S(3.6), S(3), c.face, 2); b.ell(fx + S(2.6), by + bh * .45, S(2), S(1.6), c.face, 2);
    b.set(fx + S(4.5), by + bh * .42, '#1A1210', 5);
    b.set(fx + S(1), by + bh * .1, c.red ? '#C8283A' : '#120E0A', 5);
    b.ell(fx - S(1.2), by - bh * .1, S(1), S(1), mix(c.face, '#C89A8A', .4), 6);
    const st = (f % 2 ? 1 : -1) * .8 * s; [bx + bl * .5 + st, bx - bl * .5 - st].forEach(x => b.rect(x - 1, Gy - 1, 2, 2, c.face, 4));
  }
  b.outline(OUT);
  return b;
}

function makeIso(look, c, s, f, rolled){
  const b = new Buf(16, 12), S = v => v * s;
  const L = S(5.4), Wd = S(3.3), cx = 8, cy = 6;
  const segW = Math.max(1.5, S(1.35));
  const seg = x => Math.floor((x - cx + L) / segW);
  const patf = (x, y) => {
    switch (look){
      case 'zebra': return seg(x) % 2 ? c.dark : null;
      case 'cow': return (cellDot(x, y, 3, 9, .8, 2) || cellDot(x, y + 1, 3, 9, .8, 2)) ? c.dark : null;
      case 'potion': return (seg(x) % 2 === 0 && Math.abs(y - cy) < Wd * .5) ? c.dark : null;
      case 'panda': return (x > cx + L * .45 || x < cx - L * .55) ? c.dark : (Math.abs(y - cy) >= Wd * .5 && seg(x) % 2 === 0 ? c.dark : null);
      case 'ducky': return x > cx + L * .5 ? shade(c.base, .2) : null;
      case 'gestroi': return (Math.abs(Math.abs(y - cy) - Wd * .45) < .7 && seg(x) % 2 === 0) ? c.light : null;
      case 'klugii': return x > cx + L * .45 ? c.light2 : (Math.abs(y - cy) >= Wd * .45 && seg(x) % 2 === 0 ? c.light : null);
      case 'papaya': return (cellDot(x, y, 3, 13, .7, 2)) ? c.dark : null;
      case 'ember': case 'hoff': return Math.abs(y - cy) >= Wd * .6 ? c.dark : null;
      default: return null;
    }
  };
  if (rolled){
    inkPart(b,'spiral',cx, cy, S(3), S(3), c.base, 1);
    b.recolor((x, y) => patf(x, y) || ((x - cx) % 2 === 0 ? shade(c.base, -.12) : null));
    b.outline(OUT); return b;
  }
  const ac = shade(c.base, -.45);
  b.line(cx + L - 1, cy - 1, cx + L + 2.5, cy - 3 + (f % 2), ac, 9); b.line(cx + L - 1, cy + 1, cx + L + 2.5, cy + 3 - (f % 2), ac, 9);
  b.line(cx - L + 1, cy - 1.3, cx - L - 1.2, cy - 2, c.base, 4); b.line(cx - L + 1, cy + 1.3, cx - L - 1.2, cy + 2, c.base, 4);
  inkPart(b,'carapace',cx, cy, L, Wd, c.base, 1);
  b.ell(cx + L * .82, cy, Math.max(1, S(1.5)), Wd * .66, shade(c.base, .08), 2);
  b.recolor((x, y, col, t) => t === 1 ? (patf(x, y) || ((x - cx + L) % segW < 1 ? shade(col, -.16) : null)) : null);
  if (look === 'ember' || look === 'hoff'){
    for (let x = Math.ceil(cx - L + 1); x < cx + L - 1; x += 2){ let yt = 0; while (yt < 12 && !b.get(x, yt)) yt++; let yb = 11; while (yb > 0 && !b.get(x, yb)) yb--; b.set(x, yt - 1, c.dark, 1); b.set(x, yb + 1, c.dark, 1); }
  }
  if (look === 'ducky'){ b.set(cx + L - .5, cy - 1, '#1A1A1A', 5); b.set(cx + L - .5, cy + 1, '#1A1A1A', 5); b.set(cx + L + .4, cy, '#E8B04A', 5); }
  else b.set(cx + L * .9, cy - 1.2, '#1A1410', 5);
  b.outline(OUT);
  return b;
}

function makeTara(d, s, f, pose){
  const b = new Buf(84, 52), sz = d.sz || 1, S = v => v * s * sz, cx = 42, cy = 30;
  const molt = pose === 'molt', sleep = pose === 'sleep';
  const angs = [40, 72, 108, 140], bends = [-28, -10, 12, 30];
  [-1, 1].forEach(side => angs.forEach((a0, i) => {
    const wig = (sleep || molt) ? 0 : ((f + i) % 2 ? 6 : -6);
    const a = (a0 + wig) * Math.PI / 180, bend = (bends[i] + (molt ? 60 : 0)) * Math.PI / 180;
    const x0 = cx + S(3), y0 = cy;
    const L1 = S(6.5) * (molt ? .7 : 1) * (d.jump ? .75 : 1), L2 = S(7) * (molt ? .5 : 1) * (d.jump ? .7 : 1);
    const kx = x0 + Math.cos(a) * L1, ky = y0 + side * Math.sin(a) * L1;
    const tx2 = kx + Math.cos(a + bend) * L2, ty2 = ky + side * Math.sin(a + bend) * L2 * (molt ? -.4 : 1);
    b.line(x0, y0, kx, ky, d.leg, 4, Math.max(1.1, 1.8 * s * sz)); b.line(kx, ky, tx2, ty2, d.leg, 4, Math.max(1, 1.4 * s * sz));
    if (d.knee) b.ell(kx, ky, Math.max(.8, S(1)), Math.max(.8, S(1)), d.knee, 4);
    if (d.tip) b.ell(tx2, ty2, Math.max(.8, S(.9)), Math.max(.8, S(.9)), d.tip, 4);
  }));
  const ax = cx - S(d.long ? 6.5 : 5), arx = S(d.long ? 7 : 5.4), ary = S(d.long ? 3.4 : 4.4);
  inkPart(b,'velvet',ax, cy, arx, ary, molt ? mix(d.abd, '#E8D8C8', .4) : d.abd, 1);
  if (d.rings) b.recolor((x, y, col, t) => t === 1 && Math.floor((ax + arx - x) / Math.max(1.5, S(2.2))) % 2 === 1 ? d.rings : null);
  if (d.chev) b.recolor((x, y, col, t) => t === 1 && (Math.floor(x + Math.abs(y - cy) * .8) % 4 === 0) ? d.chev : null);
  if (d.heart){ const hx = ax - arx * .1, hy = cy, r = Math.max(1, arx * .32); b.ell(hx + r * .5, hy - r * .55, r * .7, r * .7, d.heart, 1); b.ell(hx + r * .5, hy + r * .55, r * .7, r * .7, d.heart, 1); for (let k = 0; k < 4; k++) b.line(hx + r * .6 - k * .1, hy - r * (1 - k * .25), hx - r * 1.1, hy, d.heart, 1); }
  if (d.stripe) b.recolor((x, y, col, t) => t === 1 && x < cx - S(1.5) && Math.floor((cx - x) / Math.max(2, S(1.3))) % 2 === 1 ? d.stripe : null);
  inkPart(b,'carapace',cx + S(3), cy, S(4.2), S(3.6), d.car, 2);
  if (d.rim) b.recolor((x, y, col, t) => t === 2 && Math.hypot((x - cx - S(3)) / S(4.2), (y - cy) / S(3.6)) > .7 ? d.rim : null);
  if (d.irid) b.recolor((x, y, col, t) => t === 2 && (x + y) % 3 === 0 ? shade(col, .3) : null);
  b.recolor((x, y, col, t) => (t === 1 || t === 4) && hash(x, y, 61) < .15 ? d.hair : null);
  if (d.jump){ const ex = cx + S(6.4); b.ell(ex, cy - S(1.4), Math.max(1, S(1.4)), Math.max(1, S(1.4)), '#120E0A', 5); b.ell(ex, cy + S(1.4), Math.max(1, S(1.4)), Math.max(1, S(1.4)), '#120E0A', 5); b.set(ex - .4, cy - S(1.4) - .6, '#FFFFFF', 5); b.set(ex - .4, cy + S(1.4) - .6, '#FFFFFF', 5); }
  else { b.set(cx + S(7.2), cy - 1, '#120E0A', 5); b.set(cx + S(7.2), cy + 1, '#120E0A', 5); }
  b.set(cx + S(4), cy - .5, '#E8E0D0', 5);
  b.outline(OUT);
  return b;
}

function makeScorp(c, s, f, pose, glow){
  const b = new Buf(84, 52), S = v => v * s, Gy = 46, sleep = pose === 'sleep';
  const base = glow ? '#3CF0C8' : c.base, light = glow ? '#B8FFF0' : c.light;
  const bx = 36, by = Gy - S(4);
  // 다리
  for (let i = 0; i < 4; i++){ const x0 = bx - S(4) + i * S(2.6), w = sleep ? 0 : ((f + i) % 2 ? 1 : -1) * .7; b.line(x0, by, x0 - S(1.5) + w, by - S(2), shade(base, .05), 4, 1.2); b.line(x0 - S(1.5) + w, by - S(2), x0 - S(2.5) + w, Gy, base, 4, 1.2); }
  // 몸통 마디
  for (let i = 0; i < 6; i++) inkPart(b,'segment',bx - i * S(2.3) + S(2), by, S(2.6), S(2.2), i % 2 ? base : shade(base, .1), 1);
  inkPart(b,'carapace',bx + S(5), by - S(.3), S(3.2), S(2.2), base, 2);
  // 집게
  const py = by - S(1);
  b.line(bx + S(6), py, bx + S(10), py - S(2), base, 4, Math.max(1.3, 1.6 * s));
  inkPart(b,'wingcase',bx + S(13), py - S(2.4), S(3.4), S(2), base, 2);
  b.line(bx + S(15.5), py - S(3.2), bx + S(18.5), py - S(3.6), base, 2, Math.max(1.1, 1.3 * s));
  b.line(bx + S(15.5), py - S(1.6), bx + S(18), py - S(1.2) + (f % 4 === 0 ? -1 : 0), base, 2, Math.max(1.1, 1.2 * s));
  // 꼬리: 뒤에서 위로, 앞으로 말림
  const N = 7; let tx = 0, ty = 0;
  for (let i = 0; i <= N; i++){ const u = i / N, th = Math.PI * (1 - u * .82), R = S(7); tx = bx - S(5) + Math.cos(th) * R; ty = by - S(1) - Math.sin(th) * R * 1.1; b.ell(tx, ty, S(1.8 - u * .4), S(1.7 - u * .4), i % 2 ? base : shade(base, .12), 3); }
  b.ell(tx + S(.8), ty + S(1.6), S(1.4), S(1.5), glow ? base : mix(base, '#C88A3A', .55), 3);
  b.line(tx + S(1.2), ty + S(3), tx + S(.4), ty + S(4.2), glow ? base : '#2A1A0A', 3, 1);
  b.recolor((x, y, col, t) => (t === 1 || t === 2 || t === 3) && (x + y) % 7 === 0 ? light : null);
  b.set(bx + S(6.5), by - S(1.8), glow ? '#FFFFFF' : '#5A6A7A', 5);
  b.outline(glow ? '#0A6A5A' : OUT);
  return b;
}

function makeMilli(c, s, f, pose){
  const b = new Buf(84, 52), S = v => v * s, Gy = 46, curl = pose === 'curl', sleep = pose === 'sleep';
  const N = Math.round(15 * Math.max(.6, s)), r = S(2.1);
  const pts = [];
  for (let i = 0; i < N; i++){
    if (curl){ const a = i * .5, rr = S(9) - i * S(.35); pts.push([42 + Math.cos(a) * rr, Gy - S(10) + Math.sin(a) * rr]); }
    else pts.push([66 - i * r * 1.2, Gy - r - 1 + Math.sin(i * .5 + (sleep ? 0 : f * .6)) * .6]);
  }
  pts.slice().reverse().forEach(([x, y], k) => { const i = N - 1 - k; if (!curl){ const w = sleep ? 0 : ((i + f) % 2 ? 1 : -1) * .7; b.line(x, y + r * .6, x + w, Gy, c.leg, 4); b.line(x - r * .5, y + r * .6, x - r * .5 - w, Gy, c.leg, 4); } inkPart(b,'segment',x, y, r * 1.1, r, i % 2 ? c.base : c.light, 1); });
  const [hx, hy] = pts[0];
  b.ell(hx + r * .9, hy + r * .2, r * .8, r * .8, c.dark, 2);
  if (!curl){ b.line(hx + r * 1.4, hy - r * .2, hx + r * 2.6, hy - r * 1.2 + (f % 2), c.leg, 9); }
  b.outline(OUT);
  return b;
}

function makeMantis(c, s, f, pose){
  const b = new Buf(84, 52), S = v => v * s, Gy = 46, sleep = pose === 'sleep';
  const bx = 36, by = Gy - S(7);
  // 뒷다리/가운데다리 + 꽃잎
  [[bx - S(2), -1.2], [bx + S(3), 1]].forEach(([x, k], i) => { const w = sleep ? 0 : ((f + i) % 2 ? .6 : -.6); b.line(x, by + S(1), x + S(2.5) * k + w, by + S(3), c.base, 4, 1.2); b.line(x + S(2.5) * k + w, by + S(3), x + S(3) * k + w, Gy, c.base, 4, 1.2); b.ell(x + S(1.4) * k, by + S(2.3), S(2.2), S(1.4), c.petal, 4); });
  // 배: 위로 말린 꽃잎 같은 복부
  inkPart(b,'foldedLeaf',bx - S(5), by - S(1.5), S(6.5), S(3.4), c.base, 1);
  b.ell(bx - S(9), by - S(3.5), S(3), S(2.4), c.base, 1);
  b.recolor((x, y, col, t) => t === 1 && (y > by || hash(x, y, 71) < .18) ? c.petal : null);
  // 흉부 + 머리
  b.line(bx + S(1), by - S(1), bx + S(6), by - S(9), c.base, 2, Math.max(1.4, 1.8 * s));
  const hx = bx + S(7), hy = by - S(10.5);
  inkPart(b,'frogJaw',hx, hy, S(2.6), S(2), c.base, 2);
  b.ell(hx + S(1.6), hy - S(.8), Math.max(.8, S(1.1)), Math.max(.8, S(1.1)), c.eye, 5);
  b.ell(hx - S(1.4), hy - S(.8), Math.max(.7, S(.9)), Math.max(.7, S(.9)), c.eye, 5);
  b.line(hx + S(.5), hy - S(2), hx + S(3), hy - S(5.5) + (f % 2), c.petal, 9);
  if (c.leafy){ b.line(hx - S(.6), hy - S(1.6), hx - S(1.8), hy - S(5), c.petal, 2, Math.max(1.2, 1.4 * s)); b.ell(hx - S(1.6), hy - S(4.4), S(1.3), S(1.8), c.petal, 2); }
  // 앞다리(낫)
  const fy = sleep ? 0 : (f % 6 === 0 ? -1 : 0);
  b.line(bx + S(5), by - S(6.5), bx + S(9), by - S(4) + fy, c.base, 4, Math.max(1.2, 1.5 * s));
  b.line(bx + S(9), by - S(4) + fy, bx + S(7.5), by - S(8) + fy, c.petal, 4, Math.max(1.2, 1.4 * s));
  b.outline(OUT);
  return b;
}

function makeRoach(c, s, f, pose, hiss){
  const b = new Buf(84, 52), S = v => v * s, cx = 42, cy = 32, sleep = pose === 'sleep';
  for (let i = 0; i < 3; i++) [-1, 1].forEach(side => { const w = sleep ? 0 : ((f + i) % 2 ? 1 : -1) * .6; b.line(cx - S(3) + i * S(3), cy, cx - S(4) + i * S(3) + w, cy + side * S(5), c.dark, 4, 1.2); });
  inkPart(b,'carapace',cx, cy, S(8), S(4.2), c.base, 1);
  b.recolor((x, y, col, t) => t === 1 && (x - cx + 40) % Math.max(2, Math.round(S(2))) === 0 ? c.dark : null);
  inkPart(b,'segment',cx + S(7), cy, S(2.6), S(3.2), c.light, 2);
  b.ell(cx + S(9.2), cy, S(1.2), S(1.6), c.dark, 2);
  b.line(cx + S(10), cy - 1, cx + S(13), cy - S(3) + (f % 2), c.dark, 9); b.line(cx + S(10), cy + 1, cx + S(13), cy + S(3) - (f % 2), c.dark, 9);
  if (hiss) b.recolor((x, y, col, t) => t === 1 ? mix(col, '#B86A3A', .25) : null);
  b.outline(OUT);
  return b;
}

const BEETLE = {
  herc:{ely:'#B9A35A', pron:'#141210', head:'#141210', leg:'#141210', spot:'#2A2416'},
  kabuto:{ely:'#5A2A1A', pron:'#4A2216', head:'#3A1A10', leg:'#2A140C'},
  caucasus:{ely:'#24302A', pron:'#1E2A24', head:'#161E1A', leg:'#121614'},
  stag:{ely:'#221E1A', pron:'#1E1A16', head:'#1A1612', leg:'#161210'},
  giraffa:{ely:'#1E1A18', pron:'#1A1614', head:'#161210', leg:'#5A2418'}
};
function makeBeetle(stage, s, f, pose, look = 'herc', fem = false, palette){
  const b = new Buf(84, 52), S = v => v * s, Gy = 46;
  if (stage === 0){
    const cx = 42, cy = Gy - S(5);
    for (let i = 0; i <= 14; i++){ const a = Math.PI * .15 + i / 14 * Math.PI * 1.15, r = S(5); b.ell(cx + Math.cos(a) * r, cy + Math.sin(a) * r * .8, S(2.6), S(2.6), i % 2 ? '#EFE6D2' : '#E2D6BC', 1); }
    b.ell(cx + Math.cos(Math.PI * .15) * S(5) + S(1.5), cy - S(1.5), S(2.2), S(2), '#C8742A', 2);
    b.set(cx + S(6.5), cy - S(1), '#3A1E0A', 5);
    for (let i = 0; i < 3; i++) b.set(cx + S(3) - i, cy + S(2.5), '#C8742A', 4);
    b.outline(OUT); return b;
  }
  if (stage === 1){
    inkPart(b,'carapace',42, Gy - S(5), S(7), S(4.5), '#B8864A', 1); if (!fem) b.ell(48, Gy - S(9), S(2), S(2.6), '#B8864A', 1);
    b.recolor((x, y) => (x % 3 === 0) ? '#9A6A34' : null);
    b.outline(OUT); return b;
  }
  const P = palette ? {...(BEETLE[look] || BEETLE.herc), ...palette} : (BEETLE[look] || BEETLE.herc), bx = 34, by = Gy - S(5.6), T = v => Math.max(1.2, v * s);
  const sl = pose === 'sleep';
  // 다리 (먼쪽 → 몸 → 가까운쪽)
  const leg = (i, col) => { const x0 = bx - S(3.2) + i * S(3.6), w = sl ? 0 : ((f + i) % 2 ? .7 : -.7), dir = i - 1; const kx = x0 + S(1.6) * dir, ky = by + S(3.2); b.line(x0, by + S(1.5), kx, ky, col, 4, T(1.3)); b.line(kx, ky, x0 + S(2.8) * dir + w, Gy, col, 4, T(1.1)); b.set(x0 + S(2.8) * dir + w + (dir >= 0 ? 1 : -1), Gy, col, 4); };
  [0, 1, 2].forEach(i => leg(i, shade(P.leg, -.15)));
  inkPart(b,'wingcase',bx - S(2.6), by - S(.4), S(7.2), S(4.4), P.ely, 1);
  if (look === 'herc') b.recolor((x, y, col, t) => t === 1 && cellDot(x, y, 3, 81, .7) ? P.spot : null);
  b.line(bx - S(9.5), by - S(.4), bx + S(4), by - S(.6), shade(P.ely, -.3), 1);
  inkPart(b,'carapace',bx + S(4.6), by - S(.9), S(3.5), S(3.3), P.pron, 2);
  b.ell(bx + S(7.8), by + S(.9), S(2), S(1.8), P.head, 2);
  [0, 1, 2].forEach(i => leg(i + .3, P.leg));
  const H = P.head, hp = P.pron;
  if (look === 'herc'){
    if (fem) b.set(bx + S(7), by - S(4), hp, 2);
    else {
      for (let i = 0; i <= 24; i++){ const u = i / 24; b.ell(bx + S(5.5) + u * S(12), by - S(3.6) + u * S(.6) + u * u * S(1.4), T(1) * (1 - u * .35), T(.9) * (1 - u * .35), hp, 2); if (u > .35 && i % 2 === 0) b.set(bx + S(5.5) + u * S(12), by - S(2.4) + u * S(.6) + u * u * S(1.4), '#C8A050', 6); }
      for (let i = 0; i <= 16; i++){ const u = i / 16; b.ell(bx + S(9) + u * S(5.5), by + S(1.2) - u * S(2.8) + u * u * S(.6), T(.8), T(.8), H, 2); }
    }
  } else if (look === 'kabuto'){
    if (fem) b.set(bx + S(8.5), by - S(1.2), H, 2);
    else {
      const pts = [[9, .6], [11, -2], [12.2, -4.5], [12.8, -6.5]];
      for (let k = 0; k < pts.length - 1; k++) b.line(bx + S(pts[k][0]), by + S(pts[k][1]), bx + S(pts[k + 1][0]), by + S(pts[k + 1][1]), H, 2, T(1.5 - k * .2));
      b.line(bx + S(12.8), by - S(6.5), bx + S(14.6), by - S(7.4), H, 2, T(1)); b.line(bx + S(12.8), by - S(6.5), bx + S(11.6), by - S(8.6), H, 2, T(1));
      b.line(bx + S(5.4), by - S(3.6), bx + S(7.4), by - S(4.2), hp, 2, T(1));
    }
  } else if (look === 'caucasus'){
    if (fem) b.set(bx + S(6), by - S(4), hp, 2);
    else {
      b.line(bx + S(4.6), by - S(3.2), bx + S(10.5), by - S(5.4), hp, 2, T(1.3)); b.line(bx + S(10.5), by - S(5.4), bx + S(15.5), by - S(4.6), hp, 2, T(1));
      b.line(bx + S(9.2), by + S(.9), bx + S(12), by - S(.6), H, 2, T(1.2)); b.line(bx + S(12), by - S(.6), bx + S(13.2), by - S(2.4), H, 2, T(1));
    }
  } else {
    const L2 = look === 'giraffa' ? (fem ? 3 : 11) : (fem ? 2.5 : 7.5);
    const jaw = (up) => { const sg = up ? -1 : 1, y0 = by + (up ? -S(.8) : S(2.2)); b.line(bx + S(9), y0, bx + S(9 + L2 * .65), y0 + sg * S(1.3), H, 2, T(1.2)); b.line(bx + S(9 + L2 * .65), y0 + sg * S(1.3), bx + S(9 + L2), y0 + sg * S(.1) - sg * S(look === 'giraffa' ? .8 : 0), H, 2, T(1)); if (!fem) for (let k = 1; k < 4; k++) b.set(bx + S(9 + L2 * k / 4.2), y0 + sg * S(1.3) * Math.min(1, k / 2.7) - sg, H, 2); };
    jaw(true); jaw(false);
  }
  b.set(bx + S(8.6), by + S(.2), '#9A8A6A', 5);
  b.outline(OUT);
  return b;
}

function makeStick(c, s, f, pose){
  const b = new Buf(84, 52), S = v => v * s, Gy = 46, sw = pose === 'sleep' ? 0 : Math.sin(f * .8) * .6, x0 = 40;
  const y0 = Gy - S(6);
  [[-6, -1], [0, .25], [5, 1]].forEach(([dx, k]) => {
    const x = x0 + S(dx);
    [[shade(c.base, -.22), 1.5], [c.base, 0]].forEach(([col, off]) => { const kx = x + off + S(2.5) * k + sw, ky = y0 - S(2.6); b.line(x + off, y0, kx, ky, col, 4); b.line(kx, ky, x + off + S(4.8) * k + sw, Gy, col, 4); });
  });
  inkPart(b,'twig',x0-S(2.5),y0,S(12),S(1.7),c.base,1);
  inkPart(b,'muzzle',x0 + S(10), y0 - S(.6), S(1.5), S(1.1), c.base, 2);
  b.line(x0 + S(11), y0 - S(1), x0 + S(17), y0 - S(4) + sw, c.dark, 9);
  b.set(x0 + S(10.8), y0 - S(1), '#1A1410', 5);
  b.outline(OUT); return b;
}
function makeLeafIns(c, s, f, pose){
  const b = new Buf(84, 52), S = v => v * s, cx = 42, cy = 30, sw = pose === 'sleep' ? 0 : ((f % 4) < 2 ? -.5 : .5);
  [-1, 1].forEach(side => [[3, .7], [0, 1], [-3, 1.15]].forEach(([dx, k], i) => { const x = cx + S(dx) + S(2), ex = x + S(2) * (i === 0 ? 1 : -.5), ey = cy + side * S(5.5) * k; b.line(x, cy, ex, ey, c.base, 4, 1.2); b.ell((x + ex) / 2, (cy + ey) / 2, S(1.4), S(.9), c.base, 4); }));
  inkPart(b,'foldedLeaf',cx-S(3.6),cy+sw,S(6.2),S(4.8),c.base,1);
  inkPart(b,'foldedLeaf',cx + S(3), cy, S(2), S(1.6), c.base, 2); b.ell(cx + S(5.4), cy, S(1.4), S(1.3), c.base, 2);
  b.recolor((x, y, col, t) => t === 1 && (Math.abs(y - cy) < .6 || (x + Math.round(Math.abs(y - cy) * 1.2)) % Math.max(3, Math.round(S(3))) === 0) ? c.light : null);
  b.recolor((x, y, col, t) => t === 1 && cellDot(x, y, 4, 77, .35) ? c.dark : null);
  b.set(cx + S(6.1), cy - 1, '#C8A040', 5); b.set(cx + S(6.1), cy + 1, '#C8A040', 5);
  b.line(cx + S(6.5), cy - .5, cx + S(8.5), cy - S(1.6), c.base, 9); b.line(cx + S(6.5), cy + .5, cx + S(8.5), cy + S(1.6), c.base, 9);
  b.outline(OUT); return b;
}
function makeDark(c, s, f, pose){
  const b = new Buf(84, 52), S = v => v * s, cx = 42, cy = 30, dead = pose === 'curl';
  for (let i = 0; i < 3; i++) [-1, 1].forEach(side => { const w = dead ? 0 : ((f + i) % 2 ? .6 : -.6), x0 = cx - S(2) + i * S(2.5); b.line(x0, cy, x0 - S(dead ? 0 : 1) + w, cy + side * S(dead ? 3.4 : 5), c.dark, 4, 1.2); if (dead) b.line(x0, cy + side * S(3.4), x0 + 1, cy + side * S(2.2), c.dark, 4); });
  inkPart(b,'wingcase',cx - S(1), cy, S(5.2), S(3.6), c.base, 1);
  inkPart(b,'carapace',cx + S(4.6), cy, S(2), S(2.4), c.base, 2);
  b.ell(cx + S(6.6), cy, S(1.2), S(1.4), c.base, 2);
  b.recolor((x, y, col, t) => t === 1 && (Math.abs(y - cy) < .5 || cellDot(x, y, 2, 91, .5)) ? c.dark : null);
  b.line(cx + S(7.4), cy - .5, cx + S(9), cy - S(2) + (f % 2), c.dark, 9); b.line(cx + S(7.4), cy + .5, cx + S(9), cy + S(2) - (f % 2), c.dark, 9);
  if (dead) b.recolor((x, y, col, t) => t === 1 || t === 2 ? mix(col, '#2A2A30', .3) : null);
  b.outline(OUT); return b;
}
function makeWhip(c, s, f, pose){
  const b = new Buf(84, 52), S = v => v * s, cx = 40, cy = 30, sl = pose === 'sleep';
  for (let i = 0; i < 14; i++) b.set(cx - S(8.5) - i * S(.9), cy + Math.sin(i * .5 + f * .5) * .8, c.dark, 9);
  [[1, 55], [-1.2, 95], [-3.4, 130]].forEach(([dx, a0], i) => [-1, 1].forEach(side => { const a = (a0 + (sl ? 0 : ((f + i) % 2 ? 6 : -6))) * Math.PI / 180, x0 = cx + S(dx), kx = x0 + Math.cos(a) * S(5), ky = cy + side * Math.sin(a) * S(5); b.line(x0, cy, kx, ky, c.base, 4, 1.3); b.line(kx, ky, kx + Math.cos(a + .4) * S(4), ky + side * Math.sin(a + .4) * S(4), c.base, 4, 1.1); }));
  [-1, 1].forEach(side => b.line(cx + S(3), cy + side * S(1), cx + S(14), cy + side * S(7) + (f % 2), c.base, 9));
  inkPart(b,'segment',cx - S(4), cy, S(5), S(3.2), c.base, 1);
  b.recolor((x, y, col, t) => t === 1 && (x + 40) % Math.max(2, Math.round(S(1.6))) === 0 ? c.dark : null);
  inkPart(b,'carapace',cx + S(2.6), cy, S(3), S(2.6), c.base, 2);
  [-1, 1].forEach(side => { b.line(cx + S(4), cy + side * S(1.2), cx + S(7), cy + side * S(3), c.light, 4, Math.max(1.4, 1.8 * s)); b.ell(cx + S(8.4), cy + side * S(2.2), S(1.8), S(1.2), c.light, 2); });
  b.set(cx + S(4.6), cy, '#F2E8D0', 5);
  b.outline(OUT); return b;
}
function makeSnake(d, c, s, f, pose){
  const b = new Buf(84, 52), Gy = 46, S = v => v * s, sleep = pose === 'sleep' || pose === 'curl' || !!d.perched;
  const th = Math.max(2, S(d.th)), L = S(d.len), hx = S(d.hx), hy = S(d.hy);
  let hcx, hcy;
  if (sleep){
    // 똬리
    const cx = 40, cy = Gy - th * 1.6;
    [[th * 3.2, 0], [th * 2.4, -th * .8], [th * 1.6, -th * 1.6]].forEach(([r, dy], i) => { for (let a = 0; a < Math.PI * 2; a += .08){ b.ell(cx + Math.cos(a) * r, cy + dy + Math.sin(a) * r * .38, th / 2, th / 2, c.base, 1); } });
    hcx = cx + th * .8; hcy = cy - th * 2.4;
  } else {
    const x0 = 42 - L / 2, ph = (f % 4) * .25, N = Math.round(L * 2);
    for (let i = 0; i <= N; i++){
      const u = i / N, x = x0 + u * L;
      const w = th * (u < .3 ? .35 + u / .3 * .65 : u > .9 ? .85 : 1);
      const lift = u > .86 ? (u - .86) / .14 * S(4) : 0;
      const y = Gy - th / 2 - .5 - (1 + Math.sin(u * Math.PI * 3 + ph * 2)) * S(1.5) * (u < .86 ? 1 : 0) - lift;
      b.ell(x, y, w / 2 + .2, w / 2, c.base, u < .3 ? 3 : 1);
    }
    hcx = x0 + L + hx * .6; hcy = Gy - th / 2 - .5 - S(4) - hy * .2;
  }
  // 무늬 (몸통 기준)
  b.recolor((x, y, col, t) => {
    if (t !== 1 && t !== 3) return null;
    const below = !b.get(x, y + 1);
    if (below && c.pat !== 'pied') return c.belly;
    switch (c.pat){
      case 'ball': { const h = hash(Math.floor(x / 4), 0, 7); return (Math.floor(x / 4) % 2 === 0) ? (h < .5 ? c.dark : null) : (y % 3 === 0 ? c.light : null); }
      case 'pied': return hash(Math.floor(x / 6), 0, 11) < .45 ? c.belly : (below ? c.belly : (Math.floor(x / 4) % 2 === 0 ? c.dark : null));
      case 'saddle': { const m = (x + 3) % 7; return m === 0 || m === 4 ? c.light : (m < 4 ? c.dark : null); }
      case 'hog': return cellDot(x, y, 3, 29, .75) ? c.dark : null;
      case 'hogA': return x % 6 < 2 && y % 3 !== 0 ? c.dark : null;
      case 'kband': return (x + 2) % 7 < 2 ? c.light : null;
      case 'kstripe': return (!b.get(x, y - 1) || !b.get(x, y - 2)) && t === 1 ? c.light : null;
      case 'tri': { const m = (x + 40) % 9; return m < 2 || m === 3 ? c.dark : m === 2 ? c.light : null; }
      case 'rstripe': return (!b.get(x, y - 1) || !b.get(x, y - 2) || (!b.get(x, y + 2) && b.get(x, y + 1) && !below)) && t === 1 ? c.dark : null;
    }
    return null;
  });
  // 머리
  inkPart(b,'geckoFace',hcx, hcy, hx, hy, c.base, 2);
  inkPart(b,'muzzle',hcx + hx * .55, hcy + hy * .15, hx * .6, hy * .7, c.base, 2);
  if (d.snout){ b.set(hcx + hx * 1.2, hcy - hy * .3, c.base, 2); b.set(hcx + hx * 1.3, hcy - hy * .7, shade(c.base, .1), 2); }
  if (c.pat === 'ball' || c.pat === 'pied') b.line(hcx - hx * .8, hcy - hy * .25, hcx + hx * .9, hcy - hy * .1, c.light, 2);
  const ex = hcx + hx * .25, ey = hcy - hy * .2, er = Math.max(1, S(d.eye) * 1.1);
  if (sleep) b.line(ex - 1, ey, ex + 1, ey, '#1A1210', 5);
  else { b.ell(ex, ey, er, er, c.eye, 5); if (d.pupil === 'slit') b.line(ex, ey - er + .5, ex, ey + er - .5, '#0A0806', 5); else b.set(ex, ey, '#0A0806', 5); b.set(ex - .6, ey - .6, '#FFFFFF', 5); }
  if (!sleep && f % 6 < 2){ const tx = hcx + hx * 1.3; b.line(tx, hcy + hy * .3, tx + S(3), hcy + hy * .3, '#C8283A', 9); b.set(tx + S(3) + 1, hcy + hy * .3 - 1, '#C8283A', 9); b.set(tx + S(3) + 1, hcy + hy * .3 + 1, '#C8283A', 9); }
  if (pose === 'shed') b.recolor((x, y, col, t) => t && t !== 5 && t !== 9 ? mix(col, '#E8E4DC', .55) : null);
  b.outline(OUT); return b;
}
function makeTurtle(d, c, s, f, pose){
  const b = new Buf(84, 52), Gy = 46, S = v => v * s, sleep = pose === 'sleep' || pose === 'curl';
  const sw = S(d.sw), sh = S(d.sh), leg = S(d.leg) * (sleep ? .3 : 1), cx = 40, cy = Gy - leg - 1;
  const step = sleep ? 0 : (f % 2 ? 1 : -1) * .7 * s;
  // 뒷다리(먼쪽)
  const lw = Math.max(1.6, S(d.tort ? 1.5 : 1.1));
  [cx + sw * .55 + 1, cx - sw * .55 + 1].forEach((x, i) => b.line(x, cy - 1, x + (i ? -step : step) + (d.tort ? 0 : (i ? -1.5 : 1.5)), Gy - .5, shade(c.skin, -.2), 4, lw * 2));
  // 꼬리
  b.line(cx - sw * .95, cy - 1, cx - sw * 1.15, cy + 1, c.skin, 3, Math.max(1.2, S(.9)));
  // 머리·목
  const nk = sleep ? .2 : 1, hcx = cx + sw * (.95 + .2 * nk) + S(d.hx) * .5 * nk, hcy = cy - sh * (d.tort ? .25 : .15) - (f % 8 < 4 && !sleep ? .5 : 0);
  if (!sleep) b.line(cx + sw * .8, cy - 1, hcx - S(d.hx) * .5, hcy, c.skin, 2, Math.max(1.6, S(d.hy) * 1.3));
  inkPart(b,'muzzle',hcx, hcy, S(d.hx), S(d.hy), c.skin, 2);
  // 등껍질
  inkPart(b,'shell',cx, cy, sw, sh, c.base, 1);
  b.each((x, y, i, t) => { if (t === 1 && y > cy) { b.c[i] = null; b.t[i] = 0; } });
  b.rect(Math.round(cx - sw * .95), Math.round(cy), Math.round(sw * 1.9), Math.max(1, Math.round(S(.9))), c.belly, 1);
  // 인갑 무늬
  // 인갑: 가운데 척갑판, 옆 늑갑판(부채꼴), 가장자리 연갑판
  b.recolor((x, y, col, t) => {
    if (t !== 1 || y >= cy) return null;
    if (d.smooth) return (x * 3 + y * 5) % 11 === 0 ? c.light : null;
    const nx = (x + .5 - cx) / sw, ny = (cy - y - .5) / sh, r = Math.hypot(nx, ny), ang = Math.atan2(ny, nx) / Math.PI;
    const seam = q => Math.abs(q - Math.round(q)) < .1;
    if (r > .86) return seam((x - cx) / Math.max(2.5, sw * .28)) ? c.dark : shade(c.base, -.1);
    if (r > .78) return c.dark;
    if (r < .42){ if (seam((x - cx) / Math.max(3, sw * .36) + .5)) return c.dark; return d.tort && r < .2 ? c.light : null; }
    if (r < .5) return c.dark;
    if (seam(ang * 4)) return c.dark;
    if (d.tort && Math.abs(r - .64) < .06 && Math.abs(ang * 4 - Math.floor(ang * 4) - .5) < .14) return c.light;
    if (!d.tort && c.light && (x * 2 + y * 3) % 7 === 0) return c.light;
    return null;
  });
  b.each((x, y, i, t) => { if (t === 1 && y === Math.floor(cy) - 1 && x % 2 === 0) b.c[i] = shade(c.base, -.25); });
  // 앞다리(가까운쪽)
  [cx + sw * .5, cx - sw * .5].forEach((x, i) => { b.line(x, cy - 1, x + (i ? step : -step) + (d.tort ? 0 : (i ? -1.5 : 1.5)), Gy - .5, c.skin, 4, lw * 2); if (d.tort) b.set(x + 1 + (i ? step : -step), Gy, shade(c.skin, -.35), 4); });
  // 얼굴
  if (d.ear) b.ell(hcx - S(d.hx) * .45, hcy + S(.2), Math.max(.8, S(.9)), Math.max(.6, S(.5)), c.ear, 6);
  if (d.ear || d.musk){ const st = c.stripe || c.light; b.line(hcx - S(d.hx) * .9, hcy + S(d.hy) * .55, hcx + S(d.hx) * .8, hcy + S(d.hy) * .5, st, 6); }
  const ex = hcx + S(d.hx) * .3, ey = hcy - S(d.hy) * .25;
  if (sleep) b.set(ex, ey, '#1A1210', 5); else { b.set(ex, ey, c.eye, 5); b.set(ex + 1, ey, '#0A0806', 5); }
  b.set(hcx + S(d.hx) * .95, hcy + S(d.hy) * .2, shade(c.skin, -.4), 6);
  if (d.pig){ b.ell(hcx + S(d.hx) * 1.05, hcy + S(d.hy) * .1, Math.max(.8, S(.8)), Math.max(.8, S(.9)), shade(c.skin, .1), 2); b.set(hcx + S(d.hx) * 1.3, hcy, '#2A2420', 6); }
  if (c.dots) b.recolor((x, y, col, t) => (t === 4 || t === 2) && (x * 7 + y * 3) % 5 === 0 ? c.dots : null);
  b.outline(OUT); return b;
}
function makeCenti(c, s, f, pose){
  const b = new Buf(84, 52), S = v => v * s, cy = 30, N = Math.round(15 * Math.max(.75, s)), r = S(1.9);
  const pts = []; for (let i = 0; i < N; i++) pts.push([64 - i * r * 1.35, cy + Math.sin(i * .45 + f * .5) * (pose === 'sleep' ? .3 : 1.2)]);
  pts.forEach(([x, y], i) => { const w = ((i + f) % 2 ? 1 : -1) * .8; [-1, 1].forEach(side => b.line(x, y, x - S(1.5) + w, y + side * S(3.6), c.leg, 4)); });
  const [lx, ly] = pts[N - 1]; [-1, 1].forEach(side => b.line(lx, ly, lx - S(5), ly + side * S(2.5), c.leg, 4));
  pts.slice().reverse().forEach(([x, y], k) => inkPart(b,'segment',x, y, r * .95, S(2), (N - 1 - k) % 2 ? c.base : shade(c.base, .14), 1));
  const [hx, hy] = pts[0];
  inkPart(b,'carapace',hx + r, hy, S(2), S(2.1), c.head, 2);
  [-1, 1].forEach(side => { b.line(hx + r * 1.8, hy + side * S(1), hx + S(7), hy + side * S(4) + (f % 2), c.leg, 9); b.set(hx + r * 2, hy + side * S(1.2), c.dark, 6); });
  b.outline(OUT); return b;
}

/* 스프라이트 캐시 */
const SCACHE = new Map();
// 파이어업(진해짐)·파이어다운(옅어짐): 크레·가고일·리키·차화·할마헤라
const FIRE = new Set(['crested', 'gargoyle', 'leachie', 'chahoua', 'halma']);
function fireLv(p){
  const sp = SPI[p.sp]; if (!FIRE.has(sp.id) || p.temp == null) return 0;
  const aw = awake(sp);
  if (p === curPet() && angryT > 0) return 1;
  if (p.hum > prefH(p) + 8 || mistT > 0 && p === curPet()) return 1;
  if (aw && isNight()) return 1;
  if (p.bt != null && p.bt > sp.temp[1]) return -1;
  if (!aw || p.hum < sp.hum[0]) return -1;
  return 0;
}
function satur(h, k){ const [r, g, b] = hex2rgb(h), m = (r + g + b) / 3; return rgb2hex(m + (r - m) * (1 + k), m + (g - m) * (1 + k), m + (b - m) * (1 + k)); }
function fireCol(c, lv){
  if (!lv) return c; const o = Object.assign({}, c);
  ['base', 'dark', 'light', 'belly'].forEach(k => { if (!o[k]) return; o[k] = lv > 0 ? satur(shade(o[k], k === 'light' ? -.05 : -.2), .35) : mix(satur(o[k], -.35), k === 'dark' ? '#C8B898' : '#EEE4CC', k === 'belly' ? .2 : .42); });
  return o;
}
/* 실제 몸길이 비율 보정 (사육장 60cm=128px 기준으로 너무 벗어난 종만) */
const ZK = {frogeye:.82, dune:.85, viper:.9, pristurus:.82, satanic:.85, azureus:.7, bumble:.75, redeye:.82, tomato:.85, robo:.78, mantis:.85, stick:.85, stag:.88, redfoot:.85, veiled:1.2, ackie:1.1, beardie:1.1, bts:1.1, uro:1.08, iguana:1.15, tegu:1.08};
function petSprite(p, f, pose, extra = {}){
  if (pose === 'sleep') f = 0;
  const sp = SPI[p.sp], mo = sp.morphs[p.morph] || sp.morphs[0], c = mo.c, d = sp.spr;
  const s = (sp.g === 'iso' ? [.75, .9, 1][p.stage] : [.86, 1, 1.18][p.stage]) * (ZK[sp.id] || 1);
  const st = p.stage == null ? 2 : p.stage;
  let dd = d, cc = c; if (st < 2) [dd, cc] = juvenile(sp, d, c, st);
  const flv = fireLv(p); if (flv) cc = fireCol(cc, flv);
  const key = [flv, p.sp, p.morph, p.stage, f % 48, pose, p.sex === 'F' ? 1 : 0, extra.noTail ? 1 : 0, extra.glow ? 1 : 0, extra.cheek ? 1 : 0, extra.hiss ? 1 : 0, extra.rolled ? 1 : 0, extra.beard ? 1 : 0].join('|');
  const artKey = key + '|' + (extra.artAction || 'idle');
  let b = SCACHE.get(artKey); if (b) return b;
  b = referenceSprite(sp, mo, st, f, pose, {...extra, female:p.sex === 'F'}, flv);
  if (b) {
    if (SCACHE.size > 600) SCACHE.clear();
    SCACHE.set(artKey,b); return b;
  }
  switch (d.k){
    case 'liz': b = makeLiz(dd, cc, s, f, pose, extra); break;
    case 'frog': b = makeFrog(dd, cc, s, f, pose, extra); break;
    case 'rod': b = makeRod(dd, cc, s, f, pose, extra); break;
    case 'hedge': b = makeHedge(cc, s, f, pose); break;
    case 'iso': b = makeIso(dd.look, cc, s, f, extra.rolled); break;
    case 'tara': b = makeTara(dd, s, f, pose); break;
    case 'scorp': b = makeScorp(cc, s, f, pose, extra.glow); break;
    case 'milli': b = makeMilli(cc, s, f, pose); break;
    case 'mantis': b = makeMantis(cc, s, f, pose); break;
    case 'roach': b = makeRoach(cc, s, f, pose, extra.hiss); break;
    case 'beetle': b = makeBeetle(p.stage, s, f, pose, d.look || 'herc', p.sex === 'F', mo.expedition ? cc : null); break;
    case 'stick': b = makeStick(cc, s, f, pose); break;
    case 'leafins': b = makeLeafIns(cc, s, f, pose); break;
    case 'dark': b = makeDark(cc, s, f, pose); break;
    case 'whip': b = makeWhip(cc, s, f, pose); break;
    case 'centi': b = makeCenti(cc, s, f, pose); break;
    case 'snake': b = makeSnake(dd, cc, s, f, pose); break;
    case 'turt': b = makeTurtle(dd, cc, s, f, pose); break;
  }
  if (!extra.glow) { b.shade3d(); if (sp.g !== 'liz') finishPetPixels(b); }
  if (SCACHE.size > 600) SCACHE.clear();
  SCACHE.set(artKey, b); return b;
}
// 성장 단계별 외형: 새끼는 머리·눈이 크고 꼬리가 짧으며, 종에 따라 어릴 때 색이 따로 있긔
function juvenile(sp, d, c, st){
  const J = st === 0 ? 1 : .45; d = Object.assign({}, d); c = Object.assign({}, c);
  const pale = (to, k, keys) => keys.forEach(q => { if (c[q]) c[q] = mix(c[q], to, k * J); });
  switch (d.k){
    case 'liz':
      d.hx *= 1 + .22 * J; d.hy *= 1 + .2 * J; d.eye *= 1 + .45 * J; d.tl *= 1 - .22 * J; d.bl *= 1 - .1 * J; d.leg *= 1 - .1 * J;
      if (sp.id === 'leo' && st === 0 && c.pat !== 'none'){ c.pat = 'jband'; c.base = mix(c.base, '#F4DC5A', .3); }
      if (sp.id === 'axo'){ d.gillK = 1 + .5 * J; if (st === 0) d.nolegs = 1; }
      break;
    case 'snake': d.hx *= 1 + .25 * J; d.hy *= 1 + .25 * J; d.eye *= 1 + .4 * J; d.len *= 1 - .15 * J; break;
    case 'turt': d.hx *= 1 + .3 * J; d.hy *= 1 + .3 * J; d.sh *= 1 - .1 * J; break;
    case 'frog': d.eye = (d.eye || 1.8) * (1 + .3 * J); d.w *= 1 - .08 * J; break;
    case 'rod': d.hx *= 1 + .25 * J; d.hy *= 1 + .25 * J; d.ear *= 1 + .35 * J; d.eyeK = 1 + .5 * J; d.bl *= 1 - .12 * J; break;
    case 'hedge': pale('#F0B8B0', .55, ['base', 'dark']); pale('#FFF4EE', .4, ['light']); break;
    case 'iso': pale('#F2EEE6', .35, ['base', 'dark', 'light']); break;
    case 'tara':
      if (sp.id === 'gbb' && st === 0) Object.assign(d, {car:'#7A5236', abd:'#D07A2C', leg:'#6A4A32', hair:'#B8885A', stripe:'#3A2418'});
      else ['car', 'abd', 'leg', 'hair'].forEach(q => d[q] = mix(d[q], '#CDBBA0', .35 * J));
      break;
    case 'scorp': pale('#F2ECDC', .82, ['base', 'dark', 'light']); break;
    case 'mantis': if (sp.id === 'mantis'){ if (st === 0) Object.assign(c, {base:'#B8283A', petal:'#1E1416'}); else pale('#FFFFFF', .2, ['base']); } break;
    default: pale('#E6DCC8', .2, ['base', 'dark', 'light']);
  }
  return [d, c];
}
function thumbSprite(spId, morph = 0, stage = 2){ return petSprite({sp:spId, morph, stage}, 1, 'idle'); }
/* 목록·입양·도감 썸네일: 84×52 논리 크기를 K배(짝수) 캔버스에 그려서 2배 그림도 픽셀이 안 빠지게, 화면엔 부드럽게 줄여 보여주긔 */
function thumbK(cv){ const dpr = window.devicePixelRatio || 1, w = cv.clientWidth || 0; return Math.max(2, 2 * Math.ceil((w ? w * dpr / 84 : 4) / 2)); }
function drawThumb(cv, spId, locked, morph = 0, stage = 2){
  if (cv.isConnected && !cv.style.width && cv.clientWidth && cv.clientWidth === cv.width){ cv.style.width = cv.clientWidth + 'px'; cv.style.height = cv.clientHeight + 'px'; }   // CSS 크기가 없던 캔버스는 보이던 크기 유지
  const K = thumbK(cv); cv.width = 84 * K; cv.height = 52 * K; cv.style.imageRendering = 'auto';
  const ctx = cv.getContext('2d'); ctx.setTransform(K, 0, 0, K, 0, 0); ctx.imageSmoothingEnabled = false; ctx.clearRect(0, 0, 84, 52);
  const sp = SPI[spId];
  if (sp.spr.k === 'iso'){
    const b = petSprite({sp:spId, morph, stage}, 1, 'idle');
    [[20, 22], [40, 30], [56, 18], [30, 36]].forEach(([x, y], i) => b.draw(ctx, x, y, i % 2));
  } else thumbSprite(spId, morph, stage).draw(ctx, 0, 0, false);
  const mo0 = sp.morphs[morph]; if (!locked && mo0 && (mo0.c.shine || /전설/.test(mo0.n))){ [[30, 20], [52, 26], [44, 36]].forEach(([x, y], i) => { ctx.fillStyle = '#FFFFFF'; ctx.fillRect(x, y, 1, 1); ctx.fillStyle = 'rgba(255,240,170,.9)'; ctx.fillRect(x - 1, y, 1, 1); ctx.fillRect(x + 1, y, 1, 1); ctx.fillRect(x, y - 1, 1, 1); ctx.fillRect(x, y + 1, 1, 1); if (!i){ ctx.fillRect(x - 2, y, 1, 1); ctx.fillRect(x + 2, y, 1, 1); ctx.fillRect(x, y - 2, 1, 1); ctx.fillRect(x, y + 2, 1, 1); } }); }
  if (locked){ ctx.globalCompositeOperation = 'source-in'; ctx.fillStyle = '#0E0C1A'; ctx.fillRect(0, 0, 84, 52); ctx.globalCompositeOperation = 'source-over'; }   // 미발견은 실루엣
}
