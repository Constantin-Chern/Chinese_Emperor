/* ---------- 后宫 / 群臣 / 皇嗣 ---------- */
const CON={
 visit:{n:'临幸',ap:1,ok:f=>f.cold?'身在冷宫':'',run:f=>{f.favor=cl(f.favor+8);s.emp.health=cl(s.emp.health-0.5);let t=`临幸${f.name}，宠爱+8。`;if(!f.preg&&R()<0.22*(f.age<30?1:f.age<38?0.6:0.2)*(s.emp.health/100+0.3)*(f.favor/100+0.5)){f.preg=1;t+=`太医诊得${f.name}有喜！`}return t}},
 gift:{n:'赏赐',ap:1,cost:1,ok:f=>f.cold?'身在冷宫':'',run:f=>{f.favor=cl(f.favor+10);return `赏${f.name}珠翠绸缎，宠爱+10。`}},
 promote:{n:'晋封',ap:1,ok:f=>f.cold?'身在冷宫':RANKS.indexOf(f.rank)>=4?'已至贵妃':'',run:f=>{f.rank=RANKS[RANKS.indexOf(f.rank)+1];f.favor=cl(f.favor+6);if(f.fam==='名门')s.court=cl(s.court+2);if(f.fam==='武将之家')s.arm=cl(s.arm+2);s.consorts.forEach(o=>{if(o!==f)o.favor=cl(o.favor-2)});return `晋封${f.name}为${f.rank}。`}},
 queen:{n:'册为皇后',ap:1,ok:f=>s.consorts.some(o=>o.rank==='皇后')?'已有皇后':f.cold?'身在冷宫':RANKS.indexOf(f.rank)<3?'需位至妃以上':'',run:f=>{f.rank='皇后';s.court=cl(s.court+(f.fam==='名门'?5:3));return `册立${f.name}为皇后，母仪天下。`}},
 cold:{n:'打入冷宫',ap:1,ok:f=>f.cold?'已在冷宫':'',run:f=>{let t=`${f.name}打入冷宫。`;if(f.rank==='皇后'){f.rank='贵人';s.court=cl(s.court-10);t='废皇后'+t+'朝野震动。'}if(f.fam==='名门')s.court=cl(s.court-5);f.cold=true;f.favor=5;return t}},
 recall:{n:'召回',ap:1,ok:f=>f.cold?'':'未在冷宫',run:f=>{f.cold=false;f.favor=30;return `${f.name}出冷宫。`}}};
const MINA={
 meet:{n:'召见',ap:1,run:m=>{m.loyal=cl(m.loyal+6);if(R()<0.5)m.known=true;return `召见${m.name}，温言抚慰，忠诚+6。`}},
 gift:{n:'赏赐',ap:1,cost:3,run:m=>{m.loyal=cl(m.loyal+10);return `赐${m.name}金帛，忠诚+10。`}},
 fire:{n:'罢免',ap:1,run:m=>{s.ministers=s.ministers.filter(x=>x!==m);if(m.known&&m.trait==='贪婪'){s.court=cl(s.court+3);return `罢免贪官${m.name}，朝野称快。`}s.court=cl(s.court-2);return `罢免${PT(m.post)}${m.name}，${PT(m.post)}空缺。`}},
 seize:{n:'抄家问罪',ap:1,ok:m=>m.known&&m.trait==='贪婪'?'':'需先查实贪墨',run:m=>{const v=rnd(25,60);s.tr+=v;s.court=cl(s.court+4);s.ministers=s.ministers.filter(x=>x!==m);return `抄没${m.name}家产，得银${v}万两。`}}};
function doSimple(def,obj,extra){if(s.ap<def.ap){toast('行动力不足');return}if(def.cost&&s.tr<def.cost){toast('国库不足');return}const o=def.ok&&def.ok(obj);if(o){toast(o);return}
 s.ap-=def.ap;s.tr-=def.cost||0;const r=def.run(obj,extra);if(r){log(r);toast(r)}}
function appoint(m,post){if(s.ap<1){toast('行动力不足');return}const old=minOf(post);if(old)s.ministers=s.ministers.filter(x=>x!==old);
 s.pool=s.pool.filter(x=>x!==m);m.post=post;m.loyal=cl(m.loyal+8);s.ministers.push(m);s.ap--;const t=`擢${m.name}为${PT(post)}`+(old?`，${old.name}去职。`:'。');log(t);toast(t)}
function birth(f,L){const male=R()<0.5,k={id:'k'+(s.seq++),male,name:male?s.sur+GEN[s.gen%GEN.length]+one(PC):one(FG1)+one(FG2),mother:f.name,bornT:s.t,talent:rnd(30,75),amb:rnd(5,95),alive:true};
 s.kids.push(k);f.kids++;f.favor=cl(f.favor+10);s.pres=cl(s.pres+1);L.push(`${f.rank}${f.name}诞下${male?'皇子':'公主'}${k.name}。`);log(`${f.name}诞下${male?'皇子':'公主'}${k.name}。`)}

