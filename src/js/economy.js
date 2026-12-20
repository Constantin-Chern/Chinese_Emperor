const RESN={tea:'茶',silk:'桑蚕',clay:'瓷土',salt:'盐',iron:'铁矿',port:'海港'};
const CRES={lundun:['port'],liwupu:['port'],bali:[],masai:['port','salt'],amusitedan:['port'],lutedan:['port'],madeli:['silk'],saiweiliya:['port'],shengbidebao:['port'],mosike:[],yekaterinbao:['iron'],xianggang:['port'],xingzhou:['port'],xigong:['port'],jinbian:['tea'],relanzhe:['port','salt'],badaweiya:['port'],manila:['port','silk'],yakesa:['iron'],nibuchu:['iron'],haishenwai:['port'],jingshi:['clay'],liaoyang:['iron'],yunzhong:['iron'],taiyuan:['iron','clay'],changan:['clay'],luoyang:['clay'],qizhou:['salt','silk','port'],jinling:['silk','port'],suhang:['silk','tea','port'],jiangling:['tea','clay'],chengdu:['tea','salt','silk'],guangzhou:['tea','port','clay'],
 longcheng:['iron'],yinshan:['iron'],shangjing:['iron'],zhongjing:['salt'],pingrang:['iron'],kaijing:['clay','port'],heian:['silk'],naniwa:['port'],dazaifu:['port','salt'],gaochang:['salt'],beiting:['iron'],qiuci:['salt'],xingqing:['salt'],lingzhou:['salt'],shancheng:['salt'],luoxie:['salt'],dalicheng:['tea','clay'],yongchang:['tea'],jiaozhi:['silk','port'],xiangjun:['tea'],jiuzhen:['port'],zhancheng:['port'],bintonglong:['port','salt']};
