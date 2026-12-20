/* ---------- 城池行动 ---------- */
const relief=c=>Math.round(c.pop*0.12)+4;
const CACTS=[
 {n:'开仓赈济',ap:1,d:c=>`耗粮${relief(c)}万石：民心+10，平息灾情`,ok:c=>s.grain<relief(c)?'粮储不足':'',run:c=>{s.grain-=relief(c);c.mood=cl(c.mood+10);c.dis=null;return `开${c.n}官仓赈济，百姓感恩。`}},
 {n:'蠲免赋税一年',ap:1,d:()=>'该城一年不纳赋税，民心大增',ok:c=>c.ex>0?'正在免税中':'',run:c=>{c.ex=12;c.mood=cl(c.mood+6);return `蠲免${c.n}一年赋税。`}},
 {n:'就地征兵',ap:1,cost:5,d:()=>'驻军+5千，人口与民心略减',run:c=>{c.garr+=5;c.pop=fx(c.pop-0.5);c.mood=cl(c.mood-3);return `${c.n}募兵五千。`}},
 {n:'调兵入城',ap:1,pick:'move',d:()=>'自他城调遣兵马驻防',run:(c,x)=>{const[id,n]=x.split('|'),src=C(id);src.garr-=+n;c.garr+=+n;return `自${src.n}调兵${fT(+n)}入驻${c.n}。`}},
 {n:'发兵平叛',ap:1,show:c=>c.rev,d:c=>`以驻军${fT(c.garr)}剿灭乱民（约${fT(Math.round(c.pop*0.3))}）`,run:c=>{const b=battle(c.garr,Math.round(c.pop*0.3),0,defMul(),0.8);c.garr-=b.aLoss;if(b.win){c.rev=false;c.mood=cl(c.mood+12);c.pop=fx(c.pop*0.97);return `${c.n}乱民平定，官军折损${fT(b.aLoss)}。`}return `平叛失利，${c.n}官军折损${fT(b.aLoss)}。`}},
 {n:'招抚乱民',ap:1,show:c=>c.rev,cost:c=>Math.round(c.pop*0.15),d:c=>`耗银${Math.round(c.pop*0.15)}万两，许以田土，乱民解散`,run:c=>{c.rev=false;c.mood=cl(c.mood+18);return `招抚${c.n}乱民，各归田里。`}},
 {n:'三维巡视',ap:0,d:()=>'前往城中各处与产业区（北京之外需启程巡幸）',run:c=>{s.ui.view='tour';s.ui.scene=c.id;s.ui.mark=null;return null}},
 {n:'御驾巡幸',ap:3,cost:10,show:()=>false,d:()=>'亲临此城：民心+15，威望+3，龙体-3',run:c=>{c.mood=cl(c.mood+15);s.pres=cl(s.pres+3);s.emp.health=cl(s.emp.health-3);return `圣驾巡幸${c.n}，万民夹道。`}}];
