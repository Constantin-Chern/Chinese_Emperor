/* ---------- 名城巡视 ---------- */
const cm=(id,v)=>{const c=C(id);c.mood=cl(c.mood+v)};
const meetTalent=(q=10)=>{const m=newMin(s,null,q);s.pool.push(m);s.pool=s.pool.slice(-10);return m};
const meetBeauty=()=>{if(s.consorts.length>=hcap())return null;const f=newCon(s,null,null);f.beauty=rnd(82,99);s.xiu=[f];return f};
const hp=v=>{s.emp.health=cl(s.emp.health+v)},lrn=v=>{s.emp.learn=cl(s.emp.learn+v)};
const SA=(n,ap,o)=>A(n,ap,{cd:2,...o});
function drawJing(){const tt=built('tiantan');let g=sk('#b9d0da','#efe3c6',180)+mts(170,70,'#a3b4a8',5,3,0,430)+mts(175,40,'#b8c3b2',6,9,330,900)+`<rect y="168" width="900" height="432" fill="#d6caa6"/><path d="M450 180V575M65 385H835M255 180V575M645 180V575" stroke="#ece2c8" stroke-width="9"/>`;
 g+=lake(300,245,78,26)+houses(80,198,820,565,5,{z:[[365,215,535,395],[215,205,385,272],[565,192,660,262],[600,318,702,372],[148,280,264,352],[305,472,408,540],[530,450,632,515],[615,455,790,545],[398,525,502,582],[400,205,500,240]]});
 g+=tower(424,232,30)+tower(476,232,30)+`<path d="M392 270Q450 222 508 270Z" fill="#7c9a5e"/>`+hall(450,250,24);
 g+=`<rect x="372" y="272" width="156" height="118" fill="#e9dfc6" stroke="#a8231b" stroke-width="6"/>`+hall(450,306,56,{d:1})+hall(450,356,86,{t:2,d:1})+hall(450,385,46);
 g+=`<rect x="566" y="200" width="90" height="58" fill="#e2d8bf" stroke="#a8231b" stroke-width="2"/>`+pine(578,256,0.7)+pine(645,256,0.7)+hall(611,252,62,{t:1});
 g+=`<rect x="150" y="285" width="112" height="62" fill="#cdb98c" stroke="#7a5a3a" stroke-width="2" stroke-dasharray="3 2"/>`+tents(206,312,4,2)+flag(160,345)+flag(252,345,'#d9a83a');
 g+=boat(250,252,1,'s')+boat(305,258,1,'j')+boat(345,246,0.9,'s')+stalls(650,345,8,4)+crowd(650,372,26,90,6);
 g+=(tt?`<ellipse cx="700" cy="508" rx="78" ry="30" fill="#cfd5b5" stroke="#a8231b" stroke-width="3"/>`+round(700,508,58):`<ellipse cx="700" cy="500" rx="78" ry="30" fill="none" stroke="#7a6a4a" stroke-width="2" stroke-dasharray="7 5"/>`);
 g+=hall(580,508,58,{d:1,c:'s'})+flag(616,508,'#c0392b',44)+`<circle cx="556" cy="490" r="3.5" fill="#e74c3c"/><circle cx="604" cy="490" r="3.5" fill="#e74c3c"/>`;
 g+=tents(355,522,3,1)+steam(334,506)+crowd(355,537,22,80,8)+wallRect(65,183,835,575,12)+gate(450,590,92);
 return g}
function drawChangan(){let g=sk('#c8d6dc','#f1e2c0',220)+mts(205,95,'#a2ae9c',6,21)+`<rect y="212" width="900" height="388" fill="#d9c9a0"/>`+mts(232,75,'#8d9f86',3,4,640,900);
 g+=hall(770,228,36,{c:'g'})+hall(822,246,30,{c:'g'})+lake(795,268,36,9)+steam(782,264)+steam(806,264);
 g+=`<rect x="110" y="240" width="520" height="315" fill="#d3c196"/><path d="M370 245V552M115 398H625" stroke="#ece2c8" stroke-width="8"/>`+houses(125,258,615,545,14,{z:[[318,320,422,412],[158,288,272,368],[465,425,585,495],[360,240,380,560],[110,392,630,404]]})+wallRect(110,240,630,555,14);
 g+=tower(370,248,58)+stalls(215,322,8,7)+crowd(215,352,24,100,9)+tower(370,412,64,{c:'g'});
 g+=`<rect x="470" y="430" width="112" height="60" fill="#e2d8bf" stroke="#8a826f" stroke-width="2"/>`+hall(526,452,54,{c:'k'})+tablets(482,474,7,2)+gate(370,570,88);
 g+=`<rect x="640" y="468" width="110" height="54" fill="#e2d8bf" stroke="#a8231b" stroke-width="2"/>`+pine(652,515,0.7)+pine(738,515,0.7)+pagoda(695,506,7,66,{c:'s',b:'#c9ae82',bh:0.27,base:1});
 g+=lake(800,562,82,24)+willow(730,562,1)+willow(866,558,1)+boat(800,566,0.9,'p');
 return g}