const bl=(c,k)=>(c.b&&c.b[k])||0;
const qd=(c,k)=>s.proj.find(p=>p.city===c.id&&p.k===k);
const pct=p=>Math.min(99,Math.floor(p.done/p.need*100));
function breq(c,k){if(BT[k].tech&&!hasT(BT[k].tech))return `需科技「${TECH[BT[k].tech].n}」`;const r=BT[k].req;if(!r)return '';if(BT[k].buy)return '需向外国订购';if(BT[k].fo)return '仅外国投资兴建';if(r==='suhang')return c.id==='suhang'?'':'仅苏杭可建';if(r==='rad')return radC(c)>=0.2?'':'需受国际贸易港辐射';if(r==='mine')return (CRES[c.id]||[]).some(x=>x==='iron'||x==='clay')?'':'本地无铁矿瓷土';if(r==='steel1')return bl(c,'gangchang')>=1?'':'需炼钢厂';if(r==='road1')return bl(c,'luwang')>=1?'':'需路网改造';if(r==='fj1')return bl(c,'feijichang')>=1?'':'需飞机制造厂';if(r==='apt2')return bl(c,'gongyu')>=2?'':'需公寓楼二级';if(r==='coal1')return bl(c,'meikuang')>=1?'':'需煤矿';if(r==='qian2')return bl(c,'qianzhuang')>=2?'':'需钱庄二级';if(r==='shiji2')return bl(c,'shiji')>=2?'':'需市集二级';if(r==='water')return c.river||(CRES[c.id]||[]).includes('port')?'':'需临江河或海港';return (CRES[c.id]||[]).includes(r)?'':`本地不产${RESN[r]}`}
const empCap=c=>Math.round(c.pop*0.6*(1+0.08*bl(c,'gongyu')+0.06*bl(c,'ditie')+0.15*bl(c,'kuocheng')+0.1*bl(c,'qiaoqu'))*10)/10;
const empUsed=c=>BORD.reduce((a,k)=>a+bl(c,k)*bEmp(k),0);
const TAXM=[0.7,1,1.4];
const huM=()=>0.9+0.1*Math.min(1.4,mult('hu'));
function bTax(c,k){if(c.o!=='han'||c.rev||c.ex)return 0;const lv=bl(c,k);if(!lv||!BT[k].tax)return 0;const eff=Math.min(1,empCap(c)/Math.max(1,empUsed(c)));return BT[k].tax*TR(BT[k].cat)/100*bTaxM(k)*satK(k)*(1+(BT[k].cat==='工'||BT[k].cat==='商'?0.08*radC(c):0)+(PLINK.includes(k)?0.07*radC(c):0)+(BT[k].cat==='商'?0.05*bl(c,'yanglou'):0))*(NATIVE[k]&&(CRES[c.id]||[]).includes(NATIVE[k])?1.25:1)*(BT[k].cat==='工'?1+0.15*bl(c,'dianchang')+0.25*bl(c,'x_hedian'):1)*(BT[k].cat==='商'?1+0.1*bl(c,'luwang'):1)*lv*(0.6+c.pros/100*0.8)*TAXM[s.tax]*eff*huM()}
const cityBT=c=>BORD.reduce((a,k)=>a+bTax(c,k),0);
const baseTax=c=>c.rev||c.ex?0:c.pop*c.pros/100*TAX[s.tax].k*0.6*huM()*(1+FX('btax'))*TR('land')/100;
const cityGrain=c=>c.farm*(hasT('fanche')?1.1:1)*(1+FX('grain')+0.1*bl(c,'huagong')+genB(c,'grainB'))*(0.7+0.15*bl(c,'nongzhuang'))*(1+0.12*bl(c,'shuili'))*(c.dis?0.4:1)*(0.7+c.mood/200)/12;
const BUD=[
 {k:'army',n:'军饷',ic:'军',min:50,max:150,def:100,d:v=>`军备每月${v>=100?'+':''}${fx((v-100)/25)}${v<70?'，士卒逃亡':''}`},
 {k:'palace',n:'御膳供奉',ic:'膳',min:50,max:150,def:100,d:v=>`御膳与宫人用度：龙体每月${v>=100?'+':''}${fx((v-100)/100)}${v<100?`，民心+${fx((100-v)/100*3)}`:''}`},
 {k:'build',n:'营造拨款',ic:'营',min:0,max:150,def:100,d:v=>v?`各城营造速度×${fx(v/100)}`:'各地营造停工'},
 {k:'sci',n:'科研经费',ic:'研',min:0,max:200,def:100,d:v=>v?`科学院研究速度×${fx(v/100)}`:'科学院停顿'},
 {k:'relief',n:'赈恤民生',ic:'恤',min:0,max:150,def:0,d:v=>v?`各城民心+${fx(v/100*6)}`:'不设赈恤'}];
const BF=k=>((s.budget||{})[k]??BUD.find(b=>b.k===k).def)/100;
const PAY=m=>m.pay??100,ALW=f=>f.allow??100;
const mSal=m=>(0.5+m.abil/200)*PAY(m)/100;
const fAlw=f=>(f.cold?0.15:0.25+RANKS.indexOf(f.rank)*0.2)*ALW(f)/100*(s.thrift>0?0.5:1);
const mGreed=m=>m.trait==='贪婪'?2*100/Math.max(50,PAY(m))*(hasI('dalisi')?0.6:1)*Math.max(0.1,1-FX('greed')):0;
const payD=v=>`忠诚每月${v>=100?'+':''}${fx((v-100)/25)}${v<80?' · 恐生贪念':''}${v>100?` · 贪墨×${fx(100/v)}`:''}`;
const alwD=v=>`宠爱每月${v>=100?'+':''}${fx((v-100)/40)}`;
const gongB=()=>Math.min(1.4,mult('gong'))*2;
const cityCP=c=>Math.round((4+3*bl(c,'yingzao')+2*bl(c,'luwang')+genB(c,'cpB')+gongB()+(yLaw()==='yigong'?2:0))*BF('build')*(hasT('tumu')?1.3:1));
const palCP=()=>Math.round((6+gongB())*BF('build'));
const grpCap=p=>p.pal?palCP():cityCP(C(p.city));
const cpts=()=>palCP()+han().reduce((a,c)=>a+cityCP(c),0);
function buildPlan(){const res=[],G={};s.proj.forEach((p,i)=>{if(p.dead)return;const g=p.pal?'pal':p.city;(G[g]=G[g]||[]).push(i)});
 for(const g in G){let pts=grpCap(s.proj[G[g][0]]);for(const i of G[g]){if(pts<=0)break;const p=s.proj[i],x=Math.min(pts,p.need-p.done);res[i]=x;pts-=x}}return res}
