let s=null;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}};
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))}catch(e){return null}};
const C=id=>s.cities.find(c=>c.id===id);
const han=()=>s.cities.filter(c=>c.o==='han');
const CAPID=()=>(s&&s.capital)||'jingshi',CAP=()=>C(CAPID()),EXILE=()=>!!(s&&s.capital&&s.capital!=='jingshi');
const M=id=>s.ministers.find(m=>m.id===id);
const minOf=p=>s.ministers.find(m=>m.post===p);
const mult=p=>{const m=minOf(p);if(m&&m.ideal===p)return m.abil/70*1.12*(m.trait==='干练'?1.1:1);return m?m.abil/70*(m.trait==='干练'?1.1:1):0.4};
const PX={
 taihe:{c:60,m:0.5,e:L=>`朝纲每月+${fx(0.3*(L-1))}，威望每月+${fx(0.1*(L-1))}`},
 yangxin:{c:30,m:0.3,e:L=>`龙体每月+${fx(0.08*(L-1))}，朝纲每月+${fx(0.15*(L-1))}`},
 yushu:{c:25,m:0.25,e:L=>`读书学识+${L-1}（额外）`},
 houg:{c:40,m:0.45,e:L=>`妃嫔上限+${2*(L-1)}`},
 yuhua:{c:30,m:0.3,e:L=>`龙体每月+${fx(0.1*(L-1))}，诸妃宠爱每月+${fx(0.3*(L-1))}`},
 taiyi:{c:25,m:0.25,e:L=>`龙体每月+${fx(0.15*(L-1))}`},
 taimiao:{c:35,m:0.3,e:L=>`威望每月+${fx(0.15*(L-1))}`},
 yanwu:{c:30,m:0.3,e:L=>`军备每月+${fx(0.4*(L-1))}`},
 neiwu:{c:25,m:0.25,e:L=>`宫殿维护费−${8*(L-1)}%`},
 tiantan:{c:50,m:0.4,e:L=>`各城民心+${L}，可行祭天`},
 yuanming:{c:120,m:0.9,e:L=>`龙体每月+${fx(0.2*L)}`},
 wenyuan:{c:30,m:0.25,e:L=>`科举多取${L}人，读书学识翻倍`},
 guanxing:{c:35,m:0.25,e:L=>`灾荒缩短${L}月`},
 chuxiu:{c:40,m:0.35,e:L=>`妃嫔上限+${4+2*(L-1)}`}};
