/* ================= 렌더 ================= */
const ICO = {포만:'food', 수분:'water', 수질:'water', 청결:'clean', 기분:'mood', 건강:'health', 칼슘:'calc'};
function segBar(label, v){
  const cls = v < 25 ? 'b' : v < 50 ? 'w' : '';
  return `<div class="mt ${cls}" title="${label} ${Math.round(v)}"><i class="ic ic-${ICO[label] || 'mood'}"></i><span class="mb"><i style="width:${Math.max(3, Math.min(100, v))}%"></i></span><span class="ml">${label}</span></div>`;
}
/* 8x8 픽셀 아이콘 → CSS 배경 */
const ICONS = {
  'moon':["..................","..............A...",".............AMA..",".............AMMA.",".............AMMA.",".............AMMMA",".............AMMMA",".............AMMMA","............AMMMMA","............AMMMMA","...........AMMMMMA",".........AAMMMMMA.",".......AAMMMMMMMA.","..AAAAAMMMMMMMMA..",".AMMMMMMMMMMMMA...","..AMMMMMMMMMMA....","...AMMMMMMMAA.....","....AAAAAAA.......",{"A":"#302637","M":"#f5ce59"}],
  'sun':["........AA........",".......AMMA.......","...A...AMMA...A...","..AMA..AMA...AMA..","..AMMAAAMMAAAMMA..","...AMAMMMMMMAMA...","....AMMMMMMMMA....",".AAAAMMMMMMMMAAAA.","AMMMAMMMMMMMMAMMMA","AMMAAMMMMMMMMAAMMA",".AA.AMMMMMMMMA.AA.","....AMMMMMMMMA....","....AAMMMMMMAA....","...AMMAAMMAAMMA...","..AMMA..AA..AMMA..","...AA..AMMA..AA...",".......AMMA.......","........AA........",{"A":"#302637","M":"#f5ce59"}],
  'thermo':[".............AA...","............ADDA..","...........ASDDDA.","..........ACAJJDDA",".........AASIIJDA.","........ASCAIJDDA.",".......ABAJIJDDA..","......ABVEIJDDA...",".....ADBEIJDDA....","...AABBJIJDDA.....","..ADDDEIJDDA......",".ADDVJIJDDA.......","ADDJIIJDDA........","ADVIIIVDA.........",".ADJIJDDA.........",".ADVVVDA..........","..ADDAA...........","...AA.............",{"A":"#302637","B":"#526175","C":"#8babb2","D":"#dfefdd","E":"#744735","I":"#9d4149","J":"#e46554","S":"#91d5cc","V":"#f1c4ad"}],
  'star':["..................","........AA........",".......AMMA.......",".......AMMA.......","......AMMMMA......","......AMMMMA......",".AAAAAAMMMMAAAAA..","AMMMMMMMMMMMMMMMA.",".AMMMMMMMMMMMMMMA.","..AMMMMMMMMMMMMA..","...AAMMMMMMMMAA...","....AMMMMMMMMA....","....AMMMMMMMMA....","....AMMMMMMMMA....","...AMMMMAAMMMMA...","...AMMMA..AMMMA...","....AAA....AAA....","..................",{"A":"#302637","M":"#f5ce59"}],
  'controls':[".......AAAA.......",".......ACCA.......","..AAA.ACCCCA.AAA..","..ACCAACCCCAACCA..","..ACCCCCCCCCCCBA..","...ACCCCCCCCCBA...","...ACCCAAAACCBA...",".AACCCAA..AACCBAA.",".ACCCCA....ACCCBA.",".ACCCCA....ACCCBA.",".AABCCAA..AACBBAA.","...ABCCAAAACCBA...","...ACCCCCCCCBBA...","..ACCCCCCBBBBBBA..","..ACCAABBBBAABBA..","..AAA.ABBBBA.AAA..",".......ABBA.......",".......AAAA.......",{"A":"#302637","B":"#526175","C":"#8babb2"}],
  'lockmark':["................",".....kkkkkk.....","....kSSSSSsk....","...kSSkkkkssk...","...kSsk..kssk...","...kSsk..kssk...","...kkkkkkkkkk...","..knNNNNNNNNnk..","..kNyyyyyyppNk..","..kNyppkkpppNk..","..kNpppkkpppNk..","..kNppppkpppNk..","..knNppppppNnk..","...knnnnnnnnk...","....kkkkkkkk....","................",{"k":"#30222c","r":"#a54137","R":"#ee6844","p":"#fcaa50","y":"#ffd477","w":"#fff0bc","b":"#31648a","t":"#258d94","T":"#74d6c3","g":"#417746","G":"#83b452","n":"#75503e","N":"#b07a4c","s":"#637284","S":"#acb7ac","v":"#77588b","V":"#bd86b1"}],
  'trophy':["................","....kkkkkkkk....",".kkkkwwyyypkkkk.",".kypkywyyypkpyk.",".kpkkwwyyypkkpk.","..kpkywyypykpk..","...kkwyyypkkk...",".....kyypk......","......kpk.......","......kyk.......",".....kpyyk......","....knnnnnk.....","...kNyyppNNk....","...kNnnnnNNk....","....kkkkkkk.....","................",{"k":"#30222c","r":"#a54137","R":"#ee6844","p":"#fcaa50","y":"#ffd477","w":"#fff0bc","b":"#31648a","t":"#258d94","T":"#74d6c3","g":"#417746","G":"#83b452","n":"#75503e","N":"#b07a4c","s":"#637284","S":"#acb7ac","v":"#77588b","V":"#bd86b1"}],
  'food':["...AA.............","..AMMA............",".AMMMA............","AMMMMA............",".AMMMMAA..........","..AAMMGFA.........","....ALFFFAAAA.....","....AFFFFFFFFAA...",".....AFFFFFFFFFA..","......AFFFFFFFFFA.","......AFFFFFFFFFFA","......AFFFFFFFFFFA",".......AFFFFFFFFFA",".......AFFFFFFFFFA","........AFFFFFFFA.",".........AFFFFFFA.","..........AFFFAA..","...........AAA....",{"A":"#302637","F":"#b37b4e","G":"#eab478","L":"#ca903a","M":"#f5ce59"}],
  'water':["..................","........AA........",".......ARRA.......",".......ARRA.......","......ARRRRA......","......ARRRRRA.....",".....ARRRRRRA.....",".....ARRRRRRRA....","....ARRRRRRRRA....","...ARRRRRRRRRRA...","...ARRRRRRRRRRA...","...ARRRRRRRRRRA...","...ARRRRRRRRRRA...","....ARRRRRRRRRA...","....ARRRRRRRRA....",".....ARRRRRRA.....","......AAARAA......",".........A........",{"A":"#302637","R":"#499eae"}],
  'clean':["..................","...A......A.......","..AMA....AMA......",".AMMMA...AMA......",".AMMMA..AMMMA.....","..AMA...AMMMA.....","...A...AAMMMAA....",".....AAMMMMMMMAA..","....AMMMMMMMMMMMA.","....AMMMMMMMMMMMA.",".....AAAMMMMMAAA..","....AMA.AMMMA.....","....AMA.AMMMA.....","...AMMMAAMMMA.....","...AMMMA.AMA......","....AMA..AMA......",".....A....A.......","..................",{"A":"#302637","M":"#f5ce59"}],
  'mood':["..................","...AAAAA..AAAAA...","..AIIIIIAAIIIIIA..",".AIIIIIIIIIIIIIIA.","AIIIIIIIIIIIIIIIIA","AIIIIIIIIIIIIIIIIA","AIIIIIIIIIIIIIIIIA","AIIIIIIIIIIIIIIIIA","AIIIIIIIIIIIIIIIIA",".AIIIIIIIIIIIIIIA.",".AIIIIIIIIIIIIIIA.","..AIIIIIIIIIIIIA..","...AIIIIIIIIIIA...","....AIIIIIIIIA....",".....AIIIIIIA.....","......AAIIAA......","........AA........","..................",{"A":"#302637","I":"#9d4149"}],
  'health':["...........AAAA...","..........AGGGGA..",".........AGGLGGGA.","........AGGGLGGGGA",".......AVGGLGLGGGA","......AVHVGGFGGLGA",".....AVHVVVGGLGGGA","....AVHVVVVVGGGGA.","...AVVVVVVVVVGGA..","..AGGVVVVVVVVGA...",".AGGGGVVVVVVGA....","AGGGLGGVVVVGA.....","AGLGGFGGVVVA......","AGGGLGLGGGA.......","AGGGGLGGGA........",".AGGGLGGA.........","..AGGGGA..........","...AAAA...........",{"A":"#302637","F":"#b37b4e","G":"#eab478","H":"#fff0bd","L":"#ca903a","V":"#f1c4ad"}],
  'calc':["...AA.............","..AVHA............",".AAHHHA...........","AVHHHVA...........","AVHHHHVA..........","AVVGGHHVA.........",".AAAAGHHVA........",".....AGHHVA.......","......AGHHVA......",".......AGHHVA.....","........AGHHVA.A..",".........AVHHVAVA.",".........AVVHHHHHA","..........AGHHHHHA","..........AVHHVVA.","..........AGHHVA..","...........AVVA...","............AA....",{"A":"#302637","G":"#eab478","H":"#fff0bd","V":"#f1c4ad"}],
  'a-shears':["...AAA......AAA...","..AIIIA....AIIIA..",".AIIAIIA..AIIAJIA.",".AIA.AIA..AIA.AIA.",".AIA.AIIAAIIA.AIA.",".AJIAAIIAAIIAAIIA.","..AAIIIFCDJIIIAA..","....AAACSDDAAA....","......ACSSDA......","......ADSSCA......","......ADDCCA......",".....ADDAACCA.....",".....ADDAACCA.....","....ADDA..ACCA....","....ADA....ACA....","...ADDA....ACCA...","....AA......AA....","..................",{"A":"#302637","C":"#8babb2","D":"#dfefdd","F":"#b37b4e","I":"#9d4149","J":"#e46554","S":"#91d5cc"}],
  'a-chew':["..................","......AAAAAA......",".....AILGGGFA.....","....AIGVVVVVFA....","....AFVHVVGVGEA...","....AIVGVVVVFEA...","...AAEELGGFIEEA...","..AEEEEEEEEEEEA...","..AEEEEEEEEEEEA...","...AEEEEEEEEEEA...","...AAEEEEEEEEEA...","....AEEEEEEEEEA...","....AEEEEEEEEEA...","....AEEEEEEEAEA...","....AEEAEEEEAA....",".....AEAEEEEAA....","......AAEEAAA.....","........AA........",{"A":"#302637","E":"#744735","F":"#b37b4e","G":"#eab478","H":"#fff0bd","I":"#9d4149","L":"#ca903a","V":"#f1c4ad"}],
  'a-sand':["..................","...AAA............","..AMMMA...........","..AMMMMA..........","..AMMMMA..AAA.....","..AMMMA.AAOOOA....","...AAA.AOAOOOOA...","......AOOOOOOOA...",".....AAOOOOOOOAA..","....AMMOOOOOOOOOA.","...AMLMOOOOOOOOOA.","..AMLLLLOOOOOOOOA.",".AMLMMMMLLOOOOOOA.",".AMMMMMMVMOOOPPPA.","AHHHHHHHHHOOOPHHHA","AHHHHHHHHHPPPHHHHA","AHHHHHHHHHHHHHHHHA",".AAAAAAAAAAAAAAAA.",{"A":"#302637","H":"#fff0bd","L":"#ca903a","M":"#f5ce59","O":"#74ad58","P":"#b9d774","V":"#f1c4ad"}],
  'a-vitc':["......AAAA........","....AAOOOOAA......",".AAAOOOOOLLLAA....","AEEEOOOFLLLLLLA...",".AAAEELLLLLLLLLA..","..ALLFLLLLLLLLLLA.","..ALLLLLLLLLLLLLA.","..ALLLLLLLLLLLLLLA",".ALLLLLLLLLLLLLLLA",".ALLLLLLLLLLLLLLLA",".ALLLLLLLLLLLLLLLA","..ALLLLLLLLLLLLLLA","..ALLLLLLLLLLLLLA.","..ALLLLLLLLLLLLLA.","...ALLLLLLLLLLLA..","....ALLLLLLLLLA...",".....AALLLLLLA....",".......AAAAAA.....",{"A":"#302637","E":"#744735","F":"#b37b4e","L":"#ca903a","O":"#74ad58"}],
  'a-tame':["..................",".AA............AA.","AMMAA........AAMMA",".AAMMAAA..AAAMMAA.",".AMJIIIJAAIIIIJMA.","AMJIIIIIIIIIIIIJMA",".AIIIIIIIIIIIIIIA.",".AIIIIIIIIIIIIIIA.",".AIIIIIIIIIIIIIIA.",".AIIIIIIIIIIIIIIA.",".AIIIIIIIIIIIIIIA.","..AIIIIIIIIIIIIA..","...AIIIIIIIIIIA...","...AIIIIIIIIIIA...","....AIIIIIIIIA....",".....AIIIIIAA.....","......AAIIA.......","........AA........",{"A":"#302637","I":"#9d4149","J":"#e46554","M":"#f5ce59"}],
  'a-call':["............AAAAA.","......AAAAAARRRRRA",".....ARRRRRRRRRRRA","....ARRRRRRRRRRRRA","....ARRRRRRRRRRRRA","....ARRRRRAAAAARRA","....ARRAAA....ARRA","....ARRA......ARRA","....ARRA......ARRA","....ARRA.....AARRA","...AARRA...AARRRRA",".AARRRRA..ARRRRRRA","ARRRRRRA..ARRRRRRA","ARRRRRRA..ARRRRRRA","ARRRRRRA..ARRRRRA.",".ARRRRRA...AARRA..","..ARRAA......AA...","...AA.............",{"A":"#302637","R":"#499eae"}],
  'a-feed':["....kkkkkkkk....","...kywwwwyyyk...","...kNnnnnnnNk...","....krrrrrrk....","...krRRRRRprk...","..krRpppppRRrk..","..kRpywwwwwyRk..","..kRywggggwyRk..","..kRywGgGgwyRk..","..kRywggGgwyRk..","..kRywggggwyRk..","..kRpywwwwwyRk..","..krRRppppRRrk..","..krrRRRRRrrrk..","...knnnnnnnnk...","....kkkkkkkk....",{"k":"#30222c","r":"#a54137","R":"#ee6844","p":"#fcaa50","y":"#ffd477","w":"#fff0bc","b":"#31648a","t":"#258d94","T":"#74d6c3","g":"#417746","G":"#83b452","n":"#75503e","N":"#b07a4c","s":"#637284","S":"#acb7ac","v":"#77588b","V":"#bd86b1"}],
  'a-mist':[".....kkkkkk.....","....kTTTTTTkk...","....kttttttbky.k",".....kkbbkk...y.","......kNk...y..y",".....kNNk....y..","....kbbbbk......","....kTTTTk......","...kTwwTTtk.....","..kTwwTTTttk....","..kTwTTTTttk....","..kTtttttbbk....","..ktTTTTTtbk....","..kttttttbbk....","...kbbbbbbk.....","....kkkkkk......",{"k":"#30222c","r":"#a54137","R":"#ee6844","p":"#fcaa50","y":"#ffd477","w":"#fff0bc","b":"#31648a","t":"#258d94","T":"#74d6c3","g":"#417746","G":"#83b452","n":"#75503e","N":"#b07a4c","s":"#637284","S":"#acb7ac","v":"#77588b","V":"#bd86b1"}],
  'a-dish':["................","................",".........kk.....","........kTtk....","........kbbk....",".........kk.....","....kkkkkkkk....","..kkbTTwwTTbkk..",".kbTwwwTTTTTtbk.",".kbTTTTTtTtttbk.",".krrkkkkkkkkrrk.","..kRppRRRRRRrk..","..krRRRRRRRrrk..","...krrnnnnrrk...","....kkkkkkkk....","................",{"k":"#30222c","r":"#a54137","R":"#ee6844","p":"#fcaa50","y":"#ffd477","w":"#fff0bc","b":"#31648a","t":"#258d94","T":"#74d6c3","g":"#417746","G":"#83b452","n":"#75503e","N":"#b07a4c","s":"#637284","S":"#acb7ac","v":"#77588b","V":"#bd86b1"}],
  'a-change':["................",".....kkkkkk.....","....kSssssSk....","...ksk....ksk...","...kSk....kSk...","..kkbkkkkkkbkk..","..kbTTwwTTTtbk..","..kbbbttttbbbk..","..ktTwTTTTTtbk..","...kTwTTTTtbk...","...ktTTTtttbk...","...kttttttbbk...","....ktbbbbbk....","....kbbbbbbk....",".....kkkkkk.....","................",{"k":"#30222c","r":"#a54137","R":"#ee6844","p":"#fcaa50","y":"#ffd477","w":"#fff0bc","b":"#31648a","t":"#258d94","T":"#74d6c3","g":"#417746","G":"#83b452","n":"#75503e","N":"#b07a4c","s":"#637284","S":"#acb7ac","v":"#77588b","V":"#bd86b1"}],
  'a-clean':["............kk..","...........kNyk.","..........kNyk..",".........kNyk...","........kNyk....",".......kNyk.....","......krRk......",".....krRRRk.....","....kRRRrrrk....","...kkyyyyNNkk...","..kywyNyyNyNk...",".kywyNyyNyyNk...",".kwyNyyNyyNNk...",".kNNyyNyyNNk....","..kkNNkkNNk.....","....kk..kk......",{"k":"#30222c","r":"#a54137","R":"#ee6844","p":"#fcaa50","y":"#ffd477","w":"#fff0bc","b":"#31648a","t":"#258d94","T":"#74d6c3","g":"#417746","G":"#83b452","n":"#75503e","N":"#b07a4c","s":"#637284","S":"#acb7ac","v":"#77588b","V":"#bd86b1"}],
  'a-handle':["................",".......kk.......","......kwwk......","......kypk.kk...","....kkkypkkypk..","...kwpkypkypk...","...kypkyppypk...",".kkkypkyppppkk..","kwpkypppppppypk.","kypyypppppppynk.",".kpyyyppppppnk..","..kpyyyypppnk...","...knpppppnk....","....kbbbbbk.....","....kTTTttk.....","....kkkkkkk.....",{"k":"#352732","w":"#fff5df","y":"#ffd7a3","p":"#e9a175","n":"#ac664e","T":"#89d7bd","t":"#438d86","b":"#356778"}],
  'a-deco':["...........A......","..........ANA.....","....AA...ANNA.....","...ANOAAANNNAAAA..","...ANNOONNNAOOOOA.","....AANNNNOOOOOA..","..AAAPOONOOOOAA...",".AOOOOOOOOOOPPA...","..AOOOOPOPPPPPA...","...AIFOPOPPPFIA...","...AFIFPPPPFIFA...","...AFFFFFFFFFFA...","...AFFFFFFFFFFA...","....AIIIIIIIIA....","....AFFFFFFFFA....",".....AFFFFFFA.....","......AFFFFA......",".......AAAA.......",{"A":"#302637","F":"#b37b4e","I":"#9d4149","N":"#366b56","O":"#74ad58","P":"#b9d774"}],
  'a-more':['........', '........', '........', 'kk.kk.kk', 'ww.ww.ww', '........', '........', '........', {w:'#F4EEDC'}],
  'a-vet':["...........A......",".........AAAA..A..","........ACBAA.AAA.","........ACAAAAAAA.","........ACAA..AACA","..AA....ACA....ACA",".ACCA...ACA...ACA.","ACBCCA..AUAAAAACA.","ACNBCA...AAAAACA..",".ACCBA....AAAAA...","..AAAA....AAAA....","....AAA...AAA.....","....AAA...AAA.....","....AAA...AAA.....","....AAA...AAA.....",".....AAAAAAA......","......AAAAA.......",".......AAA........",{"A":"#302637","B":"#526175","C":"#8babb2","N":"#366b56","U":"#ac7ea7"}],
  'a-help':["..................",".......AAAA.......","......AIIIIAA.....",".....AIIIIIIIA....","....AIIIIIIIIA....","....AIIAAAAIIIA...","....AIIA..AIIIA...",".....AA.AAIIIIA...",".......AIIIIIIA...","......AIIIIIIA....","......AIIIIIA.....","......AIIIAA......","......AIIIA.......",".......AAA........","......AIIIA.......","......AIIIA.......",".......AIA........","........A.........",{"A":"#302637","I":"#9d4149"}],
  'a-info':["..AAAAAAAAAAAAAA..",".ARRRRRRRRRRRRRRA.","ARRRRRRRRRRRRRRRRA","ARRRRRRRCCRRRRRRRA","ARRRRRRRDDRRRRRRRA","ARRRRRRRSCRRRRRRRA","ARRRRRRRCCRRRRRRRA","ARRRRRRRDDRRRRRRRA","ARRRRRRRDDRRRRRRRA","ARRRRRRRDDRRRRRRRA","ARRRRRRRDDRRRRRRRA","ARRRRRRRDDRRRRRRRA","ARRRRRRRDDRRRRRRRA","ARRRRRRRSSRRRRRRRA","ARRRRRRRRRRRRRRRRA","ARRRRRRRRRRRRRRRRA",".ARRRRRRRRRRRRRRA.","..AAAAAAAAAAAAAA..",{"A":"#302637","C":"#8babb2","D":"#dfefdd","R":"#499eae","S":"#91d5cc"}],
  'a-mate':["...........A......","..........AIAAAAA.",".........AIIIIIIIA","........AIIIIIIIIA",".........AIIIIIIIA",".........AIIIIIIA.","..AAAA.AAAAIIIIA..",".AIIIIAIIIIAIIA...","AIIIIIIIIIIIAA....","AIIIIIIIIIIIA.....","AIIIIIIIIIIIA.....","AIIIIIIIIIIIA.....",".AIIIIIIIIIA......",".AIIIIIIIIIA......","..AIIIIIIIA.......","...AIIIIIA........","....AAAAA.........","..................",{"A":"#302637","I":"#9d4149"}],
  'a-fight':["..AA..........AA..",".ADDA........ADDA.","ACSDDA......ADDSCA","ACCSDDA....ADDSCCA",".ACCSDDA..ADDSCCA.","..ACCSDDAADDSCCA..","...ACCSDDDDSCCA...","....ACCSDDSCCA....",".....ACSDSCCA.....","...A.ADDSCCDA.A...","..AMADDSCCSDDAMA..","..AMMDSCCCCSVMMA..","...ALGCCAACCGLA...","..AFFLGGAAGGLFFA..",".ALFLAMMAAMMALFLA.","AEILA.AA..AA.ALIEA","AEEA..........AEEA",".AA............AA.",{"A":"#302637","C":"#8babb2","D":"#dfefdd","E":"#744735","F":"#b37b4e","G":"#eab478","I":"#9d4149","L":"#ca903a","M":"#f5ce59","S":"#91d5cc","V":"#f1c4ad"}],
  'a-play':["......AAAAAA......","....AABBAABUAA....","...ADSUBABBCDDA...","..ABDDDDDDDDDDUA..",".ABADDDDDDDDDDABA.",".AABDDDCANSDDDBAA.","ABAUDDBAAAAUDDBABA","ABADDBAAAAAACDDABA","AACDDCAAAAAADDDUAA","ABDDDDAAAAABDDDDCA","ADDDDDBAAAACDDDDDA","ADDDDDCBBBBDDDDDDA",".ABUDDDDDDDDDSBBA.",".AUAAUDDDDDDBAABA.","..ABAACDDDDBAABA..","...AUAACDDUAAUA...","....AABDDDDBAA....","......AAAAAA......",{"A":"#302637","B":"#526175","C":"#8babb2","D":"#dfefdd","N":"#366b56","S":"#91d5cc","U":"#ac7ea7"}],
  'a-uv':[".......AAAA.......","......AMMMMA......",".....AMMMMMMA.....","....AMMMMMMMMA....","...AMMMMMMMMMMA...","...AMMMMMMMMMMA...","...AMMMMMMMMMMA...","...AMMMMMMMMMMA...","....AMMMMMMMMA....","....AMMMMMMMMA....",".....AMMMMMMA.....",".....AMMMMVVA.....",".....ASSSDSSA.....",".....ASCCCCSA.....",".....ADDDSSCA.....","......ACCCCA......",".......ADDA.......","........AA........",{"A":"#302637","C":"#8babb2","D":"#dfefdd","M":"#f5ce59","S":"#91d5cc","V":"#f1c4ad"}],
  'a-sell':["......AAAAAA......",".....AMMMMMMA.....","...AAMMMMMMMMAA...","..AMMMMMMMMMMMMA..","..AMMMMMMMMMMMMA..",".AMMMMMMMMMMMMMMA.",".AMMMMMMMMMMMMMMA.","AMMMMMMMMMMMMMMMMA","AMMMMMMMMMMMMMMMMA","AMMMMMMMMMMMMMMMMA","ALMMMMMMMMMMMMMMLA",".AMMMMMMMMMMMMMMA.",".ALMMMMMMMMMMMMLA.","..AMMMMMMMMMMMMA..","..ALMMMMMMMMMMLA..","...AALMMMMMMLAA...",".....ALLLLLLA.....","......AAAAAA......",{"A":"#302637","L":"#ca903a","M":"#f5ce59"}],
  'a-parth':["..................",".......AAAA.......","......AHHHHA......",".....AHHHHHHA.....","....AHHHHHHHVA....","....AHHHHHHHVVA...","...AHHHHHHHHHVA...","...AHHHHHHHHHVA...","...AHHHHHHHHHVA...","...AHHHHHHHHHVVA..","...AHHHHHHHHHVVA..","...AHHHHHHHHHGA...","...AVHHHHHHHVGA...","...AVHHHHHHHGVA...","....AVVHHHVVGA....",".....AVVVVGGA.....","......AVVVVA......",".......AAAA.......",{"A":"#302637","G":"#eab478","H":"#fff0bd","V":"#f1c4ad"}],
  'a-observe':["................","................",".......kkk......","....kkkkwwkk....","...kwwTtttwwk...","..kwwTtkkTtwwk..",".kwwwTkwwktwwk..",".kwwwTkwkktwwwk.","..kwwTkkkktwwk..","...kwTttTttwk...","....kkTwwTkk....","......kkkk......","................","................","................","................",{"k":"#352732","w":"#fff5df","y":"#ffd7a3","p":"#e9a175","n":"#ac664e","T":"#89d7bd","t":"#438d86","b":"#356778"}],
  'a-weigh':["..................","........AA........",".......AMMA.......",".....AAAMMAAA.....","....AMMMMMMMMA....","...AMGMMMMMMGMA...","..ABFBAAMMAABFBA..","..ABABAAMMAABABA..","..ABABAAMMAABABA..",".ABA.ABAMMABA.ABA.",".AFAAAFAMMAFAAAFA.","AMMMMMMMMMMMMMMMMA",".AMMMMMAMMAMMMMMA.","..AAAAAAMMAAAAAA..","......AMMMMA......",".....AMMMMMMA.....","......AAAAAA......","..................",{"A":"#302637","B":"#526175","F":"#b37b4e","G":"#eab478","M":"#f5ce59"}],
  'a-gear':[".......AAA..AA....",".....AABBBAACCA...","....ABBBAAACCCA...","...AFBBBA.ACCA.AA.","..ABBBBA.ACCCAACCA",".ABBBBBLAACCCCCCCA","ABBBBFLLLCCCCCCCA.",".ABBAALLLLCCCCAA..","..ABA.ALLLLCAA....","...A.ACCLLLLA.....","....ACCCCLLLLA....","...ACCCCCALLLLA...","..ACCCCCA.ALLLLA..",".ACCCCCA...ALLLLA.",".ACACCA.....ALLLLA",".ACCCA.......ALLLA","..AAA.........AAA.","..................",{"A":"#302637","B":"#526175","C":"#8babb2","F":"#b37b4e","L":"#ca903a"}],
};
(function injectIcons(){
  const css = Object.entries(ICONS).map(([k, rows]) => {
    const pal = Object.assign({k:'#30222c'}, rows[rows.length - 1]), cv = document.createElement('canvas'); cv.width = cv.height = rows.length - 1; const g = cv.getContext('2d');
    for (let y = 0; y < cv.height; y++) for (let x = 0; x < cv.width; x++){ const ch = (rows[y] || '')[x]; if (!ch || ch === '.') continue; g.fillStyle = pal[ch] || '#F4EEDC'; g.fillRect(x, y, 1, 1); }
    return `.ic-${k}{background-image:url(${cv.toDataURL()})}`;
  }).join('\n');
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
})();
function petAlert(p){ const sp = SPI[p.sp]; return p.sick || p.food < 25 || (!sp.aq && p.water < 25) || p.clean < 25 || p.stuck || p.crit; }
function goPet(i){ if (!S.pets.length) return; S.cur = (i + S.pets.length) % S.pets.length; $('foodBox').hidden = true; $('decoBox').hidden = true; renderAll(); }
// 많이 키워도 보기 쉽게: 필터(돌봄 필요·즐겨찾기·그룹) + 전체 목록(검색·정렬)
let pFil = 'all';
function petNeed(q){ const sp = SPI[q.sp]; return Math.min(q.food, sp.aq ? 100 : q.water, q.clean, q.health) - (q.sick || q.stuck || q.crit ? 100 : 0); }
function filtered(){ const L = S.pets.map((q, i) => [q, i]); let r = pFil === 'all' ? L : pFil === 'need' ? L.filter(([q]) => petAlert(q)) : pFil === 'fav' ? L.filter(([q]) => q.fav) : L.filter(([q]) => SPI[q.sp].g === pFil);
  return r.sort((a, b) => (b[0].fav ? 1 : 0) - (a[0].fav ? 1 : 0) || (pFil === 'need' ? petNeed(a[0]) - petNeed(b[0]) : a[1] - b[1])); }
