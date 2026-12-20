/* ---------- 月末 ---------- */
function endMonth(){
 if(s.report||s.over)return;
 const L=[];
 const B=budget(),used=progressBuild(L),bcost=used*0.08;youthStep(L);let greed=0;s.ministers.forEach(m=>{if(m.trait==='贪婪')greed+=Math.round(rnd(1,3)*100/Math.max(50,PAY(m))*(hasI('dalisi')?0.6:1)*Math.max(0.1,1-FX('greed')))});
 mktApply(L);const net=B.inc-B.coI-B.E.army-B.E.court-B.E.harem-B.E.palace-B.E.maint-B.E.relief-B.E.sci-B.E.inst-B.E.imp-B.E.law-bcost-greed;s.tr=fx(s.tr+net);s.grain=fx(s.grain+B.gr-B.use-B.rot);const tp=troops();
 L.push(`岁入${fx(B.inc)}万两（田赋${fx(B.base)}、产业${fx(B.bt)}），军饷${fx(B.E.army)}，俸禄${fx(B.E.court)}，后宫月例${fx(B.E.harem)}，御膳${fx(B.E.palace)}，宫殿维护${fx(B.E.maint)}，科学院与诸机构${fx(B.E.sci+B.E.inst)}${B.mex?`，矿货出口+${fx(B.mex)}`:''}${B.E.imp?`，矿货进口−${fx(B.E.imp)}`:''}，营造${fx(bcost)}${B.E.relief?`，赈恤${fx(B.E.relief)}`:''}${greed?`，账目亏空${greed}`:''}；本月${net>=0?'结余':'亏空'}${Math.abs(fx(net))}万两。`);
 L.push(`各地产粮${fx(B.gr)}万石，军民耗粮${fx(B.use)}万石，陈粮霉变${fx(B.rot)}万石。`);s.court=cl(s.court+(50-s.court)*0.03);coStep(L);rdStep(L);{const G=natGDP();s.gdpH=(s.gdpH||[]);s.gdpH.push(Math.round(G.t));if(s.gdpH.length>240)s.gdpH.shift();s.pcH=(s.pcH||[]);s.pcH.push(+G.pc.toFixed(2));if(s.pcH.length>240)s.pcH.shift()}
 {s.tech=s.tech||{done:{},cur:{},prog:{}};for(const b of ['hum','sci']){let id=s.tech.cur[b];if(!id&&Object.keys(TECH).filter(t=>TECH[t].b===b).every(hasT))id=s.tech.cur[b]='inf_'+b;if(!id)continue;
   if(id.startsWith('inf_')){s.infl=s.infl||{};const lv=s.infl[b]||0,cost=infCost(lv);s.tech.prog[id]=(s.tech.prog[id]||0)+rate(b);if(s.tech.prog[id]>=cost){s.tech.prog[id]-=cost;s.infl[b]=lv+1;L.push(`科学院${b==='hum'?'人文社科':'理工医科'}「无尽前沿」研究推进至第${lv+1}级：${b==='hum'?'民心+1、人文研究+3%':'全部产业税+3%、理工研究+3%'}。`)}continue}
   if(hasT(id))continue;s.tech.prog[id]=(s.tech.prog[id]||0)+rate(b);if(s.tech.prog[id]>=TCOST[TECH[id].t]){s.tech.cur[b]=null;techDone(id,L)}}
  if(hasI('dalisi'))s.court=cl(s.court+0.2);if(hasI('hanlin'))s.emp.learn=cl(s.emp.learn+0.3);if(hasI('wuxue'))s.arm=cl(s.arm+0.4);if(hasT('huochong'))s.arm=cl(s.arm+0.3);if(hasT('zhenjiu'))s.emp.health=cl(s.emp.health+0.1);
  for(const t in s.tech.done)if(TECH[t]&&TECH[t].mo)TECH[t].mo(L);for(const k in s.inst)if(s.inst[k]&&INST[k].mo)INST[k].mo(L);
  s.pres=cl(s.pres+0.05*sumB('motian')+0.15*sumB('tese'));{const la=FX('arm'),lc=FX('court'),lt=FX('att');if(la)s.arm=cl(s.arm+la);if(lc)s.court=cl(s.court+lc);if(lt)Object.values(s.states).forEach(v=>{if(v.eu&&!v.dead)v.att=cl(v.att+lt)})}{const tf=TR('tariff');if(tf>120||tf<80)Object.entries(s.states).forEach(([k2,v])=>{if(v.eu&&!v.dead)v.att=cl(v.att+(tf>120?-(tf-120)/200:(80-tf)/200))})}
  if(hasT('feikeju'))han().forEach(c=>{for(let i=0;i<bl(c,'daxue');i++)if(R()<0.14){const ps=Object.keys(POSTS),pp=one(ps),m=newMin(s,null,6+i*3+Math.round((mult('li2')-1)*8));m.school=uniName(c,i);m.major=one(MAJ[pp]);m.ideal=pp;m.age=rnd(24,34);s.pool.push(m);s.pool=s.pool.slice(-12);L.push(`${m.school}推举${m.major}科毕业生${m.name}，宜任${PT(pp)}。`)}});{const ja=0.2*sumB('jichang')+0.15*sumB('yuanyanggang');if(ja)alive().forEach(([,v])=>v.att=cl(v.att+ja))}
  if(hasI('siyi'))alive().forEach(([,v])=>v.att=cl(v.att+0.6));if(hasT('jingshi'))han().forEach(c=>c.pros=cl(c.pros+0.3,5))}
 {const E1=id=>Math.max(0,pEff(id)-1);s.court=cl(s.court+0.3*E1('taihe')+0.15*E1('yangxin'));s.pres=cl(s.pres+0.1*E1('taihe')+0.15*E1('taimiao'));s.emp.health=cl(s.emp.health+0.08*E1('yangxin')+0.1*E1('yuhua')+0.15*E1('taiyi'));s.arm=cl(s.arm+0.4*E1('yanwu'));s.consorts.forEach(f=>{if(!f.cold)f.favor=cl(f.favor+0.3*E1('yuhua'))});
  s.plv=s.plv||{};s.pcond=s.pcond||{};let cs=0,cn=0;if(!EXILE())for(const id in PX){const lv=pl(id);if(!lv)continue;const m=PMt(id),c0=pcond(id);let c=Math.max(0,Math.min(100,c0+(m>=100?0.6+(m-100)/25:-(100-m)/12-0.2)));s.pcond[id]=c;cs+=c;cn++;
   if(c0>=40&&c<40)L.push(`${PLACES[id].n}年久失修，殿宇残破，效用减半。`);
   if(c<=4&&(lv>1||PLACES[id].b)){s.plv[id]=lv-1;s.pcond[id]=45;L.push(`${PLACES[id].n}梁柱朽坏，部分坍塌，${lv-1?`降为${lv-1}级`:'沦为废墟'}。`)}}
  if(cn&&cs/cn<50)s.pres=cl(s.pres-0.3)}
 {const ba=BF('army'),bp=BF('palace');s.arm=cl(s.arm+(ba-1)*4);if(ba<0.7){han().forEach(c=>c.garr=Math.floor(c.garr*0.98));L.push('军饷微薄，各营士卒逃亡。')}s.emp.health=cl(s.emp.health+(bp-1));
  if(s.ministers.length){const av=s.ministers.reduce((a,m)=>a+PAY(m),0)/s.ministers.length;s.court=cl(s.court+(av-100)/60)}
  s.ministers.forEach(m=>{const v=PAY(m);m.loyal=cl(m.loyal+(v-100)/25);if(v<80&&m.trait!=='贪婪'&&R()<(80-v)/600){m.trait='贪婪';m.known=false}});
  const low=s.ministers.filter(m=>PAY(m)<70);if(low.length)L.push(`${low.map(m=>m.name).join('、')}俸禄微薄，颇有怨言。`);
  if(s.consorts.length){const fa=s.consorts.reduce((a,f)=>a+ALW(f),0)/s.consorts.length;s.consorts.forEach(f=>{const v=ALW(f);f.favor=cl(f.favor+(v-100)/40-Math.max(0,fa-v-40)/80)})}}
 if(s.grain<0){s.grain=0;han().forEach(c=>c.mood=cl(c.mood-5));han().forEach(c=>c.garr=Math.floor(c.garr*0.95));L.push('急报：粮储告罄，军民乏食，士卒逃亡！')}
 if(s.tr<0){s.court=cl(s.court-3);s.arm=cl(s.arm-4);L.push('国库亏空，百官欠俸，军心浮动。')}
 const modv=s.mods.reduce((a,x)=>a+x.v,0);
 for(const c of han()){
  const tg=52+pEff('tiantan')+BF('relief')*6+Math.max(0,1-BF('palace'))*3+TAX[s.tax].md+(c.ex?10:0)+(c.dis?-18*(1-0.25*bl(c,'liangcang'))*(hasI('changping')?0.5:1)*(1-0.2*bl(c,'yiguan'))*Math.max(0.3,1-0.15*bl(c,'kangsheng'))*(hasT('rendou')?0.8:1):0)+bl(c,'yiguan')*2+(hasT('xinxue')?3:0)+FX('mood')-(TR('land')-100)/12-((TR('农')+TR('工')+TR('商')+TR('民')+TR('军'))/5-100)/40-Math.max(0,1-((s.msat||{}).salt??1))*15+bl(c,'yiyuan')*3+bl(c,'baoguan')+bl(c,'xuetang')+bl(c,'dianbao')*2+bl(c,'gongyu')+2*bl(c,'ditie')+bl(c,'daxue')+genB(c,'moodB')+bl(c,'yimiaosuo')+bl(c,'waixiao')+(c.rev?-10:0)+bl(c,'shuyuan')*3+bl(c,'siyuan')*2+(s.court-50)/5+(s.pres-50)/10+(s.tr<0?-8:0)+modv+(c.cap?4:0)+(s.grain<=0?-10:0);
  c.mood=cl(c.mood+(tg-c.mood)*0.2+(R()-0.5)*2);
  c.pros=cl(c.pros+FX('pros')+0.3*radC(c)+0.3*bl(c,'qiaoqu')+0.3*bl(c,'yanglou')+Math.max(-1,Math.min(1,BORD.reduce((a,k)=>a+bl(c,k)*(100-TR(BT[k].cat)),0)/100*0.03))+0.5*bl(c,'tielu')+0.6*bl(c,'motian')+0.8*bl(c,'tese')+0.4*bl(c,'luwang')+0.3*bl(c,'ditie')+0.5*bl(c,'jichang')+0.6*bl(c,'yuanyanggang')+(35+c.mood*0.5+bl(c,'shiji')*4-c.pros)*0.05-(c.dis?1.5:0)-(c.rev?3:0),5);
  popStep(c);
  if(c.ex>0)c.ex--;if(c.dis&&--c.dis.m<=0){L.push(`${c.n}${c.dis.t}已平。`);c.dis=null}
  if(c.rev)c.garr=Math.max(0,c.garr-1);else if(c.garr<(c.base??10))c.garr=Math.min(c.base??10,c.garr+1+bl(c,'bingying'));
  if(!c.rev&&c.mood<24-FX('revT')+(s.tsExp?14:0)&&R()<(s.tsExp?0.6:0.4)){c.rev=true;L.push(s.tsExp?`急报：${c.n}民众为遇害青年复仇，揭竿而起，攻占府衙！`:`急报：${c.n}民变！乱民聚众攻占府衙，请速平叛或招抚。`)}
  else if(c.rev&&c.mood>42){c.rev=false;L.push(`${c.n}乱民渐散。`)}
 }
 s.mods.forEach(x=>x.m--);s.mods=s.mods.filter(x=>x.m>0);
 if(s.thrift>0)s.thrift--;if(s.riverSafe>0)s.riverSafe--;for(const k in s.intel)if(s.intel[k]>0)s.intel[k]--;
 for(const f of s.consorts){if(f.preg){f.preg++;if(f.preg>=10){f.preg=0;birth(f,L)}}f.favor=cl(f.favor-0.5)}
 for(const k of s.kids)if(k.alive&&kAge(k)<5&&R()<0.004){k.alive=false;if(s.heir===k.id)s.heir=null;L.push(`${k.male?'皇子':'公主'}${k.name}不幸夭折。`)}
 s.ministers.forEach(m=>m.loyal=cl(m.loyal+(s.court-50)/50+(R()-0.5)*1.5));
 let pri=null;
 if(s.restore)s.restore=s.restore.filter(r=>{if(s.t<r.t)return true;const st=s.states[r.s],cs=origC(r.s);if(st&&st.dead&&cs.length&&R()<0.6){const c=one(cs);c.o=r.s;c.garr=Math.max(c.garr,20);c.rev=false;st.dead=false;st.rel='war';st.att=10;st.lost=0;L.push(`急报：${st.n}流亡宗室潜回${c.n}，举兵复国！`);if(!pri)pri={id:'wardecl',ctx:{s:r.s}}}return false});
 for(const[id,st]of alive()){
  if(!st.reb)st.att=cl(st.att+(45-st.att)*0.05+(R()-0.5)*4);
  s.cities.filter(c=>c.o===id).forEach(c=>{if(c.garr<(c.max||40))c.garr++});
  if(st.reb){st.pw=Math.min(1.9,(st.pw||1)+0.01);s.cities.filter(c=>c.o===id).forEach(c=>{const cap=Math.max(c.max||40,60)+(st.pw-1)*30;if(c.garr<cap)c.garr+=rnd(1,3)+(c.mood<35?1:0)})}
  if(st.eu){const tt=s.t||0,pool=['shiji','matou','qianzhuang','chuanchang','fangzhi','huoqi','yiguan'].concat(tt>=60?['yinhang','jifang','yiyuan','xuetang','tielu','dianbao','meikuang','gangchang']:[]).concat(tt>=150?['dianchang','daxue','gongyu','luwang','binggong','qichechang']:[]).concat(tt>=260?['motian','ditie','gongyu']:[]);
   s.cities.filter(c=>c.o===id&&!c.rev).forEach(c=>{if(R()<0.07*(1+tt/120)){c.b=c.b||{};const ks=pool.filter(k=>(c.b[k]||0)<BT[k].max&&(k!=='motian'||(c.b.gongyu||0)>=2)&&(k!=='ditie'||(c.b.luwang||0)>=1));if(!ks.length)return;const k=one(ks);c.b[k]=(c.b[k]||0)+1;c.pros=cl(c.pros+2,5);if(['huoqi','binggong','gangchang'].includes(k)){c.max=(c.max||60)+5;c.wall=cl(c.wall+5)}if(['tielu','yinhang','motian','daxue','dianchang','ditie'].includes(k)&&R()<0.6)L.push(`${st.n}于殖民地${c.n}兴建${BT[k].n}，渐成${k==='motian'?'摩天之城':'近代都会'}。`)}});
   s.cities.filter(c=>c.o===id).forEach(popStep);st.pw=Math.min(2.3,(st.pw||1.4)+0.0012);if(st.rel==='war'&&R()<0.22){const ps=han().filter(c=>(CRES[c.id]||[]).includes('port'));if(ps.length){const c=one(ps);if(sumB('haijun')&&R()<0.5+0.15*sumB('haijun')){s.pres=cl(s.pres+1);L.push(`${st.n}舰队窥伺${c.n}，遭皇家海军迎头痛击，狼狈遁去。`)}else{c.wall=cl(c.wall-rnd(4,10));c.pros=cl(c.pros-5,5);c.mood=cl(c.mood-4);L.push(`${st.n}铁甲舰炮击${c.n}，城垣崩坏，商旅四散。`)}}}}
  if(st.rel==='peace'){
   st.wm=0;const agg=st.agg??(STATES[id]?.agg||0.3),weak=(s.pres<40?1.5:1)*(s.arm<35?1.4:1);
   if(!st.reb&&st.att<60&&R()<agg*(60-st.att)/60*0.07*weak){st.rel='war';st.att=cl(st.att-10);L.push(`急报：${st.n}撕毁和约，举兵来犯！`);if(!pri)pri={id:'wardecl',ctx:{s:id}}}
   else if((RAID[id]||[]).includes(s.m)&&st.att<48&&R()<0.42)raid(id,L);
  }else{
   st.wm=(st.wm||0)+1;
   const rb=!!st.reb;for(const ec of s.cities.filter(c=>c.o===id)){const tg=nb(ec.id).map(C).filter(c=>c.o==='han');if(ec.garr>=(rb?10:15)&&tg.length&&R()<(rb?0.6:0.35)){const c=rb?tg.reduce((a,b)=>b.garr*(1+b.wall/150)<a.garr*(1+a.wall/150)?b:a):one(tg),A=ec.garr*0.6*st.pw,Dv=c.garr*(1+c.wall/150)*defMul();if(A/(A+Dv)>(rb?0.25:0.32)||R()<(rb?0.25:0.15))enemyAttack(ec,c,L)}}
   const g=s.cities.filter(c=>c.o===id).reduce((a,c)=>a+c.garr,0);
   if(!st.reb&&(st.lost||0)>0&&g<40&&R()<0.15){st.rel='peace';st.att=40;s.tr+=20;s.pres=cl(s.pres+5);L.push(`${st.n}遣使求和，献岁贡二十万两。`)}
   else if(!st.reb&&st.wm>20&&R()<0.06){st.rel='peace';st.att=35;L.push(`${st.n}兵疲马乏，遣使议和，两国罢兵。`)}
  }
  if(st.reb&&!st.dead)rebFight(id,st,L);
 }
 for(const k of sons()){if(kAge(k)<16||(k.id===s.heir&&s.emp.age<55))continue;const p=Math.pow((k.amb??30)/100,2)*0.07*(s.heir&&s.heir!==k.id?1.6:0.6)*(s.court<45?1.5:1)*(s.emp.health<40?1.5:1);if(R()<p){const cs=han().filter(c=>!c.cap);if(!cs.length)break;const c=one(cs),rid=rebel(c,'prince',k);L.push(`急报：皇子${k.name}于${c.n}起兵谋反！`);if(!pri)pri={id:'princeReb',ctx:{s:rid,c:c.id}};break}}
 if(!pri)for(const c of han().filter(c=>!c.cap&&c.garr>=(s.tsExp?10:15)&&(s.tsExp||s.court<50||c.mood<45||s.tr<0))){if(R()<0.02*(s.court<35?2:1)*(s.tsExp?3:1)){const rid=rebel(c,'warlord');L.push(`急报：${c.n}守将${s.states[rid].lead}拥兵割据！`);pri={id:'warlord',ctx:{s:rid,c:c.id}};break}}
 const e=s.emp;e.health=cl(e.health-(0.25+(e.age>=45?0.4:0)+(e.age>=60?0.7:0))+0.2*pEff('yuanming'));if(e.age>=60)e.health-=0.35+(e.age-60)*0.04;e.health=Math.max(0,Math.min(e.health,hpCap(e.age)));if(e.age>=60&&e.health<=0.5){e.health=0;L.push('圣躬年迈，油尽灯枯。')}
 if(R()<0.02){e.health=cl(e.health-10);L.push('陛下偶感风寒，龙体欠安。')}
 s.rs.ms+=natMood();s.rs.cs+=s.court;s.rs.n++;
 s.t++;s.m++;s.tour=null;
 if(s.m>11){s.m=0;s.year++;s.dy++;e.age++;s.consorts.forEach(f=>f.age++);s.ministers.forEach(m=>m.age++);s.pool.forEach(m=>m.age++);
  for(const m of s.ministers.filter(m=>m.age>=70&&R()<0.3)){s.ministers=s.ministers.filter(q=>q!==m);L.push(`${PT(m.post)}${m.name}病故，${PT(m.post)}出缺。`)}
  L.push(`新岁伊始，改元第${cn(s.year)}年。`)}
 let ev=pri;
 if(!ev&&R()<0.65){const MOD_ERA=modernEra(),ks=Object.keys(EV).filter(k=>MOD_ERA?!OLD_EV.includes(k):!NEW_EV.includes(k)).sort(()=>R()-0.5);for(const k of ks){let ctx=null;try{ctx=EV[k].w()}catch(_){}if(ctx){ev={id:k,ctx};break}}}
 s.report={lines:L,ev,evDone:null,askEra:false};
 if(e.health<=0)succeed('驾崩',L);
 checkOver();
 s.ap=s.emp.health<25?6:8;
 if(s.emp.health<25)L.push('龙体孱弱，本月仅能理事六件。');
}
function raid(id,L){const st=s.states[id],tg=han().filter(c=>nb(c.id).some(n=>C(n).o===id));if(!tg.length)return;const c=one(tg),f=rnd(10,25);if(id==='wo'&&sumB('haijun')){s.pres=cl(s.pres+1);L.push(`倭寇船队窥伺${c.n}，皇家海军出港迎击，贼船尽没。`);return}
 if(c.garr*defMul()*(1+c.wall/150)>f*1.1){s.pres=cl(s.pres+2);L.push(`${id==='wo'?'倭寇':st.n+'游骑'}${fT(f)}扰边${c.n}，被守军击退。`)}
 else{c.pros=cl(c.pros-6,5);c.mood=cl(c.mood-6);c.pop=fx(c.pop-1);c.garr=Math.max(0,c.garr-rnd(1,4));L.push(`${id==='wo'?'倭寇':st.n+'游骑'}劫掠${c.n}，掳掠人口财货而去。`)}}
