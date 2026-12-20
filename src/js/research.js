/* ===== 自主研发 ===== */
const RDG=[
 {id:'x_shuini',ty:'f',src:['met','uni'],bt:{n:'水泥厂',ic:'泥',cat:'工',tax:1.4,emp:2,cost:30,cp:30,max:3,d:'烧制水泥，本城营造力+2/级'},inp:{clay:0.4,coal:0.3},cpB:2},
 {id:'x_boli',ty:'f',src:['met','mach','uni'],bt:{n:'玻璃厂',ic:'璃',cat:'工',tax:1.6,emp:2,cost:32,cp:30,max:3,d:'平板玻璃，供高楼与车窗'},inp:{salt:0.3,coal:0.3}},
 {id:'x_zhiyao',ty:'f',reqB:'pharma',src:['bio','uni'],bt:{n:'制药厂',ic:'药',cat:'工',tax:2.0,emp:2,cost:40,cp:36,max:2,d:'磺胺与青霉素：民心+1/级，人口增长+10%/级'},inp:{salt:0.2},moodB:1,popB:0.1},
 {id:'x_zaozhi',ty:'f',src:['trade','uni'],bt:{n:'造纸厂',ic:'纸',cat:'工',tax:1.2,emp:2,cost:22,cp:24,max:3,d:'机制纸张：人文研究+0.2/级'},inp:{coal:0.2},humB:0.2},
 {id:'x_guantou',ty:'f',src:['trade','tex'],bt:{n:'罐头厂',ic:'罐',cat:'工',tax:1.5,emp:2,cost:26,cp:26,max:3,d:'罐装食品：本城粮产+5%/级'},inp:{iron:0.2},grainB:0.05},
 {id:'x_huaxian',ty:'f',reqB:'organic',src:['tex','mach'],bt:{n:'化纤厂',ic:'纤',cat:'工',tax:2.3,emp:2,cost:44,cp:40,max:3,d:'人造丝与尼龙'},inp:{coal:0.5}},
 {id:'x_youtian',ty:'p',src:['met','trans','mach'],good:['oil','石油',1.2,'油'],bt:{n:'油田',ic:'油',cat:'工',tax:1.0,emp:2,cost:40,cp:40,max:3,d:'钻井采油'},out:{oil:2},use:{qichechang:0.3,feijichang:0.4,dianchang:0.2},dem:0.001,oilm:1},
 {id:'x_xiangjiao',ty:'p',reqB:'organic',src:['mach','trans'],good:['rubber','橡胶',1.0,'胶'],bt:{n:'橡胶厂',ic:'胶',cat:'工',tax:1.2,emp:2,cost:30,cp:30,max:3,d:'硫化橡胶'},out:{rubber:1.5},use:{qichechang:0.3,feijichang:0.2},dem:0.0005},
 {id:'x_dianqi',ty:'p',reqB:'em',src:['mach','uni'],good:['elec','电器',2.0,'器'],bt:{n:'电器厂',ic:'器',cat:'工',tax:2.4,emp:2,cost:46,cp:40,max:3,d:'电灯电扇与冰箱'},inp:{iron:0.3,coal:0.2},out:{elec:1.5},dem:0.003},
 {id:'x_wuxian',ty:'p',reqB:'em',src:['mach','uni'],good:['radio','无线电',2.6,'讯'],bt:{n:'无线电厂',ic:'讯',cat:'工',tax:2.6,emp:2,cost:50,cp:44,max:2,d:'收音机与电台器材：民心+1/级'},inp:{iron:0.2},out:{radio:1},dem:0.0015,moodB:1},
 {id:'x_xinpian',ty:'p',reqB:'semi',src:['mach','uni'],good:['chip','芯片',3.0,'芯'],bt:{n:'晶体管芯片厂',ic:'芯',cat:'工',tax:3.2,emp:2,cost:70,cp:60,max:3,d:'晶体管与集成电路'},inp:{salt:0.1,coal:0.2},out:{chip:1.2},use:{x_dianqi:0.2,x_wuxian:0.3,feijichang:0.2},dem:0.0008},
 {id:'x_jisuanji',ty:'p',reqB:'comput',src:['mach','uni'],good:['comp','电子计算机',5.0,'算'],bt:{n:'计算机厂',ic:'算',cat:'工',tax:4.0,emp:2,cost:90,cp:70,max:2,d:'电子计算机：自主研发+0.5/级'},inp:{iron:0.2},out:{comp:0.8},use:{jinrongqu:0.2,x_zhengquan:0},dem:0.0004,rdB:0.5},
 {id:'x_suliao',ty:'p',reqB:'polymer',src:['tex','mach','met'],good:['plas','塑料',1.4,'塑'],bt:{n:'塑料厂',ic:'塑',cat:'工',tax:2.2,emp:2,cost:50,cp:44,max:3,d:'合成树脂与塑料制品'},inp:{coal:0.3},out:{plas:1.5},use:{qichechang:0.2,x_dianqi:0.2},dem:0.002},
 {id:'x_hedian',ty:'f',reqB:'nuclear',src:['met','mach','uni'],bt:{n:'核电站',ic:'核',cat:'工',tax:2.0,emp:2,cost:120,cp:100,max:1,d:'核裂变发电：本城工业税+25%'},inp:{iron:0.3}},
 {id:'x_jiyinyao',ty:'f',reqB:'molgen',src:['bio'],bt:{n:'基因工程药厂',ic:'因',cat:'工',tax:3.4,emp:2,cost:80,cp:66,max:2,d:'重组胰岛素与干扰素：人口增长+10%/级，民心+1/级'},inp:{drug:0.3},popB:0.1,moodB:1},
 {id:'x_zyy',ty:'i',src:['uni'],inst:{n:'中央研究院',ic:'研',cost:60,up:4,rm:{hum:0.2,sci:0.2},d:'两部研究+20%'}},
 {id:'x_shebao',ty:'i',src:['uni','fin'],inst:{n:'社会保险局',ic:'保',cost:60,up:5,mood:3,popg:0.1,d:'民心+3，人口增长+10%'}},
 {id:'x_xueqing',ty:'f',reqB:'micro',src:['bio'],bt:{n:'血清制品厂',ic:'清',cat:'工',tax:1.9,emp:1,cost:34,cp:32,max:2,d:'破伤风与白喉抗毒素血清：人口增长+8%/级'},inp:{drug:0.2},popB:0.08},
 {id:'x_yixue',ty:'f',reqB:'em',src:['bio','mach'],bt:{n:'医疗器械厂',ic:'械',cat:'工',tax:2.2,emp:2,cost:40,cp:36,max:2,d:'X光机与手术器械：民心+1/级'},inp:{iron:0.3},moodB:1},
 {id:'x_weisheng',ty:'i',src:['bio','uni'],inst:{n:'卫生署',ic:'卫',cost:50,up:4,mood:2,popg:0.15,d:'公共卫生与防疫体系：民心+2，人口增长+15%'}},
 {id:'x_hsz',ty:'i',src:['bio','uni'],inst:{n:'红十字会',ic:'十',cost:30,up:2,mood:2,d:'救死扶伤：民心+2'}},
 {id:'x_bowu',ty:'i',src:['uni','trade'],inst:{n:'国立博物院',ic:'博',cost:40,up:2,mo:()=>{s.pres=cl(s.pres+0.15)},d:'威望每月+0.15'}},
 {id:'x_guangbo',ty:'i',src:['mach','uni'],inst:{n:'广播电台',ic:'播',cost:40,up:3,mood:2,mo:()=>{s.court=cl(s.court+0.1)},d:'民心+2，朝纲每月+0.1'}},
 {id:'x_qixiang',ty:'i',src:['uni'],inst:{n:'中央气象台',ic:'象',cost:30,up:2,grain:0.05,d:'预报天象：粮产+5%'}},
 {id:'x_zhuanli',ty:'i',src:['uni','mach','trade'],inst:{n:'专利局',ic:'专',cost:30,up:2,rdm:0.3,d:'自主研发速度+30%'}},
 {id:'x_zhengquan',ty:'i',src:['fin','trade'],inst:{n:'证券交易所',ic:'证',cost:80,up:3,irate:-0.2,gtax:0.05,d:'企业融资利率−0.2%，产业税+5%'}}];
