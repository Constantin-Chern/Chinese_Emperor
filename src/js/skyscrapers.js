/* ---- 特色摩天大楼 ---- */
const TSA={
 jianding:['装饰艺术尖塔','ying',900,'层层退台，顶冠饰以放射状不锈钢拱，尖针直刺云霄',['金冠大厦','银拱大厦','曙光尖塔','霓虹大厦']],
 luoxuan:['扭转螺旋塔','helan',1100,'每层楼板依次旋转，整座塔身如麻花般扭向天空',['螺旋之塔','旋云中心','天梯大厦','流转塔']],
 zhutong:['竹节宝塔','wo',1200,'八节外倾的斗形塔段层层叠起，形如竹节、亦似宝塔',['竹节大楼','节节高塔','升平塔','金斗大厦']],
 fanchuan:['风帆塔','ying',1000,'白色帆面兜风而立，背倚桅杆，如巨舰扬帆',['扬帆大厦','白帆塔','海风中心','远航塔']],
 kaipingqi:['方孔巨塔','wo',1150,'塔身逐层收分，顶部开一巨大方孔以泄强风',['天门大厦','方孔中心','环球金融塔','穿云塔']],
 tuoyuan:['子弹头塔','ying',950,'通体椭球曲面，外罩斜交钢网，人称“小黄瓜”',['玻璃椭塔','圆锥中心','银梭大厦','明珠椭塔']],
 shuangzi:['双子塔','helan',1400,'两座八角塔并肩而立，半腰以空中天桥相连',['双子星塔','比翼双塔','连理大厦','孪生中心']],
 jieti:['阶梯巨塔','falan',1600,'三翼环抱中芯，逐级退台收分，顶上银针直入云端',['登天塔','凌霄大厦','天阶塔','九重霄']],
 huanmen:['环门大厦','helan',1300,'两塔倾斜相倚，顶部悬挑横梁合抱成门',['天门环厦','凯旋大楼','合璧大厦','巨门中心']],
 jinzita:['碎玻璃尖塔','ying',1100,'四面玻璃斜面收成尖锥，顶端碎片参差如冰凌',['碎片塔','冰凌尖塔','水晶锥塔','玻璃峰']],
 yuanzhu:['环带圆塔','luosha',850,'圆柱塔身缠以金属环带，顶部悬一观景飞碟',['飞碟塔','环带中心','星环大厦','穹顶塔']],
 stalin:['帝国式尖顶楼','luosha',1000,'石砌塔楼阶阶收进，两翼对称，金色尖顶上缀红星',['红星大楼','国家大厦','凯旋宫','胜利大楼']],
 gothic:['新哥特塔楼','falan',900,'乳白石材遍饰尖券与小尖塔，铜绿尖顶，人称“商业大教堂”',['商业大教堂','白石塔楼','圣光大厦','钟楼大厦']],
 lianhua:['莲冠塔','xiban',1050,'圆筒塔身之巅绽开金属莲瓣，夜间流光溢彩',['莲花塔','金莲大厦','花冠中心','绽放塔']],
 jingzi:['镜面立方群','xiban',1250,'三座错落的镜面棱柱彼此扭转，映照天光云影',['镜湖中心','三棱大厦','明镜塔群','映天中心']],
 qiuding:['明珠电视塔','luosha',1200,'三足撑起大小三颗明珠，串联成珠落玉盘之势',['东方明珠','珠串塔','三珠塔','星珠电视塔']]};