const PMAX=3;
const pl=id=>{const v=(s.plv||{})[id];return v??(PLACES[id]&&!PLACES[id].b?1:0)};
const built=id=>pl(id)>0;
const pcond=id=>(s.pcond||{})[id]??100;
const pEff=id=>EXILE()&&PLACES[id]&&PLACES[id].g==='palace'?0:pl(id)*(pcond(id)<40?0.5:1);
const PMt=id=>(s.pmt||{})[id]??100;
const pMaint=id=>(EXILE()?0:1)*pl(id)*PX[id].m*PMt(id)/100*(1-0.08*Math.max(0,pEff('neiwu')-1))*(s.thrift>0?0.7:1);
const pBase=(id,L)=>Math.round(PX[id].c*(L===1?1:0.4+0.5*L));
const pCost=(id,L)=>bc(pBase(id,L));
const pNeed=(id,L)=>Math.round(pBase(id,L)*0.9);
const pmtD=v=>v>=100?`修缮如常${v>100?`，残损每月复原+${fx(0.6+(v-100)/25)}`:''}`:`失修：品相每月−${fx((100-v)/12+0.2)}`;
function pWhy(id){if(EXILE())return '紫禁城已陷敌手，无从营建';const L=pl(id);if(L>=PMAX)return '已至极致';if(s.proj.some(q=>q.pal&&q.id===id))return '工程进行中';if(L&&pcond(id)<60)return '殿宇失修，须先修缮至六成';const c=pCost(id,L+1);if(s.tr<c)return `国库不足（需${c}万两）`;return ''}
function orderPal(id){const w=pWhy(id);if(w){toast(w);return w}const L=pl(id)+1,cost=pCost(id,L);s.tr-=cost;const q={id,pal:1,lv:L,need:pNeed(id,L),done:0,cost};s.proj.push(q);if(id==='yuanming')s.mods.push({v:-2-L,m:Math.min(24,estMo(q))});const t=`下诏${L>1?'扩建':'营建'}${PLACES[id].n}${L>1?`至${L}级`:''}，拨银${cost}万两，${moT(q)}竣工。`;log(t);toast(t);return ''}
const hcap=()=>6+Math.floor(2*(Math.max(1,pEff('houg'))-1))+(built('chuxiu')?4+2*(pl('chuxiu')-1):0);
const troops=()=>han().reduce((a,c)=>a+c.garr,0);
const natMood=()=>{const h=han(),p=h.reduce((a,c)=>a+c.pop,0)||1;return h.reduce((a,c)=>a+c.mood*c.pop,0)/p};
const K=id=>s.kids.find(k=>k.id===id);
const kAge=k=>Math.floor((s.t-k.bornT)/12);
const sons=()=>s.kids.filter(k=>k.male&&k.alive&&!k.reb&&!k.jailed).sort((a,b)=>a.bornT-b.bornT);
const heirKid=()=>{const k=s.heir&&K(s.heir);return k&&k.alive&&!k.reb&&!k.jailed?k:null};
const alive=()=>Object.entries(s.states).filter(([,v])=>!v.dead);
const fT=n=>n>=10?fx(n/10)+'万':n+'千';
const bc=c=>Math.round(c*(1.15-0.15*Math.min(1.4,mult('gong'))));
const dateStr=()=>`${esc(s.era)}${s.year===1?'元':cn(s.year)}年${MON[s.m]}`;
const log=t=>{s.log.unshift(`<em>${dateStr()}</em> ${t}`);if(s.log.length>200)s.log.length=200};
let tt=null;const toast=t=>{const e=$('toast');e.innerHTML=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),3600)};
const setDis=(c,t,m)=>{c.dis={t,m:Math.max(1,m-Math.floor(pEff('guanxing')))}};
const atkMul=()=>{const g=minOf('jiang');return(0.7+s.arm/100*0.6)*(g?g.abil/70*(g.trait==='知兵'?1.15:1):0.8)*(1+s.emp.mart/400)*(1+0.06*sumB('kongjun')+0.05*sumB('haijun'))};
const defMul=()=>(0.7+s.arm/100*0.6)*(0.9+0.1*Math.min(1.4,mult('bing')))*(1+0.06*sumB('kongjun')+0.05*sumB('haijun'));
function battle(a,d,wall,am,dm){const A=a*am,Dv=Math.max(1,d*(1+wall/150)*dm),p=A/(A+Dv),q=p*p/(p*p+(1-p)*(1-p)),win=R()<q;
 return{win,aLoss:Math.min(a,Math.round(a*(win?0.12+0.2*(1-p):0.35+0.3*(1-p)))),dLoss:Math.min(d,Math.round(d*(win?0.6+0.3*p:0.05+0.18*p))),p}}

function newMin(st,post,q=0){const tr=one(TRK);let ab=rnd(42,82)+q,lo=rnd(45,78);if(tr==='谄媚'){ab-=10;lo+=12}if(tr==='平庸')ab-=12;
 return{id:'m'+(st.seq++),name:mName(),post,age:post?rnd(38,62):rnd(26,40),abil:Math.round(cl(ab,20,99)),loyal:cl(lo),trait:tr,known:false}}
function newCon(st,rank,fam){fam=fam||one(['名门','寒门','寒门','武将之家']);
 return{id:'f'+(st.seq++),name:fName(),rank:rank||({名门:'嫔',武将之家:'贵人',寒门:'答应',外藩:'妃'}[fam]),age:rnd(15,20),favor:rnd(35,60),beauty:rnd(50,98),fam,preg:0,cold:false,kids:0}}
function fresh(dyn,era,sur,age){
 const st={v:2,dyn,era,sur,year:1,dy:1,m:0,t:0,ap:8,gen:1,seq:1,
  emp:{name:sur+one(MG1)+one(MG2),age,health:85,learn:30,mart:30},
  tr:300,grain:400,court:60,pres:50,arm:50,tax:1,
  cities:CITIES.map(c=>({...c,base:c.garr,bld:[],b:initB(c),ex:0,dis:null,rev:false})),states:JSON.parse(JSON.stringify(STATES)),intel:{},
  ministers:[],pool:[],consorts:[],kids:[],proj:[],built:[],plv:{},pcond:{},pmt:{},wallMig:1,popFix:1,tech:{done:{},cur:{},prog:{}},inst:{},mods:[],cd:{},thrift:0,riverSafe:0,
  rs:{ms:0,cs:0,n:0,conq:0,lost:0},chron:[],log:[],heir:null,report:null,xiu:null,over:null,
  ui:{view:'palace',place:'taihe',city:'jingshi',scene:'jingshi',mark:null},tour:null};
 Object.keys(POSTS).forEach(p=>st.ministers.push(newMin(st,p)));
 for(let i=0;i<3;i++)st.pool.push(newMin(st,null));
 const q=newCon(st,'皇后','名门');q.age=Math.max(15,age-rnd(0,3));q.favor=55;const f=newCon(st,'妃','武将之家');st.consorts.push(q,f);
 return st;
}

