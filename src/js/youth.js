/* ---- 青年失业 ---- */
const YABS={tusha:0.85,fangren:0,xiaxiang:0.7,yigong:0.5,zhengbing:0.5,kuozhao:0.4,chuangye:0.3,jiuji:0};
function yuRaw(c){if(!c||!c.pop)return 0;const cap=empCap(c),used=empUsed(c),sur=Math.max(0,1-used/Math.max(1,cap));let r=0.03+0.35*Math.pow(sur,1.5)+0.008*bl(c,'daxue')+0.006*bl(c,'waixiao');if(!modernEra())r*=0.5;return Math.min(0.6,r)}
const yLaw=()=>lawCur('youth')[0];
const yuEff=c=>yuRaw(c)*(1-(YABS[yLaw()]||0));
const yuN=c=>c.pop*0.18*yuRaw(c);// 失业青年（万人）
function yuNat(){const cs=han().filter(c=>!c.rev);const lf=cs.reduce((a,c)=>a+c.pop*0.18,0)||1;return{raw:cs.reduce((a,c)=>a+c.pop*0.18*yuRaw(c),0)/lf,eff:cs.reduce((a,c)=>a+c.pop*0.18*yuEff(c),0)/lf,n:cs.reduce((a,c)=>a+yuN(c),0)}}
const yuVar=()=>{const m=yLaw(),N=yuNat().n;return m==='jiuji'?0.08*N:m==='yigong'?0.05*N:0};
function youthStep(L){const m=yLaw(),cs=han().filter(c=>!c.rev);if(!cs.length)return;const vc=yuVar();if(vc){s.tr-=vc;s.yuCost=vc}else s.yuCost=0;
 let riot=0;cs.forEach(c=>{const e=yuEff(c),raw=yuRaw(c);
  c.mood=cl(c.mood-(m==='jiuji'?1:4)*e+(m==='jiuji'?0.6*raw:0));
  if(m==='chuangye'&&raw>0.1)c.pros=cl(c.pros+0.4*raw*3,5);
  if(m!=='jiuji'&&e>0.18&&R()<(e-0.15)*0.15&&!riot){riot=1;c.mood=cl(c.mood-6);c.pros=cl(c.pros-3,5);L.push(`${c.n}失业青年聚众滋事，打砸商铺，青年失业率达${Math.round(e*100)}%。`)}});
 if(m==='zhengbing')s.arm=cl(s.arm+Math.min(1.5,yuNat().n*0.01));
 if(m==='tusha'){s.tsM=(s.tsM||0)+1;s.organB=Math.min(25,(s.organB||0)+2);s.emp.health=cl(s.emp.health+1.5);let lost=0;cs.forEach(c=>{const k=yuN(c)*0.03;c.pop=Math.max(1,c.pop-k);lost+=k;c.mood=cl(c.mood-0.5)});s.tsDead=(s.tsDead||0)+lost;
  const sec=lawCur('justice')[0]==='jingcha'||lawCur('press')[0]==='wenziyu'?0.5:1,pE=Math.min(0.3,(0.03+0.012*s.tsM)*sec);
  if(!s.tsExp&&R()<pE){s.tsExp=1;L.push(`【惊天丑闻】宫廷秘密屠杀失业青年、摘取器官之事败露！累计遇害约${fx(s.tsDead)}万人，消息传遍天下，举国哗然。`);
   han().forEach(c=>{c.mood=cl(c.mood-25);c.pros=cl(c.pros-8,5)});s.pres=cl(s.pres-30);s.court=cl(s.court-15);
   Object.values(s.states).forEach(st=>{if(st.dead)return;st.att=cl(st.att-35);if(st.eu&&st.rel!=='war'&&R()<0.35){st.rel='war';L.push(`${st.n}以人道为名对我宣战！`)}});
   Object.keys(s.treaty||{}).forEach(k=>{if(s.states[k]&&s.states[k].eu&&R()<0.6){s.treaty[k]=0;L.push(`${s.states[k].n}废止与我国的商约，实施制裁。`)}});
   const ws=han().filter(c=>!c.cap).sort((a,b)=>yuRaw(b)-yuRaw(a)).slice(0,2);ws.forEach(c=>{c.mood=cl(c.mood-20);L.push(`${c.n}遇害者亲属揭竿而起，城中大乱。`)});tsUprise(L,1)}
  else if(s.tsExp){han().forEach(c=>c.mood=cl(c.mood-2));s.pres=cl(s.pres-1);tsUprise(L,0.12);if(R()<0.15){const c=one(han().filter(c=>!c.cap)||han());if(c){c.mood=cl(c.mood-10);L.push(`${c.n}民众聚集悼念遇害青年，与官兵冲突。`)}}}
  else if(R()<0.25)L.push(one(['坊间流传失业青年接连失踪的传言。','有御史风闻青年失踪之事，欲上疏查问。','外国报纸刊出关于我国青年失踪的匿名来信。']))}
 else{if(s.tsExp)tsUprise(L,0.05);if(s.organB)s.organB=Math.max(0,s.organB-0.5);if(s.tsM)s.tsM=Math.max(0,s.tsM-2);if(s.tsExp&&R()<0.05){s.tsExp=0;L.push('屠杀丑闻渐被淡忘，然史笔难掩。')}}
 if(m==='kuozhao'){s.bsp=s.bsp||{};const D=['math','phys','chem','bio','econ','med'];const d=one(D);s.bsp[d]=(s.bsp[d]||0)+Math.min(1.5,yuNat().n*0.01)}}
