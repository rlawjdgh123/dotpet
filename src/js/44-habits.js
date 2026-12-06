function spotUse(k,sp){
  const fx=DFX[k]||{};
  if (sp.colony || sp.aq) return '';
  if (k==='moss' || fx.wet) return '탈피 전 쉬기';
  if (fx.hide) return '숨기·빼꼼';
  if (fx.water) return bathSpecies(sp) ? '몸 담그기' : '물 마시기';
  if (fx.bask && sp.act==='d' && REP(sp.g)) return '배 데우기';
  if (fx.climb || fx.perch) return sp.arb ? '올라가서 쉬기' : '풍경 장식';
  return '';
}
function useSpot(p,spot){
  const o=spot.object || spot.hide || spot.bowl || spot.dig;
  if(!o || o.pend) return;
  if(spot.damp) p.dampUntil=S.gh+10;
  if(S.gh<(p.restUntil||0)) return;
  const visits=p.visits ||= {};
  visits[o.k]=(visits[o.k]||0)+1;
  p.restUntil=S.gh+2;
  p.mood=clamp(p.mood+1);
}
function favoritePlace(p){
  const places=encOf(p)?.decor || [];
  let best=0,name='관찰 중';
  for(const o of places){
    const visits=p.visits?.[o.k]||0;
    if (!o.pend && visits>best && DECOR[o.k]) {best=visits;name=DECOR[o.k].n;}
  }
  return name;
}

function bathSpecies(sp){return sp.g==='snake'||sp.spr.k==='frog'||sp.g==='turt'&&!sp.aq;}
function habitDrop(g,x,y){
  g.fillStyle='#235c80';g.fillRect(x,y,1,4);g.fillRect(x-1,y+1,3,2);
  g.fillStyle='#79dfff';g.fillRect(x,y+1,1,2);
  g.fillStyle='#ebfdff';g.fillRect(x-1,y+2,1,1);
}
function waterLine(g,o,sp,hit){
  const k=dScale(o.k,o.sz),x=Math.round(o.x),y=Math.round(decoYo(o,sp)-4*k),r=Math.round(7*k);
  const depth=Math.min(4,Math.max(1,Math.round(((hit?.y1||y)-(hit?.y0||y))/6)));
  g.fillStyle='rgba(64,175,218,.59)';
  g.fillRect(x-r+1,y-depth,2*r-2,depth);
  g.fillStyle='#b5f4ff';g.fillRect(x-r+1,y-depth,2*r-2,1);
  g.fillStyle='rgba(45,149,203,.72)';g.fillRect(x-r,y,r*2,Math.max(2,Math.round(2*k)));
  g.fillStyle='#92e2f1';g.fillRect(x-r,y,r*2,1);
  for(let i=0;i<3;i++){
    const t=(frame+i*5)%16,dx=i===1?0:i===0?-r+2:r-2;
    g.fillStyle='#e5ffff';g.fillRect(x+dx-1,y+(t<8?0:1),3,1);
    if(i!==1)habitDrop(g,x+dx+(i===0?-4:4),y-5-Math.round(5*Math.sin(Math.PI*t/16)));
  }
}
function heatWaves(g,hit,x,y){
  const top=Math.round(hit?.y0??y-10);
  for(let i=-1;i<=1;i++){
    const t=(frame+i*4+12)%12;
    for(let j=0;j<7;j++){
      g.fillStyle=j<2?'#ffeaaa':j<5?'#ffb245':'#d87533';
      g.fillRect(Math.round(x)+i*7+Math.round(Math.sin((t+j)*.8)),top-10+j-Math.floor(t/4),1,1);
    }
  }
}
function wetShelter(g,dr,box){
  const x=Math.round(dr.x+dr.w/2),y=Math.round(dr.y+dr.h*.55);
  g.fillStyle='#fff6ce';
  if(frame%38>1){g.fillRect(x-3,y,2,1);g.fillRect(x+2,y,2,1);}
  habitDrop(g,Math.round(box.x0+3),Math.round(box.y0+4)+Math.floor(frame%24/5));
  habitDrop(g,Math.round(box.x1-3),Math.round(box.y0+4)+Math.floor((frame+12)%24/5));
}