const moT=p=>{const n=estMo(p);return n>=99?'停工':`约${n}月`};
const bCost=(k,lv)=>Math.round(BT[k].cost*(1+0.5*(lv-1))*(1.15-0.15*Math.min(1.4,mult('gong'))));
const bNeed=(k,lv)=>Math.round(BT[k].cp*(1+0.3*(lv-1)));
const GOODS={iron:['铁矿',0.8,'铁'],coal:['煤',0.5,'煤'],clay:['瓷土',0.4,'瓷'],salt:['盐',0.6,'盐'],tea:['茶',1.0,'茶'],silk:['生丝',1.4,'丝'],drug:['西药',1.6,'药']},GK=Object.keys(GOODS),MCAP=400;
const INP={kangsheng:{salt:0.2,coal:0.2},shengwuyuan:{drug:0.3},ciyao:{clay:0.5},yetie:{iron:0.5},huoqi:{iron:0.4},gangchang:{iron:0.6,coal:0.6},binggong:{iron:0.5,coal:0.3},dianchang:{coal:0.8},jifang:{coal:0.4},qichechang:{iron:0.6,coal:0.3},feijichang:{iron:0.6},huagong:{salt:0.5,coal:0.4},chuanchang:{iron:0.2},yinshu:{},motian:{}};
const NATIVE={chayuan:'tea',sangcan:'silk',ciyao:'clay',yanchang:'salt',yetie:'iron'};
const OUTX={},DEMX={};
function OUTP(c,k){if(OUTX[k])return OUTX[k];const rs=CRES[c.id]||[];if(k==='yanchang')return{salt:1.5};if(k==='chayuan')return{tea:1.5};if(k==='sangcan')return{silk:1};if(k==='kangsheng')return{drug:1.5};if(k==='meikuang')return{coal:rs.includes('iron')?3:2};if(k==='kuangchang'){const o={};if(rs.includes('iron'))o.iron=2;if(rs.includes('clay'))o.clay=2;return o}return null}
const ioTxt=k=>{const i=INP[k]||{},o=k==='kangsheng'?{drug:1.5}:OUTX[k]||NATIVE[k]||['yanchang','chayuan','sangcan','meikuang','kuangchang'].includes(k)?(k==='kuangchang'?{}:OUTP({id:''},k)||{}):{};const a=Object.entries(i).map(([g,v])=>`耗${GOODS[g][0]}${v}`),b=Object.entries(o).map(([g,v])=>`产${GOODS[g][0]}${v}`);return a.concat(b).length?a.concat(b).join('、')+'/级':''};
const mP=g=>((s.mp||{})[g])??GOODS[g][1];
const mOn=(t,g)=>((s[t]||{})[g])??true;
const portLv=()=>{const sh=s.cities.find(q=>q.id==='suhang');return sh&&sh.o==='han'?bl(sh,'maoyigang'):0};
const nTreaty=()=>Object.keys(s.treaty||{}).filter(k=>s.treaty[k]&&s.states[k]&&!s.states[k].dead).length;
function mktCalc(){const S={},D={};GK.forEach(g=>{S[g]=0;D[g]=0});
 for(const c of han()){if(c.rev)continue;(CRES[c.id]||[]).forEach(r=>{if(GOODS[r])S[r]+=1.2});
  for(const k of BORD){const lv=bl(c,k);if(!lv)continue;const o=OUTP(c,k);if(o)for(const g in o)S[g]+=o[g]*lv*(1+0.1*((s.gup||{})[k]||0));const i=INP[k];if(i)for(const g in i)if(D[g]!=null)D[g]+=i[g]*lv}
  D.salt+=c.pop*0.006;D.tea+=c.pop*0.003;D.silk+=c.pop*0.0015;for(const g in DEMX)if(D[g]!=null)D[g]+=c.pop*DEMX[g];if(hasT('kangshengsu'))D.drug+=c.pop*0.002}
 const tr=nTreaty(),R0={};let inc=0,exp=0;
 for(const g of GK){const p=mP(g),ip=p*1.15*Math.max(0.7,1-0.04*tr-0.04*portLv())*(1+FX('ip')),ep=p*0.85*Math.min(1.35,1+0.03*tr+0.05*portLv())*(1+FX('ep')),st=((s.stk||{})[g])||0,net=S[g]-D[g];let imp=0,ex=0,dst=0,sat=1;
  if(net>=0){if(mOn('mexp',g))ex=net;else{dst=Math.min(net,MCAP-st);ex=net-dst}}
  else{const need=-net,fs=Math.min(st,need);dst=-fs;const rem=need-fs;if(rem>0){if(mOn('mimp',g))imp=rem;else sat=D[g]?Math.max(0,(D[g]-rem)/D[g]):1}}
  inc+=ex*ep;exp+=imp*ip;R0[g]={S:S[g],D:D[g],imp,ex,dst,sat,p,ip,ep,st}}
 return{R:R0,inc,exp}}