function renderTabs(){
  const el = $('strip'), p = curPet();
  const gs = Object.keys(G).filter(g => S.pets.some(q => SPI[q.sp].g === g)), need = S.pets.filter(petAlert).length, fav = S.pets.filter(q => q.fav).length;
  if (pFil !== 'all' && pFil !== 'need' && pFil !== 'fav' && !gs.includes(pFil)) pFil = 'all';
  $('pFil').innerHTML = [['all', `전체 ${S.pets.length}`], ['need', `⚠ 돌봄 ${need}`], ...(fav ? [['fav', `★ ${fav}`]] : []), ...gs.map(g => [g, `${G[g]} ${S.pets.filter(q => SPI[q.sp].g === g).length}`])].map(([k, n]) => `<button class="fc${pFil === k ? ' on' : ''}${k === 'need' && need ? ' warn' : ''}" data-f="${k}">${n}</button>`).join('');
  $('pFil').querySelectorAll('[data-f]').forEach(b => b.onclick = () => { pFil = b.dataset.f; renderTabs(); });
  const groups = new Map();
  for (const [pet, index] of filtered()){
    const key = SPI[pet.sp].g === 'liz' ? encOf(pet)?.id || pet.id : pet.id;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push([pet, index]);
  }
  const L = [...groups.values()].map(group => {
    const [pet, index] = group.find(([, i]) => i === S.cur) || group[0];
    return [pet, index, group];
  });
  /* 목록이 그대로면 다시 만들지 않긔 (생물이 많을 때 버튼 누를 때마다 썸네일 수십 개를 새로 그려서 느려졌긔) */
  const sig = L.map(([q, i, group]) => [q.id, q.sp, q.morph, q.stage, q.name, q.fav ? 1 : 0, q.gravid ? 1 : 0, i, group.length, group.some(([pet]) => petAlert(pet)) ? 1 : 0].join(',')).join(';');
  if (!(el._sig === sig && el.children.length)){ el._sig = sig;
  el.innerHTML = L.map(([q, i, group]) => `<button class="sc${i === S.cur ? ' on' : ''}" data-i="${i}"><canvas width="84" height="52"></canvas><span>${q.fav ? '★' : ''}${q.name.replace(/</g, '&lt;')}${q.gravid ? '🥚' : ''}</span>${group.length > 1 ? `<small class="sc-count">${group.length}마리</small>` : ''}${group.some(([pet]) => petAlert(pet)) ? '<i class="al"></i>' : ''}</button>`).join('') + (pFil === 'all' ? `<button class="sc add" id="scAdd" aria-label="데려오기">＋</button>` : (L.length ? '' : '<span class="sub" style="padding:14px 6px">해당하는 친구가 없긔</span>'));
  el.querySelectorAll('.sc[data-i]').forEach(b => { const q = S.pets[+b.dataset.i]; thumbInto(b.querySelector('canvas'), q); b.onclick = () => {
    const i = +b.dataset.i, group = L.find(([, index]) => index === i)[2];
    if (group.length < 2){ goPet(i); return; }
    modal(`<h2>합사 개체 선택</h2><div id="cohabList" class="all"></div><button id="mClose">닫기</button>`);
    group.forEach(([pet, index]) => {
      const button = document.createElement('button');
      button.textContent = pet.name + ' · ' + sexMark(pet);
      button.onclick = () => { closeModal(); goPet(index); };
      $('cohabList').appendChild(button);
    });
  }; });
  if ($('scAdd')) $('scAdd').onclick = () => { shopDirectory('pet'); }; }
  el.querySelectorAll('.sc[data-i]').forEach(b => b.classList.toggle('on', +b.dataset.i === S.cur || (L.find(([, i]) => i === +b.dataset.i) || [, , []])[2].some(([, j]) => j === S.cur)));
  const on = el.querySelector('.sc.on'); if (on && (on.offsetLeft < el.scrollLeft || on.offsetLeft + on.offsetWidth > el.scrollLeft + el.clientWidth)) el.scrollLeft = on.offsetLeft - 8;
  $('bStar').textContent = p && p.fav ? '★' : '☆'; $('bStar').classList.toggle('on', !!(p && p.fav)); $('bStar').hidden = !p;
}
function stepPet(d){ const L = filtered().map(x => x[1]); if (!L.length) return; const k = L.indexOf(S.cur); goPet(L[((k < 0 ? 0 : k + d) + L.length) % L.length]); }
let alQ = '', alSort = 'need';
function openAllList(){
  modal(`<h2>내 친구들 <span class="sub">${S.pets.length}마리</span></h2>
    <div class="alc"><input type="text" id="alQ" placeholder="이름·종 검색" value="${alQ.replace(/"/g, '')}"><select id="alS"><option value="need">돌봄 필요 순</option><option value="name">이름순</option><option value="sp">종류순</option><option value="new">최근 입양순</option><option value="bond">유대감순</option></select></div>
    <div id="alL" class="all"></div><button id="mClose">닫기</button>`);
  $('alS').value = alSort;
  const draw = () => {
    const q = alQ.trim(); let L = S.pets.map((p, i) => [p, i]).filter(([p]) => !q || p.name.includes(q) || SPI[p.sp].n.includes(q) || SPI[p.sp].morphs[p.morph].n.includes(q));
    const by = {need:(a, b) => petNeed(a[0]) - petNeed(b[0]), name:(a, b) => a[0].name.localeCompare(b[0].name), sp:(a, b) => SPI[a[0].sp].n.localeCompare(SPI[b[0].sp].n), new:(a, b) => b[1] - a[1], bond:(a, b) => (b[0].bond || 0) - (a[0].bond || 0)}[alSort];
    L.sort((a, b) => (b[0].fav ? 1 : 0) - (a[0].fav ? 1 : 0) || by(a, b));
    const groups = alSort === 'sp' || alSort === 'name' ? [['', L]] : Object.keys(G).map(g => [G[g], L.filter(([p]) => SPI[p.sp].g === g)]).filter(x => x[1].length);
    const mb = (v, aq) => aq ? '' : `<i class="${v < 25 ? 'b' : v < 50 ? 'w' : ''}" style="--v:${Math.max(4, v)}%"></i>`;
    $('alL').innerHTML = groups.map(([gn, arr]) => `${gn ? `<div class="alg">${gn} <span class="sub">${arr.length}</span></div>` : ''}${arr.map(([p, i]) => { const sp = SPI[p.sp]; return `<button class="ar${i === S.cur ? ' on' : ''}" data-i="${i}"><canvas width="84" height="52"></canvas><span class="an"><b>${p.fav ? '★' : ''}${p.name.replace(/</g, '&lt;')}${p.sex === 'M' ? '♂' : p.sex === 'F' ? '♀' : ''}</b><span>${sp.n} · ${stageName(sp, p.stage)}</span></span><span class="amb">${mb(p.food)}${mb(p.water, sp.aq)}${mb(p.clean)}</span>${petAlert(p) ? '<em>⚠</em>' : ''}</button>`; }).join('')}`).join('') || '<div class="sub">찾는 친구가 없긔</div>';
    document.querySelectorAll('#alL .ar').forEach(b => { const p = S.pets[+b.dataset.i]; thumbInto(b.querySelector('canvas'), p); b.onclick = () => { closeModal(); goPet(+b.dataset.i); }; });
  };
  $('alQ').oninput = e => { alQ = e.target.value; draw(); };
  $('alS').onchange = e => { alSort = e.target.value; draw(); };
  draw();
}
$('bAllList').onclick = openAllList;
$('bStar').onclick = () => { const p = curPet(); if (!p) return; p.fav = !p.fav; save(); renderTabs(); };
function bondLv(p){ return Math.min(5, Math.floor((p.bond || 0) / 20)); }
function bondHearts(p){ const l = bondLv(p); return Array.from({length:5}, (_, i) => `<i class="ht${i < l ? ' on' : ''}"></i>`).join(''); }
$('bSetG').onclick = () => show('vSet');
$('bRep').onclick = () => {
  const lv = repLv(), next = REPL[lv + 1];
  modal(`<h2>브리더 평판</h2><p>${REPL[lv][1]} · ${S.rep?.xp || 0}점${next ? ` / 다음 등급 ${next[0]}점` : ''}</p><p class="sub">단골 주문을 완료하면 올라가긔. 현재 주문 보상 +${lv * 10}%, 새끼 분양가 +${lv * 8}%.</p><button id="bRepOrders">단골 주문 보기</button><button id="mClose">닫기</button>`);
  $('bRepOrders').onclick = () => { closeModal(); jobPane='orders'; show('vJob'); $('orderL').scrollIntoView({block:'center'}); };
};
function rng(v, r){ return v < r[0] - 3 || v > r[1] + 3 ? 'bd' : v < r[0] || v > r[1] ? 'wn' : 'ok'; }
$('bAll').onclick = careAll;
function careTanks(){
  const tanks = aqInit().tanks;
  let fed = 0, changed = 0, scrubbed = 0, missing = 0;
  tanks.forEach(tk => {
    if (tk.fish.some(f => f.hun < 55)){ if (aqFeedAuto(tk, 32)) fed++; else missing++; }
    if (tk.cycled && (tk.w.nh3 > .25 || tk.w.no2 > .5 || tk.w.no3 > 25)){
      tk.w.nh3 *= .7; tk.w.no2 *= .7; tk.w.no3 *= .7; changed++;
    }
    if (tk.algae > 25){ tk.algae = Math.max(0, tk.algae - 40); scrubbed++; }
  });
  const summary = `먹이 ${fed}곳 · 환수 ${changed}곳 · 이끼 청소 ${scrubbed}곳${missing ? ` · 먹이 부족 ${missing}곳` : ''}`;
  if (fed || changed || scrubbed) aqLog(summary);
  return tanks.length ? summary : '등록된 어항 없음';
}

