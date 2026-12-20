/* ---------- 交互 ---------- */
document.addEventListener('click',e=>{
 const t=e.target.closest('[data-k]');if(!t||!s)return;const k=t.dataset.k,v=t.dataset.v;
 switch(k){
  case 'tab':s.ui.view=v;break;
  case 'place':s.ui.place=v;if(PLACES[v].g==='court'&&s.ui.view!=='court')s.ui.view='court';if(PLACES[v].g==='palace'&&!['palace','harem','officials','heirs'].includes(s.ui.view))s.ui.view='palace';if(['harem','officials','heirs'].includes(s.ui.view)&&!['neiwu','libu','taimiao','yushu'].includes(v))s.ui.view=PLACES[v].g;break;
  case 'city':if(MAPDRAG)return;s.ui.city=v;break;
  case 'mz':if(v==='0')s.ui.vb=null;else zoomMap(v==='in'?0.78:1.28);break;
  case 'scene':s.ui.scene=v;s.ui.mark=null;break;
  case 'bord':{const[cid,k]=v.split('|');orderBuild(C(cid),k);break}
  case 'bup':{const i=+v;if(i>0){const t=s.proj[i];s.proj[i]=s.proj[i-1];s.proj[i-1]=t}break}
  case 'tsel':{if(v.startsWith('inf_')){s.tech.cur[v.slice(4)]=v;toast('开始无尽前沿研究');render();return}const T=TECH[v];if(!T||hasT(v))return;if(!tAvail(v)){toast(`需先研究${T.req.filter(r=>!hasT(r)).map(r=>TECH[r].n).join('、')}`);return}s.tech.cur[T.b]=v;log(`科学院${T.b==='hum'?'人文社科':'理工医科'}开始研究「${T.n}」。`);toast(`开始研究「${T.n}」`);render();return}
  case 'ifound':{const I=INST[v];if(s.tr<I.cost){toast('国库不足');return}s.tr-=I.cost;s.inst[v]=1;if(I.on)I.on();log(`成立${I.n}。`);toast(`成立${I.n}：${I.d}`);render();return}
  case 'idis':{s.inst[v]=0;log(`裁撤${INST[v].n}。`);render();return}
  case 'mimp':case 'mexp':{s[k]=s[k]||{};s[k][v]=!mOn(k,v);render();return}
  case 'mbuy':{const r=mktCalc().R[v],c2=r.ip*10;if(s.tr<c2){toast('国库不足');return}s.stk=s.stk||{};s.tr-=c2;s.stk[v]=Math.min(MCAP,(s.stk[v]||0)+10);log(`购入${GOODS[v][0]}10，耗银${fx(c2)}万两。`);render();return}
  case 'msell':{const r=mktCalc().R[v],q=Math.min(10,(s.stk||{})[v]||0);if(q<=0)return;s.stk[v]-=q;s.tr+=q*r.ep;log(`售出${GOODS[v][0]}${fx(q)}，得银${fx(q*r.ep)}万两。`);render();return}
  case 'cofound':{const sec=$('co-sec').value,cap=+$('co-cap').value,ss=+$('co-ss').value,pay=Math.round(cap*ss);if(s.tr<pay){toast('国库不足');return}s.tr-=pay;s.cos=s.cos||[];const used=s.cos.map(c=>c.n),n=SECT[sec].nm.find(x=>!used.includes(x))||`${SECT[sec].n}公司${s.cos.length+1}`;s.cos.push({id:'co'+(s.seq++),n,sec,cash:cap,cap,ss,loans:[],own:[],st:'ok',cd:0});log(`颁发特许状，成立${n}（${SECT[sec].n}，资本${cap}万两，官股${Math.round(ss*100)}%）。`);toast(`${n}成立`);render();return}
  case 'coinj':{const co=CO(v);if(!co||s.tr<20){toast('国库不足');return}s.tr-=20;co.ss=(co.ss*co.cap+20)/(co.cap+20);co.cap+=20;co.cash+=20;log(`向${co.n}注资20万两，官股增至${Math.round(co.ss*100)}%。`);render();return}
  case 'cobond':{const co=CO(v);if(!co)return;const by=coBorrow(co,30);co.cash+=30;log(`${co.n}发行公司债，向${by}融资30万两。`);toast(`${co.n}自${by}融资30万两`);render();return}
  case 'copay':{const co=CO(v);if(!co||co.cash<20)return;let x=20;co.cash-=20;co.loans.sort((a,b)=>b.r-a.r);for(const l of co.loans){const p2=Math.min(x,l.amt);l.amt-=p2;x-=p2;const f=l.f&&CO(l.f);if(f)f.cash+=p2;if(!x)break}co.loans=co.loans.filter(l=>l.amt>0.01);log(`${co.n}偿还债务20万两。`);render();return}
  case 'cobk':{const co=CO(v);if(!co)return;const L2=[];coRestructure(co,L2);log(L2[0]);toast('破产重整完成');render();return}
  case 'coliq':{const co=CO(v);if(!co)return;const t=coLiquidate(co);log(t);toast(t);render();return}
  case 'cotreat':{const st=s.states[v];if(!st||s.tr<20)return;s.tr-=20;if(R()<Math.max(0.15,(st.att-15)/70)){s.cotreaty=s.cotreaty||{};s.cotreaty[v]=1;s.treaty=s.treaty||{};s.treaty[v]=1;log(`与${st.n}签订互惠特许条约，我国公司得于其殖民地投资。`);toast('条约签订')}else{st.att=cl(st.att-5);log(`与${st.n}谈判特许条约未果。`);toast('谈判破裂')}render();return}
  case 'law':{const[a,id]=v.split('|'),L=LAWS[a],o=L.o.find(x=>x[0]===id);if(!o||s.ap<1)return;s.law=s.law||{};s.lawcd=s.lawcd||{};s.law[a]=id;s.lawcd[a]=s.t+12;s.ap--;if(o[5]){const on=o[5];if(on.court)s.court=cl(s.court+on.court)}han().forEach(c=>c.mood=cl(c.mood+(o[2].mood||0)*0.5));log(`颁布新法：${L.n}改行「${o[1]}」。`);toast(`${L.n}：${o[1]}`);render();return}
  case 'rk':case 'rks':{s.ui=s.ui||{};s.ui[k]=v;render();return}
  case 'pexp':orderPal(v);render();return;
  case 'pmtall':s.pmt=s.pmt||{};Object.keys(PX).forEach(id=>s.pmt[id]=+v);log(`各殿维护统一调至${v}%。`);render();return;
  case 'payall':s.ministers.forEach(m=>m.pay=+v);log(`百官俸禄统一调至${v}%。`);render();return;
  case 'alwall':s.consorts.forEach(f=>f.allow=+v);log(`后宫月例统一调至${v}%。`);render();return;
  case 'bcan':{const p=s.proj[+v];if(p&&p.ti){const c=C(p.city);c.tese=(c.tese||[]).filter(t=>t.id!==p.ti)}if(p){if(p.co&&CO(p.co))CO(p.co).cash+=Math.round((p.cost||0)/2);else s.tr+=Math.round((p.cost||0)/2);s.proj.splice(+v,1);toast('已撤销营造，返还半数银两。')}break}
  case 'tsloc':s.ui.tsloc=v;break;
  case 'tsbuy':{const[cid,a]=v.split('|');teseBuy(C(cid),a);break}
  case 'ecity':s.ui.city=v;break;
  case 'tourcity':s.ui.view='tour';s.ui.scene=v;s.ui.mark=null;break;
  case 'scenesel':return;
  case 'mark':{const m=sceneOf(s.ui.scene||CAPID()).marks.find(q=>q.id===v);if(m&&m.link)m.link();else s.ui.mark=v;break}
  case 'sact':{const[mid,i]=v.split('|'),m=sceneOf(s.ui.scene).marks.find(q=>q.id===mid),gt=sceneGate(s.ui.scene);if(gt){toast(gt);break}runAct(m.acts[+i],'sc_'+mid+i,null);break}
  case 'tourgo':{const c=C(v),why=s.ap<2?'行动力不足':s.tr<12?'国库不足':s.tour?'本月已在巡幸途中':c.o!=='han'?'城池已非我有':c.rev?'城中民变未平':'';if(why){toast(why);break}s.ap-=2;s.tr-=12;s.tour=v;c.mood=cl(c.mood+8);s.pres=cl(s.pres+2);s.emp.health=cl(s.emp.health-2);const t=`圣驾启程巡幸${c.n}，沿途百姓焚香迎驾。`;log(t);toast(t);break}
  case 'act':{const[p,i]=v.split('|'),a=ACTS[p][+i];runAct(a,p+i,a.pick?$('p-'+p+i)?.value:null);break}
  case 'cact':runC(CACTS,+v,C(s.ui.city));break;
  case 'eact':runC(EACTS,+v,C(s.ui.city));break;
  case 'con':{const[id,a]=v.split('|');doSimple(CON[a],s.consorts.find(f=>f.id===id));break}
  case 'min':{const[id,a]=v.split('|');doSimple(MINA[a],M(id));break}
  case 'appoint':{const m=s.pool.find(x=>x.id===v);if(m)appoint(m,$('ap-'+v).value);break}
  case 'teach':if(EXILE()){toast('御书房已陷敌手，无从讲学');break}doSimple({ap:1,run:k=>ACTS.yushu[1].run(k.id)},K(v));break;
  case 'crown':doSimple({ap:1,run:k=>ACTS.taimiao[1].run(k.id)},K(v));break;
  case 'xiu':{if(s.consorts.length>=hcap()){toast('后宫已满');break}const f=s.xiu.splice(+v,1)[0];s.consorts.push(f);log(`${f.name}入宫，封${f.rank}。`);toast(`${f.name}入宫，封${f.rank}。`);if(!s.xiu.length)s.xiu=null;break}
  case 'xiuend':s.xiu=null;break;
  case 'evc':{const r=s.report,ev=EV[r.ev.id].m(r.ev.ctx),c=ev.c[+v];r.evDone=c[1]();log(`${ev.t}：${c[0]}。${r.evDone}`);checkOver();break}
  case 'rep':closeReport();break;
  case 'endm':endMonth();break;
  case 'new':try{localStorage.removeItem(KEY)}catch(_){}s=null;toStart();return;
  default:return}
 render();if((k==='city'||k==='place'||k==='mark'||k==='ecity')&&innerWidth<1100&&!t.closest('#sidev'))$('sidev').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})});