function drawLuoyang(){let g=sk('#c6d4d8','#f0e2c4',190)+mts(185,55,'#a4b09a',7,7)+`<rect y="180" width="900" height="420" fill="#d8c99f"/>`;
 g+=`<rect x="130" y="205" width="520" height="172" fill="#d3c196"/>`+houses(145,222,635,368,23,{z:[[270,225,510,335],[520,215,632,272]]})+wallRect(130,205,650,377,12)+granary(575,264);
 g+=`<rect x="282" y="300" width="36" height="30" fill="#a8231b"/><rect x="462" y="300" width="36" height="30" fill="#a8231b"/>`+hall(300,300,40,{d:1})+hall(480,300,40,{d:1})+gate(390,320,110,{wc:'#a8231b',c:'y'});
 g+=`<rect x="700" y="292" width="150" height="70" fill="#e2c9a0" stroke="#a8231b" stroke-width="2"/>`+hall(758,352,62,{t:1})+pagoda(820,348,5,44,{c:'s',b:'#d2bd92'});
 g+=river('M0 408Q220 382 450 404T900 400',34)+river('M760 600Q745 520 735 420',20)+`<path d="M352 406Q390 380 428 406" stroke="#efe9dc" stroke-width="9" fill="none"/><path d="M352 406Q390 380 428 406" stroke="#b9b2a3" stroke-width="1.5" fill="none"/>`+boat(150,410,1,'s')+boat(560,406,1,'j');
 g+=flowers(170,448,170,72,31)+hall(255,480,38,{c:'g'})+cliff(560,458,720,598,false)+cliff(752,452,892,598,true);
 return g}
function drawJinling(){const wp=[[150,235],[430,222],[470,300],[600,330],[625,470],[560,560],[200,560],[130,420]],wd='M'+wp.map(p=>p.join(' ')).join('L')+'Z';
 let g=sk('#c4d6dc','#eee5cc',140)+mts(128,28,'#a9b7a4',8,5)+`<rect y="124" width="900" height="72" fill="#6f9fb0"/><path d="M0 150h900M0 172h900" stroke="#9fc7d2" stroke-dasharray="20 30"/>`+boat(120,160,1.1,'j')+boat(440,152,1,'s')+boat(620,168,1.2,'j')+`<rect y="192" width="900" height="408" fill="#d5c8a2"/>`;
 g+=`<path d="M196 204L228 170L265 160L304 196Z" fill="#9b8f78"/>`+hall(258,168,24,{c:'s'})+boat(318,186,0.9,'w')+boat(170,182,0.9,'w');
 g+=`<path d="M620 430Q700 212 782 196Q846 204 900 300V430Z" fill="#6f8a5e"/>`+pine(700,310,1)+pine(742,272,1)+pine(830,268,1)+pine(860,330,1)+armil(782,205,0.8);
 g+=`<path d="${wd}" fill="#d0bf95"/>`+houses(140,240,620,555,41,{poly:wp,z:[[150,420,300,500],[230,490,640,530],[420,240,520,300],[470,236,660,300],[330,520,430,570]]});
 g+=lake(560,268,92,34)+`<ellipse cx="545" cy="270" rx="18" ry="7" fill="#8fa86e"/><ellipse cx="590" cy="262" rx="12" ry="5" fill="#8fa86e"/>`+`<path d="M430 272Q470 222 510 272Z" fill="#8aa070"/>`+pagoda(470,254,5,34,{c:'y',b:'#e0c890'});
 g+=[0,1,2].map(r=>`<path d="M160 ${432+r*13}H262" stroke="#7a7a7a" stroke-width="7" stroke-dasharray="7 2"/>`).join('')+hall(246,492,50,{t:1});
 g+=river('M135 470Q260 520 380 502T622 520',22)+boat(250,506,1,'p')+boat(340,503,1,'p')+boat(480,513,1,'p');
 g+=wallPath(wd,12)+gate(380,572,100);
 return g}