const DISC={math:{n:'数学',c:'#5a6aa8',ms:[['calc','微积分与数理统计',30,{fin:0.2,trade:0.1}],['logic','数理逻辑',60,{}],['comput','计算理论',110,{mach:0.2},{rdm:0.2}],['opt','运筹学与博弈论',170,{trans:0.2,fin:0.2}]]},
 phys:{n:'物理学',c:'#3a7aa8',ms:[['em','电磁学',30,{mach:0.2}],['thermo','热力学',60,{met:0.2,trans:0.1}],['quantum','量子力学',110,{mach:0.1},{rm:{sci:0.1}}],['semi','半导体物理',170,{mach:0.3}],['nuclear','核物理',240,{met:0.2}]]},
 chem:{n:'化学',c:'#a87a3a',ms:[['organic','有机化学',30,{tex:0.2,bio:0.1}],['catal','催化化学',70,{met:0.2}],['polymer','高分子化学',130,{tex:0.3,mach:0.1}]]},
 bio:{n:'生命科学',c:'#3a9a6a',ms:[['cell','细胞学',30,{bio:0.1}],['genet','遗传学',70,{bio:0.2}],['molgen','分子遗传学',140,{bio:0.3}]]},
 med:{n:'医学',c:'#b5523e',ms:[['micro','微生物学',30,{bio:0.2}],['pharma','药理学',70,{bio:0.2}],['immuno','免疫学',120,{bio:0.3},{popg:0.05}]]},
 econ:{n:'经济学',c:'#b8963a',ms:[['acct','会计与统计学',30,{trade:0.1,fin:0.1}],['macro','宏观经济学',70,{fin:0.2},{gtax:0.03}],['fineng','金融工程',130,{fin:0.3}]]}};