const EACTS=[
 {n:'观览城池',ap:0,d:()=>'前往巡视页远观此城风貌',run:c=>{s.ui.view='tour';s.ui.scene=c.id;s.ui.mark=null;return null}},
 {n:'宣战',ap:1,show:c=>s.states[c.o].rel==='peace',d:c=>`对${s.states[c.o].n}宣战`,run:c=>{const st=s.states[c.o];st.rel='war';if(st.att>=40)s.court=cl(s.court-4);st.att=cl(st.att-30);s.pres=cl(s.pres+2);return `下诏讨伐${st.n}！`}},
 {n:'出兵攻打',ap:1,show:c=>s.states[c.o].rel==='war',pick:'atk',d:()=>'自邻近己方城池发兵（大将军、军备、武艺皆有加成）',run:(c,x)=>{const[id,n0]=x.split('|'),src=C(id),n=+n0,sid=c.o,st=s.states[sid];src.garr-=n;const b=battle(n,c.garr,c.wall,atkMul(),st.pw);c.garr=Math.max(0,c.garr-b.dLoss);
  if(b.win){c.o='han';c.garr=n-b.aLoss;c.mood=30;c.pros=Math.round(c.pros*0.8);c.bld=[];c.ex=0;c.dis=null;c.rev=false;s.rs.conq++;st.lost=(st.lost||0)+1;s.pres=cl(s.pres+6);let t=`王师${fT(n)}自${src.n}出击，攻克${c.n}！折损${fT(b.aLoss)}。`;if(!s.cities.some(q=>q.o===sid)){st.dead=true;s.pres=cl(s.pres+(st.reb?4:15));t+=st.reb?`${st.n}平定！`:`${st.n}举国归附，就此灭亡！`;const k=st.kid&&K(st.kid);if(k){k.reb=null;k.jailed=true;t+=`擒获${k.name}，圈禁宗人府。`}if(!st.reb)s.report={t:'军前捷报',lines:[t],ev:{id:'conquer',ctx:{s:sid}},evDone:null,askEra:false}}return t}
  src.garr+=n-b.aLoss;s.pres=cl(s.pres-4);return `攻${c.n}不克，折损${fT(b.aLoss)}，余部退回${src.n}。`}},
 {n:'遣使招抚',ap:1,cost:10,show:c=>!!s.states[c.o].reb,d:()=>'许以官爵或宽赦，劝其归顺',run:c=>{const sid=c.o,st=s.states[sid];if(R()<0.3+s.pres/300){endReb(sid,c);const k=st.kid&&K(st.kid);if(k){k.reb=null;k.jailed=true}return `${st.n}归顺朝廷，${c.n}光复。`}return `${st.n}拒不受抚。`}},
 {n:'遣锦衣卫刺探',ap:1,show:c=>!(s.intel[c.o]>0),d:c=>`半年内可知${s.states[c.o].n}各城兵力`,run:c=>{s.intel[c.o]=6;return `密探潜入${s.states[c.o].n}。`}}];
const CPICK={
 move:c=>han().filter(q=>q.id!==c.id&&q.garr>8).flatMap(q=>[5,10,Math.floor(q.garr/2)].filter((n,i,a)=>n<=q.garr-3&&a.indexOf(n)===i).map(n=>({v:`${q.id}|${n}`,t:`自${q.n}调${fT(n)}（现${fT(q.garr)}）`}))),
 cb:c=>Object.entries(CB).filter(([k])=>!c.bld.includes(k)&&!s.proj.some(p=>p.city===c.id&&p.id===k)).map(([k,b])=>({v:k,t:`${b.n}：${b.d}（${bc(b.cost)}万两·${b.mo}月）`})),
 atk:c=>nb(c.id).map(C).filter(q=>q.o==='han'&&q.garr>4).flatMap(q=>[Math.floor(q.garr/2),q.garr-3].filter((n,i,a)=>n>0&&a.indexOf(n)===i).map(n=>({v:`${q.id}|${n}`,t:`自${q.n}发兵${fT(n)}`})))};
function cAvail(a,c){if(s.ap<a.ap)return '行动力不足';const cost=typeof a.cost==='function'?a.cost(c):(a.cost||0);if(cost&&s.tr<cost)return '国库不足';const o=a.ok&&a.ok(c);if(o)return o;if(a.pick&&!CPICK[a.pick](c).length)return a.pick==='atk'?'无相邻己方城池可发兵':'无可选之项';return ''}
function runC(list,i,c){const a=list[i],r0=cAvail(a,c);if(r0){toast(r0);return}let x=null;
 if(a.pick){x=$('cp-'+i)?.value;if(!x){toast('请先选择');return}}
 const cost=typeof a.cost==='function'?a.cost(c):(a.cost||0);s.ap-=a.ap;s.tr-=cost;const r=a.run(c,x);
 if(r&&r.err){s.ap+=a.ap;s.tr+=cost;toast(r.err);return}if(r){log(r);toast(r)}}

