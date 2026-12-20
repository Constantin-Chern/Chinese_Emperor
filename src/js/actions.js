/* ---------- 行动 ---------- */
const A=(n,ap,o={})=>({n,ap,...o});
const ACTS={
 neige:[
  A('大赦天下',2,{cd:12,d:'半年内各地民心+8，朝纲-3',run:()=>{s.mods.push({v:8,m:6});s.court=cl(s.court-3);return '诏告天下，大赦罪囚，万民称颂。'}}),
  A('劝课农桑',2,{cost:20,cd:12,d:'各地粮产永久提升（视首辅才干）',run:()=>{const k=1+0.05*mult('shoufu');han().forEach(c=>c.farm=fx(c.farm*k));return `颁《劝农诏》，各地粮产提升${Math.round((k-1)*100)}%。`}}),
  A('推行新政',3,{cd:24,d:'变法图强：各地繁荣上升，朝纲与群臣忠诚下降；成败视首辅',run:()=>{const ok=R()<0.45+0.25*mult('shoufu');han().forEach(c=>c.pros=cl(c.pros+(ok?6:2),5));s.court=cl(s.court-(ok?6:12));s.ministers.forEach(m=>m.loyal=cl(m.loyal-5));return ok?'新政推行顺利，百业兴旺。':'新政遭守旧派抵制，收效甚微，朝堂纷争不断。'}}),
  A('崇俭禁奢',1,{cd:12,d:'一年内宫廷开支减半，民心小升，后宫宠爱下降',run:()=>{s.thrift=12;s.mods.push({v:3,m:6});s.consorts.forEach(f=>f.favor=cl(f.favor-5));return '下诏崇尚节俭，宫中裁撤冗费。'}}),
  A('加征饷银',1,{cd:6,d:'立得大量银两，半年内民心-10',run:()=>{const g=Math.round(han().reduce((a,c)=>a+c.pop,0)*0.1);s.tr+=g;s.mods.push({v:-10,m:6});return `加派饷银，得银${g}万两，民间怨声载道。`}}),
  A('下求直言诏',1,{cd:12,d:'朝纲+5，刚直之臣更加忠诚',run:()=>{s.court=cl(s.court+5);s.ministers.forEach(m=>{if(m.trait==='刚直')m.loyal=cl(m.loyal+8)});return '广开言路，直言之士纷纷上书。'}}),
  A('廷议国是',2,{d:'朝纲提升（视首辅才干）',run:()=>{const v=Math.round(4*mult('shoufu'))+1;s.court=cl(s.court+v);return `廷议国是，诸事厘清，朝纲+${v}。`}})],
 libu:[
  A('京察考课',2,{cd:6,d:'考核百官，查明品性与忠诚，朝纲提升',run:()=>{s.ministers.forEach(m=>m.known=true);const v=Math.round(3*mult('li'))+1;s.court=cl(s.court+v);const g=s.ministers.filter(m=>m.trait==='贪婪');return `京察已毕，朝纲+${v}。`+(g.length?`查得${g.map(m=>m.name).join('、')}有贪墨之嫌。`:'百官尚称廉洁。')}}),
  A('铨选官员',0,{d:'前往群臣名录，任免官员',run:()=>{s.ui.view='officials';return null}})],
 hubu:[
  A('调整税率',1,{pick:'tax',d:()=>`当前：${TAX[s.tax].n}。轻税得民心而岁入少，重税反之`,run:x=>{s.tax=+x;return `改行${TAX[s.tax].n}之制。`}}),
  A('全国赈济',2,{d:'每处灾区耗粮十二万石，平息灾情',ok:()=>han().some(c=>c.dis)?'':'各地暂无灾情',run:()=>{const cs=han().filter(c=>c.dis),need=cs.length*12;if(s.grain<need)return{err:`粮储不足（需${need}万石）`};s.grain-=need;cs.forEach(c=>{c.dis=null;c.mood=cl(c.mood+6)});return `发粮${need}万石赈济${cs.map(c=>c.n).join('、')}。`}}),
  A('清丈田亩',2,{cd:24,d:'清查隐田：粮产+8%，国库+15，得罪豪强朝纲-4',run:()=>{han().forEach(c=>c.farm=fx(c.farm*1.08));s.tr+=15;s.court=cl(s.court-4);return '丈量天下田亩，清出隐田无数。'}}),
  A('采买粮米',1,{cost:20,d:'以银二十万两购粮',run:()=>{const g=Math.round(22+6*mult('hu'));s.grain+=g;return `购入粮米${g}万石。`}}),
  A('出粜仓粮',1,{d:'售出粮储三十万石换取银两',ok:()=>s.grain<60?'粮储过少':'',run:()=>{s.grain-=30;const g=Math.round(16+6*mult('hu'));s.tr+=g;return `出粜仓粮，得银${g}万两。`}})],
 libu2:[
  A('开科取士',2,{ok:()=>hasT('feikeju')?'科举已废，人才改由各地大学推举':'',cost:5,cd:12,d:'新科进士入候补名录，可任为官员',run:()=>{const n=3+Math.floor(pEff('wenyuan'))+(hasI('hanlin')?2:0),q=han().reduce((a,c)=>a+bl(c,'shuyuan'),0)*3+Math.round((mult('li2')-1)*10);for(let i=0;i<n;i++)s.pool.push(newMin(s,null,q));s.pool=s.pool.slice(-10);return `开科取士，新科进士${n}人候补。`}}),
  A('遣使通好',1,{cost:8,pick:'stForeign',d:'改善与邻邦关系',run:x=>{const st=s.states[x],v=Math.round(12*mult('li2'))+3;st.att=cl(st.att+v);return `遣使赴${st.n}，邦交+${v}。`}}),
  A('和亲',2,{cost:10,cd:12,pick:'stForeign',d:'迎娶邻邦公主为妃，即刻罢兵修好',ok:()=>s.consorts.length>=hcap()?'后宫已满':'',run:x=>{const st=s.states[x],f=newCon(s,'妃','外藩');f.origin=st.n;s.consorts.push(f);st.rel='peace';st.att=cl(st.att+30);return `${st.n}公主${f.name}入宫，册为妃，两国修好。`}})],
 bingbu:[
  A('操练兵马',1,{cost:6,d:'军备提升（视兵部尚书）',run:()=>{const v=Math.round(4*mult('bing'))+1;s.arm=cl(s.arm+v);return `各营操练，军备+${v}。`}}),
  A('犒赏三军',1,{cost:10,d:'军备+2，威望+1',run:()=>{s.arm=cl(s.arm+2);s.pres=cl(s.pres+1);return '颁赏边军，将士欢呼。'}}),
  A('全国征兵',2,{cost:15,d:'各城驻军+2千，民心-3',run:()=>{han().forEach(c=>{c.garr+=2;c.mood=cl(c.mood-3)});return `诏令各地募兵，新增${fT(han().length*2)}人。`}}),
  A('宣战',1,{pick:'stPeace',d:'与邻邦开战（邦交尚好时宣战有损朝纲）',run:x=>{const st=s.states[x];st.rel='war';if(st.att>=40)s.court=cl(s.court-4);s.pres=cl(s.pres+2);st.att=cl(st.att-30);return `下诏讨伐${st.n}！请于舆图择敌城进兵。`}}),
  A('遣使议和',1,{pick:'stWar',d:'议和成否，视战局与威望而定',run:x=>{const st=s.states[x],p=0.25+(st.lost||0)*0.2+(s.pres-50)/200;if(R()<p){st.rel='peace';st.att=40;return `${st.n}允和，两国罢兵。`}return `${st.n}拒绝议和。`}}),
  A('纳币求和',1,{cost:40,pick:'stWar',d:'以岁币换取和平，威望-8',run:x=>{const st=s.states[x];st.rel='peace';st.att=45;s.pres=cl(s.pres-8);return `纳岁币四十万两，与${st.n}罢兵。`}})],
 xingbu:[
  A('肃贪查案',2,{cd:3,d:'查处贪官，追缴赃银，或可揪出贪墨大员',run:()=>{const g=s.ministers.filter(m=>m.trait==='贪婪'),v=rnd(5,15);s.tr+=v;s.court=cl(s.court+2);if(g.length&&R()<0.4+0.3*mult('xing')){const m=one(g);m.known=true;return `追缴赃银${v}万两。更查实${PT(m.post)}${m.name}贪墨巨万，可于群臣处抄家问罪。`}return `查办州县贪吏，追缴赃银${v}万两。`}}),
  A('平反冤狱',1,{cd:6,d:'半年内民心+4',run:()=>{s.mods.push({v:4,m:6});return '复审积案，平反冤狱数百起。'}})],
 gongbu:[
  A('营建宫室',0,{pick:'proj',d:'新建或扩建宫殿，各殿最高3级，扩建在宫苑巡视中可见；亦可在「宫苑」营缮表直接下旨',run:x=>{const w=pWhy(x);if(w)return{err:w};orderPal(x);s.pres=cl(s.pres+0);return `工部领旨，${PLACES[x].n}工程开工。`}}),
  A('治理河道',3,{cost:30,cd:24,d:'沿河诸城粮产+10%，三年内水患大减',run:()=>{han().filter(c=>c.river).forEach(c=>c.farm=fx(c.farm*1.1));s.riverSafe=36;return '征发河工，疏浚河道，加固堤防。'}}),
  A('修筑驰道',2,{cost:25,cd:24,d:'各地繁荣+4',run:()=>{han().forEach(c=>c.pros=cl(c.pros+4,5));return '驰道贯通南北，商旅往来便利。'}})],
 jinyi:[
  A('刺探敌情',1,{pick:'stAlive',d:'半年内可知该国各城兵力',run:x=>{s.intel[x]=6;return `锦衣卫密探潜入${s.states[x].n}，敌情尽在掌握。`}}),
  A('监察百官',1,{cd:3,d:'查明百官品性与忠诚',run:()=>{s.ministers.forEach(m=>m.known=true);const low=s.ministers.filter(m=>m.loyal<35);return '缇骑四出，百官动向尽录于册。'+(low.length?`${low.map(m=>m.name).join('、')}似有异心。`:'')}})],
 taihe:[
  A('大朝会',2,{d:'朝纲+6，群臣忠诚+3',run:()=>{s.court=cl(s.court+6);s.ministers.forEach(m=>m.loyal=cl(m.loyal+3));return '御门听政，百官朝贺，朝纲+6。'}}),
  A('禅位于太子',0,{d:'传位太子，自为太上皇，以新君继续游戏',ok:()=>{const h=heirKid();return !h?'未立太子':kAge(h)<16?'太子尚幼（需年满十六）':''},run:()=>{const L=[];succeed('禅位',L);s.report={lines:L,ev:null,askEra:true};return null}})],
 yangxin:[
  A('批阅奏折',1,{d:'朝纲+2，龙体-1',run:()=>{s.court=cl(s.court+2);s.emp.health=cl(s.emp.health-1);return '挑灯夜阅奏章，朱批如流。'}}),
  A('闭门静养',1,{d:'龙体+3',run:()=>{s.emp.health=cl(s.emp.health+3);return '静坐调息，龙体+3。'}})],
 yushu:[
  A('读书',1,{d:()=>`学识+${(built('wenyuan')?6:3)+Math.floor(pEff('yushu'))-1+(hasT('lixue')?1:0)}，学识可提高教导皇嗣之效`,run:()=>{const v=(built('wenyuan')?6:3)+Math.floor(pEff('yushu'))-1+(hasT('lixue')?1:0);s.emp.learn=cl(s.emp.learn+v);return `研读经史，学识+${v}。`}}),
  A('教导皇嗣',1,{pick:'kid',d:'皇子女才学提升（学识越高越有效）',run:x=>{const k=K(x),v=5+Math.round(s.emp.learn/25);k.talent=cl(k.talent+v);return `亲授${k.name}经史，才学+${v}。`}})],
 houg:[
  A('前往后宫',0,{d:'查看妃嫔，临幸、赏赐、晋封',run:()=>{s.ui.view='harem';return null}}),
  A('后宫宴饮',1,{cost:2,d:'诸妃宠爱+4',run:()=>{s.consorts.forEach(f=>{if(!f.cold)f.favor=cl(f.favor+4)});return '设宴后宫，丝竹悦耳。'}})],
 yuhua:[A('游园赏景',1,{d:'龙体+3',run:()=>{s.emp.health=cl(s.emp.health+3);return '漫步园中，心旷神怡，龙体+3。'}})],
 taiyi:[A('请脉调理',2,{cost:3,d:'龙体+8',run:()=>{s.emp.health=cl(s.emp.health+8);return '御医请脉，进汤药调理，龙体+8。'}})],
 taimiao:[
  A('祭告祖宗',2,{cost:4,cd:6,d:'威望+4，朝纲+2',run:()=>{s.pres=cl(s.pres+4);s.court=cl(s.court+2);return '亲诣太庙，祭告列祖列宗。'}}),
  A('册立太子',1,{pick:'son',d:'立储以定国本；舍长立幼恐生议论',run:x=>{const k=K(x),eld=sons()[0];s.heir=k.id;s.court=cl(s.court+(k===eld?6:1));return `告祭太庙，册立${k.name}为皇太子。`+(k!==eld?'舍长立幼，朝中颇有议论。':'')}})],
 yanwu:[
  A('骑射习武',1,{d:'武艺+3（武艺加成征战），偶有伤损',run:()=>{if(R()<0.06){s.emp.health=cl(s.emp.health-8);return '纵马时不慎坠马，龙体受伤。'}s.emp.mart=cl(s.emp.mart+3);s.emp.health=cl(s.emp.health+1);return '弯弓射柳，三矢皆中，武艺+3。'}}),
  A('检阅禁军',1,{d:'军备+2，威望+1',run:()=>{s.arm=cl(s.arm+2);s.pres=cl(s.pres+1);return '亲阅禁军，旌旗蔽日。'}})],
 neiwu:[
  A('采选秀女',2,{cost:8,cd:6,d:'自天下良家女子中挑选妃嫔',ok:()=>s.consorts.length>=hcap()?'后宫已满':'',run:()=>{s.xiu=[0,1,2].map(()=>newCon(s,null,null));return '内务府采选秀女，候陛下钦点。'}}),
  A('查核宫中用度',1,{cd:12,d:'追回宫中靡费',run:()=>{const v=rnd(4,10);s.tr+=v;return `查核内库，追回${v}万两。`}})],
 tiantan:[A('祭天大典',2,{cost:6,cd:12,d:'威望+8，半年内民心+4',run:()=>{s.pres=cl(s.pres+8);s.mods.push({v:4,m:6});return '冬至圜丘祭天，天子受命于天。'}})],
 yuanming:[A('园居颐养',2,{d:'龙体+10，朝纲-3',run:()=>{s.emp.health=cl(s.emp.health+10);s.court=cl(s.court-3);return '移驾园居，泛舟福海，龙体+10。'}})],
 wenyuan:[A('编纂典籍',2,{cost:15,cd:24,d:'威望+6，学识+5',run:()=>{s.pres=cl(s.pres+6);s.emp.learn=cl(s.emp.learn+5);return '诏开书局，编纂大典。'}})],
 guanxing:[A('观测天象',1,{cd:3,d:'各地现有灾情缩短一月',run:()=>{han().forEach(c=>{if(c.dis)c.dis.m=Math.max(1,c.dis.m-1)});return '钦天监夜观星象，预作防备。'}})],
 chuxiu:[A('巡视新宫',0,{d:'前往后宫',run:()=>{s.ui.view='harem';return null}})]};