function rebFight(id,st,L){const mine=s.cities.filter(c=>c.o===id).sort((a,b)=>b.garr-a.garr);
 for(const ec of mine){if(ec.garr<12||R()>0.3)continue;const tg=nb(ec.id).map(C).filter(c=>c.o!==id&&s.states[c.o]&&s.states[c.o].reb&&!s.states[c.o].dead);if(!tg.length)continue;
  const c=tg.reduce((a,b)=>b.garr<a.garr?b:a),o2=c.o,st2=s.states[o2],f=Math.floor(ec.garr*0.6);ec.garr-=f;const b=battle(f,c.garr,c.wall,st.pw||1,st2.pw||1);c.garr=Math.max(0,c.garr-b.dLoss);
  if(b.win){c.o=id;c.garr=Math.max(1,f-b.aLoss);c.mood=cl(c.mood-5);L.push(`${st.n}与${st2.n}火并，${fT(f)}攻陷${c.n}。`);if(!s.cities.some(q=>q.o===o2)){st2.dead=true;L.push(`${st2.n}为${st.n}所灭。`);if(st2.kid){const k=K(st2.kid);if(k&&R()<0.6){k.alive=false;L.push(`皇子${k.name}死于乱军之中。`)}}}}
  else{ec.garr+=Math.max(0,f-b.aLoss);L.push(`${st.n}进攻${st2.n}所据${c.n}，不克而还。`)}
  break}}
