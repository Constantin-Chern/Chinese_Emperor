/* ---------- 宫城三维 ---------- */
function buildPalace(){const sc=base3({sky:['#9fbfd6','#f2e6cc'],ground:0xc4b894,shadow:640});const R=grp(sc),P={},B=built,PJ=id=>s.proj.find(q=>q.pal&&q.id===id),tp=(g,x,z,k,o=7)=>{P[k]=[x,g.userData.top+o,z]};
 bx(R,400,0.6,500,0xe3dac3,0,0,0);[[0,-268,448,22],[0,268,448,22],[-215,0,22,560],[215,0,22,560]].forEach(a=>waterRect(R,...a));
 bx(R,14,0.3,500,0xf3efe6,0,0.6,0);bx(R,176,0.3,118,0xefe9dc,0,0.6,108);
 wall3(R,rectP(-200,-250,200,250),11,6,0xa8231b,{cap:'y'});wall3(R,[[-200,-64],[-16,-64]],7,3,0xa8231b,{cap:'y',open:1});wall3(R,[[16,-64],[200,-64]],7,3,0xa8231b,{cap:'y',open:1});
 [-94,94].forEach(x=>hall3(R,{x,z:108,w:112,d:9,h:4,ry:Math.PI/2}));
 [[-200,-250],[200,-250],[-200,250],[200,250]].forEach(([x,z])=>hall3(R,{x,y:11,z,w:20,d:20,dbl:1,rh:8}));
 bx(R,96,22,24,0xa8231b,0,0,262);[-20,0,20].forEach(x=>bx(R,8,12,25,0x2a221c,x,0,262));hall3(R,{y:22,z:262,w:56,d:20,dbl:1});
 [-60,60].forEach(x=>{bx(R,20,22,64,0xa8231b,x,0,290);hall3(R,{x,y:22,z:314,w:16,d:16,dbl:1,pav:1,rh:9});hall3(R,{x,y:22,z:270,w:16,d:16,dbl:1,pav:1,rh:9})});
 river3(R,[[-84,196],[-42,210],[0,214],[42,210],[84,196]],7);[-24,-12,0,12,24].forEach(x=>bx(R,5,1.4,16,0xf4f0e6,x,0,211));
 hall3(R,{z:178,w:54,d:20,t:1,dbl:1});
 let g=hall3(R,{z:40,w:76+pl('taihe')*6,d:34+pl('taihe')*2,t:3,dbl:1,mk:'taihe'});tp(g,0,40,'taihe');
 hall3(R,{z:-4,w:20,d:20,t:1,pav:1});hall3(R,{z:-32,w:60,d:24,t:1,dbl:1});hall3(R,{z:-64,w:28,d:10,t:1});
 g=hall3(R,{z:-100,w:56,d:22,t:1,dbl:1,mk:'houg'});tp(g,0,-100,'houg');hall3(R,{z:-126,w:14,d:14,t:1,pav:1,mk:'houg'});hall3(R,{z:-152,w:50,d:18,t:1,mk:'houg'});
 const six=(xs,isW)=>xs.forEach(x=>[-178,-142,-106].forEach(z=>{if(isW&&x===-150&&z===-142)return;wall3(R,rectP(x-14,z-16,x+14,z+16),4,1.4,0xa8231b,{cap:'y'});hall3(R,{x,z:z-3,w:20,d:9,mk:'houg'})}));
 six([-150,-120],true);six([120,150],false);
 if(B('chuxiu')){wall3(R,rectP(-164,-158,-136,-126),4,1.4,0xa8231b,{cap:'y'});g=hall3(R,{x:-150,z:-145,w:22,d:10,t:1,mk:'chuxiu'});tp(g,-150,-145,'chuxiu')}else{ghost3(R,-150,-142,24,12,26,PJ('chuxiu'),'chuxiu');P.chuxiu=[-150,22,-142]}
 g=hall3(R,{x:-92,z:-98,w:40,d:16,t:1,mk:'yangxin'});tp(g,-92,-98,'yangxin');g=hall3(R,{x:92,z:-98,w:40,d:16,t:1,mk:'yushu'});tp(g,92,-98,'yushu');
 const yh=grp(R,0,0,-205);yh.userData.mk='yuhua';bx(yh,132,0.5,56,0x9fb27e,0,0.4,0);trees3(yh,scat(24,[-60,-24,60,24],11,'round',0.9,(x,z)=>Math.abs(x)<14).concat(scat(8,[-60,-24,60,24],12,'pine',0.8,(x,z)=>Math.abs(x)<14)));hall3(yh,{x:-34,z:4,w:12,d:12,pav:1,c:'g',rh:7});hall3(yh,{x:34,z:4,w:12,d:12,pav:1,c:'g',rh:7});[-8,8].forEach((x,i)=>msh(new THREE.IcosahedronGeometry(4+i,0),mat(0x9a958a,{flat:true}),yh,x,3,-10));P.yuhua=[0,24,-205];
 gate3(R,{x:0,z:-250,w:40,d:14,wc:0xa8231b,c:'y',arch:3,h:14});
 hill3(R,0,-330,70,40,0x6f8f55);hall3(R,{y:37,z:-330,w:16,d:16,pav:1,dbl:1,rh:8});trees3(R,scat(30,[-80,-400,80,-270],21,'pine',1,(x,z)=>Math.hypot(x,z+330)<74));
 g=hall3(R,{x:-120,z:40,w:34,d:14,t:1,mk:'neiwu'});tp(g,-120,40,'neiwu');g=hall3(R,{x:120,z:40,w:34,d:14,t:1,mk:'taiyi'});tp(g,120,40,'taiyi');hall3(R,{x:-120,z:150,w:36,d:14,t:1});
 if(B('wenyuan')){g=hall3(R,{x:120,z:150,w:32,d:14,dbl:1,c:'k',mk:'wenyuan'});tp(g,120,150,'wenyuan')}else{ghost3(R,120,150,32,16,16,PJ('wenyuan'),'wenyuan');P.wenyuan=[120,26,150]}
 wall3(R,rectP(270,130,390,235),6,2,0xa8231b,{cap:'y'});g=hall3(R,{x:330,z:175,w:58,d:22,t:1,dbl:1,mk:'taimiao'});tp(g,330,175,'taimiao');trees3(R,scat(14,[276,200,384,230],31,'pine',0.8));
 const yw=grp(R,-345,0,120);yw.userData.mk='yanwu';bx(yw,150,0.4,120,0xcdb27c,0,0.3,0);[-40,0,40].forEach(x=>{const t2=cyl(yw,4.5,4.5,0.8,0xf2ead8,x,6,-40,20);t2.rotation.x=Math.PI/2;cyl(yw,1.6,1.6,0.9,0xb8241b,x,6.3,-40,16).rotation.x=Math.PI/2;bx(yw,0.6,6,0.6,0x5b4130,x,0,-40)});g=hall3(yw,{z:48,w:30,d:12,c:'s'});P.yanwu=[-345,g.userData.top+7,168];[-65,65].forEach(x=>flag3(yw,x,50,18,0xb8241b));animals3(yw,10,0,8,60,3,[0x6b4a2a,0x3a2a1a,0xd9c8a8]);
 if(B('tiantan')){wall3(R,[...Array(24)].map((_,i)=>[340+Math.cos(i/24*6.283)*52,-40+Math.sin(i/24*6.283)*52]),3,1.5,0xa8231b,{cap:'b'});g=round3(R,{x:340,z:-40,r:14,mk:'tiantan'});tp(g,340,-40,'tiantan')}else{ghost3(R,340,-40,60,22,60,PJ('tiantan'),'tiantan');P.tiantan=[340,32,-40]}
 if(B('guanxing')){const gx=grp(R,330,0,-220);gx.userData.mk='guanxing';bx(gx,40,14,40,0xb5ad98,0,0,0,{map:'brick'});armil3(gx,0,14,0,7);P.guanxing=[330,48,-220]}else{ghost3(R,330,-220,40,16,40,PJ('guanxing'),'guanxing');P.guanxing=[330,26,-220]}
 if(B('yuanming')){const ym=grp(R,-340,0,-200);ym.userData.mk='yuanming';bx(ym,170,0.4,150,0xa9bb8c,0,0.3,0);waterEll(ym,0,0,62,40);hill3(ym,-8,4,18,4,0x8fa86e);hall3(ym,{x:-8,y:3,z:4,w:14,d:14,pav:1,c:'g',rh:7});hall3(ym,{x:-58,z:-56,w:30,d:12,t:1,c:'g'});hall3(ym,{x:56,z:-52,w:22,d:12,c:'g'});trees3(ym,scat(30,[-85,-75,85,75],41,'willow',0.9,(x,z)=>(x*x)/(66*66)+(z*z)/(44*44)<1));boat3(ym,30,14,0.8,'p');P.yuanming=[-340,32,-200]}else{ghost3(R,-340,-200,160,20,140,PJ('yuanming'),'yuanming');P.yuanming=[-340,32,-200]}
 trees3(R,scat(70,[-520,-460,520,440],51,'round',1.1,(x,z)=>(Math.abs(x)<240&&Math.abs(z)<330)||(x>260&&x<400&&z>120&&z<245)||(x<-260&&x>-430&&z>50&&z<190)||(x<-250&&x>-430&&z<-110&&z>-290)||(x>280&&x<400&&z<20&&z>-260)));
 mountain3(R,-520,-720,280,190,0x8ea08a);mountain3(R,-150,-800,320,230,0x98a894);mountain3(R,280,-760,260,170,0x8ea08a);
 palExp3(R,PJ);
 const marks=Object.keys(PSPOT).map(id=>{const p=PLACES[id],un=p.b&&!B(id),pj=PJ(id);return{id,n:p.n,k:'place',gh:un,sfx:un?(pj?`·营建${pct(pj)}%`:'·未建'):PX[id]?`·${pl(id)}级${pcond(id)<40?'·残破':''}${pj?`·扩建${pct(pj)}%`:''}`:'',pos:P[id]||[0,20,0]}});
 return{sc,marks,cam:{p:[0,470,640],t:[0,0,20]}}}