const TSG=[0x6f8fa8,0x4f6f86,0x8aa7b6,0x3e5566,0x7c8f86,0x5d7a9a,0xa0b4bf,0x2f4a5f,0x6a7f9a,0x8f9faa],TSC=[0xd9a83a,0xc0c4c8,0xb8463a,0xe8e2d4,0x3a7a6a,0xd8c08a,0x9a6ab8];
function mkR(sd){let a=sd>>>0||1;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
const tsSell=(a)=>{const st=s.states[TSA[a][1]];return st&&!st.dead&&st.rel!=='war'?st:null};
const tsPrice=(c,a)=>Math.round(TSA[a][2]*(1+0.12*(c.tese||[]).length)*(1.15-0.15*Math.min(1.4,mult('gong'))));
function tsName(c,a){const base=TSA[a][4],used=new Set(s.cities.flatMap(q=>(q.tese||[]).map(t=>t.n)));for(const b of base){const n=c.n+b;if(!used.has(n))return n}const pre=['环球','国际','世纪','未来','星辰','云端','新','天际','华夏','万国','曙光','银河'];for(let k=0;k<60;k++){const n=c.n+one(pre)+one(base);if(!used.has(n))return n}return c.n+one(pre)+one(pre)+one(base)}
function teseBuy(c,a){if(!c||c.o!=='han'||!TSA[a])return;if(!modernEra()){toast('须入近代方可向外国订购');return}const st=tsSell(a);if(!st){toast('该国未肯承接');return}const pr=tsPrice(c,a);if(s.tr<pr){toast('国库不足');return}
 s.tr-=pr;c.tese=c.tese||[];const sd=Math.floor(R()*2e9)+1,rr=mkR(sd),h=Math.round(170+rr()*150),id=(s.tsid=(s.tsid||0)+1),by=one((FCO[TSA[a][1]]||[]).concat([`${st.n}皇家建筑事务所`,`${st.n}国家设计院`])),n=tsName(c,a);
 let loc=(s.ui&&s.ui.tsloc)||'auto';if(loc!=='in'&&loc!=='auto'&&!tsDirs(c).includes(loc))loc='auto';if(loc==='auto')loc=tsAuto(c);c.tese.push({id,a,sd,h,n,st:TSA[a][1],by,pr,loc});const p={k:'tese',city:c.id,lv:1,need:Math.round(BT.tese.cp*h/220),done:0,cost:pr,fo:TSA[a][1],by,ti:id};s.proj.push(p);st.att=cl(st.att+3);
 const t=`斥资${pr}万两向${st.n}订购「${n}」（${TSA[a][0]}），选址${TSD[loc]}，由${by}设计营造，${moT(p)}竣工。`;log(t);toast(t)}
function teseView(c){const L=c.tese||[],md=modernEra();
 return `${L.length?`<div class="tsl"><b>特色摩天大楼 ${bl(c,'tese')}栋${L.length>bl(c,'tese')?` · 在建${L.length-bl(c,'tese')}`:''}</b>${bTax(c,'tese')?` <span class="pos">+${fx(bTax(c,'tese'))}万两/月</span>`:''}<div>${L.map(t=>`<span class="tsc${t.ok?'':' q'}" title="${TSA[t.a][0]} · ${t.by}"><small>${TSD[t.loc||'n']}</small> ${t.n}${t.ok?'':`（${pct(s.proj.find(p=>p.ti===t.id)||{done:0,need:1})}%）`}</span>`).join('')}</div></div>`:''}
 <details class="bnew"><summary>向外国订购特色摩天大楼（${Object.keys(TSA).filter(a=>tsSell(a)).length}种）</summary><p class="meta">斥巨资延请列强建筑师设计营造，造型各异、每栋独一无二，数量不限；同城每多一栋，价码加一成二。${md?'':'<b class="neg">须入近代方可订购。</b>'}</p><div class="tsloc"><span>选址：</span>${[['auto','自动'],['in','城内'],['n','城北'],['s','城南'],['e','城东'],['w','城西']].map(([k,n])=>{const ok=k==='auto'||k==='in'||tsDirs(c).includes(k),cur=((s.ui&&s.ui.tsloc)||'auto')===k;return `<button class="sb xs${cur?' on':''}" data-k="tsloc" data-v="${k}" ${ok?'':'disabled title="此方向临水，无法建造"'}>${n}${k!=='auto'&&k!=='in'&&ok?`<small>${(c.tese||[]).filter(t=>(t.loc||'n')===k).length||''}</small>`:k==='in'?`<small>${(c.tese||[]).filter(t=>t.loc==='in').length||''}</small>`:''}</button>`}).join('')}</div>${Object.keys(TSA).map(a=>{const st=tsSell(a),pr=tsPrice(c,a),w=!md?'未入近代':!st?`${(s.states[TSA[a][1]]||{n:'该国'}).n}不肯承接`:s.tr<pr?'国库不足':'';return `<div class="brow"><span class="bic s" style="--bc:${(s.states[TSA[a][1]]||{c:'#666'}).c}">冠</span><span class="bn"><b>${TSA[a][0]}</b><small>${(s.states[TSA[a][1]]||{n:'外国'}).n}设计 · ${TSA[a][3]}</small></span><button class="sb sm" data-k="tsbuy" data-v="${c.id}|${a}" ${w?'disabled':''}>${w||`订购 · ${pr}万两`}</button></div>`}).join('')}</details>`}
function tese3(g,t){const r=mkR(t.sd),H=t.h,gc=TSG[t.sd%TSG.length],ac=TSC[(t.sd>>>4)%TSC.length],gl=mat(gc,{r:.22,m:.5}),am=mat(ac,{r:.35,m:.6}),P=Math.PI/4,
 B=(w,hh,d,m,x,y,z,ry=0)=>{const o=msh(new THREE.BoxGeometry(w,hh,d),m,g,x,y+hh/2,z);o.rotation.y=ry;return o},
 Cy=(rt,rb,hh,m,x,y,z,sg=20)=>msh(new THREE.CylinderGeometry(rt,rb,hh,sg),m,g,x,y+hh/2,z),
 Sp=(rd,m,x,y,z)=>msh(new THREE.SphereGeometry(rd,22,16),m,g,x,y,z);
 B(50,3,50,mat(0xcfc8b8,{r:.9}),0,0,0);{const g0=g;g=grp(g0,0,0,0,(r()-0.5)*0.8)}
 switch(t.a){
 case'jianding':{let y=3;[[.52,24],[.18,19],[.1,14]].forEach(([f,w])=>{B(w,H*f,w,gl,0,y,0);B(w+1,1.2,w+1,am,0,y+H*f-1.2,0);y+=H*f});for(let i=0;i<5;i++){Cy(6.5-i*1.2,7.5-i*1.2,H*0.03,am,0,y,0,4).rotation.y=P;y+=H*0.03}Cy(0.3,1.2,H*0.12,am,0,y,0,6);break}
 case'luoxuan':{const n=34,T=(0.6+r()*0.9)*Math.PI*(r()<.5?1:-1),hh=H*0.92/n;for(let i=0;i<n;i++){B(25-i*0.14,hh*0.9,15-i*0.07,gl,0,3+i*hh,0,i/n*T);B(25.6-i*0.14,hh*0.1,15.6-i*0.07,am,0,3+i*hh+hh*0.9,0,i/n*T)}Cy(0.3,1,H*0.08,am,0,3+n*hh,0,6);break}
 case'zhutong':{let y=3;Cy(14,17,H*0.2,gl,0,y,0,4).rotation.y=P;y+=H*0.2;const n=7+Math.floor(r()*3),f=0.6/n;for(let i=0;i<n;i++){Cy(15,11.5,H*f,gl,0,y,0,4).rotation.y=P;Cy(15.5,15.5,0.9,am,0,y+H*f-0.9,0,4).rotation.y=P;y+=H*f}Cy(8,10,H*0.06,gl,0,y,0,4).rotation.y=P;y+=H*0.06;Cy(0.5,2,H*0.12,am,0,y,0,8);break}
 case'fanchuan':{const n=30,hh=H*0.9/n,wh=mat(0xf4f2ec,{r:.5});for(let i=0;i<n;i++){const f=i/n,D=6+32*Math.sqrt(Math.max(0,1-f*f))*(1-f*0.3);B(16-f*6,hh,D,i%3?wh:gl,0,3+i*hh,-14+D/2)}Cy(1.2,1.6,H*1.05,am,0,3,-15,8);Cy(9,9,1.2,am,0,H*0.74,12,20);break}
 case'kaipingqi':{const n=20,hh=H*0.8/n;for(let i=0;i<n;i++)B(28-i*0.6,hh,14+i*0.2,gl,0,3+i*hh,0);const y=3+n*hh,w=16,hz=H*0.12;B(3.5,hz,18,gl,-w/2+1.75,y,0);B(3.5,hz,18,gl,w/2-1.75,y,0);B(w,H*0.05,18,gl,0,y+hz,0);B(w+0.6,0.8,18.6,am,0,y+hz+H*0.05,0);break}
 case'tuoyuan':{const k=0.45*H/16,s1=Sp(16,gl,0,3+H*0.45,0);s1.scale.set(1,k,1);const w=msh(new THREE.SphereGeometry(16.25,14,12),new THREE.MeshStandardMaterial({color:ac,wireframe:true}),g,0,3+H*0.45,0,false);w.scale.set(1,k,1);w.rotation.y=r()*3;break}
 case'shuangzi':{for(const x of[-13,13]){let y=3;[[.45,8],[.2,7],[.12,6],[.08,4.6],[.05,3.3]].forEach(([f,rr])=>{Cy(rr,rr,H*f,gl,x,y,0,8).rotation.y=P/2;Cy(rr+.5,rr+.5,0.9,am,x,y+H*f-0.9,0,8);y+=H*f});Cy(0.3,1.2,H*0.12,am,x,y,0,8)}B(18,3.2,3.5,am,0,H*0.42,0);break}
 case'jieti':{const core=H*0.8;Cy(5,7,core,gl,0,3,0,12);for(let k=0;k<3;k++){const a=k*2*Math.PI/3+0.3;for(let j=0;j<5;j++){const L=19-j*3.3,ht=core*(0.3+j*0.13+k*0.02);B(L,ht,7,gl,Math.cos(a)*L/2,3,Math.sin(a)*L/2,-a)}}for(let i=1;i<5;i++)Cy(5.6,5.6,0.7,am,0,3+core*i*0.2,0,12);Cy(0.3,2.4,H*0.22,am,0,3+core,0,8);break}
 case'huanmen':{const h1=H*0.72,t1=B(12,h1,16,gl,-16,3,0),t2=B(12,h1,16,gl,16,3,0);t1.rotation.z=0.07;t2.rotation.z=-0.05;B(48,H*0.13,16,gl,2,3+h1-H*0.1,0);B(48,H*0.08,18,gl,-2,3,0);[-16,16].forEach(x=>B(12.6,1,16.6,am,x,3+h1*0.5,0));B(48.6,1,16.6,am,2,3+h1+H*0.03,0);break}
 case'jinzita':{Cy(0.8,20,H*0.95,gl,0,3,0,4).rotation.y=P+r()*0.4;const gm=mat(0xd8e4ea,{r:.2,m:.4,op:.75});for(let i=0;i<4;i++){const a=i*Math.PI/2+0.4,o=B(0.6,H*0.16,5,gm,Math.cos(a)*2.4,3+H*0.84,Math.sin(a)*2.4,a);o.rotation.z=0.1}break}
 case'yuanzhu':{Cy(9,11,H*0.8,gl,0,3,0,24);const n=5+Math.floor(r()*4);for(let i=1;i<=n;i++)Cy(12.5,12.5,1.2,am,0,3+H*0.8*i/(n+1),0,24);Cy(17,10,9,am,0,3+H*0.8,0,24);Cy(12,17,3,gl,0,12+H*0.8,0,24);Cy(0.4,1.5,H*0.15,am,0,15+H*0.8,0,8);break}
 case'stalin':{const st=mat([0xe0d2b4,0xd8c4a0,0xc9b48e][t.sd%3],{r:.8});B(64,H*0.16,26,st,0,3,0);B(20,H*0.08,20,st,-24,3+H*0.16,0);B(20,H*0.08,20,st,24,3+H*0.16,0);let y=3;[[.45,22],[.12,17],[.08,13],[.05,9]].forEach(([f,w])=>{B(w,H*f,w,st,0,y,0);B(w+1.4,1,w+1.4,am,0,y+H*f-1,0);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([u,v])=>Cy(0.2,1.2,4,am,u*w/2,y+H*f,v*w/2,4));y+=H*f});Cy(0.4,6,H*0.16,mat(0xd9a83a,{m:.6,r:.3}),0,y,0,4).rotation.y=P;Sp(2,mat(0xb8241b,{e:0x5a0000}),0,y+H*0.16+1,0);break}
 case'gothic':{const st=mat(0xeae2d0,{r:.75}),cu=mat(0x5e8f7a,{r:.6});let y=3;B(34,H*0.3,24,st,0,y,0);y+=H*0.3;[[.28,20],[.12,15],[.06,12]].forEach(([f,w])=>{B(w,H*f,w,st,0,y,0);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([u,v])=>Cy(0.2,1.1,6,cu,u*(w/2+0.4),y+H*f,v*(w/2+0.4),4));y+=H*f});Cy(0.6,9,H*0.14,cu,0,y,0,4).rotation.y=P;for(let i=0;i<4;i++)B(0.5,H*0.6,0.6,am,(i%2?1:-1)*(i<2?4:10)*0.5,3+H*0.3,10.2);break}
 case'lianhua':{const n=8+Math.floor(r()*5);Cy(10,12,H*0.78,gl,0,3,0,16);for(let i=1;i<6;i++)Cy(10.6,10.6,0.8,am,0,3+H*0.78*i/6,0,16);const y=3+H*0.78;for(let i=0;i<n;i++){const a=i*2*Math.PI/n,o=B(6,H*0.16,1,am,Math.cos(a)*9,y-H*0.02,Math.sin(a)*9);o.rotation.order='YXZ';o.rotation.y=-a-Math.PI/2;o.rotation.x=-0.42}Sp(4,mat(0xf2e6c2,{e:0x806020}),0,y+4,0);break}
 case'jingzi':{const mm=mat([0xc8d6df,0xb8c8b8,0xd8c8b0][t.sd%3],{r:.08,m:.9});[[15,0.95,-8,-4],[12,0.72,9,4],[10,0.52,-2,11]].forEach(([w,f,x,z],i)=>{B(w,H*f,w,mm,x,3,z,0.3+i*0.45+r()*0.3);B(w+0.6,1,w+0.6,am,x,3+H*f,z,0.3+i*0.45)});break}
 case'qiuding':{const wm=mat(0xe8e4dc,{r:.6});for(let k=0;k<3;k++){const a=k*2*Math.PI/3,o=Cy(2,2,H*0.36,wm,Math.cos(a)*9,3,Math.sin(a)*9,10);o.rotation.x=Math.sin(a)*-0.12;o.rotation.z=Math.cos(a)*0.12}Cy(3,3,H*0.82,wm,0,3,0,12);const pk=mat([0xc05a7a,0xb83a4a,0x7a5ac0,0x3a8ac0,0xd08a3a][t.sd%5],{r:.3,m:.4});Sp(14,pk,0,3+H*0.3,0);Sp(9,pk,0,3+H*0.62,0);Sp(4,pk,0,3+H*0.82,0);Cy(0.4,1.4,H*0.2,am,0,3+H*0.82,0,8);break}}}