const PICKS={
 tax:()=>TAX.map((t,i)=>({v:i,t:t.n})),
 stForeign:()=>alive().filter(([,v])=>!v.reb).map(([id,v])=>({v:id,t:`${v.n}（${v.rel==='war'?'交战':'邦交'+Math.round(v.att)}）`})),
 stAlive:()=>alive().map(([id,v])=>({v:id,t:`${v.n}（${v.rel==='war'?'交战':'邦交'+Math.round(v.att)}）`})),
 stPeace:()=>alive().filter(([,v])=>v.rel==='peace').map(([id,v])=>({v:id,t:`${v.n}（邦交${Math.round(v.att)}）`})),
 stWar:()=>alive().filter(([,v])=>v.rel==='war').map(([id,v])=>({v:id,t:v.n})),
 proj:()=>Object.keys(PX).filter(id=>pl(id)<PMAX&&!s.proj.some(q=>q.pal&&q.id===id)).map(id=>{const L=pl(id)+1;return{v:id,t:`${PLACES[id].n}${L>1?`扩建至${L}级`:'新建'}（${pCost(id,L)}万两）`}}),
 kid:()=>s.kids.filter(k=>k.alive&&!k.reb&&kAge(k)<20).map(k=>({v:k.id,t:`${k.male?'皇子':'公主'}${k.name}（${kAge(k)}岁）`})),
 son:()=>sons().filter(k=>k.id!==s.heir).map(k=>({v:k.id,t:`${k.name}（${kAge(k)}岁）`}))};
const costOf=a=>typeof a.cost==='function'?a.cost():(a.cost||0);
function avail(a,key,opts){if(s.ap<a.ap)return '行动力不足';const c=costOf(a);if(c&&s.tr<c)return '国库不足';const cd=(s.cd[key]||0)-s.t;if(cd>0)return `${cd}月后方可再行`;const o=a.ok&&a.ok();if(o)return o;if(opts&&!opts.length)return '无可选之项';return ''}
function runAct(a,key,x){const r0=avail(a,key,a.pick?PICKS[a.pick]():null);if(r0){toast(r0);return}
 if(a.pick&&(x==null||x==='')){toast('请先选择');return}
 const c=costOf(a);s.ap-=a.ap;s.tr-=c;const r=a.run(x);
 if(r&&r.err){s.ap+=a.ap;s.tr+=c;toast(r.err);return}
 if(a.cd)s.cd[key]=s.t+a.cd;if(r){log(r);toast(r)}}

