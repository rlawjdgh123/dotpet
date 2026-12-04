// Original pixel patterns. * is an open doorway used by the hide interaction.
const habitatInk={
  k:'#392c31',d:'#614035',n:'#925a3d',b:'#bd8051',h:'#e5af72',w:'#f7ddb0',
  s:'#575466',c:'#84808a',l:'#b9b3a6',g:'#365942',v:'#58834a',m:'#87aa58',
  y:'#ccca74',t:'#347b83',a:'#83c8bd',r:'#ac5042',p:'#dc8061',u:'#e7b759','*':'#251c23'
};
const habitatPatterns={
  cork:'....vmmgg......./..vmmvbhbbn...../.vggnhbbnnbbn.../nbbhbnnbbnnnbn../bhnbnnnnhhhbnbn./bbnnnbhhdddhbbnn/bnbnbhd***ddhbnk/nnnbnd******dnnk/nnnnd*******ddnk',
  log:'..bbhhhhbbbnhh../bhhbbnbbbbhbhwhb/hbbnnnbbbnbhwdbw/bbbbhhbbnnbhw**h/nnnbbbnnnbnhd**b/dnnnnnnbnndbd**n/.ddnnnddnndnd*nd',
  skull:'....wwwwll..../..wwwwlhwwll../.wwwllwwwwlll./.wlkkwwlkkwll./.wlkkwwlkkwlc./..llwwkkwwll../...wlldddlwl../..wwl****lwwl./..lwl*****lwl.',
  wethide:'....aaaaaa..../..attttttaat../.tavvmvvvaatt./tatttgtttttttg/ttttaaatttttgg/tttaadddaattgg/tttad***dattgg/ttad*****dttgg',
  house:'......rrr...nn../.....rpppr..hn../....rpuhpprrhn../...rppprrpuppr../..rpuhprppprrpr./.rpppprruhprrppr/rrddddddddddddrr/..hbbbhhbbhwwn../..bbhndddbhacn../..hbbd***bhccn../..bbnd***dbbbn../..nnbd***dnnnd..',
  rockcave:'.......lllc......./....lllcccsccc..../..llccccccssssc.../.ccccssssssccsssc./..ssssddddddssss../..lccd*****dclcs../.llcs*******cccss./.ccss*******sssss.',
  coco:'.....bbbhb...../...bhbnbbnbb.../..bnbnbnbnbbb../.bbnbbhhwhbnbb./.nbnbhdddhhbnb./bnbnhd***dhbnnn/nnnbd*****dbnnn/dnnnd*****dnndd',
  tunnel:'....hbbhbbhbb..../..bhbbhbbhbbhbb../.bhbbhbbhbbhbbhb./hhbbhbhhhhhhbhbhn/hbbhbhd****dhbhbn/bbnhbd******dbbnn/bnnhnd******dnndn',
  rock:'.....lllc....../...lllccccc..../..lccssssccc.../..ccssssslllc../.lllc..lllcccc./llcccccccsssscc/ccsssccssssssss',
  slate:'......llllllcc..../...llllccccccccc../..ccccssssssssssc./.llccccccllcccccc./cccsssssssssssssss',
  drift:'.............h.../............hb.../.....hb....hb..h./.....bb...hbn.hb./.h...nb..hbnhbn../.bh...nbhbnnn..../..bbhhbbbn......./..hbbnnn........./hbbnn............',
  litter:'....hh.......rr.../..bhbb..rpp.rpn.../.hbbnn.pppnhbb..hh/hbbnn.rnnnhbbbhbbn/bnnnnbbnnnbnnnbnnn',
  moss:'....mmmyy..mm.../..mmvmmmmmmyym../.vvmmvvvmvmmmvv./.vvgvvvggvvvvgvv/gggggngggngggggg',
  monstera:'.......mmm....../.....mmvmmmg..../....mvv.vmmgg.../.....vvgv.vgg.../.mm...gg..vg..../mmvm...g..g..mm./mvvmm..g.g..mmvm/mv.vgg.g.g.mm.vg/.g.gg.gggg.gvvg./.....g.ggggg..../......ggg......./.......gg.......',
  fern:'.......m......./......mmg....../...mm..vg..mm../..mmvg.vg.mmvg./...vvg.vgmvgg../mm..gvgggvgg.../mvm..gvggg..mm./.mvvggggg.mmvg./..gggggvggvgg../......ggg......',
  cactus:'.....mmv...../....mymvg..../....mvmvg..../.mv.mvmvg..m./.mm.mvmvg.mvg/.mv.mvmvg.mvg/.gvvmvmvg.vvg/..ggmymvgvvg./....mvmvggg../....mvmvg..../....gvvgg....',
  succ:'......mm......./..mg.mvmg..mm../..mvgmvvg.mvvg./.mmvvgvgvmvvg../.gmmvvmvvvggmm./..ggvmvmvvmmvg./....ggvvgggg...',
  mush:'....rrr......./..rppwprr...../.rpwpppwr..rr./rrppprrrrrpwwr/..wwll...rpppr/..wwll....wll./..wlll....wll.',
  flower:'...p.p....u.../.pprrpp..uyu../..prurp..uuyu./...prp....u.../....g....gv.../.mv.g..mgvg.../..vgg...gg..mv/....gg..ggmvv./.....gggggg...',
  bowl:'...hhbbhhhhhh.../.hbaawaaaatttbh./hbaaattttaaattbh/bbhhhhhhhhhhhhbn/.rrpppppprrrrrn./..rrrnnnnnnnnd..',
  shell:'......wwh..../....wwhhbb.../...whhwwhbb../..whhbnnwhbb./.whhbnhhhhbnn/hhhbnhbnnnnbn/.hbbnbnddnnnd',
  sign:'..bhhhhhhhhhh../.hbbbhbbbhbbbn./.hnddddnbdddbn./.hbbhbbhbbbbbn./..nnnnnnnnnnn../.......hb....../.......bn......',
  branch:'...........h...h/....hb....hb.hbn/.....bn..hbhbn../.....nbhhbbn..../..hhhbbnnn....../hhbbnn..........',
  ledge:'..bhhhhbbhhhhhhb./bhbbhhbbnhbbbhbbn/bbbnnnbbnbnnnbnnn/.nndnnnddnnddddd./...dd.....ddd....',
  hammock:'b..............b/.b............b./..bym......myb../...mymyymyymm.../....gmmvmmvg..../.....ggvvgg.....',
  brom:'.....rr...../.m..rppr..m./.vm.puur.mv./..vm.ru.mvg./m..vgrrgvg.m/mvm.ggggvmmg/.vvmgggvmvg./...ggvvgg...',
  pothos:'...n..../..mnb.../mmvgn.../mvggn.../...bnmm./...nmvmg/..bn.vg./..n...../.mn...../mmvg..../mvgg..../.g......',
  vine:'b......................b/bn....................nb/.bnm...............mvnb./..bvm............mmgnb../...gbnn...........bnb.../.....bbnnmm....mbnb...../.......bbvmnbbbbnn....../.........ggnnnng........',
  lights:'n....................n/.n..................n./..ndn............ndn../...bu.nn......nn.wa.../...uu..ndnnnndn..aa.../.......bp...bm......../.......pp...mm........',
  weed:'...m.....m.../..mv....mv.../..mv.m..vg.m./...vgmv.vgmv./.m.vgmv.ggmv./.mv.gvg.gvg../..vg.gvgvg.../..gvgvggvg.../...gggggg....'
};
const equipmentPatterns={
  gauge:'sssssss/sccllls/slwwwws/slrkkws/sltttws/sssssss',
  heat:'...nn.../...ss.../..sccl../.scccls./scccccls/.huuuuh./..wwww..',
  cool:'sssssss/slaa.cs/sll.acs/scckccs/sca.lls/saal.ls/sssssss',
  uvb:'n........n/ssssssssss/caaaaaaaac/.wwwwwwww.',
  mist:'sssss../scccs../...ss../...tc../....ta./.....a.',
  filter:'.tttt./.tlls./.tsss./.tlcs./.tsss./.tlcs./..ss../..tt..',
  wheel:'...bbbb.../.bbhuuubb./.bh..b..ub/bu.b.b.b.h/bu..bbb..h/bhbbbkbbbh/bh...b..bh/.bb..b.bb./...bbbbb../....ss..../..ssssss..',
  submergedHeat:'..s./..s./.scs/.cas/.crs/.cps/.crs/.cps/.sss'
};
const dotRows=Object.fromEntries(Object.entries({...habitatPatterns,...equipmentPatterns}).map(([k,v])=>[k,v.split('/')]));
function stampHabitat(key, width, height, frame, paint){
  const rows=dotRows[key], cols=Math.max(...rows.map(row=>row.length));
  for(let y=0;y<height;y++){
    const row=rows[Math.floor(y*rows.length/height)];
    for(let x=0;x<width;x++){
      let mark=row[Math.floor(x*cols/width)];
      if(!habitatInk[mark]) continue;
      if(key==='bowl' && mark==='a' && (x+frame*2)%13===0) mark='w';
      if(key==='lights' && frame%4===1 && mark==='u') mark='w';
      const sway=['vine','weed','pothos'].includes(key) && (frame%6)>=3 && (key==='weed'?y<height/2:y>height/2) ? 1 : 0;
      paint(x+sway,y,habitatInk[mark],mark==='*'?6:1);
    }
  }
}
function paintEquipment(g,e,height=g.canvas.height){
  const mounts={gauge:[6,6],heat:[102,2],cool:[87,4],uvb:[21,3],mist:[70,2],filter:[115,14],wheel:[91,height-28]};
  for(const key of Object.keys(e?.eq || {})){
    if(!e.eq[key] || !equipmentPatterns[key]) continue;
    const art=key==='heat' && e.type==='tank'?'submergedHeat':key;
    const [ox0,oy]=mounts[key], ox=ox0>64?ox0+(encW(e)-128):ox0, rows=dotRows[art], scale=key==='wheel'?2:1;   // 오른쪽 장비는 넓은 사육장에서도 오른쪽 끝에
    stampHabitat(art,rows[0].length*scale,rows.length*scale,0,(x,y,color)=>{g.fillStyle=color;g.fillRect(ox+x,oy+y+(art==='submergedHeat'?8:0),1,1);});
  }
}