const BSM={};for(const d in DISC)DISC[d].ms.forEach(([id,n,cost,link,eff],i)=>BSM[id]={id,n,cost,link,eff:eff||{},d,i});
const bsHas=id=>!!((s.bsDone||{})[id]);
const secBoostK=k=>{let v=0;for(const sc in SECT)if(SECT[sc].ks.includes(k))v=Math.max(v,secBoost(sc));return v};
const secBoost=sec=>Object.keys(s.bsDone||{}).reduce((a,id)=>a+((BSM[id]&&BSM[id].link[sec])||0),0)+Object.entries(s.bsx||{}).reduce((a,[d,n])=>a+((D2S[d]||[]).includes(sec)?0.05*n:0),0);
const S2D={bio:['bio','med'],mach:['phys','math'],tex:['chem'],met:['chem','phys'],trans:['phys','math'],trade:['econ'],fin:['econ','math']};
const bsW=d=>((s.bsw||{})[d])??5;
function bsPts(){return (sumB('daxue')*1.2+sumB('waixiao')*1.0+0.5*sumB('shengwuyuan')+(hasI('x_zyy')?2:0)+(hasI('daxuetang')?1:0))}
const FRN={math:['拓扑学','信息论','密码学','算法复杂性','混沌理论','人工智能理论','量子计算理论','范畴论'],phys:['超导物理','激光物理','等离子体物理','凝聚态物理','粒子物理','天体物理','量子信息','统一场论'],chem:['电化学','材料化学','纳米化学','绿色化学','计算化学','超分子化学','光化学'],bio:['生物化学','基因组学','蛋白质组学','神经科学','合成生物学','发育生物学','系统生物学'],med:['流行病学','现代外科学','肿瘤学','神经医学','再生医学','精准医学','抗衰老医学'],econ:['行为经济学','发展经济学','信息经济学','计量经济学','数字经济学','复杂经济学']};
const D2S={math:['mach','fin'],phys:['mach','met','trans'],chem:['tex','met','bio'],bio:['bio'],med:['bio'],econ:['fin','trade']};
const frN=(d,n)=>FRN[d][n]||`${DISC[d].n}前沿第${n-FRN[d].length+1}期`;
const frCost=(d,n)=>Math.round(DISC[d].ms[DISC[d].ms.length-1][2]*Math.pow(1.3,n+1));
function bsStep(L){if(!hasT('feikeju')&&!hasI('daxuetang'))return;s.bsp=s.bsp||{};s.bsDone=s.bsDone||{};const P=bsPts(),tw=Object.keys(DISC).reduce((a,d)=>a+bsW(d),0)||1;
 for(const d in DISC){let add=P*bsW(d)/tw;(s.cos||[]).forEach(co=>{if((S2D[co.sec]||[]).includes(d))add+=0.06*co.own.length});s.bsp[d]=(s.bsp[d]||0)+add;
  const nx=DISC[d].ms.find(m=>!s.bsDone[m[0]]);s.bsx=s.bsx||{};if(!nx){const n=s.bsx[d]||0,cst=frCost(d,n);if(s.bsp[d]>=cst){s.bsp[d]-=cst;s.bsx[d]=n+1;const us=han().filter(c=>bl(c,'daxue')),by=us.length?(c=>uniName(c,rnd(0,bl(c,'daxue')-1)))(one(us)):'京师大学堂';L.push(`基础研究：${by}${DISC[d].n}突破「${frN(d,n)}」。${D2S[d].map(k=>SECT[k].n).join('、')}企业研发+5%、利润+2.5%；应用创新点+15。`);s.rd=(s.rd||0)+15;toast(`${DISC[d].n}前沿突破：${frN(d,n)}`)}continue}
  if(nx&&s.bsp[d]>=nx[2]){s.bsp[d]-=nx[2];s.bsDone[nx[0]]=s.t;const us=han().filter(c=>bl(c,'daxue')),by=us.length?(c=>uniName(c,rnd(0,bl(c,'daxue')-1)))(one(us)):'京师大学堂';
   const secs=Object.entries(nx[3]).map(([k,v])=>`${SECT[k].n}企业研发+${Math.round(v*100)}%`),apps=RDG.filter(T=>T.reqB===nx[0]).map(T=>T.ty==='i'?T.inst.n:T.bt.n);
   L.push(`基础研究：${by}${DISC[d].n}突破「${nx[1]}」。${secs.join('，')}${apps.length?`；企业可研制「${apps.join('」「')}」`:''}。`);toast(`${DISC[d].n}突破：${nx[1]}`)}}}