const HP=Math.PI/2;
const PX3={
 taihe:{fp:[0,40,150,70],2:R=>[-64,64].forEach(x=>hall3(R,{x,z:40,w:30,d:12,t:1,ry:HP,mk:'taihe'})),3:R=>[[-64,10],[64,10],[-64,70],[64,70]].forEach(([x,z])=>hall3(R,{x,z,w:12,d:12,pav:1,dbl:1,rh:8,mk:'taihe'})),s:[[64,40],[64,10]]},
 houg:{fp:[0,-126,96,70],2:R=>[-42,42].forEach(x=>hall3(R,{x,z:-100,w:22,d:10,ry:HP,mk:'houg'})),3:R=>[-42,42].forEach(x=>hall3(R,{x,z:-152,w:20,d:10,ry:HP,mk:'houg'})),s:[[42,-100],[42,-152]]},
 yangxin:{fp:[-92,-90,48,40],2:R=>hall3(R,{x:-92,z:-78,w:30,d:8,t:1,mk:'yangxin'}),3:R=>{wall3(R,rectP(-114,-112,-70,-70),3.5,1.2,0xa8231b,{cap:'y'});hall3(R,{x:-92,z:-70,w:10,d:5,c:'y'})},s:[[-92,-78],[-70,-90]]},
 yushu:{fp:[92,-90,48,40],2:R=>hall3(R,{x:92,z:-78,w:30,d:8,t:1,c:'k',mk:'yushu'}),3:R=>{wall3(R,rectP(70,-112,114,-70),3.5,1.2,0xa8231b,{cap:'y'});hall3(R,{x:92,z:-70,w:10,d:5,c:'y'})},s:[[92,-78],[70,-90]]},
 neiwu:{fp:[-120,40,40,60],2:R=>hall3(R,{x:-120,z:64,w:30,d:10,mk:'neiwu'}),3:R=>hall3(R,{x:-120,z:16,w:30,d:10,dbl:1,mk:'neiwu'}),s:[[-120,64],[-120,16]]},
 taiyi:{fp:[120,40,40,60],2:R=>hall3(R,{x:120,z:64,w:30,d:10,c:'g',mk:'taiyi'}),3:R=>hall3(R,{x:120,z:16,w:30,d:10,dbl:1,mk:'taiyi'}),s:[[120,64],[120,16]]},
 wenyuan:{fp:[130,160,56,40],2:R=>hall3(R,{x:120,z:172,w:26,d:9,c:'k',mk:'wenyuan'}),3:R=>hall3(R,{x:156,z:150,w:12,d:12,pav:1,dbl:1,rh:8,c:'k',mk:'wenyuan'}),s:[[120,172],[156,150]]},
 chuxiu:{fp:[-150,-142,32,34],2:R=>hall3(R,{x:-150,z:-132,w:16,d:6,mk:'chuxiu'}),3:R=>hall3(R,{x:-150,z:-145,w:24,d:11,t:1,dbl:1,mk:'chuxiu'}),s:[[-150,-132],[-150,-145]]},
 taimiao:{fp:[330,182,120,105],2:R=>[290,370].forEach(x=>hall3(R,{x,z:178,w:26,d:10,ry:HP,mk:'taimiao'})),3:R=>{hall3(R,{x:330,z:146,w:42,d:10,t:1,mk:'taimiao'});hall3(R,{x:330,z:214,w:26,d:8,mk:'taimiao'})},s:[[290,178],[330,146]]},
 yanwu:{fp:[-345,120,150,120],2:R=>{[-400,-290].forEach(x=>hall3(R,{x,z:168,w:22,d:10,c:'s',mk:'yanwu'}));[-325,-305,-285].forEach(x=>{const t2=cyl(R,4,4,0.8,0xf2ead8,x+0,6,80,20);t2.rotation.x=HP})},3:R=>{tents3(R,[...Array(10)].map((_,i)=>[-405+i*13,70,4]));[-410,-280].forEach(x=>flag3(R,x,90,22,0xd9a83a));hall3(R,{x:-345,z:40,w:28,d:10,t:1,dbl:1,c:'s',mk:'yanwu'})},s:[[-290,168],[-345,40]]},
 yuhua:{fp:[0,-205,132,56],2:R=>{[-54,54].forEach(x=>hall3(R,{x,z:-220,w:10,d:10,pav:1,c:'g',rh:6,mk:'yuhua'}));msh(new THREE.IcosahedronGeometry(6,0),mat(0x8f8a80,{flat:true}),R,-22,4,-188)},3:R=>{hall3(R,{x:0,z:-224,w:12,d:12,pav:1,dbl:1,c:'g',rh:7,mk:'yuhua'});waterEll(R,26,-190,14,7)},s:[[54,-220],[0,-224]]},
 tiantan:{fp:[340,-40,110,110],2:R=>{round3(R,{x:340,z:-84,r:7,mk:'tiantan'})},3:R=>{bx(R,6,0.5,60,0xf3efe6,340,0.4,0);wall3(R,[...Array(20)].map((_,i)=>[340+Math.cos(i/20*6.283)*30,40+Math.sin(i/20*6.283)*30]),2.5,1.2,0xa8231b,{cap:'b'});round3(R,{x:340,z:40,r:15,mk:'tiantan'})},s:[[340,-84],[340,40]]},
 guanxing:{fp:[340,-210,80,60],2:R=>{bx(R,20,9,20,0xb5ad98,368,0,-196,{map:'brick'});armil3(R,368,9,-196,4.5)},3:R=>{hall3(R,{x:300,z:-194,w:22,d:10,c:'k',mk:'guanxing'});bx(R,6,22,6,0xb5ad98,300,0,-232,{map:'brick'})},s:[[368,-196],[300,-194]]},
 yuanming:{fp:[-340,-200,180,160],2:R=>{hall3(R,{x:-282,z:-150,w:26,d:12,t:1,c:'g',mk:'yuanming'});hall3(R,{x:-400,z:-150,w:14,d:14,pav:1,c:'g',mk:'yuanming'})},3:R=>{pagoda3(R,{x:-296,z:-262,lv:5,w:12,c:'g',b:0xe4dccd,bh:0.42,base:1,rr:0.1});bx(R,34,12,14,0xeee6d6,-396,0,-262);bx(R,36,2,16,0xcfc6b2,-396,12,-262);cyl(R,5,5,1,0xd8d0c0,-396,0,-246,16)},s:[[-282,-150],[-296,-262]]}};
