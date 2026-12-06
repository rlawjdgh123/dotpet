// 도트 사육일기 스모크 테스트 (6번은 칼슘 더스팅·아프면 병원까지 챙기는 '제대로 돌보기' 기준): node build.mjs --debug 뒤에 실행 (npm test)
// 실패하면 종료 코드 1. 페이지 오류가 하나라도 나면 실패로 본다.
const {chromium} = require('playwright');
const path = require('path'), fs = require('fs');
const URL = 'file://' + path.resolve(__dirname, '../dist/debug.html');
const OLD = fs.readFileSync(path.resolve(__dirname, 'fixtures/save-v33.json'), 'utf8');
let fails = 0; const ok = (c, m) => { console.log((c ? '  ✓ ' : '  ✗ ') + m); if (!c) fails++; };
async function page(b, init){ const ctx = await b.newContext({viewport:{width:390, height:844}}); const pg = await ctx.newPage(); const errs = [];
  pg.on('pageerror', e => errs.push((e.stack || e.message).slice(0, 550)));
  await pg.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
  if (init) await pg.addInitScript(init);
  await pg.goto(URL); await pg.waitForTimeout(900);
  const E = s => pg.evaluate(s => window.__ev(s), s); await E('S.noGuide = 1'); return {pg, E, errs, ctx}; }