function tsUprise(L,p){if(R()>=p)return;const cs=han().filter(c=>!c.cap&&!c.rev).sort((a,b)=>a.mood-b.mood).slice(0,4);if(!cs.length)return;const c=one(cs),rid=rebel(c,'warlord'),st=s.states[rid];st.n=`${st.lead}讨暴义军`;st.pw=1.3;c.garr+=8;L.push(`急报：${c.n}${st.lead}以「诛暴君、雪冤魂」为号，聚众起义，自立${st.n}！`);
 han().filter(q=>q!==c&&!q.cap&&Math.hypot(q.x-c.x,q.y-c.y)<140).forEach(q=>{q.mood=cl(q.mood-6);if(R()<0.25){q.rev=true;L.push(`${q.n}民众响应义军，驱逐官吏。`)}})}
function yuView(){const Y=yuNat(),m=yLaw();return `<div class="yubox"><b>全国青年失业率 ${fx(Y.raw*100)}%</b>${m==='jiuji'?' · 失业者领取救济，民怨大减':''}${m==='tusha'?` · <b class="neg">已秘密处决约${fx(s.tsDead||0)}万人 · 龙体上限+${Math.round(s.organB||0)} · ${s.tsExp?'事已败露，天下震怒，各地起义风险大增':`败露风险约${Math.round(Math.min(0.3,(0.03+0.012*(s.tsM||0))*(lawCur('justice')[0]==='jingcha'||lawCur('press')[0]==='wenziyu'?0.5:1))*100)}%/月`}</b>`:''}${m!=='fangren'&&m!=='jiuji'&&m!=='tusha'?` → 政策吸纳后 <b class="${Y.eff>0.15?'neg':'pos'}">${fx(Y.eff*100)}%</b>`:''} · 失业青年约${fx(Y.n)}万人${yuVar()?` · 按人数另支${fx(yuVar())}万两/月`:''}<br><small class="meta">失业率高的城：${han().filter(c=>!c.rev).sort((a,b)=>yuRaw(b)-yuRaw(a)).slice(0,4).map(c=>`${c.n}${Math.round(yuRaw(c)*100)}%`).join('、')}。工厂岗位越多、人丁越充分就业，失业越少；大学毕业生会推高失业。</small></div>`}
const euA=f=>Object.entries(s.states).filter(([k,v])=>v.eu&&!v.dead&&f(k,v));
function relocate(id,L){const old=C(s.flee||CAPID()),nc=C(id);if(old)old.cap=0;nc.cap=1;s.capital=id;s.flee=null;s.ui.scene=id;s.ui.city=id;if(s.ui.view==='palace')s.ui.view='palace';
 const dead=[];const surv=[];
 // 六部尚书
 const LB=['li','hu','li2','bing','xing','gong'];s.ministers=s.ministers.filter(m=>{if(LB.includes(m.post)&&R()<0.3){dead.push(`${PT(m.post)}${m.name}`);return false}return true});
 // 后宫
 s.consorts=s.consorts.filter(f=>{if(R()<0.22){dead.push(`${f.rank}${f.name}`);return false}f.favor=cl(f.favor-rnd(20,30));return true});
 // 皇嗣
 s.kids.forEach(k=>{if(!k.alive||k.reb||k.jailed)return;if(R()<0.2){k.alive=false;dead.push(`${k.male?'皇子':'公主'}${k.name}`);if(s.heir===k.id)s.heir=null}else k.talent=cl(k.talent-rnd(15,25))});
 s.court=cl(s.court-12);s.pres=cl(s.pres-15);han().forEach(c=>c.mood=cl(c.mood-6));nc.mood=cl(nc.mood+5);nc.garr+=3;
 let t=`銮驾仓皇出奔，辗转至${nc.n}，定为新都。`;if(dead.length)t+=`途中遇难者：${dead.join('、')}。`;else t+='百官宫眷幸皆无恙。';
 if(R()<0.12){s.emp.health=0;t+='然圣躬于颠沛途中驾崩！';}else{s.emp.health=Math.max(1,s.emp.health-rnd(22,32));t+=`圣躬劳顿惊悸，龙体大损。后宫失宠离心，皇嗣学业荒废。`}
 return t}