function mktApply(L){const M=mktCalc();s.stk=s.stk||{};s.msat={};s.mp=s.mp||{};s.mph=s.mph||{};
 for(const g of GK){const r=M.R[g];s.stk[g]=Math.max(0,Math.min(MCAP,(s.stk[g]||0)+r.dst));s.msat[g]=r.sat;
  const b=GOODS[g][1],tg=b*(1+0.6*(r.D-r.S)/Math.max(r.D,r.S,1))*(1+(R()-0.5)*0.08);s.mp[g]=Math.max(b*0.4,Math.min(b*3,mP(g)+(tg-mP(g))*0.25));
  (s.mph[g]=s.mph[g]||[]).push(+s.mp[g].toFixed(3));if(s.mph[g].length>36)s.mph[g].shift();
  if(r.sat<0.8)L.push(`${GOODS[g][0]}短缺，相关工坊减产${Math.round((1-r.sat)*100)}%。`)}}
const satK=k=>{const i=INP[k];if(!i)return 1;let m=1;for(const g in i)m=Math.min(m,((s.msat||{})[g])??1);return m};
function rankView(){const ui=s.ui||(s.ui={}),k=ui.rk||'gdp',sc=ui.rks||'all';
 const rows=s.cities.filter(c=>c.pop>0&&(sc==='all'||(sc==='han'?c.o==='han':c.o!=='han'))).map(c=>({c,g:cityGDP(c)})).sort((a,b)=>k==='pop'?b.c.pop-a.c.pop:k==='pc'?b.g.pc-a.g.pc:b.g.t-a.g.t);
 const btn=(dk,v,t,cur)=>`<button class="sb xs${cur===v?' on':''}" data-k="${dk}" data-v="${v}" aria-pressed="${cur===v}">${t}</button>`;
 return `<h3 class="eh" style="margin-top:6px">天下城市排名 <small>${rows.length}城</small></h3><div class="rkbar"><span class="meta">排序</span>${btn('rk','gdp','生产总值',k)}${btn('rk','pop','人口',k)}${btn('rk','pc','人均产值',k)}<span class="meta" style="margin-left:12px">范围</span>${btn('rks','all','全部',sc)}${btn('rks','han','本朝',sc)}${btn('rks','for','外国',sc)}</div>
 <div class="scroll" style="max-height:420px;overflow:auto"><table class="etab rk"><thead><tr><th>名次</th><th>城池</th><th>所属</th><th>人口</th><th>生产总值</th><th>人均</th><th>富裕</th></tr></thead><tbody>${rows.map((r,i)=>{const st=r.c.o==='han'?null:s.states[r.c.o];return `<tr class="${r.c.o==='han'?'mine':''}"><td>${i+1}</td><td><b>${r.c.n}</b>${r.c.cap?' <small class="meta">都</small>':''}</td><td>${st?`<span style="color:${st.c}">${st.n}</span>`:'<span class="pos">本朝</span>'}</td><td>${fx(r.c.pop)}万</td><td>${fG(r.g.t)}两</td><td>${fx(r.g.pc)}两</td><td>${wTag(r.g.pc)}</td></tr>`}).join('')}</tbody></table></div>`}