function drawSuhang(){const cn2=(x,y)=>Math.abs(y-300)<9||Math.abs(y-420)<9||Math.abs(x-120)<10||Math.abs(x-260)<10;
 let g=sk('#cfe1dc','#f2e8cf',200)+mts(195,60,'#a7b9a6',7,13)+`<rect y="190" width="900" height="410" fill="#d6cfae"/>`+mts(272,90,'#7f9e7a',4,12,450,900);
 g+=`<rect x="20" y="230" width="380" height="315" fill="#ddd6bd"/>`+river('M30 300H390',10)+river('M30 420H390',10)+river('M120 232V545',10)+river('M260 232V545',10);
 g+=houses(30,248,390,540,51,{w:'#f4f1ea',r:'#3d4146',skip:cn2,z:[[125,330,250,470],[30,240,125,318],[230,300,360,362]]});
 g+=`<rect x="40" y="252" width="78" height="60" fill="#e8c86a" stroke="#a8231b" stroke-width="2"/>`+hall(72,302,46,{c:'s'})+pagoda(106,292,5,24,{c:'s',b:'#d8c8a0'});
 g+=hall(258,340,58,{c:'s'})+hall(322,346,50,{c:'s'})+['#c0392b','#3f68b5','#d9a83a','#8e44ad','#2e6e68'].map((c,i)=>`<rect x="${236+i*20}" y="352" width="10" height="16" fill="${c}"/>`).join('')+`<path d="M232 352H340" stroke="#5b4130" stroke-width="2"/>`;
 g+=garden(126,336,116,128,61)+hall(186,422,36,{c:'s'});
 g+=lake(680,420,186,88)+`<path d="M560 488Q640 420 722 340" stroke="#cdbf95" stroke-width="7"/>`+[0,1,2,3,4].map(i=>willow(578+i*32,478-i*28,0.8)).join('')+`<path d="M592 338Q622 318 652 338" stroke="#efe9dc" stroke-width="7" fill="none"/>`+boat(700,430,1,'p')+boat(770,400,0.8,'s');
 g+=houses(450,222,610,330,71,{w:'#f4f1ea',r:'#3d4146'});
 g+=`<path d="M758 510Q812 454 866 510Z" fill="#7f9e7a"/>`+pagoda(812,486,5,48,{c:'s',b:'#c79a5a'})+tree(800,250,1)+tree(870,240,1.1)+hall(822,270,56,{t:1})+hall(866,256,40);
 g+=river('M0 568Q220 548 450 560T900 566',26)+boat(120,568,1,'j')+boat(300,560,1.1,'j')+boat(520,562,1,'s')+boat(680,566,1,'j')+`<rect x="270" y="540" width="70" height="8" fill="#a07a4a"/>`+crowd(305,540,12,60,5);
 return g}
function drawGuangzhou(){let g=sk('#c6dbe0','#f3e4c4',230)+mts(225,40,'#a8b9a6',8,17)+`<rect y="220" width="900" height="190" fill="#d8c9a2"/>`;
 g+=`<path d="M30 340Q180 150 340 340Z" fill="#6f8f55"/>`+pine(110,300,1)+pine(280,300,1)+pagoda(200,238,5,62,{c:'g',b:'#a8231b',bh:0.24});
 g+=houses(330,244,880,396,81,{z:[[395,250,448,322],[522,255,565,322],[585,340,880,400]]})+pagoda(420,318,9,40,{c:'g',b:'#e0bf6a',bh:0.26})+minaret(543,320,62)+facades(590,872,400,91);
 g+=`<rect x="60" y="384" width="130" height="28" fill="#8d857a" stroke="#5f584e"/>`+flag(72,384)+flag(180,384,'#d9a83a')+tents(125,384,3,1);
 g+=`<rect y="406" width="900" height="140" fill="url(#gWater)"/><path d="M0 440h900M0 480h900M0 515h900" stroke="#bfe0e8" stroke-opacity=".6" stroke-dasharray="24 30"/>`;
 g+=boat(140,452,1.2,'w')+boat(205,476,1,'w')+boat(330,498,1,'j')+boat(452,460,1.2,'j')+boat(560,520,0.9,'s')+boat(395,525,0.8,'s')+ship(710,474,1.2)+ship(830,505,1);
 g+=`<rect y="545" width="900" height="55" fill="#d8c9a2"/>`+houses(20,562,880,596,99,{});
 return g}