$('bTodo').onclick = () => {
  const panel = $('questPanel');
  const open = panel.hidden;
  panel.hidden = !open;
  $('bTodo').setAttribute('aria-expanded', open);
  $('bTodo').classList.toggle('sel', open);
  if (open) renderQuests();
};
$('homeSwap').onclick=()=>openSwap();$('homeBuild').onclick=()=>openBuild();
$('bGear').onclick = () => {
  $('decoBox').hidden = !$('decoBox').hidden;
  $('foodBox').hidden = true;
  renderPet();
};
$('bPetInfo').onclick = () => { const p = curPet(); if (p) openInfo(p.sp, p); };
function renderPet(){
  const p = curPet();
  $('petSocial').hidden = !p;
  $('bPetInfo').hidden = !p;
  const gear = $('bGear');
  gear.hidden = $('homeSwap').hidden = $('homeBuild').hidden = !p;
  if (!p) $('decoBox').hidden = true;
  const gearOpen = !$('decoBox').hidden;
  gear.classList.toggle('sel', gearOpen);
  gear.setAttribute('aria-expanded', gearOpen);
  if (!p){ $('lcd').classList.remove('tall-enclosure'); $('pName').textContent = '빈 사육장'; $('pSp').textContent = '입양샵에서 친구를 데려오시긔'; $('pRar').textContent = ''; $('bars').innerHTML = ''; $('env').innerHTML = ''; $('acts').innerHTML = ''; $('pStage').textContent = ''; $('pAct').textContent = ''; return; }
  const sp = SPI[p.sp], mo = sp.morphs[p.morph];
  $('pName').innerHTML = `<span style="${p.ncol && bondLv(p) >= 1 ? `color:${p.ncol}` : ''}">${p.name.replace(/</g, '&lt;')}</span> ${sexMark(p)}${p.bff ? ' <span class="sub" title="평생 친구">💛</span>' : ''}`;
  $('pSp').innerHTML = '<span>'+sp.n+'</span>'+uiChip(mo.n);
  const enclosure = ENC[encOf(p)?.type];
  $('lcd').classList.toggle('tall-enclosure', !!enclosure?.vert);
  $('pRar').textContent = RAR[sp.rar];
  const need = [70, 200][p.stage];
  $('pStage').textContent = `${stageName(sp, p.stage)}${p.stage < 2 ? ` · 성장 ${Math.min(99, Math.floor(p.xp / need * 100))}%` : ''}${p.sick ? ' · 아픔' : ''}`;
  const aw = awake(sp);
  $('pAct').textContent = `${{n:'야행성', d:'주행성', c:'박명박모성'}[sp.act]} · 지금 ${aw ? '깨어 있음' : '자는 중'}`;
  let bars = segBar('포만', p.food) + (sp.aq ? segBar('수질', p.clean) : segBar('수분', p.water) + segBar('청결', p.clean)) + segBar('기분', p.mood) + segBar('건강', p.health);
  if (sp.calc) bars += segBar('칼슘', p.calc);
  $('bars').innerHTML = bars;
  const zt = zoneT(p), bt = p.bt != null ? p.bt : bodyT(p), tc = rng(bt, sp.temp), hc = rng(p.hum, sp.hum);
  if (tc === 'ok') quest('temp');
  const eq = EQ(p), gauge = !!eq.gauge, pr = p.pers || {};
  const zn = {hot:'핫존', cool:'쿨존', mid:'중간'}[zoneOf(p)];
  const feelT = p.temp < sp.temp[0] - 3 ? '추운 듯?' : p.temp < sp.temp[0] ? '서늘한 듯?' : p.temp > sp.temp[1] + 3 ? '너무 더운 듯?' : p.temp > sp.temp[1] ? '따뜻한 듯?' : '괜찮은 듯?';
  const feelH = p.hum < sp.hum[0] - 10 ? '바싹 마름?' : p.hum < sp.hum[0] ? '건조한 듯?' : p.hum > sp.hum[1] + 10 ? '축축함?' : p.hum > sp.hum[1] ? '습한 듯?' : '괜찮은 듯?';
  let env = `<div class="ev"><div class="l">온도 · ${effLamp(p) < 0 ? '쿨러' : effLamp(p) === 0 ? '히터 끔' : '히터 ' + effLamp(p) + '단계'}</div><div class="v ${gauge ? tc : ''}">${gauge ? `<span style="color:#FF9A5A">♨${zt.hot.toFixed(0)}</span> <span style="color:#8AC8FF">❄${zt.cool.toFixed(0)}</span>` : feelT}</div><div class="ctl"><button id="lmD" aria-label="온도 내리기">−</button><button id="lmU" aria-label="온도 올리기">+</button><span class="r">적정 ${sp.temp[0]}~${sp.temp[1]}</span></div></div>`;
  env += `<div class="ev zone-status"><i aria-hidden="true" class="ic guide-pixel ic-thermo"></i>${zn}${gauge?' '+bt.toFixed(1)+'°C':''}</div>`;
  if (!sp.aq) env += `<div class="ev"><div class="l">습도${eq.mist ? ' · 자동 미스팅' : ''}</div><div class="v ${gauge ? hc : ''}">${gauge ? p.hum.toFixed(0) + '%' : feelH}</div><div class="r">적정 ${sp.hum[0]}~${sp.hum[1]}%${sp.g === 'rod' ? ' · 실내 습도면 충분, 축축한 것만 조심' : ''}${gauge ? '' : ' · 온습도계가 없어 감으로 보이긔'}</div></div>`;
  else env += `<div class="ev"><div class="l">수질</div><div class="v ${p.clean < 30 ? 'bd' : p.clean < 55 ? 'wn' : 'ok'}">${p.clean < 30 ? '탁함' : p.clean < 55 ? '보통' : '맑음'}</div><div class="r">수중 생활이라 습도 걱정은 없긔</div></div>`;
  if (sp.colony) env += `<div class="ev"><div class="l">군체 수</div><div class="v">${Math.floor(p.colony)} / ${isoCap(p)}마리</div><div class="r">분양 시세 ${Math.round(SPI[p.sp].price * .12 * isoDemand(p.sp))}코인/10마리 · 수요 ${Math.round(isoDemand(p.sp) * 100)}%</div></div>`;
  if (p.shed > 0) env += `<div class="ev"><div class="l">탈피</div><div class="v wn">탈피 중 · ${p.shed}시간 남음</div><div class="r">습도 ${sp.hum[0]}% 이상 유지 · 만지지 말기 (게임 시간)</div></div>`;
  else if (sp.shed === 1 && p.stuck) env += `<div class="ev"><div class="l">탈피</div><div class="v bd">껍질 남음</div><div class="r">"탈피 도와주기"로 떼어주시긔</div></div>`;
  else if (sp.shed === 1 && p.shedT != null){ const soon = p.shedT <= 12, d = p.shedT / 24;
    env += `<div class="ev"><div class="l">탈피 주기</div><div class="v ${soon ? 'wn' : ''}">${soon ? '곧 탈피!' : '다음 탈피 약 ' + (d >= 1 ? Math.round(d) + '일' : Math.ceil(p.shedT) + '시간') + ' 뒤'}</div><div class="r">${soon ? `눈·몸이 뿌얘지면 시작 · 습도 ${sp.hum[0]}% 이상 미리 올리기` : '게임 시간 기준 (게임 하루 = 현실 24분)'}</div></div>`; }
  if (p.molt) env += `<div class="ev"><div class="l">${sp.id === 'mantis' ? '탈피' : '몰팅'}</div><div class="v wn">${{pre:'탈피 전', molt:'탈피 중', post:'탈피 후'}[p.molt.ph]}</div><div class="r">${p.molt.ph === 'pre' ? '먹이 거부는 정상이긔' : '먹이 금지, 만지기 금지'}</div></div>`;
  const kn = p.known || {};
  env += `<div class="ev pet-tastes">${uiChip('성격 '+(kn.trait?pr.trait:'???'))}${uiChip('선호 '+(kn.pref?prefT(p).toFixed(1)+'°C · '+(sp.aq?'수중':prefH(p)+'%'):'온습도 ???'))}${uiChip('최애 '+(kn.fav?FOODS[pr.fav].n:'???'))}${!kn.trait||!kn.pref||!kn.fav?'<small>온습도계로 관찰하고 먹이를 줘보시긔</small>':''}</div>`;
  if (p.gravid) env += `<div class="ev"><div class="l">${sp.g === 'rod' ? '임신' : '포란'} 중</div><div class="v wn">${Math.ceil(p.gravid.t)}시간 남음</div><div class="r">곧 보관함으로 들어오긔</div></div>`;
  if (p.crit) env += `<div class="ev"><div class="l">위독</div><div class="v bd">${36 - p.crit}시간 남음</div><div class="r">지금 바로 병원에 데려가시긔</div></div>`;
  if (p.toeLoss) env += `<div class="ev"><div class="l">발가락</div><div class="v wn">탈피부전 후유증</div><div class="r">다음 탈피 땐 습도를 꼭 챙기시긔</div></div>`;
  if (!p.tail) env += `<div class="ev"><div class="l">꼬리</div><div class="v wn">없음</div><div class="r">${['crested', 'leachie'].includes(sp.id) ? '다시 안 자라긔' : '천천히 다시 자라긔'}</div></div>`;
  env += rodEnv(p);
  $('env').innerHTML = env;
  $('lmD').onclick = () => act('lamp', -1); $('lmU').onclick = () => act('lamp', 1);
  // 행동 버튼
  const A = [['feed', '먹이']];
  if (sp.aq) A.push(['change', '환수']); else { if (sp.g !== 'rod') A.push(['mist', '분무']); A.push(['dish', sp.g === 'rod' ? '급수기' : '물그릇']); A.push(['clean', '청소']); }
  const social = [];
  if (sp.handle !== 'no') social.push(['handle', sp.colony ? '건드리기' : '만지기']);
  if (!sp.colony && (sp.g === 'liz' || sp.g === 'snake' || sp.g === 'turt' || sp.g === 'amph')) social.push(['observe', '지켜보기']);
  if (p.stuck) A.push(['help', '탈피 돕기']);
  if (p.sick) A.push(['vet', `병원(${vetCost(sp)})`]);
  if (canFight(p)) social.push(['fight', '배틀']);
  if (sp.play) social.push(['play', '놀아주기']);
  if (ROD[sp.id]){ const RR = ROD[sp.id]; social.push(['tame', (p.tame || 0) >= 4 ? '교감 완료' : '교감']); if (RR.chew) A.push(['chew', '갉기 나무']); if (RR.sand) A.push(['sand', '모래목욕']); if (RR.vitc) A.push(['vitc', '비타민C']); }
  if (sp.uv || mo.c.gfp) A.push(['uv', uvOn ? '블랙라이트 끄기' : '블랙라이트']);
  if (sp.colony) A.push(['sell', '분양 보내기']);
  if (!sp.colony && bondLv(p) >= 2) social.push(['call', '이름 부르기']);
  if (p.stage === 2 && !sp.colony) social.push(['stick', 'leafins'].includes(sp.id) ? ['parth', '알 받기'] : ['mate', '메이팅']);
  if(boarded(p)) $('pStage').textContent+=' · '+p.hotel.name+' 호텔링 중';
  $('petAffinity').hidden = !!sp.colony;
  $('pBond').innerHTML = sp.colony ? '' : bondHearts(p);
  $('pBondValue').textContent = sp.colony ? '' : `${Math.round(p.bond || 0)}/100`;
  const urgent = A.filter(a => a[0] === 'vet' || a[0] === 'help'), rest = A.filter(a => a[0] !== 'vet' && a[0] !== 'help');
  const btn = ([k, n]) => `<button data-a="${k}" class="${(k === 'vet' || k === 'help') ? 'hi' : ''}${k === 'feed' && !$('foodBox').hidden ? ' sel' : ''}"><i class="ic ic-a-${k}"></i><span>${n}</span></button>`;
  $('acts').innerHTML = urgent.concat(rest).map(btn).join('');
  $('socialActs').innerHTML = social.map(btn).join('');
  document.querySelectorAll('#acts button, #socialActs button').forEach(b => b.onclick = () => {
    const k = b.dataset.a;
    if (k === 'feed'){ $('foodBox').hidden = !$('foodBox').hidden; $('decoBox').hidden = true; renderFoods(); renderPet(); return; }
    if (k === 'call'){ if (!awake(sp)){ say('자고 있어서 대답이 없긔. 깨어 있을 때 불러보시긔', p); return; } actor.tx = SW / 2; actor.wait = 0; actor.spot = null; actor.act = null; heartT = 12; bondAdd(p, .3); say(pick([`${p.name}! 부르니까 유리 앞으로 다가오긔`, '이름을 알아듣는 것 같긔!', '고개를 들고 이쪽을 보긔']), p); save(); renderPet(); return; }
    if (k === 'fight'){ openArena(p); return; }
    act(k);
  });
  if (!$('foodBox').hidden) renderFoods();
  if (!$('decoBox').hidden) renderMg();
}
function renderFoods(){
  const p = curPet(); if (!p) return; const sp = SPI[p.sp];
  let diet = sp.diet; if (sp.beetle) diet = p.stage === 0 ? LARVA_DIET : p.stage === 1 ? {} : {jelly:1, fruit:.7};
  const pf = (p.known || {}).fav ? (p.pers || {}).fav : null;
  $('foods').innerHTML = Object.entries(FOODS).filter(([k]) => diet[k] || (S.inv[k] || 0) > 0).map(([k, f]) => { const e = diet[k]; const cls = e >= 1 ? 'fav' : e > 0 ? '' : 'no'; return `<button data-f="${k}" class="${cls}">${k === pf ? '♥ ' : e >= 1 ? '★ ' : ''}${f.n} ×${S.inv[k] || 0}</button>`; }).join('') || '<span class="sub">먹일 수 있는 먹이 재고가 없긔</span>';
  $('foods').querySelectorAll('button').forEach(b => b.onclick = () => act('feed', b.dataset.f));
  $('dustRow').hidden = !sp.calc;
  $('dustRow').lastChild.textContent = ` ${sp.g === 'turt' || !Object.keys(sp.diet).some(k => FOODS[k] && FOODS[k].ins) ? '먹이(채소)에 칼슘 파우더 뿌리기' : '곤충·채소에 칼슘 더스팅하기'} (파우더 ${S.inv.calc || 0}회분)`;
}
function renderLog(){ $('log').innerHTML = S.log.slice(0, 30).map(l => `<div><time>${l.t}</time><span>${l.m.replace(/</g, '&lt;')}</span></div>`).join('') || '<div class="sub">아직 기록이 없긔</div>'; }
function renderTop(){ $('bRep').textContent = '평판 ' + (S.rep?.xp || 0); $('cCoin').textContent = Math.floor(S.coins).toLocaleString(); const h = hourOf(); $('cClock').innerHTML = `<small class="gclk">게임</small>${dayOf()}일차 ${String(h).padStart(2, '0')}:${String(Math.floor((S.gh % 1) * 60)).padStart(2, '0')} ${isNight() ? '☾' : '☀'}`; }
function renderAll(){ vnBarRender(); if (typeof renderZone === 'function') renderZone(); if (S.started && checkAch()) save(); renderTop(); renderTabs(); renderPet(); renderHud(); renderEvCard(); renderLog(); renderNursery(); renderQuests(); renderHomeTab(); if (!$('vShop').hidden) renderShop(); if (!$('vRoom').hidden) renderRoom(); }

