/* 작은 inflate (zlib/deflate 풀기, 동기). 빌드할 때 큰 그림 데이터(NEW_ART2)를 압축해 넣고 여기서 바로 풀긔 */
function inflateTxt(b64){
  const bin = atob(b64), src = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) src[i] = bin.charCodeAt(i);
  let pos = 2, bit = 0, cur = 0;   // zlib 머리 2바이트 건너뛰기
  let out = new Uint8Array(src.length * 4), n = 0;
  const need = k => { if (n + k > out.length){ const o = new Uint8Array(Math.max(out.length * 2, n + k)); o.set(out); out = o; } };
  const bits = k => { let v = 0; for (let i = 0; i < k; i++){ if (!bit){ cur = src[pos++]; bit = 8; } v |= (cur & 1) << i; cur >>= 1; bit--; } return v; };
  const build = lens => { const cnt = new Uint16Array(16), offs = new Uint16Array(16), sym = new Uint16Array(lens.length);
    for (const l of lens) cnt[l]++; cnt[0] = 0; for (let i = 1; i < 16; i++) offs[i] = offs[i - 1] + cnt[i - 1];
    lens.forEach((l, s) => { if (l) sym[offs[l]++] = s; }); return {cnt, sym}; };
  const dec = t => { let code = 0, first = 0, idx = 0; for (let l = 1; l < 16; l++){ code |= bits(1); const c = t.cnt[l]; if (code - c < first) return t.sym[idx + code - first]; idx += c; first = (first + c) << 1; code <<= 1; } throw new Error('inflate'); };
  const LB = [3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258], LE = [0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0];
  const DB = [1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577], DE = [0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13];
  let fixL, fixD;
  for (let last = 0; !last;){
    last = bits(1); const type = bits(2);
    if (type === 0){ bit = 0; const len = src[pos] | src[pos + 1] << 8; pos += 4; need(len); out.set(src.subarray(pos, pos + len), n); n += len; pos += len; continue; }
    let lt, dt;
    if (type === 1){ if (!fixL){ const l = new Array(288); for (let i = 0; i < 288; i++) l[i] = i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8; fixL = build(l); fixD = build(new Array(30).fill(5)); } lt = fixL; dt = fixD; }
    else { const hl = bits(5) + 257, hd = bits(5) + 1, hc = bits(4) + 4, ord = [16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15], cl = new Array(19).fill(0);
      for (let i = 0; i < hc; i++) cl[ord[i]] = bits(3); const ct = build(cl), ls = [];
      while (ls.length < hl + hd){ const s = dec(ct); if (s < 16) ls.push(s); else if (s === 16){ const p = ls[ls.length - 1], r = 3 + bits(2); for (let i = 0; i < r; i++) ls.push(p); } else { const r = s === 17 ? 3 + bits(3) : 11 + bits(7); for (let i = 0; i < r; i++) ls.push(0); } }
      lt = build(ls.slice(0, hl)); dt = build(ls.slice(hl)); }
    for (;;){ const s = dec(lt); if (s < 256){ need(1); out[n++] = s; continue; } if (s === 256) break;
      const len = LB[s - 257] + bits(LE[s - 257]), ds = dec(dt), d = DB[ds] + bits(DE[ds]); need(len); for (let i = 0; i < len; i++, n++) out[n] = out[n - d]; }
  }
  return new TextDecoder().decode(out.subarray(0, n));
}