const SCN_ORDER=['jingshi','jinling','suhang','jiangling','guangzhou'];
const SCN={
 jingshi:{n:'北京',d:'天子脚下，九门巍峨，紫禁城居中，胡同街巷纵横，钟鼓楼晨昏报时。',draw:drawJing,marks:[
  {id:'j_gate',n:'正阳门',x:450,y:470,d:'北京正南门，城楼巍峨，九门之首。',acts:[SA('巡查城防',1,{d:'北京城防+5，军备+2',run:()=>{const c=CAP();c.wall=cl(c.wall+5);s.arm=cl(s.arm+2);return '登正阳门城楼，查验九门防务。'}}),SA('检阅九门守军',1,{cost:3,d:'北京驻军+3千',run:()=>{CAP().garr+=3;return '九门提督率部受阅，北京驻军+3千。'}})]},
  {id:'j_market',n:'东市',x:650,y:335,d:'商贾云集，百货杂陈，市井消息最是灵通。',acts:[SA('微服逛市',1,{d:'体察物价民情，或有意外所得',run:()=>{const r=R();if(r<0.35){const g=s.ministers.filter(m=>m.trait==='贪婪');if(g.length){const m=one(g);m.known=true;return `市井传言${PT(m.post)}${m.name}家中金银堆积如山，贪墨之事坐实。`}}if(r<0.55){const m=meetTalent(10);return `于书肆结识寒士${m.name}，才识过人，已录入候补。`}const c=CAP();c.pros=cl(c.pros+3,5);return '市面繁华，物价平稳，北京繁荣+3。'}}),SA('平抑物价',1,{cost:5,d:'北京民心+6，各地民心小升',run:()=>{cm(CAPID(),6);s.mods.push({v:2,m:3});return '开官仓平粜，京城米价回落。'}})]},
  {id:'j_gzj',n:'国子监',x:611,y:210,d:'天下最高学府，监生济济，琅琅书声。',acts:[SA('视学讲经',1,{d:'学识+3，朝纲+2',run:()=>{lrn(3);s.court=cl(s.court+2);return '临雍讲学，监生跪听圣训。'}}),SA('访求贤才',1,{cd:6,d:'或可得才俊入候补名录',run:()=>{if(R()<0.6){const m=meetTalent(14);return `得监生${m.name}，才干${m.abil}，录入候补。`}return '监中暂无出众之才。'}})]},
  {id:'j_zhou',n:'天桥粥厂',x:355,y:497,d:'城南贫民聚居，冬日常有冻馁之人。',acts:[SA('设粥厂施粥',1,{d:'耗粮5万石：北京民心+8，威望+1',ok:()=>s.grain<5?'粮储不足':'',run:()=>{s.grain-=5;cm(CAPID(),8);s.pres=cl(s.pres+1);return '亲临粥厂，饥民叩谢天恩。'}})]},
  {id:'j_camp',n:'京营',x:206,y:290,d:'拱卫京师的禁旅大营。',acts:[SA('校阅京营',1,{cost:4,d:'军备+3，北京驻军+2千',run:()=>{s.arm=cl(s.arm+3);CAP().garr+=2;return '京营将士操演阵法，军容严整。'}})]},
  {id:'j_inn',n:'酒楼茶肆',x:580,y:464,d:'士子官吏常于此饮酒论政，最宜微服私访。',acts:[SA('微服私访',1,{d:'听百官风评，或遇佳人，亦有风险',run:()=>{const r=R();if(r<0.12){hp(-6);return '酒后遭泼皮冲撞，侍卫护驾，龙体受惊。'}if(r<0.32){const f=meetBeauty();if(f)return `偶遇${f.name}，容貌倾城，可纳入宫中。`}const ms=s.ministers.slice().sort(()=>R()-0.5).slice(0,2);ms.forEach(m=>m.known=true);return '席间听得议论：'+ms.map(m=>`${m.name}${m.loyal<40?'似有怨言':'颇得人望'}`).join('；')+'。'}})]},
  {id:'j_cao',n:'漕运码头',x:270,y:226,d:'积水潭畔，南来漕船在此卸粮入仓。',acts:[SA('视察漕运',1,{cd:3,d:'粮储+12万石，或查出漕官贪墨',run:()=>{s.grain+=12;if(R()<0.4){s.tr+=8;return '查出漕官克扣，追缴赃银八万两，粮储+12。'}return '漕船络绎，粮储+12万石。'}})]},
  {id:'j_palace',n:'紫禁城',x:450,y:300,d:'',link:()=>{s.ui.view='palace';s.ui.place='taihe'}},
  {id:'j_tt',n:'天坛',x:700,y:438,d:'',gh:()=>!built('tiantan'),link:()=>{s.ui.view='palace';s.ui.place='tiantan'}}]},
 changan:{n:'长安',d:'千年古都，城郭方正如棋盘，南望终南，东倚骊山。',draw:drawChangan,marks:[
  {id:'ca_bell',n:'钟楼',x:370,y:336,d:'城中心的钟楼，晨钟一响，百坊开门。',acts:[SA('登楼鸣钟',1,{d:'长安民心+6',run:()=>{cm('changan',6);return '晨钟响彻长安，百姓山呼万岁。'}})]},
  {id:'ca_west',n:'西市',x:215,y:300,d:'丝路起点，胡商云集，珍宝香料汇聚于此。',acts:[SA('巡视胡商互市',1,{d:'国库+6，长安繁荣+3，回鹘邦交+5',run:()=>{s.tr+=6;const c=C('changan');c.pros=cl(c.pros+3,5);const h=s.states.huihu;if(h&&!h.dead)h.att=cl(h.att+5);return '胡商献上葡萄美酒与西域良马。'}})]},
  {id:'ca_stele',n:'碑林',x:526,y:420,d:'历代名碑荟萃，书法之渊薮。',acts:[SA('观碑临帖',1,{d:'学识+4',run:()=>{lrn(4);return '临摹古碑，书艺精进，学识+4。'}})]},
  {id:'ca_pagoda',n:'大雁塔',x:695,y:340,d:'玄奘法师译经之所，新科进士于此题名。',acts:[SA('登塔题名',1,{d:'威望+2，学识+2，朝纲+1',run:()=>{s.pres=cl(s.pres+2);lrn(2);s.court=cl(s.court+1);return '登塔远眺，御笔题诗于塔壁。'}})]},
  {id:'ca_hq',n:'华清池',x:795,y:200,d:'骊山脚下的温泉行宫。',acts:[SA('温泉沐浴',1,{cost:2,d:'龙体+8，朝纲-1',run:()=>{hp(8);s.court=cl(s.court-1);return '温泉水滑，龙体+8。'}})]},
  {id:'ca_qj',n:'曲江池',x:800,y:530,d:'曲水流觞、杏园探花之地。',acts:[SA('曲江赐宴',1,{cost:6,cd:12,d:'宴请新科进士：朝纲+4，或得贤才',run:()=>{s.court=cl(s.court+4);if(R()<0.5){const m=meetTalent(10);return `曲江宴上，${m.name}诗才惊座，录入候补。`}return '曲水流觞，士林传为盛事。'}})]}]},
 luoyang:{n:'洛阳',d:'天下之中，洛水穿城，北枕邙山，南对龙门。',draw:drawLuoyang,marks:[
  {id:'ly_gate',n:'应天门',x:390,y:192,d:'宫城正门，双阙巍峨。',acts:[SA('检阅城防',1,{d:'洛阳驻军+2千，军备+1',run:()=>{C('luoyang').garr+=2;s.arm=cl(s.arm+1);return '登应天门检阅守军。'}})]},
  {id:'ly_bridge',n:'天津桥',x:390,y:386,d:'横跨洛水的名桥，"天津晓月"为洛阳八景之一。',acts:[SA('桥上观洛水',1,{d:'龙体+2，学识+1；或有奇遇',run:()=>{hp(2);lrn(1);if(R()<0.25){const f=meetBeauty();if(f)return `桥上偶遇${f.name}，翩若惊鸿，可纳入宫中。`}return '洛水汤汤，晓月当空。'}})]},
  {id:'ly_granary',n:'含嘉仓',x:575,y:232,d:'天下第一粮仓，窖藏数百。',acts:[SA('查验粮仓',1,{cd:6,d:'粮储+15万石，或查出仓官舞弊',run:()=>{s.grain+=15;if(R()<0.4){s.tr+=10;s.court=cl(s.court+1);return '查出仓官以糠充粮，追赃十万两。'}return '仓廪充实，粮储+15万石。'}})]},
  {id:'ly_baima',n:'白马寺',x:790,y:282,d:'释源祖庭，中土第一古刹。',acts:[SA('参禅问道',1,{d:'龙体+4',run:()=>{hp(4);return '与方丈参禅半日，心境澄明。'}})]},
  {id:'ly_peony',n:'牡丹园',x:255,y:440,d:'洛阳牡丹甲天下，春日满城花开。',acts:[SA('赏牡丹',1,{d:'龙体+3；或遇佳人',run:()=>{hp(3);if(R()<0.35){const f=meetBeauty();if(f)return `花间偶遇${f.name}，人比花娇，可纳入宫中。`}return '国色天香，姚黄魏紫竞相开放。'}})]},
  {id:'ly_longmen',n:'龙门石窟',x:822,y:448,d:'伊水两岸，佛龛万千，卢舍那大佛庄严慈悲。',acts:[SA('礼佛祈福',1,{cost:3,d:'四月内民心+3，威望+2',run:()=>{s.mods.push({v:3,m:4});s.pres=cl(s.pres+2);return '亲诣龙门礼佛，为万民祈福。'}})]}]},
 jinling:{n:'南京',d:'龙蟠虎踞，北临大江，东倚紫金山，秦淮河穿城而过。',draw:drawJinling,marks:[
  {id:'jl_qh',n:'秦淮河',x:520,y:506,d:'桨声灯影，画舫笙歌，六朝金粉之地。',acts:[SA('夜游秦淮',1,{cost:3,d:'龙体+4，朝纲-1；或遇才女',run:()=>{hp(4);s.court=cl(s.court-1);if(R()<0.4){const f=meetBeauty();if(f)return `画舫中${f.name}抚琴一曲，才貌双全，可纳入宫中。`}return '桨声灯影，秦淮夜色迷人。'}})]},
  {id:'jl_gy',n:'江南贡院',x:212,y:420,d:'号舍万间，江南士子皆于此应试。',acts:[SA('视察贡院',1,{cd:6,d:'得江南才子二人入候补',run:()=>{const a=meetTalent(8),b=meetTalent(8);return `擢江南才子${a.name}、${b.name}入候补。`}})]},
  {id:'jl_xw',n:'玄武湖',x:580,y:232,d:'城北大湖，湖中五洲，烟波浩渺。',acts:[SA('泛舟玄武湖',1,{d:'龙体+4',run:()=>{hp(4);return '泛舟湖上，龙体+4。'}})]},
  {id:'jl_jm',n:'鸡鸣寺',x:470,y:184,d:'南朝四百八十寺之首。',acts:[SA('登寺祈福',1,{d:'南京民心+5',run:()=>{cm('jinling',5);return '晨钟暮鼓，为江南祈福。'}})]},
  {id:'jl_zj',n:'紫金山',x:782,y:162,d:'钟山龙蟠，山顶观象台可窥天文。',acts:[SA('登山观象',1,{d:'学识+2，龙体+2，各地灾情缩短一月',run:()=>{lrn(2);hp(2);han().forEach(c=>{if(c.dis)c.dis.m=Math.max(1,c.dis.m-1)});return '登紫金山观星，预作防灾。'}})]},
  {id:'jl_jb',n:'聚宝门',x:380,y:458,d:'金陵正南门，瓮城三重，固若金汤。',acts:[SA('巡查城防',1,{d:'南京城防+5，驻军+2千',run:()=>{const c=C('jinling');c.wall=cl(c.wall+5);c.garr+=2;return '巡视聚宝门瓮城。'}})]},
  {id:'jl_yz',n:'燕子矶',x:258,y:140,d:'长江第一矶，水师驻泊于此。',acts:[SA('检阅长江水师',1,{cost:5,d:'军备+3，南京驻军+3千',run:()=>{s.arm=cl(s.arm+3);C('jinling').garr+=3;return '战船列阵大江，旌旗蔽空。'}})]}]},
 suhang:{n:'苏杭',d:'上有天堂，下有苏杭。左为姑苏水巷园林，右为西湖山色，运河贯通南北。',draw:drawSuhang,marks:[
  {id:'sh_lake',n:'西湖',x:690,y:432,d:'苏堤春晓，断桥残雪，淡妆浓抹总相宜。',acts:[SA('泛舟西湖',1,{d:'龙体+6',run:()=>{hp(6);return '泛舟西湖，烟雨空蒙，龙体+6。'}})]},
  {id:'sh_lf',n:'雷峰塔',x:812,y:390,d:'雷峰夕照，西湖十景之一。',acts:[SA('登塔远眺',1,{d:'龙体+2，威望+1',run:()=>{hp(2);s.pres=cl(s.pres+1);return '夕照满湖，御笔题诗。'}})]},
  {id:'sh_ly',n:'灵隐寺',x:845,y:212,d:'飞来峰下的千年古刹，香火鼎盛。',acts:[SA('进香礼佛',1,{cost:2,d:'苏杭民心+5，三月内各地民心+2',run:()=>{cm('suhang',5);s.mods.push({v:2,m:3});return '灵隐进香，为天下祈福。'}})]},
  {id:'sh_zz',n:'拙政园',x:184,y:330,d:'江南园林之冠，移步换景。',acts:[SA('游园',1,{d:'龙体+3，学识+2',run:()=>{hp(3);lrn(2);return '园中亭台楼阁，令人流连。'}})]},
  {id:'sh_zj',n:'织造局',x:290,y:296,d:'专供御用丝绸锦缎，机杼声昼夜不绝。',acts:[SA('视察织造',1,{d:'国库+10，苏杭民心-3',run:()=>{s.tr+=10;cm('suhang',-3);return '督促织造，岁贡丝绸折银十万两。'}}),SA('减免织造贡',1,{cd:12,d:'苏杭民心+8，国库-5',run:()=>{s.tr-=5;cm('suhang',8);return '减免织造贡额，机户感恩。'}})]},
  {id:'sh_hs',n:'寒山寺',x:78,y:246,d:'"姑苏城外寒山寺，夜半钟声到客船"。',acts:[SA('夜泊听钟',1,{d:'龙体+3；或遇诗人',run:()=>{hp(3);if(R()<0.3){const m=meetTalent(8);return `寺中偶遇诗人${m.name}，录入候补。`}return '夜半钟声，令人心静。'}})]},
  {id:'sh_yh',n:'运河码头',x:305,y:530,d:'大运河南端，漕船、商船首尾相接。',acts:[SA('视察漕运',1,{cd:3,d:'粮储+10万石，苏杭繁荣+2',run:()=>{s.grain+=10;const c=C('suhang');c.pros=cl(c.pros+2,5);return '漕船千艘北上，粮储+10。'}})]}]},
 guangzhou:{n:'广州',d:'岭南都会，珠江之滨，番舶云集，十三行商馆林立。',draw:drawGuangzhou,marks:[
  {id:'gz_zh',n:'镇海楼',x:200,y:130,d:'越秀山上五层楼，雄镇海疆。',acts:[SA('登楼观海',1,{d:'龙体+3，威望+1',run:()=>{hp(3);s.pres=cl(s.pres+1);return '登楼远眺，珠江入海。'}})]},
  {id:'gz_lr',n:'六榕寺',x:420,y:200,d:'寺中花塔九级，玲珑华美。',acts:[SA('礼佛',1,{d:'广州民心+4',run:()=>{cm('guangzhou',4);return '礼佛花塔下。'}})]},
  {id:'gz_gt',n:'光塔',x:543,y:244,d:'番人礼拜之所，塔身光洁如银。',acts:[SA('抚慰番民',1,{d:'广州民心+6，繁荣+2',run:()=>{cm('guangzhou',6);const c=C('guangzhou');c.pros=cl(c.pros+2,5);return '抚慰侨居番民，华夷相安。'}})]},
  {id:'gz_13',n:'十三行',x:650,y:345,d:'官许洋行，天下海贸尽出于此。',acts:[SA('视察海关',1,{cd:3,d:'国库+12',run:()=>{s.tr+=12;return '查验关税，入银十二万两。'}}),SA('开海通商',2,{cd:24,d:'广州繁荣+10，国库+5，海禁派不满朝纲-2',run:()=>{const c=C('guangzhou');c.pros=cl(c.pros+10,5);s.tr+=5;s.court=cl(s.court-2);return '诏开海禁，番舶云集。'}})]},
  {id:'gz_fb',n:'番舶码头',x:790,y:420,d:'万里而来的番舶在此卸货。',acts:[SA('接见番商',1,{d:'国库+6，或得奇珍',run:()=>{s.tr+=6;if(R()<0.3){s.pres=cl(s.pres+3);return '番商进献自鸣钟、千里镜，威望+3。'}return '番商叩见天子，献上香料宝石。'}})]},
  {id:'gz_ss',n:'水师营',x:126,y:380,d:'广东水师，巡弋南海，防备海寇。',acts:[SA('检阅水师',1,{cost:5,d:'广州驻军+4千，军备+2',run:()=>{C('guangzhou').garr+=4;s.arm=cl(s.arm+2);return '战船列阵珠江口。'}})]}]}};
