// Paint on the same 240 × 320 grid as the map. Door hitboxes live above this layer.
function createTownAmbience(map){
  const canvas=document.createElement('canvas');
  canvas.width=240;canvas.height=320;canvas.className='town-air';
  canvas.setAttribute('aria-hidden','true');map.append(canvas);
  const g=canvas.getContext('2d'),motion=matchMedia('(prefers-reduced-motion: reduce)');
  let timer=null,t=0;
  function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h);}
  function paint(){
    g.clearRect(0,0,240,320);
    for(const [cx,cy,phase,col] of [[44,169,0,'#ffe88c'],[194,211,3,'#fff1ce'],[18,78,5,'#ffa975']]){
      const a=t*.09+phase,x=cx+12*Math.sin(a),y=cy+5*Math.sin(2*a)+2*Math.cos(3*a);
      const w=Math.floor(t/2)%2?1:3;rect(x-w,y-1,w,2,'#85512f');rect(x+1,y-2,w,2,col);
      rect(x-w,y-2,w,1,col);rect(x,y,1,2,'#423932');
    }
    for(const [x,y] of [[12,183],[51,207],[155,213],[212,188],[234,75],[97,68]]){
      const lean=Math.round(Math.sin(t*.18+x));
      for(let j=0;j<3;j++){rect(x+j*2,y-j%2,1,3,'#47813d');rect(x+j*2+lean,y-j%2-1,1,2,'#b7d76a');}
    }
    for(const [x,y] of [[16,234],[45,228],[79,231],[153,236],[186,224],[219,232]]){
      const phase=(t+x)%32;if(phase<18)rect(x+phase*.25,y,phase<9?3:5,1,'#a7dfd0');
    }
    t++;
  }
  function sync(){
    const moving=map.isConnected&&!map.closest('section').hidden&&!document.hidden&&!motion.matches;
    if(moving && timer===null){paint();timer=setInterval(paint,110);}
    if(!moving && timer!==null){clearInterval(timer);timer=null;g.clearRect(0,0,240,320);}
  }
  document.addEventListener('visibilitychange',sync);motion.addEventListener('change',sync);
  return sync;
}
