function spotUse(k,sp){
  const fx=DFX[k]||{};
  if (sp.colony || sp.aq) return '';
  if (k==='moss' || fx.wet) return '탈피 전 쉬기';
  if (fx.hide) return '숨기·빼꼼';
  if (fx.water) return sp.g==='snake' || sp.spr.k==='frog' || sp.g==='turt' ? '몸 담그기' : '물 마시기';
  if (fx.bask && sp.act==='d' && REP(sp.g)) return '배 데우기';
  if (fx.climb || fx.perch) return sp.arb ? '등반·매달리기' : '풍경 장식';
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