function sceneGate(id){const c=C(id);if(c.o!=='han')return '城池已非我有';if(c.rev)return '城中民变未平';if(id===CAPID())return s.tour?`圣驾正巡幸${C(s.tour).n}`:'';return s.tour===id?'':'需先启程巡幸此城'}
function sceneArt(id){const sc=SCN[id];let g=`<svg viewBox="0 0 900 600" class="art" role="img" aria-label="${sc.n}全景">${DEFS}${sc.draw()}`;g+=sc.marks.map(m=>spot(m.id,m.x,m.y,m.n,s.ui.mark===m.id,'mark',m.gh&&m.gh())).join('');
 if(C(id).o!=='han')g+=`<rect width="900" height="600" fill="#000" opacity=".45"/><text x="450" y="300" text-anchor="middle" font-size="44" fill="#fff" class="brush">此城已陷敌手</text>`;return g+'</svg>'}
function tourView(){const id=s.ui.scene||CAPID(),sc=sceneOf(id),c=C(id),fo=!!sc.foreign;
 const chip=k=>`<button class="sb${k===id?' on':''}" data-k="scene" data-v="${k}">${sceneOf(k).n}${s.tour===k?' · 驻跸':''}${SCN[k]&&SCN[k].foreign&&C(k).o!=='han'?`（${(s.states[C(k).o]||{}).n||''}）`:''}</button>`;
 const others=han().filter(q=>!SCN_ORDER.includes(q.id)&&!FORDER.includes(q.id));
 const banner=c.o!=='han'?`<p class="why" style="margin:0 0 8px;font-size:15px">${fo?`${(s.states[c.o]||{}).n||''}${EUC[id]?'据点':'都城'} · 仅可远观，攻取后方可巡幸`:'此城非我所有，仅可远观'}</p>`:'';
 const art=HAS3?'<div id="slot3d" class="slot3d"></div>':(sc.draw?sceneArt(id):`<p class="empty">${LOAD3==='loading'?'三维引擎加载中，请稍候……':'三维引擎加载失败或此设备不支持三维显示。'}</p>`);
 return `<div class="paper"><h2 class="t">巡视 · ${sc.n}</h2><p class="sub">${sc.d} 城外产业区与田畴随营造实时呈现。</p><div class="chips">${SCN_ORDER.map(chip).join('')}<select data-k="scenesel" aria-label="其他城池" style="min-height:40px;padding:0 8px"><option value="">其他城池…</option>${others.map(q=>`<option value="${q.id}"${q.id===id?' selected':''}>${q.n}</option>`).join('')}</select></div><p class="sub" style="margin:4px 0 6px">外邦都城</p><div class="chips">${FORDER.filter(k=>!EUC[k]).map(chip).join('')}</div><p class="sub" style="margin:4px 0 6px">西洋列强据点</p><div class="chips">${FORDER.filter(k=>EUC[k]).map(chip).join('')}</div>${banner}${art}<p class="sub" style="margin-top:8px">${id===CAPID()?`${C(id).n}为京师，随时可巡视（巡幸外地当月除外）。`:'外地需先启程巡幸，驻跸当月可游览各处，月末回銮。'}点选深绿牌匾查看产业、下旨扩建。</p></div>`}
