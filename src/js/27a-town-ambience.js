// Paint on a 240 × 360 overlay aligned with the town artwork. Door hitboxes live above this layer.
function createTownAmbience(map){
  const canvas=document.createElement('canvas');
  canvas.width=240;canvas.height=360;canvas.className='town-air';
  canvas.setAttribute('aria-hidden','true');map.append(canvas);
  const g=canvas.getContext('2d'),motion=matchMedia('(prefers-reduced-motion: reduce)');
  let timer=null,t=0;
  function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h);}
  function paint(){
    g.clearRect(0,0,240,360);
    for(const [cx,cy,phase,col] of [[44,169,0,'#ffe88c'],[194,211,3,'#fff1ce'],[18,78,5,'#ffa975']]){
      const a=t*.09+phase,x=cx+12*Math.sin(a),y=cy+5*Math.sin(2*a)+2*Math.cos(3*a);
      const w=Math.floor(t/2)%2?1:3;rect(x-w,y-1,w,2,'#85512f');rect(x+1,y-2,w,2,col);
      rect(x-w,y-2,w,1,col);rect(x,y,1,2,'#423932');
    }
    for(const [x,y] of [[19,166],[52,214],[155,212],[212,202],[230,81],[91,76]]){
      const lean=Math.round(Math.sin(t*.18+x));
      for(let j=0;j<3;j++){rect(x+j*2,y-j%2,1,3,'#47813d');rect(x+j*2+lean,y-j%2-1,1,2,'#b7d76a');}
    }
    for(const [x,y] of [[16,246],[45,242],[79,244],[153,244],[186,240],[219,242]]){
      const phase=(t+x)%32;if(phase<18)rect(x+phase*.25,y,phase<9?3:5,1,'#a7dfd0');
    }
    t++;
  }
  function sync(){
    const moving=map.isConnected&&!map.closest('section').hidden&&!document.hidden&&!motion.matches;
    if(moving && timer===null){paint();timer=setInterval(paint,110);}
    if(!moving && timer!==null){clearInterval(timer);timer=null;g.clearRect(0,0,240,360);}
  }
  document.addEventListener('visibilitychange',sync);motion.addEventListener('change',sync);
  return sync;
}