function enemyAttack(ec,c,L){const st=s.states[ec.o],f=Math.floor(ec.garr*0.6);ec.garr-=f;const b=battle(f,c.garr,c.wall,st.pw,defMul());c.garr=Math.max(0,c.garr-b.dLoss);
 if(b.win){c.o=ec.o;c.garr=f-b.aLoss;c.mood=30;c.rev=false;c.dis=null;c.ex=0;s.rs.lost++;s.pres=cl(s.pres-6);L.push(`急报：${st.n}${fT(f)}大军攻陷${c.n}！`)}
 else{ec.garr+=f-b.aLoss;s.pres=cl(s.pres+2);L.push(`${st.n}${fT(f)}来犯${c.n}，守军击退之，敌折损${fT(b.aLoss)}。`)}}
function posth(reason){const n=s.rs.n||1,m=s.rs.ms/n,c=s.rs.cs/n,y=s.rs.n/12;
 if(reason==='亡国')return y<2?'殇帝':m<40?'哀帝':'愍帝';if(y<2&&reason!=='禅位')return '殇帝';
 if(s.rs.conq>=2&&m>=50)return '武帝';if(m>=65&&c>=65)return '文帝';if(m>=62)return '仁帝';if(c>=62)return '明帝';if(s.rs.lost>=2)return '愍帝';if(m>=50)return '景帝';if(m<38)return '炀帝';return '平帝'}