function bsView(){s.bsp=s.bsp||{};s.bsDone=s.bsDone||{};const P=bsPts(),tw=Object.keys(DISC).reduce((a,d)=>a+bsW(d),0)||1,on=hasT('feikeju')||hasI('daxuetang');
 return `<h3 class="eh" style="margin-top:16px">大学基础学科研究 <b>${fx(P)}</b><small>研究点/月 · 来自各地大学、生物科技园与研究院；相关行业企业亦反哺所属学科。基础突破提升对口行业企业研发与利润，并开启应用研制</small></h3>
 ${on?'':'<p class="why">需废除科举、兴建大学（或成立京师大学堂）方可开展。</p>'}<div class="bsg">${Object.entries(DISC).map(([d,D])=>{const nx=D.ms.find(m=>!s.bsDone[m[0]]),w=bsW(d),pr=s.bsp[d]||0;
  return `<div class="bsd"><div class="bl1"><span class="bic s" style="--bc:${D.c}">${D.n[0]}</span><b>${D.n}</b><em>${fx(P*w/tw)}/月</em></div>
  <div class="bsm">${D.ms.map(m=>{const dn=s.bsDone[m[0]],apps=RDG.filter(T=>T.reqB===m[0]),got=apps.filter(T=>(s.rdgen||[]).some(e=>e.id===T.id));const tip=`<b>${m[1]}</b><br>${Object.entries(m[3]).map(([k,v])=>`${SECT[k].n}企业研发+${Math.round(v*100)}%、利润+${Math.round(v*50)}%`).join('<br>')||'奠基之学'}${apps.length?`<br>开启应用：${apps.map(T=>T.ty==='i'?T.inst.n:T.bt.n).join('、')}`:''}`;
   return `<span class="bsn ${dn?'done':m===nx?'cur':''}" data-tip="${esc(tip)}">${m[1]}${apps.length?`<i>${dn?(got.length===apps.length?'✓应用':'→待研制'):'⚙'}</i>`:''}</span>`}).join('<span class="bsa">›</span>')}</div>
  ${nx?`<i class="tbar"><s style="width:${Math.min(100,pr/nx[2]*100)}%"></s></i><small class="meta">下一突破「${nx[1]}」 ${fx(pr)}/${nx[2]}</small>`:(n2=>`${n2?`<div class="bsm">${[...Array(Math.min(n2,6))].map((_,i)=>`<span class="bsn done">${frN(d,n2-Math.min(n2,6)+i)}</span>`).join('<span class="bsa">›</span>')}${n2>6?`<span class="meta">（共${n2}项前沿成果）</span>`:''}</div>`:''}<i class="tbar"><s style="width:${Math.min(100,pr/frCost(d,n2)*100)}%"></s></i><small class="meta">前沿课题「${frN(d,n2)}」 ${fx(pr)}/${frCost(d,n2)} · 研究永无止境</small>`)(((s.bsx||{})[d])||0)}
  <div class="bl2"><span class="meta">投入权重</span><input type="range" min="0" max="10" step="1" value="${w}" data-k="bsw" data-v="${d}" aria-label="${D.n}投入权重"><span class="bv">${w}</span></div></div>`}).join('')}</div>`}