(async () => {
  const b = await chromium.launch();
  console.log('상점 포스트잇과 사장님 대화');
  {
    const {pg,E,errs}=await page(b);
    await pg.click('#stG button');
    for (const key of ['pet0','pet1','pet2','aq0','aq1','work','rival']){
      await E(`closeModal(); S.gh=NPC['${key}'].open; if(!npcStatus('${key}').in) S.gh+=24; enterStore('${key}')`);
      const counter=pg.locator('#storeTop .shop-counter');
      const note=counter.locator('.counter-job');
      await note.click({trial:true,timeout:3000});
      const rect=await note.boundingBox(), speech=await counter.locator('.pbub').boundingBox();
      ok(rect.x>speech.x+speech.width, key+' 알바 포스트잇과 말풍선 분리');
      await counter.locator('.phero').click();
      const owner=pg.locator('#pRel');
      await owner.getByText('오늘의 안부',{exact:true}).click({timeout:3000});
      ok(await E(`!$('pRel').innerText.includes('오늘의 안부') && $('pRel').innerText.includes(vnRel('${key}').lastLine) && vnRel('${key}').xp>0`),key+' 안부 답변과 친밀도 갱신');
      if(key!=='rival'){
        await owner.getByText(await E(`SHOP_PROJECTS['${key}'][0]+' ›'`),{exact:true}).click({timeout:3000});
        await owner.locator('.vn-choices button').first().click();
        ok(await E(`vnRel('${key}').project.phase===1 && $('pRel').innerText.includes('준비할 일')`),key+' 전시 준비 단계 표시');
      }
      await pg.click('#pRelX');
      await E(`S.speed=1; S.gh=24*3+NPC['${key}'].after[0]; vnRel('${key}').xp=100; renderShop()`);
      await counter.locator('.phero').click();
      await owner.getByText(/1장 ·/).click({timeout:3000});
      await pg.locator('[data-vo]').first().click({timeout:3000});
      ok(await E(`!!vnRel('${key}').after[0] && $('mbox').innerText.includes(vnRel('${key}').lastLine)`),key+' 마감 후 이야기 선택 결과');
    }
    ok(!errs.length,'사장님 대화 오류 없음');
    await pg.close();
  }
  {

    const {pg,E,errs}=await page(b,`const originalRandom=Math.random; Math.random=()=>window.fixedRoll??originalRandom()`);
    await pg.click('#stG button');
    await E(`closeModal(); S.inc.owned=true; S.coins=9000;
      for(const sex of ['F','M',null,null,null]){
        const p=sex?newPet('leo',{sex,morph:0}):null;
        if(p){Object.assign(p,{stage:2,health:100,mood:100,breedCD:0,tag:'breed'});S.pets.push(p);}
        S.encs.push({id:gid(),type:'glass',eq:{},decor:[],pid:p?.id});
      }
      window.fixedRoll=.25; openMate(S.pets[1])`);
    await pg.getByText('메이팅 시키기',{exact:true}).last().click();
    await E(`lay(S.pets[1]); S.nursery[0].dueAt=Date.now()-1; nurseryTick(); window.fixedRoll=null; show('vHome'); $('hsNest').click()`);
    await pg.click('.ready-egg');
    for(let tap=0;tap<4;tap++) await pg.click('#crack');
    await pg.click('#turnCard');
    ok(await E(`S.nursery[0].babies.length===2 && Object.values(S.morphBook)[0].parents.length===2`),'메이팅·산란·알 깨기·부모 기록');
    await pg.click('#allMorph');
    await pg.locator('#nursery button').filter({hasText:'데려오기'}).first().click();
    ok(await E(`S.pets.length===4 && S.pets[3].par.d.id===S.pets[2].id`),'해칭 후 입양');
    await E(`adoptPick(SPI.leo,0)`);
    await pg.click('#gaRnd');
    await pg.click('#turnCard');
    await pg.click('#nextMorph');
    await E(`adoptPick(SPI.leo,0)`);
    await pg.click('#gaMyst');
    ok(await E(`S.pets.length===6 && !rndLeft(0,SPI.leo) && mysteryTaken(0,SPI.leo) && !!$('turnCard')`),'랜덤과 미확인 해츨링 구매·공개');
    await pg.reload();
    ok(await E(`S.pets.length===6 && !S.nursery[0].unopened && Object.keys(S.morphBook).length>0`),'모프 기록과 입양 저장');
    ok(!errs.length,'공개 화면 오류 없음');
    await pg.close();
  }
  {

    const {pg,E,errs}=await page(b);
    await pg.click('#stG button');
    await E("closeModal();show('vHome')");
    for(const [id,fid,mode] of [['veiled','cricket','tongue'],['ballpy','mouse','strike'],['pacman','cricket','gulp'],['leo','meal','run'],['rose','dubia','pounce'],['sulcata','veg','dish']]){
      ok(await E(`(()=>{closeModal();const p=newPet('${id}'); S.pets[0]=p; S.encs[0].pid=p.id;resetActor(); p.food=10;p.fast=0;p.molt=null; S.inv.${fid}=5;act('feed','${fid}');const m=actor.meal;
        if(m?.mode!=='${mode}' || p.food<=10)return false;
        for(const t of [1,8,14,17,30]){m.start=frame-t;drawScene();}
        return !actor.meal;})()`),id+' 사냥·식사');
    }
    ok(await E(`(()=>{const p=curPet();p.food=100;const before=S.inv.veg;act('feed','veg');if(!actor.meal?.refused)return false;
      p.food=25;p.fast=5;act('feed','veg');return actor.meal.refused && p.food===25 && S.inv.veg===before})()`),'포만·거식 거절 시 재고 보존');
    await pg.click('#lcd');
    ok(await E('!actor.meal') && !errs.length,'탭으로 사냥 연출 종료');
    await pg.close();
  }
  {

    const {pg,E,errs}=await page(b);
    await pg.click('#stG button');
    ok(await E(`(()=>{
      closeModal();show('vHome'); const p=newPet('leo'),e=S.encs[0]; S.cur=0;S.pets[0]=p;e.pid=p.id;e.decor=[];
      S.gh=21;resetActor();drawScene();if(pickSpot(p,SPI.leo,[],true))return false;
      e.decor=[{k:'wethide',sz:'L',x:62}];p.shed=5;actor.spot=pickSpot(p,SPI.leo,e.decor,true);
      actor.x=62;drawScene();drawScene();
      if(p.visits?.wethide!==1 || p.dampUntil<=S.gh || favoritePlace(p)!==DECOR.wethide.n)return false;
      e.decor=[];drawScene();return !actor.spot && favoritePlace(p)==='관찰 중';
    })()`),'빈 사육장·탈피 전 습식 은신·보너스 중복 방지·소품 회수');
    ok(!errs.length,'소품 행동 오류 없음');
    await pg.close();
  }
  {

    const {pg,E,errs}=await page(b);
    await pg.click('#stG button');
    ok(await E(`(()=>{const old={ver:49,saved:Date.now(),speed:2,nursery:[{kind:'egg',t:40}]};
      runMigrations(old);return old.nursery[0].dueAt===old.saved+1200000;})()`),'이전 알의 남은 시간과 배속 환산');
    await E(`S.noGuide=1; S.nursery=[{id:'due',sp:'leo',kind:'egg',morphs:[0,0],label:'알',from:'봄',inInc:true,dueAt:Date.now()+86400000,t:60}];save()`);
    await pg.addInitScript(()=>{const now=Date.now.bind(Date); Date.now=()=>now()+86410000;Math.random=()=>.35;});
    await pg.reload();
    await pg.locator('#returnRows button').first().click({timeout:6000});
    ok(await E(`S.nursery[0].ready && !!$('crack')`),'현실 하루 뒤 재접속 → 결과에서 해칭');
    await pg.click('#skipEgg');
    await pg.click('#allMorph');
    ok(await E(`!S.nursery[0].unopened && !nurseryTick(true)`) && !errs.length,'재접속 부화 중복 방지');
    await pg.close();
  }
  {

    const {pg,E,errs}=await page(b);
    await pg.click('#stG button');
    await E(`closeModal();show('vHome');const petTest=newPet('leo');S.pets[0]=petTest;S.encs[0].pid=petTest.id;
      Object.assign(petTest,{stage:2,health:95,food:20,sheds:1,tag:'sale'}); S.gh=43;resetActor();renderAll();closeModal();openHand(petTest)`);
    await pg.click('#stroke');
    await pg.waitForSelector('#palm[data-action=look]',{timeout:3000});
    await pg.waitForSelector('#palm[data-action=sleep]',{timeout:3000});
    ok(await E("curPet().gentleness===6"),'쓰다듬으면 고개를 들고 편하게 엎드림');
    await pg.click('#stroke');
    ok(await E(`curPet().gentleness===6 && $('handStatus').innerText.includes('쉬고')`),'손 교감과 연속 터치 스트레스');
    ok(await E(`(()=>{closeModal(); const p=curPet();openHand(newPet('rose'));closeModal();
      if(canHold(newPet('rose')) || canHold(newPet('pacman')))return false;
      const book=encounterBook();book.pending=[];
      if(!startIncident(p,'escape'))return false;
      const e=book.pending[0];show('vRoom');drawRoom();if(!findLostPet(e.x,e.y) || isMissing(p))return false;
      if(!startIncident(p,'health'))return false;finishIncident(book.pending[0]);
      if(!startIncident(p,'skin'))return false;showIncidents();$('incidentList').querySelector('button').click();
      if(book.skins.length!==1)return false;
      p.sex='F';p.gravid={t:1,dad:0};if(!startIncident(p,'lay') || !S.nursery.length)return false;
      finishIncident(book.pending[0]);if(!startIncident(p,'order'))return false;
      const order=book.pending[0],coins=S.coins;order.until=0;if(fulfillGuest(order,p))return false;
      order.until=Date.now()+1000;return fulfillGuest(order,p) && S.coins===coins+order.price;
    })()`),'탈출·이상 행동·허물·산란·의뢰 기한과 납품');
    ok(await E(`(()=>{S.pets.push(newPet('leo'));S.encounters=null;
      for(let i=0;i<40;i++)rollIncidents();
      return encounterBook().slots.length===1 && encounterBook().pending.length<=1;})()`) && !errs.length,'같은 반나절 중복 추첨 방지');
    await pg.close();
  }
  {

    const {pg,E,errs}=await page(b);
    await pg.click('#stG button');
    await E(`closeModal();S.gh=5*24+12;S.lic={};S.breeder=freshBreeder();S.breeder.sold=19;
      S.nursery=[{id:'test',kind:'egg',label:'알',sp:'leo',ready:true,from:'엄마',par:{m:{n:'봄',mo:0},d:{n:'별',mo:0}},babies:[{morph:0,sex:'F'}]}];
      openBreeder()`);
    const row=pg.locator('#breedRows button').first();
    await row.dblclick();
    ok(await E("S.breeder.offers.length===1&&breederLevel()===1&&!settleStall()"),'판매대 등록 직후에는 정산하지 않음');
    await row.click();
    ok(await E("!S.breeder.offers.length&&S.nursery[0].babies.length===1"),'판매대 취소 시 새끼 유지');
    await row.dblclick();
    const coins=await E('S.breeder.offers[0].due=Date.now()-1;save();S.coins');
    await pg.reload();await pg.waitForTimeout(950);
    ok(await E(`!settleStall()&&S.breeder.sales.length===1&&S.econ.tot.in.pet_sale===S.breeder.sales[0].price&&S.coins>=${coins}+S.econ.tot.in.pet_sale&&!S.nursery.length&&breederLevel()===2&&!speciesLocked({rar:3,g:'liz'})&&speciesLocked({rar:4,g:'liz'})`),'재접속 매출 한 번만 정산 → 명성 40 → 인증·희귀종 입고');
    await E(`closeModal();const p=newPet('leo',{morph:0});Object.assign(p,{health:100,mood:100,food:100,stage:2});S.pets.unshift(p);openBreeder(2)`);
    await row.click();
    ok(await E("enterExpo(S.pets[0]);S.breeder.awards===1&&familyPremium({par:{m:familySnapshot(S.pets[0])}})>1"),'박람회 중복 출품 방지·수상 혈통 보너스');
    await E('openInfo(S.pets[0].sp,S.pets[0])');
    await pg.click('#familyTree');await pg.fill('#lineName','살구');await pg.click('#lineSave');
    ok(await E("S.pets[0].line==='살구'")&&!errs.length,'혈통서 라인 저장·페이지 오류 없음 '+errs.join(','));
    await pg.close();
  }
  {

    const {pg,E,errs}=await page(b);await pg.click('#stG button');
    ok(await E(`(()=>{closeModal();show('vHome');S.cur=0;
      const e=S.encs[0];
      for(const [id,k,h] of [['crested','branch',22],['pacman','bowl',22],['beardie','rock',12],['leo','wethide',22]]){
        const p=newPet(id),sp=SPI[id];S.gh=h;S.pets[0]=p;e.pid=p.id;e.decor=[];
        Object.assign(p,{stage:2,shedT:k==='wethide'?2:30,water:70,temp:sp.temp[0],lamp:2});
        resetActor();drawScene();
        const o={k,x:Math.floor(SW*.72),sz:'L',y:k==='branch'?40:undefined};e.decor=[o];
        for(let i=0;i<250&&!actor.spot;i++)actor.spot=pickSpot(p,sp,[o],true);
        actor.x=o.x;actor.wait=0;actor.act=null;actor.lastY=GROUND[sp.hab];
        for(let i=0;i<46;i++){frame++;const prev=actor.lastY;drawScene();
          if(k==='branch' && Math.abs(prev-actor.lastY)>2)return false;}
        if(!actor.spot?.visited || !actor.hit)return false;
        if(k==='branch' && actor.lastY!==perchY(o,sp))return false;
        if(k==='bowl' && actor.act?.id!=='soak')return false;
        if(k==='rock' && actor.act?.id!=='bask')return false;
        if(k==='wethide' && (!actor.spot.damp||actor.hit.x0!==doorAt(o,sp).x))return false;
      }return true;})()`),'가지까지 단계별 상승·반신욕·히터 바위·탈피 직전 은신과 터치 영역');
    ok(!errs.length,'소품별 동작 오류 없음');await pg.close();
  }
  {

    const {pg,E,errs}=await page(b);await pg.click('#stG button');
    await E(`closeModal();S.quickFX=false;S.morphBook={};revealMorphs('crested',[{morph:0,sex:'M'}])`);
    ok(await pg.isVisible('.card-back')&&!await pg.isVisible('.card-face'),'카드 이름 공개 전 뒷면 표시');
    await pg.waitForFunction(()=>document.querySelector('#turnCard').getAnimations().length>0,null,{timeout:4000});
    await pg.click('#nextMorph');
    ok(await pg.isVisible('.card-face')&&!(await pg.innerText('.card-face')).includes('신규 모프!'),'회전 도중 건너뛰기·노멀 신규 표시 제외');
    ok(await E(`(()=>{S.quickFX=true;for(const tier of [1,2]){
      const i=SPI.crested.morphs.findIndex((m,i)=>!m.lim&&(morphValue(SPI.crested,i)>=3?2:morphValue(SPI.crested,i)>=1.5?1:0)===tier);
      for(const first of [true,false]){
        revealMorphs('crested',[{morph:i,sex:'F'}]);
        const card=$('turnCard');
        if(!card.classList.contains('shown')||!card.classList.contains('tier'+tier)||card.innerText.includes('신규 모프!')!==first)return false;
      }
    }return true;})()`),'희귀·특별은 첫 공개만 축하, 짧게 설정은 즉시 공개');
    ok(!errs.length,'카드 회전 오류 없음');await pg.close();
  }
  {

    const {pg,E,errs}=await page(b);await pg.click('#stG button');
    ok(await E(`(()=>{closeModal();S.gh=132;S.lic={};S.breeder=freshBreeder();
      const b=S.breeder;b.sold=3;
      const p=newPet('leo',{morph:0});Object.assign(p,{stage:2,health:100,mood:100,food:100,sick:false,name:'살구'});
      S.pets.unshift(p);openBreeder(2);
      return stallWait()===60&&$('expoHistory').textContent.includes('첫 수상')&&$('breedRows').innerText.includes('출품 후보');
    })()`),'견습 판매대·출품 후보·첫 수상 전 안내');
    await pg.locator('#breedRows button').first().click();
    ok(await E("breederLevel()===1&&stallWait()===45&&!!$('rankUp')&&S.breeder.honors.length===1"),'동네 승급 연출·신규 거래 시간 단축');
    await pg.click('#rankUp');await pg.reload();await pg.waitForTimeout(600);
    ok(await E(`(()=>{closeModal();S.gh=150;openBreeder(2);
      const ok=$('expoHistory').textContent.includes('살구')&&!$('breedRows').querySelector('button')&&$('breedRows').innerText.includes('출품 후보');
      const old=runMigrations({ver:52,breeder:{expoDay:6,result:{points:5,name:'봄'}}});
      return ok&&old.breeder.honors[0].day===6;
    })()`),'수상 기록 저장·휴회일 조회·v52 마지막 수상 이관');
    ok(await E(`(()=>{function board(){openBreeder(1);while($('breedRows').lastChild.tagName==='BUTTON')$('breedRows').lastChild.click();return $('breedRows').innerText;}
      const m=SPI.leo.morphs.findIndex(m=>m.lim),name=SPI.leo.morphs[m].n;
      if(board().includes(name))return false;
      S.pets[0].sp='leo';S.pets[0].morph=m;
      if(!board().includes(name))return false;
      S.breeder.sold=50;return breederLevel()===3&&!speciesLocked({rar:4,g:'liz'});
    })()`),'한정 모프 보유 여부와 마스터 전설종 입고');
    ok(!errs.length,'박람회·승급 오류 없음 '+errs.join(','));await pg.close();
  }
  {

    const {pg,E,errs}=await page(b);await pg.click('#stG button');
    await E('S.noGuide=1;closeModal();S.gh=130;resumeLife(Date.now()-1575*60000)');
    await pg.waitForSelector('#awayTime',{timeout:4000});
    ok(await E(`$('awayTime').textContent.includes('현실 1일 2시간 15분')&&$('awayTime').textContent.includes('게임 12시간')&&realDuration(.5)==='1분 미만'`),'복귀 실제 부재와 게임 진행 상한을 분리');
    ok(await E(`(()=>{closeModal();S.nursery=[
      {id:'check1',sp:'leo',label:'알',kind:'egg',morphs:[0],dueAt:Date.now()+86400000,from:'봄'},
      {id:'check2',sp:'syrian',label:'새끼',kind:'live',morphs:[0],t:9,from:'별'}];
      visitNest(null);const text=$('nursery').textContent;
      return text.includes('현실 내일')&&text.includes('게임 9시간')&&$('nestEmpty').hidden&&$('hsNest').textContent.includes('2');
    })()`),'현실 부화·게임 젖 떼기 구분과 보관함 빈 안내 갱신');
    ok(await E(`(()=>{S.gh=132;renderTownNews();return $('townNews').textContent.includes('게임 6일')&&$('townNews').textContent.includes('현실 내일')})()`),'소식판 박람회와 부화 시간 표시');
    ok(!errs.length,'시간 표시 오류 없음 '+errs.join(','));await pg.close();
  }
  console.log('1. 새로 시작');
  { const {pg, E, errs} = await page(b);
    ok(await pg.$('#stG button'), '첫 친구 고르기 창'); await pg.click('#stG button:nth-child(1)'); await pg.waitForTimeout(300);
    ok(await E('S.pets.length') === 1, '첫 친구 입양'); ok(await E('S.encs[0].decor.length') > 0, '기본 꾸미기');
    await E('S.coins = 99999; S.stam = {v:300, t:Date.now()}; ["cgd", "jelly", "cricket", "fruit", "seed", "veg", "calc"].forEach(k => S.inv[k] = 999); save()');
    console.log('동네 지도와 의뢰지');
    await pg.click('.nav button[data-pv="vTown"]'); await pg.click('[data-pl="board"]');
    await pg.locator('.town-notice summary').first().click();
    ok(await pg.locator('.town-notice[open] .notice-sheet').isVisible(), '동물 의뢰지를 눌러 조건 펼치기');
    await pg.click('.research-mail summary'); ok(await pg.locator('#expeditionOrder').isVisible(), '연구소 의뢰 열기');
    await pg.click('#pBack'); await pg.click('[data-pl="bus"]'); await pg.click('[data-ct="abr"]');
    ok(await pg.locator('[data-col]').count()>0, '정류장에서 해외 원정 선택');
    console.log('2. 알바'); await E(`show('vJob'); renderAll()`);
    // 동네 지도에서 건물을 누르고 '알바'를 고르긔 (공방=조립, 물방울=뜰채, 파충류점=상담)
    for (const pl of ['work', 'aq0', 'pet1']){ await pg.click('.nav button[data-pv="vTown"]'); await pg.waitForTimeout(200); await pg.click(`[data-pl="${pl}"]`); await pg.waitForTimeout(200); await pg.click('[data-po="1"]'); await pg.waitForTimeout(500); await E(`(() => { if (AJ) AJ.t = .05; if (MG) MG.t = .05; if (JOB) JOB.left = 0; })()`); await pg.waitForTimeout(2200); await E('closeModal()'); }
    ok(await E('(S.stat.job_build || 0) >= 1 && (S.job3 && S.job3.n) >= 1'), '조립·수족관 알바 완료');
    // 가게별 새 알바 4종: 지도에서 건물 → 알바, 몇 번 눌러보고 시간을 줄여 끝내기
    for (const [pl, k] of [['pet0', 'mist'], ['pet2', 'larva'], ['aq1', 'water'], ['rival', 'judge']]){ await E(`S.stam = {v:300, t:Date.now()}; if (JOB) endJob(); closeModal()`); await pg.click('.nav button[data-pv="vTown"]'); await pg.waitForTimeout(150); await pg.click(`[data-pl="${pl}"]`); await pg.waitForTimeout(150); await pg.click('[data-po="1"]'); await pg.waitForTimeout(300);
      const bs = await pg.$$('#mgBody button'); for (let i = 0; i < 4 && bs.length; i++){ await bs[i % bs.length].click(); await pg.waitForTimeout(80); } await E('MG && (MG.t = .05)'); await pg.waitForTimeout(400); }
    ok(await E(`['mist', 'larva', 'water', 'judge'].every(k => (S.stat['job_' + k] || 0) >= 1) && !MG`), '새 알바 4종 완료');
    await E('closeModal()');
    console.log('3. 곤충 배틀');
    await E(`(() => { const p = newPet('kabuto'); p.stage = 2; p.health = 100; p.sick = false; p.molt = null; p.fast = 0; S.pets.push(p); S.encs.push({id:'eb', type:'bin', eq:{}, sub:null, decor:[], pid:p.id}); window.__bp = p; openArena(p); })()`); await pg.waitForTimeout(400);
    // 업적 알림 같은 다른 창이 아레나를 덮을 수 있어서, 없으면 다시 열고 누르긔
    await E(`(() => { if (!document.querySelector('#tierL button.hi')){ closeModal(); openArena(window.__bp); } document.querySelector('#tierL button.hi').click(); })()`); await pg.waitForTimeout(400);
    for (let i = 0; i < 25 && !(await E('!BAT || BAT.over')); i++){ const bt = await pg.$('#bMoves button:not([disabled])'); if (bt) await bt.click(); await pg.waitForTimeout(1000); }
    ok(await E('BAT && BAT.over'), '배틀이 끝까지 진행'); await E('closeModal(); BAT = null');
    // 동호회: 기술 슬롯을 바꾸고 1번 동호회에 도전, 끝까지 진행
    await E(`(() => { const p = S.pets.find(q => q.sp === 'kabuto'); p.health = 100; p.sick = false; arena().n = 0; p.slots = ['charge', 'skill', 'mend']; clubEnter(p, 0, false); })()`); await pg.waitForTimeout(300);
    ok(await E(`BAT && BAT.club === 0 && moveSet(BAT.me).join() === 'basic,charge,skill,mend'`), '기술 슬롯 3칸 + 기본기로 출전');
    for (let i = 0; i < 30 && !(await E('!BAT || BAT.over')); i++){ const bt = await pg.$('#bMoves button:not([disabled])'); if (bt) await bt.click(); await pg.waitForTimeout(1000); }
    ok(await E('BAT && BAT.over'), '동호회 경기가 끝까지 진행');
    await E(`(() => { closeModal(); BAT = null; const ids = ['stag', 'roach']; ids.forEach(sp => { const q = newPet(sp); q.stage = 2; q.health = 100; q.tmp = 1; S.pets.push(q); }); arena().n = 0; club().bands = 5; const p = S.pets.find(q => q.sp === 'kabuto'); startClub(S.pets.filter(q => FIGHT[q.sp] && q.stage === 2).slice(0, 3), 5, false); })()`); await pg.waitForTimeout(300);
    for (let i = 0; i < 60 && !(await E('!BAT || BAT.over')); i++){ const bt = await pg.$('#bMoves button:not([disabled])'); if (bt) await bt.click(); await pg.waitForTimeout(700); }
    ok(await E('BAT && BAT.over && (BAT.mi > 0 || BAT.ei > 0)'), '3:3 팀전 교체가 일어나고 끝까지 진행');
    await E(`(() => { closeModal(); BAT = null; const r = mateReqs()[0]; const q = newPet(r.sp, {sex:r.sex}); q.stage = 2; q.tmp = 1; q.bgenes = {hp:10, atk:10, def:10, spd:10}; S.pets.push(q); openMateRent(q); })()`); await pg.waitForTimeout(200);
    await pg.click('[data-mt]'); await pg.waitForTimeout(200);
    ok(await E(`(() => { const q = S.pets.find(x => x.hotel && x.hotel.mate); if (!q) return false; const c = S.coins; q.hotel.until = S.gh + 1; advance(2); return !q.hotel && S.coins > c; })()`), '짝 구하기 대여 후 돌아오면 사례');
    await E('closeModal(); S.pets = S.pets.filter(q => !q.tmp); S.cur = 0; S.pets.forEach(p => Object.assign(p, {health:100, sick:false, crit:0, food:100, water:100, clean:100, calc:100}))');
    console.log('4. 인연');
    await E(`S.speed = 1; S.gh = 24 * 2 + 10; shopRelation('pet0').xp = 50; renderAll(); enterStore('pet0')`); await pg.waitForTimeout(300);
    await pg.click('.phero'); await pg.waitForTimeout(200);
    await pg.click('#pRel .vn-choices button:has-text("오늘의 안부")'); await pg.waitForTimeout(200);
    await pg.click('#pRel .vn-choices button:has-text("약속 잡기")'); await pg.click('[data-ds="0"]'); await pg.waitForTimeout(200);
    await E(`(() => { const d = S.vn.dates[0], T = (d.day - 1) * 24 + d.h + .5; while (S.gh < T){ advance(Math.min(6, T - S.gh)); S.pets.forEach(p => careOne(p, 80)); } renderAll(); })()`); await pg.waitForTimeout(300);
    const bar = await pg.$('#vnBar button'); ok(!!bar, '약속 알림'); if (bar){ await bar.click(); await pg.click('[data-dc="0"]'); await pg.waitForTimeout(200); await E('closeModal()'); }
    ok(await E('S.vn.dates.length === 0 && shopRelation("pet0").xp > 50'), '약속 완료');
    await E(`closeModal(); enterStore('pet2')`); await pg.waitForTimeout(200); await pg.click('#shopSeg button[data-s="farm"]'); await pg.waitForTimeout(200);
    ok(await pg.$('#shopG button.hi'), '먹이 농장 탭 (곤충·등각류·소동물 가게)');
    console.log('4-1. 입고 · 자격증');
    await E(`closeModal(); S.coins = 99999; S.encs.push({id:'ex1', type:'glass', eq:{}, sub:null, decor:[], pid:null}, {id:'ex2', type:'glass', eq:{}, sub:null, decor:[], pid:null}); enterStore('pet0'); shopSeg = 'pet'; renderShop()`); await pg.waitForTimeout(200);
    const nCards = await pg.$$eval('#shopG .card', x => x.length); ok(nCards >= 4 && nCards <= 7, `가게 입고 종 수 제한 (${nCards}종)`);
    ok(await E(`petStock(0).every(sp => !speciesLocked(sp))`), '자격증 없는 희귀종은 입고 안 됨');
    ok(await E(`(() => { const sp = petStock(0).find(x => stockLeft('pet0', x) > 0); const b = stockLeft('pet0', sp); adopt(sp.id, sp.price, null, 0); return stockLeft('pet0', sp) === b - 1; })()`), '입양하면 남은 마리 수가 줄어듦');
    await E(`S.stat.adult_liz = 3; S.stat.lay_liz = 1; show('vTown'); enterStore('pet0'); shopSeg = 'pet'; renderShop()`); await pg.waitForTimeout(200);
    await pg.click('[data-lic="liz"]'); await pg.waitForTimeout(200); ok(await E(`hasLic('liz') && !speciesLocked(SP.find(sp => sp.g === 'liz' && sp.rar === 3))`), '자격증을 따면 희귀 도마뱀 해금');
    console.log('5. 어항 · 방');
    await E(`(() => { const A = aqInit(); const t = newTank('t60'); t.eq = {hang:1, heater:1}; t.sub = 'sand'; t.cycled = 1; t.fish = [{id:'f1', sp:'neon', morph:0, n:8, hp:90, hun:60, mood:80}]; A.tanks.push(t); A.cur = A.tanks.length - 1; show('vAqua'); renderAll(); })()`); await pg.waitForTimeout(400);
    ok(await pg.$('#aqContest details'), '레이아웃 콘테스트');
    // 어항 세팅 의뢰: 작업 수조를 조건에 맞게 만들어 납품 → 돈 받고 수조는 넘어감
    ok(await E(`(() => { const A = aqInit(), t = newTank('t45'); t.cycled = 1; t.eq = {hang:1, heater:1}; t.sub = 'sand'; t.scape = [{k:'seiryu', x:60, y:90}]; t.fish = [{id:'fz', sp:'neon', morph:0, n:8, hp:90, hun:60, mood:80}]; A.tanks.push(t);
      const P = aqPro(); P.job = {id:'cafe', tk:t.id, due:dayOf() + 4, at:dayOf()}; const c = S.coins, n = A.tanks.length; aqjDeliver(); closeModal(); return S.coins > c && A.tanks.length === n - 1 && P.done === 1; })()`), '어항 세팅 의뢰 납품');
    ok(await E(`(() => { const A = aqInit(), t = newTank('t30'); A.tanks.push(t); A.cur = A.tanks.length - 1; show('vAqua'); renderAll(); return !!document.getElementById('aqSellTk'); })()`), '어항 통째로 팔기 버튼');
    await pg.click('#aqSellTk'); await pg.waitForTimeout(150); await pg.click('#tsOk'); await pg.waitForTimeout(150);
    await E(`(() => { enterStore('aq1'); shopSeg = 'aqjob'; renderShop(); })()`); await pg.waitForTimeout(200); ok(await pg.$('[data-aqj]'), '강변 수족관 세팅 의뢰 탭');
    await E('closeModal()'); await pg.click('#cClock'); await pg.waitForTimeout(150); ok((await pg.$$('.cal-d')).length === 28, '달력 28일');
    ok(await E(`(() => { const t = newTank('t30'); t.cycled = 1; const base = tankAppraise(t); const g0 = S.gh; while (!isAqExpo()) S.gh += 24; const v = tankAppraise(t); S.gh = g0; return v > base; })()`), '박람회 날엔 어항이 더 비싸게 팔림');
    await E(`closeModal(); show('vAqua'); renderAll()`); await E(`show('vRoom'); renderAll()`); await pg.waitForTimeout(400); ok(await pg.$('#roomCv'), '내 방');
    ok(await E(`(() => { S.coins = 99999; const c0 = encCap(); show('vRoom'); document.body.classList.add('pdeco-open'); renderRoom(); document.getElementById('roomUp').click(); closeModal(); document.body.classList.remove('pdeco-open'); return roomLv() === 1 && encCap() > c0 && tankCap() === 7; })()`), '방 넓히기');
    ok(await E(`(() => { const c = S.coins, n0 = S.nursery.length; const a = achReward('pet5', 80); const b = achReward('rare', 200); closeModal(); const nb = S.nursery[S.nursery.length - 1]; return S.coins === c + 80 && S.nursery.length === n0 + 1 && SPI.crested.morphs[nb.babies[0].morph].limKey === 'crested_charcoal' && SPI.crested.morphs[nb.babies[0].morph].w === 0; })()`), '업적: 쉬운 건 코인, 어려운 건 한정 모프');
    ok(await E(`(() => { achReward('rich', 300); achReward('feed1000', 250); closeModal(); return S.room.inv.goldsafe >= 1 && S.room.own.walls.includes('starviv'); })()`), '업적: 한정 가구·벽지');
    ok(await E(`ACH.length >= 120 && ACH_LIM.vnEnd_pet0.k === 'crested_sakura' && limMorphIdx('hog_moon') > 0`), '업적 대량 + 인연 한정판 (' + await E('ACH.length') + '개)');
    ok(await E(`(() => { vnRel('pet1').xp = 150; checkAch(); closeModal(); return !!S.ach.vn150_pet1 && S.room.inv.seoyun_lamp === 1; })()`), '서윤 ♥150 → 자수정 램프');
    await E(`show('vDex'); renderAch()`); ok((await pg.$$('.ach-cat')).length === 8, '업적 분류 8칸');
    console.log('5b. 다음날 장치 (상인·나들이·덫·예약·장날)');
    ok(await E(`(() => { closeModal(); S.coins = 99999; S.wmForce = kstDayN(); show('vTown'); return !!document.getElementById('wmTent') && !!document.getElementById('townNews'); })()`), '떠돌이 상인 천막 + 동네 소식판');
    ok(await E(`(() => { const o = wmOffers()[0], sp = SPI[o.sp]; S.encs.push({id:'eWM', type:encTypeFor(sp), eq:{}, sub:null, decor:[]}); const n = S.pets.length; openMerchant(); document.querySelector('[data-wmb="0"]').click(); closeModal(); return S.pets.length === n + 1 && S.pets[S.pets.length - 1].morph === o.morph; })()`), '상인에게서 입양');
    ok(await E(`(() => { const p = S.pets.find(tripOK); if (!p) return false; const n = S.pets.length; tripGo(p, 'camp'); const away = S.pets.length === n - 1 && tripState() === 'away'; S.trip.day = '2000-01-01'; S.trip.t = 0; openTripBack(); document.getElementById('tbGo').click(); closeModal(); return away && !S.trip && S.pets.length === n && (S.cards || []).length >= 1; })()`), '나들이 보내고 다음날 돌아옴');
    ok(await E(`(() => { S.trap = {k:'hill', day:'2000-01-01', t:0}; trapHarvest(); closeModal(); return !S.trap; })()`), '채집 덫 수확');
    ok(await E(`(() => { const sp = SPI.leo, o = marketOff(sp); MKT_ON++; const p1 = sp.price; MKT_ON--; return sp.price === basePrice(sp) && (o ? p1 < sp.price : p1 === sp.price); })()`), '장날 할인은 가게에서만');
    ok(await E(`(() => { S.resv = {pet1:{sp:'leo', sex:'F', day:'2000-01-01', t:0, dep:10, price:60}}; S.encs.push({id:'eRV', type:encTypeFor(SPI.leo), eq:{}, sub:null, decor:[]}); const n = S.pets.length; openResv(1); document.getElementById('rvGo').click(); return S.pets.length === n + 1 && S.pets[S.pets.length - 1].sex === 'F' && !S.resv.pet1; })()`), '입고 예약 찾아가기');
    console.log('6. 열흘 진행');
    await E(`for (let d = 0; d < 10; d++){ for (let h = 0; h < 24; h += 6){ advance(6); S.pets.forEach(p => { careOne(p, 80); if (SPI[p.sp].calc && p.calc < 50 && S.inv.calc > 0){ S.inv.calc--; p.calc = clamp(p.calc + 18); } if (p.sick){ S.cur = S.pets.indexOf(p); act('vet'); } }); } }`);
    ok(await E('S.pets.length') >= 2, '돌봐주면 열흘 뒤에도 살아 있음');
    console.log('7. 막 누르기');
    for (let i = 0; i < 60; i++){ const bs = await pg.$$('button:visible'); if (!bs.length) break; const bt = bs[Math.floor(Math.random() * bs.length)]; try { await bt.click({timeout:300}); } catch(e){} await pg.waitForTimeout(40); }
    ok(!errs.length, '페이지 오류 없음' + (errs.length ? ': ' + errs.slice(0, 3).join(' / ') : '')); await pg.close(); }
  console.log('8. 예전 저장 기록(v33) 불러오기');
  { const {E, errs} = await page(b, `localStorage.setItem('dotpet-v1', ${JSON.stringify(OLD)})`);
    const st = JSON.parse(await E(`JSON.stringify([S.pets.length, S.encs.length, S.aq.tanks.length, S.ver === SAVE_VER, S.coins])`));
    ok(st[0] === 2 && st[1] >= 2 && st[2] === 1, `개체·사육장·어항 유지 ${JSON.stringify(st.slice(0, 3))}`); ok(st[3], '저장 버전이 최신으로 올라감');
    await E('advance(48); renderAll()'); ok(!errs.length, '불러온 뒤 오류 없음' + (errs.length ? ': ' + errs[0] : '')); }
  console.log('9. 처음 안내');
  { const {pg, E, errs} = await page(b); await E('S.noGuide = 0');
    await pg.click('#stG button:nth-child(1)'); await pg.waitForTimeout(600);
    ok(await pg.$('.care-card'), '첫 친구 돌보는 법 카드'); await E('closeModal()'); await pg.waitForTimeout(300);
    ok(await E('!document.getElementById("tutBar").hidden && S.tut.step >= 0'), '단계별 안내 표시');
    await E(`S.q.feed = 1; S.q.temp = 1; S.q.clean = 1; show('vHome'); openInfo(S.pets[0].sp, S.pets[0]); closeModal(); show('vTown'); S.stat.job2 = 1; enterStore('pet0'); renderShop(); document.querySelector('.phero').click(); closeModal(); openCalendar(0); closeModal(); show('vDex')`); await pg.waitForTimeout(300);
    ok(await E('S.tut.done'), '안내 끝까지 진행'); ok(await pg.$('#goalBook .goal'), '목표 수첩');
    ok(!errs.length, '안내 중 오류 없음' + (errs.length ? ': ' + errs[0] : '')); }
  console.log('10. 실제 날짜 경계 · 나들이 자리 · 모바일 터치');
  { const {pg,E,errs} = await page(b);
    await pg.locator('#stG button').first().click();
    ok(await E(`readyAt('2026-12-04', Date.parse('2026-12-04T23:50:00+09:00')) === Date.parse('2026-12-05T03:50:00+09:00') && readyAt('2026-12-04', 0, 0) === Date.parse('2026-12-05T00:00:00+09:00')`), '한국 자정 예약과 4시간 나들이 구분');
    ok(await E(`(() => { const p=S.pets[0], e=encOf(p); S.coins=999; tripGo(p,'camp'); if(!tripReserves(e)||freeEncFor(SPI[p.sp])===e||storeEnclosure(e))return false;
      S.trip.day='2000-01-01';S.trip.t=0;S.gh=80;renderQuests();const note=$('pNote'); if(!note.textContent.includes(p.name))return false;
      note.click();$('tbGo').click();return encOf(p)===e&&!S.trip; })()`), '나들이 자리 보호 · 집 쪽지로 원래 집에 귀가');
    for(const width of [320,390]){ await pg.setViewportSize({width,height:760});
      ok(await pg.evaluate(()=>document.querySelector('#bAll').getBoundingClientRect().height>=44 && document.documentElement.scrollWidth===innerWidth), width+'px 전체 관리 터치 영역과 가로 폭'); }
    ok(!errs.length,'모바일 화면 오류 없음');await pg.close(); }
  console.log('모바일 정보 탭과 먹이 창고');
  { const {pg,E,errs}=await page(b, `localStorage.setItem('dotpet-v1', ${JSON.stringify(OLD)})`);
    const sizes=[];
    for(const width of [360,390,430]){
      await pg.setViewportSize({width,height:800});
      const result=await E(`(() => {
        closeModal(); const p=S.pets[0]; openInfo(p.sp,p);
        const tabs=[...document.querySelectorAll('[data-info-tab]')];
        if(tabs.length!==3)return false;
        for(const t of tabs){t.click(); if(!document.querySelector('[data-info-pane="'+t.dataset.infoTab+'"]:not([hidden])'))return false;}
        tabs[0].click(); $('editPetName').click(); if($('mRenameForm').hidden)return false;
        const lines=tabs.map(t=>t.offsetHeight); closeModal();
        for(const [key,seg] of [['pet1','food'],['aq0','aqfood']]){
          enterStore(key); shopSeg=seg; renderShop();
          const shelf=$('shopG').querySelector('.food-stock')?.closest('.panel'), detail=shelf?.querySelector('details');
          if(!detail || detail.open)return false;
          detail.querySelector('summary').click(); if(!detail.open || !detail.querySelector('.food-stock'))return false;
          if(getComputedStyle(detail.querySelector('.food-stock')).gridTemplateColumns.split(' ').length!==4)return false;
        }
        return document.documentElement.scrollWidth===innerWidth && lines;
      })()`);
      ok(Array.isArray(result),width+'px 정보·돌봄·모프 전환, 이름 편집, 육지·수족관 창고와 가로 폭'); sizes.push(result);
    }
    ok(Array.isArray(sizes[0]) && sizes.every(v=>JSON.stringify(v)===JSON.stringify(sizes[0])),'세 폭에서 정보 탭 높이 일치');
    ok(!errs.length,'모바일 정보·상점 오류 없음');await pg.close(); }
  console.log('11. 게스트 연결 · 계정 전환 · 두 기기 저장 충돌');
  { const {pg,E,errs}=await page(b); await pg.locator('#stG button').first().click();
    const results=await E(`(async()=>{
      const checks=[], rows=new Map();
      function account(owner){
        resetCloudSession(owner);
        CL.be={read:async()=>rows.get(owner)||null, write:async(obj,expected,previous)=>{
          if ((rows.get(owner)?.saved??null)!==expected)throw cloudConflict();
          rows.set(owner,{obj,saved:obj.saved,previous});
        }};
      }
      account('mock:A'); await cloudSync(); checks.push(!!CL.choice && !rows.size);
      resolveSave(true); while(CL.busy) await new Promise(r=>setTimeout(r,0));
      checks.push(rows.get('mock:A')?.obj.pets.length===1 && S.syncOwner==='mock:A');
      const saved=rows.get('mock:A'); rows.set('mock:A',{saved:saved.saved+3000,obj:{...saved.obj,saved:saved.saved+3000,coins:900}});
      S.coins=777;save();await cloudPush();
      checks.push(!!CL.choice && rows.get('mock:A').obj.coins===900 && S.coins===777);
      resolveSave(false); checks.push(S.coins===900 && getArchive('mock:A','backup').coins===777);
      S.coins=901;save();await cloudPush(); checks.push(rows.get('mock:A').previous.coins===900);
      account('mock:B');await cloudSync();checks.push(!S.started&&!S.pets.length && !rows.has('mock:B') && S.syncOwner==='mock:B');
      account('mock:A');await cloudSync();checks.push(S.coins===901 && S.syncOwner==='mock:A');
      return checks;
    })()`);
    ['게스트 최초 연결 확인','선택한 계정에만 기록','3초 새 서버 기록 덮어쓰기 방지','기기 복사본 유지','직전 계정본 유지','계정 B 격리','계정 A 복귀'].forEach((v,i)=>ok(results[i],v));
    ok(!errs.length,'저장 전환 중 페이지 오류 없음');await pg.close(); }
  await b.close();
  console.log(fails ? `\n실패 ${fails}개` : '\n전부 통과'); process.exit(fails ? 1 : 0);
})();