const groundTiles={
  sand:['....hhhhh...','..hhbb......'],fine:['....hh....','.....bb...'],
  soil:['..hhh....','hhbb..nn.','..nndd...'],bio:['.mmmy..','mvvv.hh','gg..nbb'],
  litter:['...hh...','..hbbn..','.bbbn...','nnd.....'],
  towel:['..bb....','...b....','....bb..'],paper:['..www...','..hwwh..','...bbb..'],
  aspen:['....wwhh','..hhhbb.','.bbbn...'],gravel:['..hhh..','.hbbbn.','..nnd..']
};
function drawBedding(g,sub,y0){
  const mat=SUBS[sub], tile=groundTiles[sub];
  if(!mat?.col || !tile) return;
  const [base,grain]=mat.col;
  const tint={h:shade(grain,.25),w:shade(base,.24),b:grain,n:shade(grain,-.14),d:shade(base,-.25),v:'#758449',m:'#929e58',g:'#52633d',y:'#b9af70'};
  g.fillStyle=base;g.fillRect(0,y0,128,96-y0);
  for(let x=0;x<128;x+=4){
    const rise=Math.round(Math.sin(x*.12));
    g.fillStyle=shade(base,.18);g.fillRect(x,y0+rise,4,1);
  }
  for(let y=y0+2;y<96;y+=4)for(let x=-8;x<128;x+=11){
    if(hash(x+30,y,74)<.28 && sub!=='towel')continue;
    const offset=Math.floor(hash(x+30,y,47)*8), flip=hash(x+30,y,59)>.5;
    tile.forEach((row,j)=>Array.from(row).forEach((c,i)=>{
      if(tint[c]){g.fillStyle=tint[c];g.fillRect(x+offset+(flip?row.length-1-i:i),y+j,1,1);}
    }));
  }
}
const wallTiles={
  cork:['....hhb....','...bbn.....','..bbn....bb','..nb....bbn','..n....bnn.','......nn...'],
  rock:['...hhhhhh....','..hbbbbbbbh..','.bbnnnnnnnnb.','nnnddddddnn..','.............'],
  moss:['....mmyy...','..mmvmmyym.','.mvvvmmvvv.','..ggvvvg...','...g..g....']
};
function drawWallTiles(g,k,height){
  const inks={cork:{base:'#9b745a',h:'#bd9771',b:'#aa805e',n:'#865e49',d:'#704d41'},rock:{base:'#888183',h:'#ada296',b:'#9a9290',n:'#79757a',d:'#706c74'},moss:{base:'#577158',m:'#779260',v:'#67865d',g:'#48664f',y:'#929f6d'}}[k];
  const tile=wallTiles[k];if(!tile)return;
  g.fillStyle=inks.base;g.fillRect(0,0,128,height);
  if(k==='rock'){
    for(let band=0;band<height+12;band+=14){
      for(let x=0;x<128;x++){const y=band+Math.round(2*Math.sin(x*.055+band)+2*Math.sin(x*.021));
        g.fillStyle=inks.n;g.fillRect(x,y,1,2);g.fillStyle=inks.h;g.fillRect(x,y+2,1,1);}
      for(let i=0;i<4;i++){const x=Math.floor(hash(i,band,74)*125);
        for(let j=0;j<9;j++){g.fillStyle=inks.n;g.fillRect(x+Math.floor(j/3),band-j,1,1);}}
    }
  }
  if(k==='cork'){
    for(let x=3;x<128;x+=16)for(let y=0;y<height;y++){
      const edge=x+Math.round(Math.sin(y*.092+x)*2+Math.sin(y*.043)*2);
      g.fillStyle=inks.n;g.fillRect(edge,y,2,1);g.fillStyle=inks.b;g.fillRect(edge+2,y,1,1);
    }
  }
  for(let y=-2;y<height;y+=tile.length+2)for(let x=-15;x<128;x+=tile[0].length+3){
    if(hash(x+21,y+3,36)<(k==='rock'?.85:.4))continue;
    const offset=Math.floor(hash(x+22,y+3,17)*12),dy=Math.floor(hash(x+22,y+3,22)*6);
    tile.forEach((row,j)=>Array.from(row).forEach((c,i)=>{
      if(inks[c]){g.fillStyle=inks[c];g.fillRect(x+offset+i,y+dy+j,1,1);}
    }));
  }
}
function drawHabitatScenery(g,hab,height){
  const schemes={
    desert:['#e3c698','#cfa878','#b98766','#9d735a'],
    forest:['#bbc4a0','#99aa8c','#80957b','#607968'],
    trop:['#a7c5ad','#87ab95','#699582','#537763'],
    aqua:['#b4d1c9','#94bab1','#7da7a1','#658e8d']
  };
  const [sky,far,mid,near]=schemes[hab];
  g.fillStyle=sky;g.fillRect(0,0,128,height);
  for(let layer=0;layer<3;layer++){
    g.fillStyle=[far,mid,near][layer];
    for(let x=0;x<128;x++){
      const y=Math.floor(height*(.44+.18*layer)+Math.sin(x*.048+layer*2)*5+Math.sin(x*.09+layer)*2);
      g.fillRect(x,y,1,height-y);
    }
  }
  if(hab==='forest'||hab==='trop'){
    for(let i=0;i<13;i++){
      const x=Math.floor(hash(i,42,7)*128),base=Math.floor(height*(i%2?.63:.81)),h=12+Math.floor(hash(i,23,9)*20);
      const color=i%2?far:mid;
      g.fillStyle=color;g.fillRect(x,base-h,2,h);
      for(let j=0;j<4;j++){
        const dx=(j%2?1:-1)*(2+j),y=base-h+j*3;
        E(g,x+dx,y,hab==='trop'?8:5,hab==='trop'?3:5,color);
      }
    }
  }else if(hab==='desert')E(g,99,height*.24,6,6,'#f0d7a5');
  else for(let i=0;i<11;i++){g.fillStyle=i%2?far:'#c5dcd1';g.fillRect(Math.floor(hash(i,13)*121),6+Math.floor(hash(i,17)*height*.38),3+i%4,1);}
}
function equipmentIcon(key){
  const rows=dotRows[key], cv=document.createElement('canvas');
  cv.width=cv.height=14;const g=cv.getContext('2d');
  const width=rows[0].length,left=Math.floor((14-width)/2),top=Math.floor((14-rows.length)/2);
  stampHabitat(key,width,rows.length,0,(x,y,col)=>{g.fillStyle=col;g.fillRect(x+left,y+top,1,1);});
  cv.style.cssText='width:28px;height:28px;image-rendering:pixelated;vertical-align:middle;margin-right:4px';cv.setAttribute('aria-hidden','true');return cv;
}