function decay3(R,x,z,w,d,seed){let r=seed*9301+49297;const rn=()=>(r=(r*9301+49297)%233280)/233280;const rb=[],wd=[];
 for(let i=0;i<Math.round((w*d)/90)+10;i++){const a=x+(rn()-0.5)*w,b=z+(rn()-0.5)*d,s=2+rn()*4;rb.push([a,s*0.35,b,rn()*3,s,s*0.7,s*1.2])}
 for(let i=0;i<Math.round((w*d)/60)+14;i++){const a=x+(rn()-0.5)*w*1.05,b=z+(rn()-0.5)*d*1.05,s=0.8+rn()*1.6;wd.push([a,s*1.2,b,0,s*1.6,s*2.6,s*1.6])}
 inst(R,new THREE.BoxGeometry(1,1,1),mat(0x5e544a,{r:1}),rb);inst(R,new THREE.ConeGeometry(1,1,5),mat(0x6f7d45,{r:1}),wd);
 const m=msh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({color:0x4a3f33,transparent:true,opacity:0.28,depthWrite:false}),R,x,0.9,z,false);m.rotation.x=-HP;
 trees3(R,[[x-w*0.42,z+d*0.4,0.6,'poplar'],[x+w*0.4,z-d*0.38,0.5,'poplar']])}