/* 상점 */
let shopG = 'all', dexG = 'all';
function filters(el, cur, cb){
  el.innerHTML = [['all', '전체'], ...Object.entries(G)].map(([k, n]) => `<button data-g="${k}" class="${k === cur ? 'sel' : ''}">${n}</button>`).join('');
  el.querySelectorAll('button').forEach(b => b.onclick = () => cb(b.dataset.g));
}
let shopSeg = 'pet', storeKey = '', preferredGoods = '';
function shopDirectory(goods = ''){
  storeKey = ''; preferredGoods = goods; show('vShop');
}
function enterStore(key){
  storeKey = key;
  const aqua = key.startsWith('aq');
  if (aqua) fishStore = Number(key.slice(2)); else if (key !== 'work' && key !== 'rival') petStore = Number(key.slice(3));
  const tabs = storeTabs();
  shopSeg = tabs.some(([k]) => k === preferredGoods) ? preferredGoods : tabs[0][0];
  preferredGoods = ''; show('vShop');
}
function storeTabs(){
  if (storeKey === 'work') return [['work','알바 장비']];
  if (storeKey === 'rival') return [['rival','곤충 배틀']];
  return (storeKey.startsWith('aq') ? [['fish','물고기'],['tank','어항·장비'],['aqfood','먹이']] :
    [['pet','생물'],['gear','사육장·장비'],['food','먹이'],...(petStore===2 ? [['farm','먹이 농장']] : [])]).concat([['hotel','호텔링']]);
}
function storeFront(){
  const descriptions = ['도마뱀 · 양서류','뱀 · 거북 · 도마뱀','곤충 · 등각류 · 소동물','소형어 · 군영어','중대형 관상어'];
  const sections = [['사육 전문점',PET_SHOPS,'pet'],['수족관',AQUA_SHOPS,'aq'],['장비 전문점',[{n:'일꾼 공방',owner:'태오'}],'work']];
  const dir = $('shopDirectory'), top = $('storeTop'), seg = $('shopSeg');
  dir.hidden = !!storeKey; top.hidden = seg.hidden = !storeKey; top.replaceChildren();
  if (!storeKey){
    let i = 0;
    dir.innerHTML = '<div class="store-heading" style="justify-content:space-between"><h2>상점가</h2><button id="vnBook">📖 인연 수첩</button></div>' + sections.map(([label,stores,prefix]) => '<h3>'+label+'</h3><div class="store-list">'+stores.map((shop,n)=>{
      const key = prefix==='work' ? prefix : prefix+n;
      return '<button class="store-card" data-store="'+key+'">'+storePicture(key)+'<b>'+shop.n+' ›</b><span>'+(descriptions[i++] || '청소 · 뜰채 · 상담 알바 장비')+'</span><small>'+(prefix==='work'?'태오 · 친밀도 '+shopRelation(key).xp+'/'+VN_MAX:shop.owner+' 점장 · 친밀도 '+shopRelation(key).xp+'/'+VN_MAX)+'</small></button>';
    }).join('')+'</div>').join('');
    dir.insertAdjacentHTML('beforeend','<h3>곤충 대회장</h3><div class="store-list"><button class="store-card" data-store="rival">'+vnPic('rival')+'<b>곤충 대회장 ›</b><span>라이벌 한카이</span><small>친밀도 '+shopRelation('rival').xp+'/'+VN_MAX+' · '+npcStatus('rival').txt.split(' · ')[0]+'</small></button></div>');
    dir.querySelectorAll('[data-store]').forEach(b=>b.onclick=()=>enterStore(b.dataset.store)); $('vnBook').onclick=vnNotebook;
    $('shopHead').hidden = true; $('shopG').replaceChildren(); return false;
  }
  const aq = storeKey.startsWith('aq'), name = storeKey==='rival'?'곤충 대회장':storeKey==='work'?'일꾼 공방':(aq?AQUA_SHOPS[fishStore]:PET_SHOPS[petStore]).n;
  top.innerHTML = '<div class="store-heading"><button id="storeBack">‹ 상점가</button><h2>'+name+'</h2></div><div id="storeRelation"></div>';
  $('storeBack').onclick=()=>shopDirectory();
  shopTrustPanel($('storeRelation'),aq);
  seg.innerHTML=storeTabs().map(([k,n])=>'<button data-s="'+k+'" class="'+(shopSeg===k?'sel':'')+'">'+n+'</button>').join('');
  seg.querySelectorAll('button').forEach(b=>b.onclick=()=>{shopSeg=b.dataset.s;renderShop();}); return true;
}
// 사육장 아이콘 (픽셀)
function drawEncIcon(cv, t, e){
  const g = cv.getContext('2d'), W = cv.width, H = cv.height; g.clearRect(0, 0, W, H);
  const box = (x, y, w, h, sub, glass) => { g.fillStyle = '#1A1A22'; g.fillRect(x - 1, y - 1, w + 2, h + 2); g.fillStyle = glass; g.fillRect(x, y, w, h); g.fillStyle = sub; g.fillRect(x, y + h - Math.max(3, h * .2), w, Math.max(3, h * .2)); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(x + 2, y + 2, 1, Math.max(3, h * .4)); g.fillStyle = '#5A5A66'; g.fillRect(x - 1, y - 2, w + 2, 2); };
  const sub = e && SUBS[e.sub] && SUBS[e.sub].col ? SUBS[e.sub].col[0] : '#b9c7c4';
  if (t === 'glass') box(8, 14, 32, 18, sub, '#BFE0D8');
  else if (t === 'glass3') box(3, 14, 42, 18, sub, '#BFE0D8');
  else if (ENC[t]?.vert){ box(t === 'vertXL' ? 10 : 14, 4, t === 'vertXL' ? 28 : 20, 28, sub, '#BFE0D8'); }
  else if (t === 'rack'){ g.fillStyle = '#2A2A32'; g.fillRect(6, 4, 36, 30); for (let i = 0; i < 3; i++){ g.fillStyle = '#E8E4DC'; g.fillRect(8, 6 + i * 9, 32, 7); g.fillStyle = '#B8B4AC'; g.fillRect(8, 11 + i * 9, 32, 2); g.fillStyle = '#5A5A66'; g.fillRect(22, 8 + i * 9, 4, 1); } }
  else if (t === 'big'){ g.fillStyle = '#6A4428'; g.fillRect(1, 8, 46, 26); box(3, 10, 42, 20, sub, '#BFE0D8'); }
  else if (t === 'bin'){ box(14, 18, 20, 13, sub, '#E8F0F2'); g.fillStyle = '#2A2A32'; for (let x = 16; x < 33; x += 3) g.fillRect(x, 16, 1, 1); }
  else if (t === 'tank'){ box(6, 12, 36, 20, sub, '#a3c4c8'); g.fillStyle = '#E8F6FF'; g.fillRect(30, 16, 1, 1); g.fillRect(32, 19, 1, 1); }
  else if (t === 'cage'){ g.fillStyle = '#C8C8D0'; g.fillRect(5, 10, 38, 2); for (let x = 5; x <= 42; x += 3) g.fillRect(x, 10, 1, 16); g.fillStyle = '#E86A5A'; g.fillRect(4, 26, 40, 6); }
}
function uiChip(text){ return '<span class="ui-chip">'+String(text).replaceAll('&','&amp;').replaceAll('<','&lt;')+'</span>'; }
function foodShelf(title, foods, stock){
  const grid = entries => '<div class="food-stock">'+entries.map(([k,f])=>'<div><i class="ic guide-pixel '+(k==='calc'?'ic-calc':'ic-a-feed')+'" aria-hidden="true"></i><b>'+f.n+'</b><span>'+(stock[k]||0)+'</span></div>').join('')+'</div>';
  const entries=Object.entries(foods), owned=entries.filter(([k])=>stock[k]>0), empty=entries.filter(([k])=>!stock[k]);
  return '<h3>'+title+'</h3>'+(owned.length?grid(owned):'<small>보관 중인 먹이가 없긔</small>')+(empty.length?'<details><summary>전부 보기</summary>'+grid(empty)+'</details>':'');
}
function foodFans(card, ids, fish){
  if (!ids.length) return;
  const box=document.createElement('div'); box.className='food-fans'; box.textContent='좋아하는 친구';
  for(const id of new Set(ids)){
    const cv=document.createElement('canvas'); cv.setAttribute('role','img');cv.setAttribute('aria-label',cv.title=(fish?FSI:SPI)[id].n);
    if(fish){cv.width=48;cv.height=32;fishSprite(id,0,1,1).draw(cv.getContext('2d'),0,0);} else drawThumb(cv,id,false);
    box.append(cv);
  }
  card.querySelector('.m').append(box);
}
function shopCard(title, body, btnText, price, onBuy, extra){
  const c = document.createElement('div'); c.className = 'card';
  if (extra) c.appendChild(extra);
  c.insertAdjacentHTML('beforeend', `<div class="t"><b>${title}</b></div><div class="m">${body}</div>`);
  const row = document.createElement('div'); row.className = 'p'; row.innerHTML = `<span><i class="coin"></i>${price}</span>`;
  const b = document.createElement('button'); b.textContent = btnText; b.disabled = S.coins < price; b.className = b.disabled ? '' : 'hi'; b.onclick = onBuy; row.appendChild(b); c.appendChild(row);
  return c;
}