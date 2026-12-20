const EV={
 flee:{w:()=>null,m:x=>{const ok=han().filter(c=>!c.rev).sort((a,b)=>b.pop-a.pop);const f=C(x.f);return{t:`${f?f.n:'京师'}陷落，銮驾蒙尘`,f:'兵部',d:`敌军攻破${f?f.n:'京师'}，宫阙沦陷，宗庙不守。圣驾须即刻出奔，择一城为新都。紫禁城从此沦于敌手，宫中诸般职事俱废；逃亡途中皇室、宫眷与六部尚书恐有不测。`,c:ok.map(c=>[`移跸${c.n}（人口${fx(c.pop)}万，驻军${fT(c.garr)}${c.mood<35?'，民心不稳':''}）`,()=>relocate(c.id)])}}},
 huandu:{w:()=>null,m:()=>({t:'光复北京',f:'礼部',d:`王师收复北京，紫禁城重归朝廷，然宫阙久经兵燹，殿宇残破。群臣请还都北京。`,c:[
  ['还都北京，修葺宫阙（四十万两）',()=>{const o=CAP();if(o)o.cap=0;C('jingshi').cap=1;s.capital='jingshi';s.tr-=40;s.pcond=s.pcond||{};for(const id in PX)if(pl(id))s.pcond[id]=Math.min(pcond(id),35);s.pres=cl(s.pres+10);s.court=cl(s.court+5);return '銮驾还都，告祭太庙，宫苑重开；诸殿残破，需逐一修缮。'}],
  [`暂留${CAP().n}，从长计议`,()=>'群臣以为北京近边，暂缓还都。']]})},
 illness:{w:()=>{const a=s.emp.age;return a>=50&&R()<0.03+(a-50)*0.006?{}:null},m:()=>{const p=cureP(),nm=one(s.emp.age>=65?['中风','心疾骤发','肺疾沉疴','肾衰']:['疽疾','痢疾','肝疾','心悸之症']);return{t:`圣躬突发${nm}`,f:modernEra()?'卫生署':'太医院',d:`陛下${s.emp.age}岁，突发${nm}，卧床不起。${modernEra()?'医师':'太医'}会诊，言救治之望约${Math.round(p*100)}%。`,c:[
  [modernEra()?'延请名医，全力手术救治':'太医院全力会诊',()=>{s.tr-=5;if(R()<p){s.emp.health=Math.max(0,s.emp.health-6);return '转危为安，然元气已伤。'}s.emp.health=Math.max(0,s.emp.health-28);return s.emp.health<=0?'回天乏术。':'病势沉重，龙体大损。'}],
  ['遍求偏方，祈禳天地',()=>{if(R()<p*0.6){s.emp.health=Math.max(0,s.emp.health-10);return '侥幸痊愈。'}s.emp.health=Math.max(0,s.emp.health-32);return '病情恶化。'}],
  ['静卧调养，暂罢朝政',()=>{s.ap=Math.max(0,s.ap-4);s.court=cl(s.court-3);if(R()<p*0.85){s.emp.health=Math.max(0,s.emp.health-8);return '数月静养，渐有起色。'}s.emp.health=Math.max(0,s.emp.health-24);return '静养无效，病根深种。'}]]}}},
 strike:{w:()=>{const cs=han().filter(c=>icnt(c,'工')>=4&&!c.rev);return cs.length&&R()<0.5?{c:one(cs).id}:null},m:x=>{const c=C(x.c);return{t:`${c.n}工潮`,f:hasI('laogong')?'劳工部':'工商部',d:`${c.n}各厂工人要求增加工资、缩短工时，数万人罢工游行，机器停转。`,c:[
  ['劳资调解，增加工资',()=>{s.tr-=12;c.mood=cl(c.mood+6);c.pros=cl(c.pros-2,5);return '劳资签订协约，工人复工，人心渐定。'}],
  ['颁布八小时工作制',()=>{c.mood=cl(c.mood+10);han().forEach(q=>q.mood=cl(q.mood+2));s.mods.push({v:2,m:6});(s.cos||[]).forEach(co=>co.cash-=3);return '新劳动法通行全国，工界称颂，企业利润略减。'}],
  ['军警弹压',()=>{c.mood=cl(c.mood-12);s.pres=cl(s.pres-3);if(R()<0.3){c.rev=true;return '弹压激起更大骚乱，城中暴动！'}return '罢工被强行平息，然积怨愈深。'}]]}}},
 bankrun:{w:()=>{const fs=(s.cos||[]).filter(c=>c.sec==='fin');return fs.length&&R()<0.4?{b:one(fs).id}:null},m:x=>{const b=CO(x.b);if(!b)return null;return{t:'银行挤兑',f:MP('hu'),d:`坊间传言${b.n}放款过滥、准备空虚，储户连夜排队提款，恐慌蔓延至各家银行。`,c:[
  ['国库注资救市',()=>{s.tr-=30;(s.cos||[]).filter(c=>c.sec==='fin').forEach(c=>c.cash+=12);return '政府宣布全力担保存款，挤兑平息。'}],
  [`任由${b.n}倒闭出清`,()=>{const t=coLiquidate(b);han().forEach(c=>c.pros=cl(c.pros-2,5));return `${b.n}停业清理。${t}`}],
  ['暂停兑付三月',()=>{s.court=cl(s.court-3);s.pres=cl(s.pres-3);han().forEach(c=>c.mood=cl(c.mood-3));return '银行勉强保全，然金融信誉受损。'}]]}}},
 bubble:{w:()=>(s.cos||[]).length>=3&&!s.bubble&&R()<0.35*(1+FX('bub'))?{}:null,m:()=>({t:'股市狂热',f:MP('hu'),d:'证券行情连日飞涨，市民典当借贷炒股，报章惊呼“遍地黄金”。',c:[
  ['加息降温',()=>{(s.cos||[]).forEach(c=>c.cash-=4);return '利率上调，行情趋稳，企业融资略紧。'}],
  ['顺势而为，任其繁荣',()=>{(s.cos||[]).forEach(c=>c.cash+=8);s.bubble=1;han().forEach(c=>c.pros=cl(c.pros+3,5));return '市面一片繁荣，然泡沫隐忧渐生。'}],
  ['开征证券交易税',()=>{s.tr+=15;s.mods.push({v:-1,m:3});return '交易税入库，炒风稍敛。'}]]})},
 crash:{w:()=>s.bubble&&R()<0.4?{}:null,m:()=>({t:'股市崩盘',f:MP('hu'),d:'股价一夜腰斩，投机者倾家荡产，企业融资断裂，失业者充斥街头。',c:[
  ['政府托市，收购股票',()=>{s.bubble=0;s.tr-=40;(s.cos||[]).forEach(c=>c.cash+=3);return '政府入市托底，跌势止住，国库大损。'}],
  ['兴办公共工程以工代赈',()=>{s.bubble=0;s.tr-=25;han().forEach(c=>c.mood=cl(c.mood+3));s.budget=s.budget||{};return '修路筑港，吸纳失业，民心稍安。'}],
  ['市场自行出清',()=>{s.bubble=0;(s.cos||[]).forEach(c=>c.cash-=10);han().forEach(c=>{c.pros=cl(c.pros-6,5);c.mood=cl(c.mood-4)});return '百业萧条，大批企业陷入困境。'}]]})},
 student:{w:()=>sumB('daxue')>=2&&R()<0.5?{}:null,m:()=>{const u=han().filter(c=>bl(c,'daxue'));const c=u.length?one(u):C('jingshi');return{t:'学潮',f:'教育部',d:`${uniName(c,0)}等校学生上街请愿，要求言论自由、整顿吏治。`,c:[
  ['接见学生代表，允诺改良',()=>{s.court=cl(s.court-2);s.pres=cl(s.pres+3);han().forEach(q=>q.mood=cl(q.mood+3));return '学生满意散去，舆论称颂开明。'}],
  ['解散学生会，整肃校园',()=>{s.court=cl(s.court+3);han().forEach(q=>q.mood=cl(q.mood-5));s.bsp=s.bsp||{};for(const d in s.bsp)s.bsp[d]*=0.8;return '校园肃静，然学术风气受挫。'}],
  ['借势推行宪政改革',()=>{s.court=cl(s.court-6);han().forEach(q=>q.mood=cl(q.mood+6));s.pres=cl(s.pres+2);return '朝野议宪，新政气象一新。'}]]}}},
 mine:{w:()=>{const cs=han().filter(c=>bl(c,'meikuang')||bl(c,'kuangchang')||bl(c,'gangchang'));return cs.length&&R()<0.5?{c:one(cs).id}:null},m:x=>{const c=C(x.c);return{t:`${c.n}矿难`,f:'工商部',d:`${c.n}矿井瓦斯爆炸，百余矿工罹难，家属聚集矿口痛哭。`,c:[
  ['厚恤家属，全面整顿安全',()=>{s.tr-=10;c.mood=cl(c.mood+3);return '颁行矿业安全章程，矿难渐少。'}],
  ['责令企业赔偿',()=>{(s.cos||[]).filter(co=>co.sec==='met').forEach(co=>co.cash-=6);c.mood=cl(c.mood+1);return '矿主赔付，舆论稍平。'}],
  ['封锁消息',()=>{c.mood=cl(c.mood-4);if(R()<0.4){s.pres=cl(s.pres-5);return '报馆揭露真相，朝野哗然！'}return '消息暂被压下。'}]]}}},
 railacc:{w:()=>{const cs=han().filter(c=>bl(c,'tielu'));return cs.length&&R()<0.4?{c:one(cs).id}:null},m:x=>{const c=C(x.c);return{t:'铁路事故',f:'交通部',d:`${c.n}附近列车出轨，车厢倾覆，死伤枕藉。`,c:[
  ['拨款更新路轨信号',()=>{s.tr-=15;c.pros=cl(c.pros+1,5);return '全线检修，安全大增。'}],
  ['追究路局责任',()=>{(s.cos||[]).filter(co=>co.sec==='trans').forEach(co=>co.cash-=5);s.court=cl(s.court+1);return '路局总办撤职查办。'}],
  ['照常通车',()=>{c.mood=cl(c.mood-3);return '民间对铁路心存疑惧。'}]]}}},
 blackout:{w:()=>sumB('dianchang')>=2&&R()<0.4?{}:null,m:()=>({t:'电力短缺',f:'经济部',d:'工业用电激增，各地电厂超负荷运转，频频停电，工厂被迫限产。',c:[
  ['紧急进口煤炭',()=>{s.tr-=12;s.stk=s.stk||{};s.stk.coal=(s.stk.coal||0)+20;return '煤炭到港，电厂恢复供电。'}],
  ['分区轮流限电',()=>{s.mods.push({v:-2,m:3});return '家家点灯如豆，民有怨言。'}],
  ['扩建电网，并联各城',()=>{s.tr-=25;han().filter(c=>bl(c,'dianchang')).forEach(c=>c.pros=cl(c.pros+2,5));return '全国电网初具规模。'}]]})},
 inflation:{w:()=>(s.tr>400||(s.cos||[]).some(c=>c.sec==='fin'))&&R()<0.3?{}:null,m:()=>({t:'通货膨胀',f:MP('hu'),d:'物价月月攀升，米价一年翻倍，工薪阶层苦不堪言。',c:[
  ['紧缩银根',()=>{(s.cos||[]).forEach(c=>c.cash-=4);han().forEach(c=>c.mood=cl(c.mood-1));return '物价回稳，市面略显萧条。'}],
  ['加印纸币弥补财政',()=>{s.tr+=40;han().forEach(c=>c.mood=cl(c.mood-6));GK.forEach(g=>{s.mp=s.mp||{};s.mp[g]=mP(g)*1.15});return '国库充盈一时，物价更为飞涨。'}],
  ['平抑物价，限价供应',()=>{s.court=cl(s.court-2);han().forEach(c=>c.mood=cl(c.mood+3));s.tr-=10;return '官办平价商店开张，民心稍安。'}]]})},
 expo:{w:()=>R()<0.25?{}:null,m:()=>({t:'万国博览会',f:'外交部',d:'列强倡议举办万国博览会，展示工业与科学之成就，邀我国参与。',c:[
  ['申办博览会于苏杭',()=>{s.tr-=40;s.pres=cl(s.pres+8);Object.values(s.states).forEach(v=>{if(v.eu&&!v.dead)v.att=cl(v.att+8)});const c=C('suhang');if(c&&c.o==='han')c.pros=cl(c.pros+8,5);return '万国来宾云集，国际声望大振。'}],
  ['派员参展',()=>{s.tr-=10;s.pres=cl(s.pres+3);s.rd=(s.rd||0)+20;return '国货获奖，带回各国新技术见闻。'}],
  ['婉拒',()=>'无事。']]})},
 nobel:{w:()=>Object.keys(s.bsDone||{}).length>=3&&R()<0.35?{}:null,m:()=>{const u=han().filter(c=>bl(c,'daxue')),c=u.length?one(u):null,un=c?uniName(c,0):'京师大学堂',dk=one(Object.keys(DISC));return{t:'学者荣膺国际大奖',f:'教育部',d:`${un}教授以${DISC[dk].n}方面的开创性研究，荣获国际科学大奖，举世瞩目。`,c:[
  ['隆重表彰，增拨科研经费',()=>{s.tr-=10;s.pres=cl(s.pres+4);s.bsp=s.bsp||{};s.bsp[dk]=(s.bsp[dk]||0)+25;return `${DISC[dk].n}研究再获推进。`}],
  ['设立国家科学奖',()=>{s.tr-=15;s.rd=(s.rd||0)+30;han().forEach(q=>q.mood=cl(q.mood+2));return '科学之风蔚然。'}],
  ['颁旨嘉奖',()=>{s.pres=cl(s.pres+2);return '朝野称贺。'}]]}}},
 pollution:{w:()=>{const cs=han().filter(c=>icnt(c,'工')>=6);return cs.length&&R()<0.4?{c:one(cs).id}:null},m:x=>{const c=C(x.c);return{t:`${c.n}工业污染`,f:'卫生署',d:`${c.n}烟囱林立，煤烟蔽日，河水发黑，居民多患咳疾。`,c:[
  ['立法治污，限期整改',()=>{s.tr-=15;c.mood=cl(c.mood+5);c.pros=cl(c.pros-2,5);return '工厂加装除尘设备，天色渐清。'}],
  ['迁厂出城，另辟工业区',()=>{const ks=BORD.filter(k=>BT[k].cat==='工'&&bl(c,k));if(ks.length){const k=one(ks);c.b[k]--;}c.mood=cl(c.mood+4);s.tr-=8;return '一座工厂迁往郊外，城中空气好转。'}],
  ['发展为先，置之不理',()=>{c.mood=cl(c.mood-6);return '民怨渐积。'}]]}}},
 immig:{w:()=>R()<0.3?{}:null,m:()=>({t:'移民潮',f:'内政部',d:'海外与边地人口大量涌入沿海诸城谋生，棚户区连片而起。',c:[
  ['敞开接纳，兴建平民住宅',()=>{s.tr-=12;han().filter(c=>(CRES[c.id]||[]).includes('port')||c.id==='suhang').forEach(c=>c.pop=fx(Math.min(popCap(c),c.pop*1.04)));return '新移民充实了工厂劳力。'}],
  ['设卡限制',()=>{s.court=cl(s.court+1);return '入境须持凭照。'}],
  ['任其自生自灭',()=>{han().forEach(c=>c.mood=cl(c.mood-2));return '棚户区治安渐坏。'}]]})},
 merger:{w:()=>{const cs=(s.cos||[]).filter(c=>c.sec!=='fin'&&!c.start&&c.own.length>=3),es=Object.entries(s.states).filter(([k,v])=>v.eu&&!v.dead&&v.rel==='peace');return cs.length&&es.length&&R()<0.35?{c:one(cs).id,e:one(es)[0]}:null},m:x=>{const co=CO(x.c),st=s.states[x.e];if(!co||!st)return null;return{t:'外资并购',f:'经济部',d:`${st.n}财团出价收购${co.n}三成股份，愿以高价入股并引入新机器。`,c:[
  ['批准入股',()=>{co.cash+=30;co.ss*=0.7;st.att=cl(st.att+10);return `${co.n}获外资注入，官股稀释至${Math.round(co.ss*100)}%。`}],
  ['只许技术合作，不许控股',()=>{s.rd=(s.rd||0)+12;st.att=cl(st.att+3);return '引进专利，股权不让。'}],
  ['拒绝',()=>{st.att=cl(st.att-6);return `${st.n}财团悻悻而去。`}]]}}},
 press:{w:()=>(sumB('baoguan')||sumB('dianbao'))&&s.ministers.length&&R()<0.4?{m:one(s.ministers).id}:null,m:x=>{const m=M(x.m);if(!m)return null;return{t:'报界揭露丑闻',f:'新闻局',d:`各大报纸连篇刊载${PT(m.post)}${m.name}亲属经营公司、承揽官办工程之内幕。`,c:[
  ['彻查到底',()=>{s.court=cl(s.court+3);s.pres=cl(s.pres+2);m.loyal=cl(m.loyal-15);if(R()<0.5){m.known=true;m.trait='贪婪'}return '调查委员会成立，官场震动。'}],
  ['查封报馆',()=>{han().forEach(c=>c.mood=cl(c.mood-4));s.pres=cl(s.pres-3);return '舆论噤声，民间腹诽。'}],
  ['由其本人登报澄清',()=>{s.court=cl(s.court-1);return '真相扑朔迷离，渐被淡忘。'}]]}}},
 yangshang:{w:()=>{const a=euA((k,v)=>v.rel==='peace'&&!(s.treaty||{})[k]);return a.length&&R()<0.3?{s:one(a)[0]}:null},m:x=>{const st=s.states[x.s];return{t:`${st.n}使团请求通商`,f:'礼部',d:`${st.n}使臣携自鸣钟、千里镜等奇器入觐，请开口岸互市、设商馆、减关税，并求驻使京师。`,c:[
  ['允准通商，开埠设馆',()=>{s.treaty=s.treaty||{};s.treaty[x.s]=1;st.att=cl(st.att+20);s.pres=cl(s.pres-3);return `与${st.n}订约通商，每月关税约增四万两；然朝野物议纷纷。`}],
  ['只许广州一口贸易',()=>{st.att=cl(st.att+5);return `${st.n}使臣怏怏而退。`}],
  ['天朝物产丰盈，无须互市',()=>{st.att=cl(st.att-18);s.pres=cl(s.pres+2);return `${st.n}使臣含怒而去，扬言必以兵船再来。`}]]}}},
 paojian:{w:()=>{const a=euA((k,v)=>v.rel==='peace'&&v.att<38);return a.length&&R()<0.35?{s:one(a)[0]}:null},m:x=>{const st=s.states[x.s];return{t:`${st.n}炮舰叩关`,f:'兵部',d:`${st.n}铁甲舰数艘驶抵海口，炮口直指城垣，投书索赔款三十万两、增开口岸，限期答复。`,c:[
  ['忍辱赔款，开埠议和',()=>{s.tr-=30;s.treaty=s.treaty||{};s.treaty[x.s]=1;st.att=cl(st.att+25);s.pres=cl(s.pres-8);han().forEach(c=>c.mood=cl(c.mood-3));return '割地赔款之议传出，士民愤懑。'}],
  ['据理力争，许其通商而拒赔款',()=>{if(R()<0.5+s.arm/250){s.treaty=s.treaty||{};s.treaty[x.s]=1;st.att=cl(st.att+8);return `${st.n}见我有备，收回赔款之议。`}st.rel='war';return `${st.n}不允，炮火开衅，战端遂起！`}],
  ['严词拒绝，沿海戒严',()=>{st.rel='war';s.arm=cl(s.arm+3);s.pres=cl(s.pres+3);return `檄告沿海诸省严防死守，与${st.n}兵戎相见！`}]]}}},
 chuanjiao:{w:()=>{const a=euA((k,v)=>v.rel==='peace');return a.length&&!s.mission&&R()<0.2?{s:one(a)[0]}:null},m:x=>{const st=s.states[x.s];return{t:'西洋教士请准传教',f:'礼部',d:`${st.n}教士携天文历算、几何舆图诸书来朝，请准于各省建堂传教。`,c:[
  ['准其传教，并延入钦天监',()=>{s.mission=1;s.tech=s.tech||{done:{},cur:{},prog:{}};['sci','hum'].forEach(b=>{const c=s.tech.cur[b];if(c)s.tech.prog[c]=(s.tech.prog[c]||0)+15});han().forEach(c=>c.mood=cl(c.mood-2));st.att=cl(st.att+10);return '西学由是渐入中土，科学院两部各得进益；然民间教案时起。'}],
  ['只留历算之士，禁其传教',()=>{s.mission=1;const c=s.tech&&s.tech.cur.sci;if(c)s.tech.prog[c]=(s.tech.prog[c]||0)+10;return '西士入钦天监供职，不许布道。'}],
  ['驱逐出境',()=>{s.mission=1;st.att=cl(st.att-10);s.pres=cl(s.pres+1);return '教士被押送出境。'}]]}}},
 flood:{w:()=>{const cs=hanAny(c=>c.river&&!c.dis&&!c.rev);if(!cs.length||(s.riverSafe>0&&R()<0.75))return null;return{c:one(cs).id}},m:x=>{const c=C(x.c);return{t:`${c.n}水患`,f:'工部',d:`连日暴雨，${c.n}一带河堤溃决，淹没田庐，灾民流离。`,c:[
  ['拨银十五万两修堤赈灾',()=>{s.tr-=15;c.mood=cl(c.mood+6);return '堤防重修，灾民得以安置。'}],
  ['开仓放粮二十万石',()=>{s.grain-=20;c.mood=cl(c.mood+4);setDis(c,'水患',1);return '饥民得食，水患渐退。'}],
  ['令地方自行处置',()=>{setDis(c,'水患',4);c.mood=cl(c.mood-10);c.pros=cl(c.pros-6,5);return '州县无力，灾情蔓延。'}]]}}},
 drought:{w:()=>{const cs=hanAny(c=>!c.dis&&!c.rev);return cs.length?{c:one(cs).id}:null},m:x=>{const c=C(x.c);return{t:`${c.n}大旱`,f:'户部',d:`${c.n}数月不雨，禾苗枯槁，米价腾贵。`,c:[
  ['开仓放粮十五万石',()=>{s.grain-=15;setDis(c,'旱灾',1);c.mood=cl(c.mood+4);return '饥民得活，万口称颂。'}],
  ['蠲免半年赋税',()=>{c.ex=Math.max(c.ex,6);setDis(c,'旱灾',3);c.mood=cl(c.mood+4);return '百姓稍得喘息。'}],
  ['设坛祈雨',()=>{if(R()<0.35){return '祈雨三日，竟天降甘霖！'}setDis(c,'旱灾',3);c.mood=cl(c.mood-4);return '祈雨无应，旱情持续。'}]]}}},
 plague:{w:()=>{const cs=hanAny(c=>!c.dis&&c.pop>60);return cs.length?{c:one(cs).id}:null},m:x=>{const c=C(x.c);return{t:`${c.n}疫病`,f:'太医院',d:`${c.n}爆发时疫，每日死者以百计，人心惶惶。`,c:[
  ['遣太医施药（八万两）',()=>{s.tr-=8;setDis(c,'瘟疫',1);c.mood=cl(c.mood+3);return '疫情渐缓。'}],
  ['封锁城池',()=>{setDis(c,'瘟疫',2);c.pros=cl(c.pros-6,5);c.mood=cl(c.mood-3);return '疫情得控，城中困苦。'}],
  ['听天由命',()=>{c.pop=fx(c.pop*0.96);setDis(c,'瘟疫',4);c.mood=cl(c.mood-8);return '死者枕藉，民怨沸腾。'}]]}}},
 locust:{w:()=>{const cs=hanAny(c=>!c.dis&&c.farm>=40);return cs.length?{c:one(cs).id}:null},m:x=>{const c=C(x.c);return{t:`${c.n}蝗灾`,f:'户部',d:`飞蝗遮天蔽日，${c.n}禾稼所过一空。`,c:[
  ['以粮换蝗，发动百姓捕杀（六万两）',()=>{s.tr-=6;setDis(c,'蝗灾',1);return '蝗害渐息。'}],
  ['设坛祈禳',()=>{s.grain-=10;setDis(c,'蝗灾',3);return '蝗灾肆虐，秋粮大减。'}]]}}},
 bandit:{w:()=>{const cs=hanAny(c=>c.garr<15&&!c.rev);return cs.length?{c:one(cs).id}:null},m:x=>{const c=C(x.c);return{t:`${c.n}匪患`,f:'兵部',d:`${c.n}附近山贼啸聚，劫掠商旅，官道不通。`,c:[
  ['发兵剿灭',()=>{c.garr=Math.max(0,c.garr-2);c.mood=cl(c.mood+5);return '官军进剿，匪巢荡平。'}],
  ['招安编入军伍（五万两）',()=>{s.tr-=5;c.garr+=3;c.mood=cl(c.mood+2);return '匪首受抚，部众编入营伍。'}],
  ['置之不理',()=>{c.mood=cl(c.mood-6);c.pros=cl(c.pros-4,5);return '商旅裹足，民间不安。'}]]}}},
 omen:{w:()=>({}),m:()=>({t:'祥瑞天降',f:'钦天监',d:'泰山之上现五色祥云，地方又献白鹿一头，钦天监称此乃圣主之兆。',c:[
  ['大赦天下',()=>{s.mods.push({v:5,m:4});s.court=cl(s.court-2);return '万民欢腾。'}],
  ['亲赴泰山封禅（二十五万两）',()=>{s.tr-=25;s.pres=cl(s.pres+10);s.emp.health=cl(s.emp.health-4);return '旷世盛典，威加海内。'}],
  ['祥瑞不足为凭',()=>{s.court=cl(s.court+3);return '群臣叹服陛下务实。'}]]})},
 faction:{w:()=>{const ms=s.ministers.filter(m=>m.loyal<35&&m.abil>=60);return ms.length?{m:one(ms).id}:null},m:x=>{const m=M(x.m);return{t:'权臣结党',f:'锦衣卫',d:`${PT(m.post)}${m.name}门生故吏遍布朝野，近日更与边将往来密切，恐有不臣之心。`,c:[
  ['罢官削籍',()=>{s.ministers=s.ministers.filter(q=>q!==m);if(R()<0.6){s.court=cl(s.court+8);return `${m.name}伏罪，党羽星散。`}s.court=cl(s.court-10);return `${m.name}党羽联名抗疏，朝局动荡。`}],
  ['扶植他人加以制衡',()=>{s.court=cl(s.court-3);s.tr-=5;m.loyal=cl(m.loyal+10);return '两党相争，互相掣肘。'}],
  ['听之任之',()=>{s.court=cl(s.court-8);return `${m.name}权倾朝野。`}]]}}},
 remon:{w:()=>{const ms=s.ministers.filter(m=>m.trait==='刚直');return{m:(ms.length?one(ms):one(s.ministers)||{}).id}},m:x=>{const m=M(x.m);if(!m)return null;return{t:'直臣死谏',f:PT(m.post),d:`${m.name}抬棺上疏，直言陛下近年奢靡怠政，言辞激烈。`,c:[
  ['虚心纳谏',()=>{s.court=cl(s.court+5);s.mods.push({v:3,m:4});m.loyal=cl(m.loyal+10);return '天下称陛下为明君。'}],
  ['贬谪边地',()=>{s.ministers=s.ministers.filter(q=>q!==m);s.court=cl(s.court-5);return `${m.name}远贬，言路闭塞。`}]]}}},
 harem:{w:()=>{const fs=s.consorts.filter(f=>!f.cold);if(fs.length<2)return null;const a=one(fs);let b=one(fs);while(b===a)b=one(fs);return{a:a.id,b:b.id}},m:x=>{const a=s.consorts.find(f=>f.id===x.a),b=s.consorts.find(f=>f.id===x.b);if(!a||!b)return null;return{t:'后宫争宠',f:'内务府',d:`${a.rank}${a.name}与${b.rank}${b.name}因争夺御赐之物，于御花园中当众争执。`,c:[
  [`偏袒${a.name}`,()=>{a.favor=cl(a.favor+8);b.favor=cl(b.favor-12);return `${b.name}含泪而退。`}],
  [`偏袒${b.name}`,()=>{b.favor=cl(b.favor+8);a.favor=cl(a.favor-12);return `${a.name}含泪而退。`}],
  ['各罚禁足一月',()=>{a.favor=cl(a.favor-5);b.favor=cl(b.favor-5);s.court=cl(s.court+1);return '后宫肃然。'}]]}}},
 pay:{w:()=>{const cs=hanAny(c=>nb(c.id).some(n=>C(n).o!=='han'));return cs.length?{c:one(cs).id}:null},m:x=>{const c=C(x.c);return{t:'边将请饷',f:`${c.n}守将`,d:`${c.n}将士欠饷三月，军心浮动，守将八百里加急请饷。`,c:[
  ['如数拨饷（十万两）',()=>{s.tr-=10;s.arm=cl(s.arm+5);c.garr+=2;return '军心大振。'}],
  ['斥其要挟',()=>{s.arm=cl(s.arm-6);c.garr=Math.max(0,c.garr-3);return '边军哗然，逃卒渐多。'}]]}}},
 envoy:{w:()=>{const st=alive().filter(([,v])=>v.rel==='peace'&&!v.reb);return st.length?{s:one(st)[0]}:null},m:x=>{const st=s.states[x.s];return{t:`${st.n}来朝`,f:'礼部',d:`${st.n}使节携贡品入京朝贺，请求赏赐。`,c:[
  ['厚往薄来（十万两）',()=>{s.tr-=10;st.att=cl(st.att+15);s.pres=cl(s.pres+3);return '万国来朝，声威远播。'}],
  ['按例回赐',()=>{st.att=cl(st.att+5);return '宾主尽欢。'}]]}}},
 salt:{w:()=>({}),m:()=>({t:'盐商捐输',f:'户部',d:'两淮盐商愿捐银十八万两助饷，只求赏一个虚衔光耀门楣。',c:[
  ['收下捐输，赐予虚衔',()=>{s.tr+=18;s.court=cl(s.court-3);return '国库充盈，士林讥之。'}],
  ['婉拒',()=>{s.court=cl(s.court+2);return '名器不可轻假于人。'}]]})},
 prince:{w:()=>{const k=s.kids.filter(k=>k.alive&&kAge(k)>=6&&kAge(k)<=15);return k.length?{k:one(k).id}:null},m:x=>{const k=K(x.k);if(!k)return null;return{t:`${k.male?'皇子':'公主'}顽劣`,f:'上书房师傅',d:`${k.name}近日逃学嬉戏，戏弄师傅，师傅不敢管教。`,c:[
  ['严加管教',()=>{k.talent=cl(k.talent+6);return `${k.name}收心向学。`}],
  ['孩童天性，由他去',()=>{k.talent=cl(k.talent-4);return '师傅摇头叹息。'}]]}}},
 eunuch:{w:()=>({}),m:()=>({t:'宦官弄权',f:'都察院',d:'司礼监太监擅改批红、收受贿赂，满朝侧目。',c:[
  ['杖毙首恶，抄没家产',()=>{s.court=cl(s.court+6);s.tr+=5;return '内廷为之一肃。'}],
  ['倚为心腹',()=>{s.court=cl(s.court-8);s.tr+=8;return '内廷权势日盛，外臣离心。'}]]})},
 retire:{w:()=>{const ms=s.ministers.filter(m=>m.age>=63);return ms.length?{m:one(ms).id}:null},m:x=>{const m=M(x.m);if(!m)return null;return{t:'老臣乞骸骨',f:PT(m.post),d:`${m.name}年届${m.age}，老病缠身，上表乞骸骨归乡。`,c:[
  ['准其所请，厚赐还乡',()=>{s.ministers=s.ministers.filter(q=>q!==m);s.court=cl(s.court+1);return `${m.name}荣归故里，${PT(m.post)}出缺。`}],
  ['温言挽留',()=>{m.loyal=cl(m.loyal+10);m.abil=Math.max(20,m.abil-5);return `${m.name}感泣留任。`}]]}}},
 defect:{w:()=>{const st=alive().filter(([,v])=>v.rel==='war'&&!v.reb);return st.length?{s:one(st)[0]}:null},m:x=>{const st=s.states[x.s];const cs=hanAny(c=>nb(c.id).some(n=>C(n).o===x.s));if(!cs.length)return null;const c=cs[0];return{t:'敌将来降',f:`${c.n}守将`,d:`${st.n}一员部将率部众六千叩关请降。`,c:[
  ['开关纳降',()=>{c.garr+=6;st.att=cl(st.att-10);s.cities.filter(q=>q.o===x.s).forEach(q=>q.garr=Math.max(5,q.garr-3));return `降军编入${c.n}守备。`}],
  ['恐其有诈，拒之',()=>'降将悻悻而去。']]}}},
 wardecl:{w:()=>null,m:x=>{const st=s.states[x.s];if(!st||st.dead)return null;return{t:`${st.n}来犯`,f:'兵部',d:`${st.n}背弃盟约，陈兵边境，檄文辱及朝廷。边关八百里加急，请旨定夺。`,c:[
  ['下诏迎战，誓死卫国',()=>{s.pres=cl(s.pres+2);s.arm=cl(s.arm+3);return '诏书一下，将士请战。请于舆图调兵御敌。'}],
  ['纳币三十万两求和',()=>{s.tr-=30;if(R()<0.7){st.rel='peace';st.att=45;s.pres=cl(s.pres-6);return `${st.n}受币退兵。`}return `${st.n}收下岁币，却仍不退兵！`}],
  ['许以和亲，迎其公主入宫',()=>{if(s.consorts.length>=hcap())return '后宫已满，和亲之议作罢，战事依旧。';const f=newCon(s,'妃','外藩');f.origin=st.n;s.consorts.push(f);st.rel='peace';st.att=55;return `${st.n}公主${f.name}入宫为妃，两国罢兵。`}]]}}},
 princeReb:{w:()=>null,m:x=>{const st=s.states[x.s],c=C(x.c);if(!st||st.dead||c.o!==x.s)return null;const k=K(st.kid);return{t:'皇子谋反',f:'锦衣卫',d:`皇子${st.lead}于${c.n}起兵，传檄天下，号称"清君侧"，聚众${fT(c.garr)}。`,c:[
  ['削其宗籍，发兵讨伐',()=>{s.pres=cl(s.pres+1);return '诏告天下，削去其宗籍。请于舆图调兵进讨。'}],
  ['遣使劝降，许以不死',()=>{if(R()<0.35+s.pres/300){endReb(x.s,c);if(k){k.reb=null;k.jailed=true}return `${st.lead}开城请罪，圈禁宗人府。`}return '使者被斩，叛军气焰更盛。'}],
  ['封其为王，听其就藩',()=>{st.rel='peace';st.att=50;s.court=cl(s.court-6);return '朝野哗然，藩镇之祸自此而始。'}]]}}},
 warlord:{w:()=>null,m:x=>{const st=s.states[x.s],c=C(x.c);if(!st||st.dead||c.o!==x.s)return null;return{t:'地方割据',f:'都察院',d:`${c.n}守将${st.lead}拥兵${fT(c.garr)}，截留赋税，自署官吏，不奉朝廷号令。`,c:[
  ['发兵讨伐',()=>{s.pres=cl(s.pres+1);return '下诏讨逆。请于舆图调兵进讨。'}],
  ['加官招抚（三十万两）',()=>{s.tr-=30;if(R()<0.6){endReb(x.s,c);return `${st.lead}受封归顺，${c.n}重归朝廷。`}return `${st.lead}收下银两，依旧割据。`}],
  ['默许其自治',()=>{st.rel='peace';st.att=50;s.court=cl(s.court-8);return '朝廷威信扫地，各地将领暗中观望。'}]]}}},
 conquer:{w:()=>null,m:x=>{const st=s.states[x.s];if(!st)return null;return{t:`${st.n}宗室处置`,f:'兵部',d:`${st.n}已亡。其国主及宗室男女百余口押解至军前，听候陛下发落。`,c:[
  ['优待安置，封为归义侯',()=>{origC(x.s).forEach(c=>c.mood=cl(c.mood+12));s.court=cl(s.court+2);alive().forEach(([,v])=>{if(!v.reb)v.att=cl(v.att+5)});return '降王受封，遗民归心，四邻称颂天朝宽仁。'}],
  ['押赴京师，圈禁终身',()=>{s.pres=cl(s.pres+3);origC(x.s).forEach(c=>c.mood=cl(c.mood+3));return '献俘太庙，宗室圈禁于京郊别院。'}],
  ['纳其公主入后宫',()=>{if(s.consorts.length>=hcap())return '后宫已满，公主改配功臣之家。';const f=newCon(s,'嫔','外藩');f.origin=st.n;f.beauty=rnd(80,98);s.consorts.push(f);origC(x.s).forEach(c=>c.mood=cl(c.mood+5));return `${st.n}公主${f.name}入宫，封嫔。`}],
  ['流放边远之地',()=>{(s.restore=s.restore||[]).push({s:x.s,t:s.t+rnd(18,48)});return '宗室流放绝域。然故国旧部犹在，恐有复国之患。'}],
  ['尽诛宗室，以绝后患',()=>{s.pres=cl(s.pres+6);origC(x.s).forEach(c=>{c.mood=cl(c.mood-18);if(R()<0.35)c.rev=true});alive().forEach(([,v])=>{if(!v.reb)v.att=cl(v.att-12)});return '宗室尽诛。遗民切齿，四邻震恐。'}]]}}}};
const origC=sid=>s.cities.filter(c=>c.o==='han'&&(CITIES.find(q=>q.id===c.id)||{}).o===sid);
function endReb(sid,c){c.o='han';c.mood=40;c.rev=false;s.states[sid].dead=true}
function rebel(c,kind,k){const id='r'+(s.seq++),lead=k?k.name:mName();s.states[id]={n:k?`${lead}叛军`:`割据·${lead}`,c:one(['#6b2d7a','#7a4b2d','#2d5f7a','#5a6b2d','#7a2d4b']),pw:1,rel:'war',att:10,reb:kind,lead,kid:k?k.id:null,wm:0};
 c.o=id;c.garr+=k?15:6;c.rev=false;c.ex=0;c.dis=null;if(k){k.reb=id;if(s.heir===k.id)s.heir=null}return id}

