/* ================= 장면 연출 ================= */
let frame = 0, mistT = 0, sparkT = 0, heartT = 0, angryT = 0, reactT = 0, rollT = 0, runT = 0, curlT = 0, hissT = 0, wheelT = 0, cheekT = 0, uvOn = false;
let foodItems = [];
const actor = {x:64, tx:64, dir:1, wait:0, pid:null};
let swarm = [];
const APOS = new Map();   // 생물마다 마지막 자리 (다른 사육장 보고 와도 그 자리에 그대로 있게)
function resetActor(){
  const p = curPet(); if (!p) return; const sp = SPI[p.sp];
  if (actor.pid != null && actor.x != null) APOS.set(actor.pid, {x:actor.x, d:actor.dir, s:actor.sleepX});
  actor.meal = null; actor.pid = p.id; actor.x = encW(encOf(p)) / 2 + (sp.arb ? 6 : 0); actor.tx = actor.x; actor.wait = 10;
  const o = APOS.get(p.id); actor.sleepX = null; if (o && o.x <= encW(encOf(p))){ actor.x = actor.tx = o.x; actor.dir = o.d || 1; actor.sleepX = o.s ?? null; }
  actor.scanAt=null;actor.onBranch=false;actor.lastY=null; actor.spot=null; actor.act=null;
  swarm = []; for (let i = 0; i < 16; i++) swarm.push({x:20 + rnd() * (SW - 38), y:70 + rnd() * 20, tx:20 + rnd() * (SW - 38), ty:70 + rnd() * 20, f:Math.floor(rnd() * 4)});
  foodItems = []; uvOn = false;
}
function spawnFood(fid, sp, refused=false){
  if (!sp.colony){
    const width=encW(encOf(curPet()));
    const dir = actor.x > width/2 ? -1 : 1;
    const mode = sp.id==='veiled' ? 'tongue' : sp.g==='snake' ? 'strike' :
      sp.spr.k==='frog' || sp.id==='pacman' ? 'gulp' : sp.spr.k==='tara' ? 'pounce' :
      FOODS[fid].ins && !['rod','turt'].includes(sp.g) ? 'run' : 'dish';
    actor.act=null;
    actor.spot=null;
    actor.meal={fid,mode,refused,dir,start:frame,x:actor.x,y:actor.lastY,
      target:Math.max(18,Math.min(width-18,actor.x+dir*42)),short:S.quickFX};
    return;
  }
  const fd = FOODS[fid], gy = GROUND[sp.hab];
  if (fd.ins){ for (let i = 0; i < 3; i++) foodItems.push({k:'bug', x:20 + rnd() * (SW - 38), y:gy - 1, col:fd.col, t:40 + i * 8, vx:(rnd() < .5 ? -1 : 1) * .6}); }
  else if (fid === 'worm') foodItems.push({k:'worm', x:actor.x + 12, y:30, col:fd.col, t:40});
  else foodItems.push({k:'dish', x:sp.arb ? 74 : 60, y:gy, col:fd.col, t:60});
}
const lcd = $('lcd'), L = lcd.getContext('2d');
L.imageSmoothingEnabled = false;
function heart(x, y, c){ const pts = [[1, 0], [3, 0], [0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [1, 2], [2, 2], [3, 2], [2, 3]]; L.fillStyle = c; pts.forEach(([a, b]) => L.fillRect(x + a, y + b, 1, 1)); }
function target0(){ return foodItems && foodItems[0]; }
function pickSpot(p, sp, dec, aw){
  const perch=o=>{const extra=enclosureExtra(encOf(p)),y=perchY(o,sp,extra);return y==null?null:Math.max(14-extra,y);};
  if (sp.aq || sp.colony) return null;
  const z = zoneOf(p), want = z === 'hot' ? (x => x > SW * .55) : z === 'cool' ? (x => x < SW * .45) : (() => true);
  const hides = dec.filter(o => DFX[o.k] && DFX[o.k].hide && hideFits(o, p) !== 'small');
  if (!aw){ const h = hides.filter(o => want(o.x))[0] || hides[0]; return h ? {pid:p.id, aw, x:h.x, y:null, hide:h} : null; }
  const damp=dec.find(o=>DFX[o.k]?.wet && hideFits(o,p)!=='small') || dec.find(o=>o.k==='moss');
  if (damp && (p.shed>0 || p.shedT<=3 && sp.shed===1 || p.molt?.ph==='pre')){
    return {pid:p.id,aw,x:damp.x,object:damp,hide:damp.k==='moss'?null:damp,damp:true};
  }
  const bowls0 = dec.filter(o => DFX[o.k] && DFX[o.k].water);
  if ((p.water || 0) < 45 && bowls0.length){ const o = bowls0[0], soak = bathSpecies(sp); return {pid:p.id, aw, x:soak ? o.x : Math.max(12, o.x - 12), y:null, bowl:o}; }   // 목마르면 물그릇부터
  if ((frame - (actor.ate || -1e9) < 240 || p.temp<sp.temp[0]+2) && sp.act === 'd' && REP(sp.g)){ const rk = dec.filter(o => DFX[o.k] && DFX[o.k].bask && o.x>SW*.6 && perch(o) != null); if (rk.length){ const o=rk.sort((a,b)=>b.x-a.x)[0]; return {pid:p.id,aw,x:o.x,y:perch(o),bask:1,object:o}; } } // 먹고 나면 일광욕으로 소화
  const climbs = dec.filter(o => DFX[o.k] && (DFX[o.k].climb || DFX[o.k].perch) && perch(o) != null);
  if (sp.arb && climbs.length && rnd() < .8){ const o = pick(climbs); return {pid:p.id, aw, x:o.x, y:perch(o), object:o, climb:true}; }
  const rocks = dec.filter(o => DFX[o.k] && DFX[o.k].bask && o.x > SW*.6 && perch(o)!=null);
  if (sp.act === 'd' && REP(sp.g) && rocks.length && rnd() < .6){ const o = pick(rocks); return {pid:p.id, aw, x:o.x, y:perch(o), bask:1, object:o}; }
  if (hides.length && rnd() < (p.food<35 ? .04 : p.pers?.trait==='겁쟁이' ? .55 : .24)){ const h = pick(hides); return {pid:p.id, aw, x:h.x, y:null, hide:h}; }
  const bowls = dec.filter(o => DFX[o.k] && DFX[o.k].water && !sp.aq);
  if (bowls.length && rnd() < .12){ const o = pick(bowls), soak = bathSpecies(sp); return {pid:p.id, aw, x:soak ? o.x : Math.max(12, o.x - 12), y:null, bowl:o}; }
  const digs = dec.filter(o => DFX[o.k] && DFX[o.k].dig);
  if (digs.length && rnd() < .2 && (sp.g === 'rod' || BURROW.has(sp.id) || sp.g === 'amph')){ const o = pick(digs); return {pid:p.id, aw, x:o.x, y:null, dig:o}; }
  if (!sp.arb && rnd() < .3){ const o = dec.filter(o => !DFX[o.k]?.climb && PERCH[o.k] != null && !DECOR[o.k].wall && !DECOR[o.k].top)[0]; if (o) return {pid:p.id, aw, x:o.x, y:perch(o)}; }
  return null;
}