function succeed(reason,L){
 const shi=posth(reason),old=s.emp;
 s.chron.push({name:old.name,era:s.era,years:s.year,age:old.age,shi,end:reason});
 L.push(`${esc(s.era)}皇帝${old.name}${reason==='禅位'?'禅位，退居太上皇':reason}，${reason==='禅位'?'':`享年${old.age}岁，`}上谥号「${shi}」。`);
 const ss=sons(),h=heirKid()||ss[0],q=s.consorts.find(f=>f.rank==='皇后');
 if(h){s.emp={name:h.name,age:kAge(h),health:rnd(80,95),learn:Math.round(h.talent*0.6),mart:rnd(20,50)};L.push(`${h.id===s.heir?'太子':'皇长子'}${h.name}即皇帝位，诸皇子皆封亲王。`);if(s.emp.age<16){s.court=cl(s.court-12);L.push('新君冲龄践祚，太后垂帘，权臣环伺。')}}
 else{s.emp={name:s.sur+one(MG1)+one(MG2),age:rnd(16,30),health:rnd(78,92),learn:30,mart:30};s.court=cl(s.court-20);s.pres=cl(s.pres-10);L.push(`先帝无嗣，宗室${s.emp.name}入继大统，朝局动荡。`)}
 if(q)L.push(`尊${q.name}为皇太后。`);
 s.consorts=[];s.kids=[];s.heir=null;s.gen++;s.year=1;s.rs={ms:0,cs:0,n:0,conq:0,lost:0};s.ministers.forEach(m=>m.loyal=cl(m.loyal-8));
 if(s.emp.age>=14){const nq=newCon(s,'皇后','名门');nq.age=Math.max(14,s.emp.age-rnd(0,3));s.consorts.push(nq);L.push(`新君册${nq.name}为皇后。`)}
 s.newEra=one(ERAS.filter(e=>e!==s.era));
 if(s.report)s.report.askEra=true;
}
function checkOver(){
 if(s.over)return;let r=null;
 if(CAP().o!=='han'){const ok=han().filter(c=>!c.rev);if(!ok.length)r=['京师陷落','敌军攻破京师，天下已无立足之地，社稷沦亡。'];else if(s.report&&!s.flee){s.flee=CAPID();s.report.ev={id:'flee',ctx:{f:CAPID()}};s.report.evDone=null}}
 else if(EXILE()&&C('jingshi').o==='han'&&s.report&&!s.report.evDone&&(!s.retAsk||s.t-s.retAsk>=24)){s.retAsk=s.t;s.report.ev={id:'huandu',ctx:{}}}
 if(r);
 else if(han().filter(c=>c.rev).length>=Math.ceil(han().length/2))r=['民变亡国','天下大乱，烽烟四起，王朝土崩瓦解。'];
 else if(s.court<=0)r=['权臣篡位','朝纲崩坏，权臣挟禁军逼宫，改朝换代。'];
 if(r){const shi=posth('亡国');s.chron.push({name:s.emp.name,era:s.era,years:s.year,age:s.emp.age,shi,end:r[0]});s.over={t:r[0],d:r[1]};log(r[0]+'。')}}