function actRow(a,k,v,why){const d=typeof a.d==='function'?a.d():a.d,cost=costOf(a);return `<div class="act"><div class="row"><span class="an">${a.n}</span><span><span class="tag">${a.ap}行动</span>${cost?`<span class="tag gold">${cost}万两</span>`:''}${a.cd>2?`<span class="tag">间隔${a.cd}月</span>`:''}</span></div><p>${d}</p><div class="row"><button class="do" data-k="${k}" data-v="${v}" ${why?'disabled':''}>驾临</button></div>${why?`<span class="why">${why}</span>`:''}</div>`}
function tourSide(){const id=s.ui.scene||CAPID(),sc=sceneOf(id),m=sc.marks.find(q=>q.id===s.ui.mark&&!q.link);let h='';const cc=C(id);
 if(s.ui.mark&&s.ui.mark.startsWith('b_ts')&&cc.tese){const t=cc.tese.find(t=>'b_ts'+t.id===s.ui.mark);if(t)h+=`<div class="paper"><h3 class="t">${t.n}</h3><p class="sub">${cc.n}${TSD[t.loc||'n']} · ${TSA[t.a][0]} · ${t.by}设计 · 高${Math.round(t.h*1.6)}米 · 耗资${t.pr}万两</p><p class="meta">${TSA[t.a][3]}。${t.ok?'已落成。':'营造中。'}</p></div>`}
 if(s.ui.mark&&s.ui.mark.startsWith('b_')&&!s.ui.mark.startsWith('b_ts')&&cc.o==='han'){const k=s.ui.mark.slice(2);if(BT[k])h+=`<div class="paper"><h3 class="t">${cc.n} · ${BT[k].n}</h3><p class="sub">${BT[k].d}</p>${bTile(cc,k)}</div>`}
 if(id!==CAPID()){const c=C(id),here=s.tour===id,why=here?'':s.ap<2?'行动力不足':s.tr<12?'国库不足':s.tour?`本月已巡幸${C(s.tour).n}`:c.o!=='han'?'城池已非我有':c.rev?'城中民变未平':'';
  h+=`<div class="paper"><h3 class="t brush">${here?'圣驾驻跸':'御驾巡幸'}${sc.n}</h3><p class="sub">${here?'本月可游览城中各处名胜，月末回銮。':'启程巡幸：耗2行动、12万两，龙体-2；当地民心+8，威望+2。驻跸当月可游览各处名胜。'}</p>${here?'':`<button class="do" data-k="tourgo" data-v="${id}" ${why?'disabled':''}>启程巡幸</button>${why?`<span class="why"> ${why}</span>`:''}`}</div>`}
 const gate=sceneGate(id);
 if(m)h+=`<div class="paper"><h3 class="t brush">${m.n}</h3><p class="sub">${m.d}</p>${m.acts.map((a,i)=>actRow(a,'sact',`${m.id}|${i}`,gate||avail(a,'sc_'+m.id+i,null))).join('')}</div>`;
 if(cc.o==='han')h+=`<div class="paper"><h3 class="t">${cc.n}营造</h3>${cityBuildings(cc,true)}</div>`;
 return h+`<div class="paper"><h3 class="t brush">${sc.n}名胜</h3><div class="chips" style="margin:0">${sc.marks.map(q=>`<button class="sb${q.id===s.ui.mark?' on':''}" data-k="mark" data-v="${q.id}">${q.n}</button>`).join('')}</div></div>`}