const TSD={in:'城内',n:'城北',s:'城南',e:'城东',w:'城西'};
function tsDirs(c){const o={suhang:'wn',guangzhou:'wen',jinling:'ewn',luoyang:'ewn'}[c.id];if(o)return o.split('');const port=(CRES[c.id]||[]).includes('port');return SCN[c.id]?['n','s','e','w']:port?['n','s','w']:['n','s','e','w']}
function tsAuto(c){const L=c.tese||[],cnt=d=>L.filter(t=>(t.loc||'n')===d).length,ds=['in'].concat(tsDirs(c));return ds.reduce((a,d)=>cnt(d)<cnt(a)?d:a)}
function tsInside(g,t){const g2=grp(g,0,0,0);g2.scale.set(0.62,0.85,0.62);if(t.ok)tese3(g2,t);else{const p=s.proj.find(p=>p.ti===t.id);scaff3(g,0,0,16,t.h*0.18,p?Math.max(0.06,p.done/p.need):0.06)}}
function teseCity(R,c,cfg,P){const Lall=c.tese||[];if(!Lall.length)return;const[x0,z0,x1,z1]=bounds3(cfg),cx=(x0+x1)/2,cz=(z0+z1)/2,RC=0xe3d8bc,dc=LUW?0x4a4d52:0xd9cfb4,PR=6;
 const obs=[].concat(cfg.lots||[],cfg.farm?[cfg.farm]:[],expAreas(c,cfg)),riv=c.river&&!SCN[c.id];
 const latC=i=>{const col=i%PR,k=Math.floor(col/2);return(col%2?1:-1)*(50+k*78)};
 for(const d of ['n','s','e','w']){const L=Lall.filter(t=>(t.loc||'n')===d);if(!L.length)continue;
  const edge={n:z0,s:z1,e:x1,w:x0}[d],sg=d==='n'||d==='w'?-1:1,ax=d==='e'||d==='w',ctr=ax?cz:cx;
  const W=(al,la)=>ax?[edge+sg*al,ctr+la]:[ctr+la,edge+sg*al];// along/lateral → world
  let D=0;obs.forEach(r=>{const[a,b,c2,e]=r,lo=ax?b:a,hi=ax?e:c2;if(lo>ctr+250||hi<ctr-250)return;const ext=d==='n'?edge-b:d==='s'?e-edge:d==='e'?c2-edge:edge-a;if(ext>0)D=Math.max(D,ext)});
  if(d==='s'&&riv)D=Math.max(D,110);
  const A0=Math.max(D,20)+72,rows=Math.ceil(L.length/PR),rA=r=>A0+r*112,sA=r=>rA(r)-32;
  const rect=(a0,a1,l0,l1,col,h=0.3)=>{const[p0x,p0z]=W(a0,l0),[p1x,p1z]=W(a1,l1);bx(R,Math.abs(p1x-p0x),h,Math.abs(p1z-p0z),col,(p0x+p1x)/2,0.3,(p0z+p1z)/2)};
  rect(-24,sA(rows-1)+5,-6,6,RC);// 主干道：自城门直通楼区
  if(d==='s'&&riv){const[bxp,bzp]=W(70,0);bx(R,16,1.4,46,0x8f8676,bxp,2.2,bzp+0);[-7,7].forEach(o=>bx(R,0.8,1.6,46,0x6f6656,bxp+o,3.6,bzp))}
  for(let r=0;r<rows;r++){const n=Math.min(PR,L.length-r*PR),half=50+Math.floor((n-1)/2)*78+34;rect(sA(r)-5,sA(r)+5,-half,half,RC)}
  L.forEach((t,i)=>{const r=Math.floor(i/PR),la=latC(i),[x,z]=W(rA(r),la);rect(rA(r)-29,rA(r)-23,la-5,la+5,dc,0.32);
   const g=grp(R,x,0,z);g.userData.mk='b_ts'+t.id;
   if(t.ok)tese3(g,t);else{const p=s.proj.find(p=>p.ti===t.id);bx(g,50,1,50,0xcfc8b8,0,0,0);const sg2=grp(g,0,0,0);sg2.scale.setScalar(2.2);scaff3(sg2,0,0,12,t.h*0.36,p?Math.max(0.06,p.done/p.need):0.06)}
   P['b_ts'+t.id]=[x,(t.ok?t.h:t.h*0.4)+8,z]})}}
