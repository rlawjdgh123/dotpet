// Native pixel silhouettes. The game positions these parts with each species'
// skeleton; the ink at each position follows that animal's current morph.
const animalParts = Object.fromEntries(Object.entries({
  gecko:'...hhhhhh...../.hhmmmmmmhmm../hmmmmmmmmmmmm./mmmmmmmmmmmmmm/.msmmmmmmmmmss/..sssssmmsssl./....lllllll...',
  monitor:'.......hhhhh../...hhhhmmmmmh./.hhmmmmmmmmmmm/mmmmmmsmmmmms./.mssssssmsssl./...lllllll....',
  skink:'...hhhhhhhh.../.hhmmmmmmmmhh./hmmmmmmmmmmmmm/mmmsmmmmmmmmms/.sssssssssssll/..llllllllll..',
  geckoFace:'...hhhhhh.../.hhmmmmmmh../hmmmmmmmmmh./mmmsmmmmmmmh/mmmmmmmlllll/.ssssllllll./...sssss....',
  muzzle:'....hhh...../..hhmmmh..../.hmmmmmmhh../mmmmmmmmmmhh/.smmmmmmmmmm/..ssmmmlllll/....llllll..',
  salamander:'...hhhhhhh.../.hhmmmmmmmh../mmmmmmmmmmmmm/.mmmmmmmmmmms/..sssssssssll',
  treeFrog:'.....hhhh.../...hhmmmmh../..hmmmmmmmh./.hmmmmmmmmm./mmmmmmmmmmms/mmmsmmmmmsll/.ssssslllll.',
  bullfrog:'....hhhhh...../..hhmmmmmhh.../.hmmmmmmmmmhh./hmmmmmmmmmmmmm/mmmsmmmmmmmmms/.sssssmmmsssl./...lllllllll..',
  frogJaw:'..hhh......./.hmmmhmmmm../mmmmmmmmmmmh/mmmmmlllllll/.ssssllllll.',
  haunch:'...hhh../.hhmmmh./hmmmmmmm/mmmmmmsl/.ssmmssl/..sslll.',
  fur:'....hhhhh...../..hhmmhmmhh.../.hmmmmmmmmmh../hmmmmmmmmmmmh./mmmmmmsmmmmmmm/mmmsmsmmmmmmms/.ssssmmmsssll./..llllllslll..',
  fluffy:'...hh.hh...... /.hhmmhhmhhh.../hhmmmmmmmmhh../.mmmmmmhmmmmh./hmmmsmmmmmmmmm/mmmsmmmsmmmms./.sssmssssssll./..llllll.lll..',
  ear:'..hhh../.hmmmh./hmslsmh/hmslsmm/.mssms./..mss..',
  quills:'....h.h.h.../.h.hmhmmhh../hmhmmhmmhmh./.mmhmmsmmhmh/mmmsmmssmmms/.sssssmsssl./..ssllllll..',
  shell:'.....hhhhh...../...hhmmmhmhh.../..hmsmmsshmmh../.hmmshhmmshmmh./hmmssmmmssmmmmh/mmmsmmmmmsmmmms/.sssllllllsssl./..lllllllllll..',
  carapace:'...hhhhh..../.hhmmmmmh.../hmmmhhmmmh../mmmsmmmmmmmh/mmmmmsmmmmms/.ssmmmmssssl/..sssssslll.',
  velvet:'....hhhh..../..hhmmhmhh../.hmmmmmmhmh./mmmhmmmmmmmm/mmmsmmmmmsms/.msmssssssl./...sssslll..',
  segment:'..hhhh../.hmmmms./hmmmmmms/mmmsmmss/.msssssl/..lllll.',
  wingcase:'...hhhhhhh.../.hhmmhmmmmhh./hmmmmhhmmmmmh/mmmsmmmsmmmmm/.mmmmmmmsmmms/..ssssssslll.',
  foldedLeaf:'......hh..../....hhmmhh../..hhmmhmmmh./hhmmhmmmmmms/.mmmhmmssml./..sssmmssl../....llll....',
  twig:'......hhhhhh/..hhhhmmmmms/hmmmmssssll./.sssss......',
  fish:'.......hhhh.../....hhhmmmmhh./..hhmmmmmmmmmh/mmmsmmmmmmmmmm/.mssmmmmmmsll./...sssmmllll../......llll....',
  deepFish:'.....hhh...../...hhmmmh..../..hmmmmmmhh../.hmmmhmmmmmh./mmmmsmmmmmmmm/.mssmmmmmmssl/..sssmmmllll./....sslll....',
  bottomFish:'......hhhh..../....hhmmmmhh../.hhhmmmmmmmmh./mmmmmmmmmmmmmh/.ssssmmmssssll/....llllllll..',
  spiral:'....hhhh.../..hhmmmmm../.hmsllsmmm./hmshhhssmmm/mmshmmsmmms/mmsssssmmms/.msssssssl./..lllllll..'
}).map(([key,rows])=>[key,rows.trim().split('/').map(row=>row.trimEnd())]));

function inkPart(b,shape,cx,cy,rx,ry,base,tag){
  const rows=animalParts[shape], cols=rows[0].length;
  const left=Math.round(cx-rx),top=Math.round(cy-ry);
  const w=Math.max(1,Math.round(cx+rx)-left),h=Math.max(1,Math.round(cy+ry)-top);
  const ink={m:base,h:mix(base,'#ffe4b5',.32),s:mix(base,'#402735',.33),l:mix(base,'#f9ce9e',.48)};
  for(let dy=0;dy<h;dy++){
    const row=rows[Math.min(rows.length-1,Math.floor((dy+.5)*rows.length/h))];
    for(let dx=0;dx<w;dx++){
      const color=ink[row[Math.floor((dx+.5)*cols/w)]];
      if(color)b.set(left+dx,top+dy,color,tag);
    }
  }
}