function mktView(){const M=mktCalc(),tr=nTreaty();
 return `<h3 class="eh" style="margin-top:6px">天下市场 <small>自由买卖 · 缺口自动进口、盈余自动出口（可逐项关闭） · 与列强通商${tr}国，进口价${tr?'下降':'如常'}</small></h3>
 <div class="scroll"><table class="etab mkt"><thead><tr><th>货品</th><th>市价</th><th>走势</th><th>产出</th><th>消耗</th><th>库存</th><th>月进出口</th><th>自动进口</th><th>自动出口</th><th>买卖</th></tr></thead><tbody>${GK.map(g=>{const r=M.R[g],b=GOODS[g][1],up=mP(g)>=b;
  return `<tr><td><span class="bic s" style="--bc:#7a6a4a">${GOODS[g][2]}</span> ${GOODS[g][0]}</td><td class="${up?'neg':'pos'}">${fx(mP(g))}<small class="meta">（基${b}）</small></td><td>${spark((s.mph||{})[g],70,22)}</td><td>${fx(r.S)}</td><td>${fx(r.D)}</td><td>${Math.round(r.st)}</td><td>${r.imp?`<span class="neg">进${fx(r.imp)} −${fx(r.imp*r.ip)}</span>`:r.ex?`<span class="pos">出${fx(r.ex)} +${fx(r.ex*r.ep)}</span>`:r.dst>0?`<span class="meta">入库${fx(r.dst)}</span>`:r.dst<0?`<span class="meta">动用库存${fx(-r.dst)}</span>`:'—'}${r.sat<1?`<br><span class="neg">短缺${Math.round((1-r.sat)*100)}%</span>`:''}</td>
  <td><button class="sb xs${mOn('mimp',g)?' on':''}" data-k="mimp" data-v="${g}" aria-pressed="${mOn('mimp',g)}">${mOn('mimp',g)?'开':'关'}</button></td><td><button class="sb xs${mOn('mexp',g)?' on':''}" data-k="mexp" data-v="${g}" aria-pressed="${mOn('mexp',g)}">${mOn('mexp',g)?'开':'关'}</button></td>
  <td class="mbtn"><button class="sb xs" data-k="mbuy" data-v="${g}" title="以${fx(r.ip*10)}万两买入10">买10 · ${fx(r.ip*10)}</button><button class="sb xs" data-k="msell" data-v="${g}" ${r.st>=1?'':'disabled'} title="以${fx(r.ep*Math.min(10,r.st))}万两卖出">卖10 · ${fx(r.ep*10)}</button></td></tr>`}).join('')}</tbody></table></div>
 <p class="meta">各城矿藏每月自产1.2；矿场、煤矿、盐场、茶园、丝坊增产；工坊按级耗料，百姓日用盐茶丝。原料短缺且停止进口时，相关工坊按短缺比例减产，缺盐则民心下降。本地产料之城兴建对应产业，税入+25%。</p>`}