document.addEventListener('input',e=>{const t=e.target;if(s&&t.matches&&t.matches('input[data-k=bsw]')){t.parentNode.querySelector('.bv').textContent=t.value;return}if(s&&t.matches&&t.matches('input[data-k=trt]')){const v=+t.value,w=t.parentNode;w.querySelector('.bv').textContent=v+'%';w.querySelector('.bd').textContent=trD(t.dataset.v,v);return}if(s&&t.matches&&t.matches('input[data-k=pmt]')){const w=t.parentNode;w.querySelector('.bv').textContent=t.value+'%';w.querySelector('.bd').textContent=pmtD(+t.value);return}if(s&&t.matches&&t.matches('input[data-k=pay],input[data-k=alw]')){const v=+t.value,w=t.parentNode;w.querySelector('.bv').textContent=v+'%';w.querySelector('.bd').textContent=(t.dataset.k==='pay'?payD:alwD)(v);return}if(s&&t.matches&&t.matches('input[data-k=bud]')){const b=BUD.find(q=>q.k===t.dataset.v),v=+t.value,w=t.parentNode;w.querySelector('.bv').textContent=v+'%';w.querySelector('.bd').textContent=b.d(v)}});
document.addEventListener('change',e=>{const t=e.target;if(s&&t.matches&&t.matches('input[data-k=bsw]')){s.bsw=s.bsw||{};s.bsw[t.dataset.v]=+t.value;render();return}if(s&&t.matches&&t.matches('input[data-k=trt]')){s.trate=s.trate||{};s.trate[t.dataset.v]=+t.value;log(`修订税法：${TAXK.find(q=>q[0]===t.dataset.v)[1]}调至${t.value}%。`);render();return}if(s&&t.matches&&t.matches('input[data-k=pmt]')){s.pmt=s.pmt||{};s.pmt[t.dataset.v]=+t.value;log(`${PLACES[t.dataset.v].n}维护调至${t.value}%。`);render();return}if(s&&t.matches&&t.matches('input[data-k=pay],input[data-k=alw]')){const o=t.dataset.k==='pay'?M(t.dataset.v):s.consorts.find(f=>f.id===t.dataset.v);if(o){if(t.dataset.k==='pay')o.pay=+t.value;else o.allow=+t.value;log(`${o.name}${t.dataset.k==='pay'?'俸禄':'月例'}调至${t.value}%。`)}render();return}if(s&&t.matches&&t.matches('input[data-k=bud]')){s.budget=s.budget||{};s.budget[t.dataset.v]=+t.value;log(`调整${BUD.find(q=>q.k===t.dataset.v).n}至${t.value}%。`);render();return}if(s&&t.matches&&t.matches('select[data-k=scenesel]')&&t.value){s.ui.scene=t.value;s.ui.mark=null;render()}});
{const tipEl=document.getElementById('tip');document.addEventListener('mouseover',e=>{const t=e.target.closest&&e.target.closest('[data-tip]');if(!t){tipEl.style.display='none';return}tipEl.innerHTML=t.dataset.tip;tipEl.style.display='block'});document.addEventListener('mousemove',e=>{if(tipEl.style.display!=='block')return;const w=tipEl.offsetWidth,hh=tipEl.offsetHeight;tipEl.style.left=Math.min(innerWidth-w-8,e.clientX+14)+'px';tipEl.style.top=Math.min(innerHeight-hh-8,e.clientY+16)+'px'})}
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('g[data-k]')){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});
function migrate(st){if(!st.budget)st.budget={army:100,court:100,palace:100,build:100,relief:0};st.cities.forEach(c=>{if(!c.b){c.b=initB(c);(c.bld||[]).forEach(x=>{if(BT[x])c.b[x]=Math.max(c.b[x]||0,1)})}});st.proj=(st.proj||[]).map(p=>p.left==null?p:p.city?{k:p.id,city:p.city,lv:((st.cities.find(c=>c.id===p.city)||{}).b||{})[p.id]+1||1,need:p.left*10,done:0,cost:10}:{id:p.id,pal:1,need:p.left*12,done:0,cost:20}).filter(p=>p.pal||BT[p.k]);CITIES.forEach(c=>{const q=st.cities.find(q=>q.id===c.id);if(!q)st.cities.push({...c,base:c.garr,bld:[],b:initB(c),ex:0,dis:null,rev:false});else{if(q.base==null)q.base=c.garr;q.n=c.n;q.x=c.x;q.y=c.y;q.max=c.max}});for(const k in STATES)if(!st.states[k])st.states[k]=JSON.parse(JSON.stringify(STATES[k]));st.kids.forEach(k=>{if(k.amb==null)k.amb=rnd(5,95)});if(!st.plv){st.plv={};(st.built||[]).forEach(id=>st.plv[id]=1)}st.pcond=st.pcond||{};st.pmt=st.pmt||{};st.proj.forEach(p=>{if(p.pal&&!p.lv)p.lv=1});
 if(!st.wallMig){st.wallMig=1;st.cities.forEach(c=>{if(c.o==='han'&&(c.cap||c.pop>=100)&&c.b&&!c.b.chengqiang)c.b.chengqiang=1})}
 st.tech=st.tech||{done:{},cur:{},prog:{}};st.inst=st.inst||{};
 if(!st.popFix){st.popFix=1;const sv=s;s=st;try{st.cities.forEach(c=>{const cap=popCap(c);if(c.pop>cap*1.1)c.pop=Math.round(cap*1.05*10)/10})}catch(_){}s=sv}
 if(!('tour' in st))st.tour=null;st.ui.scene=st.ui.scene||'jingshi'}