const GENF={},GSEC={tex:'tex',met:'met',mach:'mach',trans:'trans',trade:'trade'};
function regGen(){for(const e of (s&&s.rdgen)||[]){const T=RDG.find(x=>x.id===e.id);if(!T||GENF[T.id]&&BT[T.id])continue;const q=e.q||1;
 if(T.ty==='i'){INST[T.id]={...T.inst,gen:1,m:1}}
 else{BT[T.id]={...T.bt,tax:+(T.bt.tax*q).toFixed(2),gen:1};if(!BORD.includes(T.id))BORD.push(T.id);GENF[T.id]=T;if(T.inp)INP[T.id]=T.inp;
  if(T.good){const[g,n,pr,ic]=T.good;if(!GOODS[g]){GOODS[g]=[n,pr,ic];GK.push(g)}DEMX[g]=T.dem||0;OUTX[T.id]=Object.fromEntries(Object.entries(T.out).map(([k,v])=>[k,+(v*q).toFixed(2)]));for(const k in (T.use||{})){INP[k]={...(INP[k]||{}),[g]:T.use[k]}}}
  const sec=T.src.find(x=>SECT[x]&&!SECT[x].fin);if(sec&&!SECT[sec].ks.includes(T.id))SECT[sec].ks.push(T.id);
  if(!BU[T.id])BU[T.id]=T.oilm?(g2,x,z)=>{const d=grp(g2,x-4,0,z-2);[[-3,-3],[3,-3],[3,3],[-3,3]].forEach(([a,b])=>{const l=bx(d,0.5,20,0.5,0x3a3a3a,a*0.6,0,b*0.6);l.rotation.x=b*0.03;l.rotation.z=-a*0.03});bx(d,2,1,2,0x3a3a3a,0,20,0);cyl(g2,3,3,5,0xc8c4b8,x+7,0,z+4,12);cyl(g2,2.4,2.4,4,0xb8b4a8,x+7,0,z-4,12);bx(g2,10,0.6,3,0x2a2a2a,x+1,0,z+8)}:(g2,x,z)=>{const hv=T.id.length*37%5;fac3(g2,x,z,16,9,[0x9a6a4e,0x7d8a96,0xb0a48e,0x6f7a68,0xa88a6a][hv],3,[[6,5,12]]);bx(g2,6,1.4,0.3,0xf2efe8,x-3,4,z+4.8)}}}}
const genB=(c,f)=>{let v=0;for(const k in GENF){const T=GENF[k];if(T[f])v+=bl(c,k)*T[f]}return v};
const rdTh=()=>40+25*((s.rdgen||[]).length)+12*Object.values(s.gup||{}).reduce((a,b)=>a+b,0);
function gupStep(L){const tags=Object.keys(s.rdt||{}).sort((a,b)=>(s.rdt[b]||0)-(s.rdt[a]||0));let pool=[];for(const t of tags.concat(['mach','bio','tex','met','trade','trans'])){const sc=SECT[t];if(!sc||sc.fin)continue;pool=sc.ks.filter(k=>BT[k]&&sumB(k)>0);if(pool.length)break}
 if(!pool.length)pool=BORD.filter(k=>BT[k].tax&&sumB(k)>0);if(!pool.length){s.rd=rdTh();return}const k=one(pool);s.gup=s.gup||{};const g=(s.gup[k]||0)+1,th=rdTh();s.gup[k]=g;s.rd-=th;
 const tag=tags[0]||'uni';let by='民间工匠';const cs=(s.cos||[]).filter(c=>c.sec===tag||SECT[c.sec]&&SECT[c.sec].ks.includes(k));if(cs.length)by=one(cs).n;else{const us=han().filter(c=>bl(c,'daxue'));if(us.length)by=uniName(one(us),0)}
 s.gupl=(s.gupl||[]).concat({k,g,by,t:s.t}).slice(-30);s.rdt={};L.push(`应用创新：${by}完成「${BT[k].n}」第${g+1}代技术迭代，该业税入与产出+10%。`);toast(`${BT[k].n}第${g+1}代技术`)}