function palExp3(R,PJ){let sd=1;for(const id in PX3){const X=PX3[id],L=pl(id),pj=PJ(id);sd++;
 for(let lv=2;lv<=L;lv++)X[lv](R);
 if(pj&&pj.lv>=2){const sp=X.s[pj.lv-2];scaff3(R,sp[0],sp[1],16,14,pct(pj)/100)}
 if(L&&pcond(id)<40){const f=X.fp;decay3(R,f[0],f[1],f[2]*1.15,f[3]*1.15,sd);fade3(R,id,sd)}}}
function fade3(R,id,sd){const gy=new THREE.Color(0x6b6156).convertSRGBToLinear();let k=sd;R.children.forEach(g=>{if(g.userData.mk!==id)return;g.traverse(o=>{if(!o.isMesh||!o.material||!o.material.color)return;o.material=o.material.clone();o.material.color.lerp(gy,0.6);k=(k*7+3)%11;if(k<2&&o.geometry&&o.position.y>3){o.rotation.z+=0.12;o.position.y-=1}})})}
function buildCity(id){const S=sceneOf(id),c3=S.c3||{};{const c0=C(id);CWL=c0&&c0.o==='han'?{lv:bl(c0,'chengqiang'),q:qd(c0,'chengqiang')}:null;const qa=c0&&qd(c0,'gongyu');LUW=DEVC(c0)?bl(c0,'luwang'):0;ROADS=[];{const yl=c0&&c0.o==='han'?bl(c0,'yanglou'):0,qy=c0&&qd(c0,'yanglou');YLPOS=null;if(yl||qy){const S2=sceneOf(id),bb=bounds3(S2.c3||{});YLG={f:Math.min(0.35,0.09*yl+(qy?0.03:0)),anc:[bb[2],(bb[1]+bb[3])/2]}}else YLG=null}APT=DEVC(c0)?{f:Math.min(0.8,bl(c0,'gongyu')*0.16),q:qa?0.16:0,pr:qa?pct(qa)/100:0,lv:bl(c0,'gongyu')}:null;APTPOS=null}const sc=base3({sky:c3.sky||['#a9c6d8','#f0e4c8'],ground:c3.ground,shadow:c3.shadow||560});const c=C(id);INDP={pos:{},water:(S.c3||{}).water};INDQ=indQueue(c,S);const R=grp(sc),P=S.b3(R)||{};Object.assign(P,drawIndustry(R,c,S.c3||{}));INDQ=null;INDP=null;CWL=null;APT=null;LUW=0;ROADS=[];YLG=null;
 const marks=S.marks.map(m=>({id:m.id,n:m.n,k:'mark',gh:!!(m.gh&&m.gh()),sfx:m.gh&&m.gh()?'·未建':'',pos:P[m.id]||P[m.id.split('_').pop()]||[0,25,0]}));
 if(c&&c.tese)c.tese.forEach(t=>{const p=P['b_ts'+t.id];if(p)marks.push({id:'b_ts'+t.id,n:t.n+(t.ok?'':' · 营造中'),k:'mark',bd:1,pos:p})});
 if(DEVC(c))BORD.forEach(k=>{const p=P['b_'+k];if(!p)return;const lv=bl(c,k),q=qd(c,k);marks.push({id:'b_'+k,n:`${BT[k].n}${lv?` ${lv}级`:''}${q?` · 营造${pct(q)}%`:''}`,k:'mark',bd:1,pos:p})});
 let cam=(S.c3&&S.c3.cam)||{p:[0,540,780],t:[0,0,70]};if(c&&c.o==='han'){const hb=['yuanyanggang','haijun'].some(k=>bl(c,k)||qd(c,k)),ap=['jichang','kongjun'].some(k=>bl(c,k)||qd(c,k));if(hb)cam={p:[cam.p[0],cam.p[1]*1.5,cam.p[2]*1.45+(ap?420:260)],t:[cam.t[0],0,cam.t[2]+(ap?330:220)]};else if(ap)cam={p:[cam.p[0],cam.p[1]*1.3,cam.p[2]*1.25+160],t:[cam.t[0],0,cam.t[2]+170]};if((hb||ap)&&sc.fog){sc.fog.near*=hb?1.9:1.5;sc.fog.far*=hb?1.9:1.5}}
 return{sc,marks,cam}}
const T=(P,k,g,x,z,o=7)=>{P[k]=[x,(g.userData.top||20)+o,z]};