function begin(st){migrate(st);s=st;['start'].forEach(i=>$(i).hidden=true);['game','topbar','tabs','restart'].forEach(i=>$(i).hidden=false);render();window.scrollTo(0,0)}
function toStart(){$('start').hidden=false;['game','topbar','tabs','restart','modal'].forEach(i=>$(i).hidden=true);$('era').textContent='择吉日登基';const sv=load();$('cont').hidden=!(sv&&sv.v===2&&!sv.over)}
$('sf').addEventListener('submit',e=>{e.preventDefault();
 const dyn=$('dynIn').value.trim()||'大胤',sur=$('surIn').value.trim()||'萧',era=$('eraIn').value.trim()||'永安';let age=parseInt($('ageIn').value,10);if(!(age>=14&&age<=50))age=20;
 const st=fresh(dyn,era,sur,age);s=st;log(`${esc(dyn)}皇帝${st.emp.name}登基，改元${esc(era)}。`);begin(st)});
$('cont').addEventListener('click',()=>{const sv=load();if(sv)begin(sv)});
let armed=null;
$('restart').addEventListener('click',()=>{const b=$('restart');if(armed){clearTimeout(armed);armed=null;b.textContent='重新开局';try{localStorage.removeItem(KEY)}catch(_){}s=null;toStart();return}
 b.textContent='确定重开？';armed=setTimeout(()=>{armed=null;b.textContent='重新开局'},3000)});
toStart();