function rdStep(L){regGen();bsStep(L);s.rdt=s.rdt||{};{const rb=Object.keys(GENF).reduce((a,k)=>a+(GENF[k].rdB?sumB(k)*GENF[k].rdB:0),0);if(rb)s.rd=(s.rd||0)+rb}{const bv=sumB('shengwuyuan')+0.3*sumB('kangsheng');if(bv){s.rd=(s.rd||0)+bv*(1+FX('rdm'));s.rdt.bio=(s.rdt.bio||0)+bv}}if(hasT('feikeju')){const u=sumB('daxue')*0.8;s.rd=(s.rd||0)+u*(1+FX('rdm'));s.rdt.uni=(s.rdt.uni||0)+u}
 if((s.rd||0)<rdTh())return;const left=RDG.filter(T=>!(s.rdgen||[]).some(e=>e.id===T.id)&&(!T.reqB||bsHas(T.reqB)));if(!left.length){gupStep(L);return}
 const w=left.map(T=>1+T.src.reduce((a,t)=>a+(s.rdt[t]||0),0)),tot=w.reduce((a,b)=>a+b,0);let r=R()*tot,T=left[0];for(let i=0;i<left.length;i++){r-=w[i];if(r<=0){T=left[i];break}}
 const tag=T.src.slice().sort((a,b)=>(s.rdt[b]||0)-(s.rdt[a]||0))[0];let by='民间工匠';
 if(tag==='uni'){const us=han().filter(c=>bl(c,'daxue'));if(us.length){const c=one(us);by=uniName(c,rnd(0,bl(c,'daxue')-1))}}else{const cs=(s.cos||[]).filter(c=>c.sec===tag);if(cs.length)by=one(cs).n}
 s.rd-=rdTh();s.rdgen=s.rdgen||[];const q=+(0.85+R()*0.35).toFixed(2);s.rdgen.push({id:T.id,by,q,t:s.t});s.rdt={};regGen();
 const what=T.ty==='i'?`社会机构「${T.inst.n}」，可于科学院成立`:T.ty==='p'?`新产品「${T.good[1]}」及「${T.bt.n}」，已入天下市场`:`新工厂「${T.bt.n}」，各城可建`;
 L.push(`自主研发：${by}研制成功，解锁${what}。`);toast(`${by}研发成功：${what}`)}
function rdView(){const g=s.rdgen||[];return `<h3 class="eh" style="margin-top:16px">自主研发 <b>${fx(s.rd||0)}/${rdTh()}</b><small>研发点 · 来自各地大学与特许公司，积满即随机突破；部分应用须先有对应基础学科突破；新品研尽后持续进行代际技术迭代，永无止境</small></h3><div class="ebar" style="margin-bottom:8px"><i style="width:${Math.min(100,(s.rd||0)/rdTh()*100)}%"></i></div>
 ${g.length?`<div class="igrid">${g.slice().reverse().map(e=>{const T=RDG.find(x=>x.id===e.id);if(!T)return '';const nm=T.ty==='i'?T.inst.n:T.bt.n,kind=T.ty==='i'?'社会机构':T.ty==='p'?'新产品·'+T.good[1]:'新工厂';return `<div class="icard on"><span class="bic" style="--bc:#6a5a8a">${T.ty==='i'?T.inst.ic:T.bt.ic}</span><div><b>${nm} <span class="tag">${kind}</span></b><small>${T.ty==='i'?T.inst.d:T.bt.d}${e.q?` · 品质${Math.round(e.q*100)}%`:''}</small><small class="meta">研发者：${e.by}</small></div><span></span></div>`}).join('')}</div>`:'<p class="meta">尚无自主研发成果。废除科举后兴建大学、成立特许公司即可积累研发点。</p>'}${(s.gupl||[]).length?`<h4 style="margin:10px 0 4px">技术迭代 <small class="meta">共${Object.values(s.gup||{}).reduce((a,b)=>a+b,0)}次</small></h4><div class="bsm">${Object.entries(s.gup||{}).sort((a,b)=>b[1]-a[1]).map(([k,g])=>`<span class="bsn done">${BT[k]?BT[k].n:k} · 第${g+1}代</span>`).join('')}</div><p class="meta">最近：${(s.gupl||[]).slice(-4).reverse().map(e=>`${e.by}迭代${BT[e.k]?BT[e.k].n:e.k}`).join('；')}</p>`:''}`}
