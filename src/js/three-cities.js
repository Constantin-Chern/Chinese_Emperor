/* ---------- 名城三维 ---------- */
function b3Jing(R){const P={};bx(R,10,0.3,400,0xe9e0c8,0,0.3,0);bx(R,520,0.3,10,0xe9e0c8,0,0.3,30);[-130,130].forEach(x=>bx(R,8,0.3,400,0xe9e0c8,x,0.3,0));
 wall3(R,rectP(-260,-200,260,200),12,8,0x8c857a,{map:'brick'});[[-130,-200,0],[130,-200,0],[-260,30,Math.PI/2],[260,30,Math.PI/2]].forEach(([x,z,r])=>gate3(R,{x,z,w:22,d:9,ry:r}));
 let g=gate3(R,{x:0,z:200,w:40,d:14,mk:'j_gate'});T(P,'j_gate',g,0,200);gate3(R,{x:0,z:228,w:32,d:12});
 const fc=grp(R,0,0,-40);fc.userData.mk='j_palace';bx(fc,112,0.4,96,0xe5dcc5,0,0.3,0);wall3(fc,rectP(-56,-48,56,48),7,3,0xa8231b,{cap:'y'});hall3(fc,{z:-24,w:40,d:16,t:1});g=hall3(fc,{z:8,w:48,d:20,t:2,dbl:1});hall3(fc,{z:34,w:26,d:10,t:1,dbl:1});P.j_palace=[0,g.userData.top+9,-40];
 hill3(R,0,-112,30,16,0x6f8f55);hall3(R,{y:14,z:-112,w:9,d:9,pav:1,rh:5});[-14,14].forEach(x=>gate3(R,{x,z:-160,w:12,d:10,h:9,c:x<0?'s':'g'}));
 waterEll(R,-100,-145,48,22);const cy=grp(R,-100,0,-145);cy.userData.mk='j_cao';boat3(cy,-10,0,0.9,'j',0.3);boat3(cy,16,6,0.8,'s',-0.4);boat3(cy,0,-10,0.8,'s',1.2);bx(R,30,1,6,0x8a6a3a,-100,0,-120);P.j_cao=[-100,24,-145];
 const gz=grp(R,150,0,-140);gz.userData.mk='j_gzj';wall3(gz,rectP(-30,-22,30,22),4,1.5,0xa8231b,{cap:'s'});g=hall3(gz,{z:-4,w:34,d:13,t:1});trees3(gz,[[-22,12,0.7,'pine'],[22,12,0.7,'pine'],[-22,-14,0.6,'pine'],[22,-14,0.6,'pine']]);P.j_gzj=[150,g.userData.top+7,-140];
 const jy=grp(R,-180,0,-20);jy.userData.mk='j_camp';bx(jy,70,0.3,50,0xcdb98c,0,0.3,0);tents3(jy,[...Array(12)].map((_,i)=>[(i%4-1.5)*15,Math.floor(i/4)*14-14,4]));[-30,30].forEach(x=>flag3(jy,x,22,16,x<0?0xb8241b:0xd9a83a));P.j_camp=[-180,26,-20];
 const ds=grp(R,170,0,70);ds.userData.mk='j_market';stalls3(ds,0,0,14,3);crowd3(ds,0,8,60,46,4);P.j_market=[170,20,70];
 const zc=grp(R,-80,0,150);zc.userData.mk='j_zhou';tents3(zc,[[-12,0,5],[0,-4,5],[12,0,5]]);crowd3(zc,0,12,40,34,8);smoke3(zc,-14,6,0);P.j_zhou=[-80,24,150];
 g=hall3(R,{x:90,z:140,w:26,d:13,dbl:1,c:'s',mk:'j_inn'});T(P,'j_inn',g,90,140);flag3(R,106,140,24,0xc0392b);
 if(built('tiantan')){wall3(R,[...Array(20)].map((_,i)=>[190+Math.cos(i/20*6.283)*34,150+Math.sin(i/20*6.283)*34]),3,1.4,0xa8231b,{cap:'b'});g=round3(R,{x:190,z:150,r:9,mk:'j_tt'});T(P,'j_tt',g,190,150)}else{ghost3(R,190,150,60,16,60,null,'j_tt');P.j_tt=[190,26,150]}
 houses3(R,{area:[-250,-190,250,190],step:18,seed:5,kind:'court',avoid:[[-62,-92,62,10],[-34,-132,34,-94],[-152,-170,-48,-120],[116,-166,184,-114],[-220,-48,-140,8],[136,52,206,92],[-104,136,-56,168],[72,128,110,154],[150,110,230,190],[-8,-200,8,200],[-260,22,260,38],[-136,-200,-124,200],[124,-200,136,200],[-30,-176,30,-144]]});
 trees3(R,scat(30,[-240,-180,240,180],9,'round',0.7));
 mountain3(R,-560,-560,280,180,0x8ea08a);mountain3(R,-260,-660,260,150,0x98a894);mountain3(R,620,-680,280,130,0x98a894);return P}
function b3Changan(R){const P={};bx(R,10,0.3,340,0xe9e0c8,0,0.3,0);bx(R,480,0.3,10,0xe9e0c8,0,0.3,0);wall3(R,rectP(-240,-170,240,170),13,9,0x8c857a,{map:'brick'});
 gate3(R,{x:0,z:-170,w:30,d:11});let g=gate3(R,{x:0,z:170,w:32,d:12});[-240,240].forEach(x=>gate3(R,{x,z:0,w:28,d:10,ry:Math.PI/2}));
 g=gate3(R,{x:0,z:0,w:24,d:24,h:14,c:'g',mk:'ca_bell'});T(P,'ca_bell',g,0,0);
 const xs=grp(R,-140,0,-70);xs.userData.mk='ca_west';stalls3(xs,0,0,15,7);crowd3(xs,0,10,70,50,9);animals3(xs,0,-18,8,40,2,[0xc9a46a,0xb08a50],1.2);P.ca_west=[-140,22,-70];
 const bl=grp(R,140,0,95);bl.userData.mk='ca_stele';wall3(bl,rectP(-34,-24,34,24),4,1.5,0x9a8f7a,{cap:'s'});g=hall3(bl,{z:-8,w:30,d:12,c:'k'});inst(bl,new THREE.BoxGeometry(1,1,1),mat(0x5a5a5a),[...Array(16)].map((_,i)=>[(i%8-3.5)*7,2.5,8+Math.floor(i/8)*7,0,2.6,5,0.9]));P.ca_stele=[140,g.userData.top+7,95];
 houses3(R,{area:[-230,-160,230,160],step:18,seed:14,kind:'court',avoid:[[-20,-20,20,20],[-180,-100,-100,-40],[100,66,180,124],[-8,-170,8,170],[-240,-8,240,8]]});
 const dy=grp(R,300,0,250);wall3(dy,rectP(-36,-30,36,30),4,1.5,0xa8231b,{cap:'s'});g=pagoda3(dy,{x:0,z:0,lv:7,w:22,c:'s',b:0xc9ae82,bh:0.42,base:1,rr:0.1});hall3(dy,{z:22,w:26,d:10});dy.userData.mk='ca_pagoda';P.ca_pagoda=[300,g.userData.top+6,250];
 waterEll(R,420,300,70,34);trees3(R,scat(16,[340,260,500,340],4,'willow',0.9,(x,z)=>((x-420)**2)/(74*74)+((z-300)**2)/(38*38)<1));const qj=grp(R,420,0,300);qj.userData.mk='ca_qj';boat3(qj,0,0,1,'p');hall3(qj,{x:-60,z:-30,w:12,d:12,pav:1,c:'g'});P.ca_qj=[420,22,300];
 mountain3(R,520,-180,180,110,0x8a9f84);const hq=grp(R,380,0,-80);hq.userData.mk='ca_hq';hall3(hq,{x:-14,z:0,w:22,d:12,c:'g'});hall3(hq,{x:16,z:8,w:16,d:10,c:'g'});waterRect(hq,0,20,26,10);smoke3(hq,-4,2,20);smoke3(hq,8,2,22);P.ca_hq=[380,26,-80];
 [[-300,560,320,160],[60,640,360,200],[420,600,300,170],[-600,-500,300,140]].forEach(a=>mountain3(R,a[0],a[1],a[2],a[3],0x95a48e));trees3(R,scat(40,[-500,-300,500,400],7,'round',1,(x,z)=>Math.abs(x)<250&&Math.abs(z)<180));return P}
function b3Luoyang(R){const P={};river3(R,[[-600,70],[-300,50],[0,66],[300,60],[600,72]],34);river3(R,[[180,600],[170,400],[150,250],[140,70]],18);
 wall3(R,rectP(-230,-190,230,36),12,8,0x8c857a,{map:'brick'});houses3(R,{area:[-220,-180,220,26],step:18,seed:23,kind:'court',avoid:[[-70,-150,70,-20],[110,-160,200,-100]]});
 bx(R,24,14,16,0xa8231b,-46,0,-40);bx(R,24,14,16,0xa8231b,46,0,-40);hall3(R,{x:-46,y:14,z:-40,w:18,d:14,dbl:1,pav:1});hall3(R,{x:46,y:14,z:-40,w:18,d:14,dbl:1,pav:1});
 let g=gate3(R,{x:0,z:-50,w:50,d:16,wc:0xa8231b,c:'y',arch:3,mk:'ly_gate'});T(P,'ly_gate',g,0,-50);hall3(R,{z:-120,w:60,d:24,t:2,dbl:1});
 const hj=grp(R,150,0,-130);hj.userData.mk='ly_granary';inst(hj,new THREE.CylinderGeometry(1,1,1,16),mat(0xcbb88e),[...Array(12)].map((_,i)=>[(i%4-1.5)*16,3,(Math.floor(i/4)-1)*16,0,5,6,5]));inst(hj,new THREE.ConeGeometry(1,1,16),mat(0x8a7a5a),[...Array(12)].map((_,i)=>[(i%4-1.5)*16,8,(Math.floor(i/4)-1)*16,0,6.5,4,6.5]));P.ly_granary=[150,24,-130];
 const tj=grp(R,0,0,66);tj.userData.mk='ly_bridge';bx(tj,12,2,56,0xe9e3d6,0,2.5,0);[-6,6].forEach(x=>bx(tj,0.6,1.4,56,0xd8d1c0,x,4.5,0));[-1,1].forEach(u=>hall3(tj,{z:u*32,w:10,d:10,pav:1,c:'s',rh:5}));P.ly_bridge=[0,22,66];
 const md=grp(R,-170,0,170);md.userData.mk='ly_peony';bx(md,120,0.4,70,0x6f8f4e,0,0.2,0);sd=31;inst(md,new THREE.SphereGeometry(1,8,6),mat(0xffffff),[...Array(320)].map(()=>[(sr()-0.5)*112,1.2,(sr()-0.5)*62,0,1.3,1,1.3]),[0xe78fae,0xd63b5e,0xf4f0f4,0xc44ea0,0xf2b8c6,0xf0c040]);g=hall3(md,{w:14,d:14,pav:1,c:'g',rh:7});P.ly_peony=[-170,g.userData.top+7,170];
 const bm=grp(R,340,0,-60);bm.userData.mk='ly_baima';wall3(bm,rectP(-50,-40,50,40),4,1.5,0xa8231b,{cap:'s'});hall3(bm,{x:-12,z:6,w:36,d:14,t:1});g=pagoda3(bm,{x:28,z:-14,lv:5,w:16,b:0xd2bd92});P.ly_baima=[340,g.userData.top+6,-60];
 const lm=grp(R,170,0,330);lm.userData.mk='ly_longmen';[[-80,-1],[80,1]].forEach(([x,sg])=>{const rk=msh(new THREE.BoxGeometry(110,70,60,4,3,3),mat(0xa69a86,{flat:true,r:1}),lm,x,35,0);const pa=rk.geometry.attributes.position;for(let i=0;i<pa.count;i++){pa.setX(i,pa.getX(i)+(hsh(pa.getY(i),pa.getZ(i))-0.5)*8);pa.setZ(i,pa.getZ(i)+(hsh(pa.getX(i),pa.getY(i))-0.5)*6)}rk.geometry.computeVertexNormals();inst(lm,new THREE.BoxGeometry(1,1,1),mat(0x4d4538),[...Array(14)].map((_,i)=>[x-sg*31,12+(i%4)*12,-26+Math.floor(i/4)*14,0,2,6,4]))});
 bx(lm,6,40,22,0x5d5446,-46,0,0);cyl(lm,5,7,22,0xcbbd9f,-44,0,0,12);msh(new THREE.SphereGeometry(4.2,14,10),mat(0xcbbd9f),lm,-44,27,0);P.ly_longmen=[170,80,330];
 mountain3(R,-300,-560,300,140,0x9fae96);mountain3(R,200,-600,280,120,0xa4b09a);trees3(R,scat(40,[-480,100,480,450],8,'round',1,(x,z)=>Math.abs(x-170)<120&&z>280));return P}
function b3Jinling(R){const P={},wp=[[-230,-110],[-20,-122],[0,-82],[100,-60],[130,60],[80,170],[-200,170],[-250,40]];
 waterRect(R,0,-300,1600,130);sd=4;[[-300,-300,'j'],[-100,-280,'s'],[100,-310,'j'],[260,-290,'j']].forEach(([x,z,k],i)=>boat3(R,x,z,1.3,k,i));
 const yz=grp(R,-220,0,-215);yz.userData.mk='jl_yz';hill3(yz,0,0,32,22,0x9b8f78);let g=hall3(yz,{y:20,w:12,d:12,pav:1,c:'s'});boat3(yz,40,-40,1.2,'w',0.3);boat3(yz,-30,-46,1.2,'w',-0.2);P.jl_yz=[-220,g.userData.top+7,-215];
 mountain3(R,320,-40,150,92,0x6f8a5e);const zj=grp(R,320,0,-40);zj.userData.mk='jl_zj';bx(zj,14,3,14,0xb5ad98,0,82,0);armil3(zj,0,85,0,4);P.jl_zj=[320,110,-40];
 waterEll(R,90,-150,70,40);hill3(R,80,-150,14,5,0x8fa86e);const xw=grp(R,80,0,-150);xw.userData.mk='jl_xw';hall3(xw,{y:4,w:12,d:12,pav:1,c:'g'});boat3(xw,30,14,1,'p');P.jl_xw=[80,26,-150];
 const jm=grp(R,10,0,-136);jm.userData.mk='jl_jm';hill3(jm,0,0,22,10,0x8aa070);g=pagoda3(jm,{y:9,lv:5,w:13,c:'y',b:0xe0c890});P.jl_jm=[10,g.userData.top+6,-136];
 wall3(R,wp,12,8,0x8c857a,{map:'brick'});river3(R,[[-260,110],[-120,138],[0,122],[120,148],[180,150]],14);
 const qh=grp(R,20,0,124);qh.userData.mk='jl_qh';[[-50,0],[-10,4],[30,-2]].forEach(([x,z],i)=>boat3(qh,x,z,1,'p',i*0.2));P.jl_qh=[20,20,124];
 const gy=grp(R,-140,0,70);gy.userData.mk='jl_gy';inst(gy,new THREE.BoxGeometry(1,1,1),mat(0xb5aea0),[...Array(40)].map((_,i)=>[(i%10-4.5)*7,1.5,Math.floor(i/10)*8-12,0,6,3,4]));inst(gy,prismG(),mat(0x5f646a,{map:'tile'}),[...Array(4)].map((_,i)=>[0,3,i*8-12,0,5,1.6,72]));g=hall3(gy,{x:56,z:4,w:24,d:12,t:1});P.jl_gy=[-140,22,70];
 houses3(R,{area:[-240,-110,140,165],step:17,seed:41,kind:'court',poly:wp.map(q=>[q[0]*0.94,q[1]*0.94]),avoid:[[-190,50,-70,96],[-20,-150,40,-110],[-260,100,190,160]]});
 g=gate3(R,{x:-60,z:172,w:46,d:18,arch:3,mk:'jl_jb'});T(P,'jl_jb',g,-60,172);gate3(R,{x:-60,z:200,w:36,d:12});
 trees3(R,scat(40,[-500,-220,500,400],12,'round',1,(x,z)=>inPoly(x,z,wp)||Math.hypot(x-320,z+40)<150));mountain3(R,-500,-500,240,90,0xa9b7a4);return P}
function b3Suhang(R){const P={},canal=(x,z)=>Math.abs(z+60)<8||Math.abs(z-60)<8||Math.abs(x+260)<8||Math.abs(x+140)<8;
 bx(R,340,0.3,300,0xddd6bd,-200,0.2,0);[-60,60].forEach(z=>waterRect(R,-200,z,340,9));[-260,-140].forEach(x=>waterRect(R,x,0,9,300));
 houses3(R,{area:[-360,-140,-40,140],step:15,seed:51,kind:'gable',wall:0xf3f0e9,roof:0x3d4146,h:4,skip:canal,avoid:[[-350,-140,-290,-96],[-250,0,-170,100],[-130,-110,-60,-70]]});
 const hs=grp(R,-320,0,-120);hs.userData.mk='sh_hs';wall3(hs,rectP(-26,-18,26,18),4,1.3,0xe0b84a,{cap:'s'});let g=hall3(hs,{w:24,d:10,c:'s'});pagoda3(hs,{x:16,z:-8,lv:5,w:9});P.sh_hs=[-320,g.userData.top+9,-120];
 const zz=grp(R,-210,0,50);zz.userData.mk='sh_zz';bx(zz,78,0.4,96,0xa3b583,0,0.2,0);waterEll(zz,0,4,26,18);[[-22,-30],[24,-26],[0,32]].forEach(([x,z])=>hall3(zz,{x,z,w:12,d:10,pav:1,c:'s',col:0x6a4a34,rh:5}));trees3(zz,scat(18,[-36,-44,36,44],61,'round',0.7,(x,z)=>x*x/(28*28)+z*z/(20*20)<1).concat(scat(6,[-36,-44,36,44],62,'willow',0.7)));[-14,10].forEach((x,i)=>msh(new THREE.IcosahedronGeometry(3+i,0),mat(0x9a958a,{flat:true}),zz,x,2.5,-12));P.sh_zz=[-210,20,50];
 const zj=grp(R,-95,0,-95);zj.userData.mk='sh_zj';hall3(zj,{x:-10,w:26,d:10,c:'s'});hall3(zj,{x:18,z:6,w:20,d:9,c:'s'});inst(zj,new THREE.BoxGeometry(1,1,1),mat(0xffffff),[...Array(6)].map((_,i)=>[(i-2.5)*5,4,16,0,3.6,7,0.2]),[0xc0392b,0x3f68b5,0xd9a83a,0x8e44ad,0x2e6e68,0xe78fae]);P.sh_zj=[-95,22,-95];
 river3(R,[[-600,210],[-300,200],[0,214],[300,206],[600,214]],24);const yh=grp(R,-140,0,190);yh.userData.mk='sh_yh';bx(yh,50,1.4,10,0x8a6a3a,0,0,0);crowd3(yh,0,0,30,40,5);[-60,-20,40,100,200].forEach((x,i)=>boat3(R,x,206+(i%2)*6,1.2,i%2?'s':'j',0));P.sh_yh=[-140,20,190];
 waterEll(R,230,20,170,105);const xh=grp(R,230,0,20);xh.userData.mk='sh_lake';const cz=bx(xh,4,0.8,200,0xcdbf95,-30,0.2,0);cz.rotation.y=0.5;trees3(xh,[...Array(10)].map((_,i)=>[-30+Math.sin(0.5)*(i*20-90),(i*20-90)*Math.cos(0.5),0.8,'willow']));boat3(xh,40,20,1,'p');boat3(xh,80,-30,0.8,'s',1);P.sh_lake=[230,20,20];
 const dq=grp(R,170,0,-86);bx(dq,22,1.6,5,0xefe9dc,0,1.4,0);
 const lf=grp(R,330,0,130);lf.userData.mk='sh_lf';hill3(lf,0,0,40,16,0x7f9e7a);g=pagoda3(lf,{y:14,lv:5,w:18,c:'s',b:0xc79a5a});P.sh_lf=[330,g.userData.top+6,130];
 mountain3(R,420,-200,200,120,0x7f9e7a);mountain3(R,120,-280,160,90,0x8fa98a);mountain3(R,500,120,160,90,0x7f9e7a);
 const ly=grp(R,380,0,-110);ly.userData.mk='sh_ly';g=hall3(ly,{w:28,d:12,t:1});hall3(ly,{x:26,z:-18,w:20,d:10});trees3(ly,scat(14,[-40,-40,40,30],71,'pine',1));P.sh_ly=[380,g.userData.top+7,-110];
 houses3(R,{area:[40,-160,180,-90],step:15,seed:72,kind:'gable',wall:0xf3f0e9,roof:0x3d4146});trees3(R,scat(30,[-520,-300,520,320],13,'round',1,(x,z)=>x>-380&&x<-30&&z>-150&&z<150||((x-230)**2)/(175*175)+(z-20)**2/(110*110)<1));return P}
function b3Guang(R){const P={};waterRect(R,0,120,1600,170);
 const yx=grp(R,-260,0,-170);hill3(yx,0,0,110,60,0x6f8f55);let g=pagoda3(yx,{y:56,lv:5,w:24,c:'g',b:0xa8231b,bh:0.42,rr:0.14});yx.userData.mk='gz_zh';P.gz_zh=[-260,g.userData.top+6,-170];trees3(R,scat(30,[-370,-280,-150,-60],3,'pine',1));
 houses3(R,{area:[-150,-220,420,20],step:16,seed:81,kind:'gable',wall:0xe8e2d4,roof:0x5f646a,avoid:[[-60,-110,-20,-70],[40,-80,80,-40],[150,-20,420,30]]});
 const lr=grp(R,-40,0,-90);lr.userData.mk='gz_lr';g=pagoda3(lr,{lv:9,w:15,c:'g',b:0xe0bf6a,bh:0.4});P.gz_lr=[-40,g.userData.top+6,-90];
 const gt=grp(R,60,0,-60);gt.userData.mk='gz_gt';cyl(gt,3,4.5,46,0xf2efe6,0,0,0,16);msh(new THREE.ConeGeometry(3.4,8,16),mat(0x9aa3a8),gt,0,50,0);P.gz_gt=[60,64,-60];
 const sh=grp(R,280,0,22);sh.userData.mk='gz_13';sd=91;for(let i=0;i<10;i++){const x=(i-4.5)*24,h=12+sr()*6;bx(sh,20,h,14,[0xf1ece0,0xe8dcc4,0xf4efe6,0xdfe4e0][i%4],x,0,0);bx(sh,21,1,15,0xb9ad94,x,h,0);inst(sh,new THREE.BoxGeometry(1,1,1),mat(0x4a5a68),[-6,0,6].map(o=>[x+o,4,7.1,0,3,6,0.2]));flag3(sh,x,0,h+10,[0x2e6e68,0x3f68b5,0xb8241b,0xd9a83a][i%4])}P.gz_13=[280,34,22];
 const fb=grp(R,300,0,130);fb.userData.mk='gz_fb';ship3(fb,0,0,1.3,0.1);ship3(fb,110,30,1.1,-0.2);bx(fb,60,1.5,12,0x8a6a3a,-30,0,-50);P.gz_fb=[300,48,130];
 const ss=grp(R,-260,0,40);ss.userData.mk='gz_ss';wall3(ss,rectP(-40,-20,40,20),6,3,0x8c857a);tents3(ss,[[-15,0,4],[0,0,4],[15,0,4]]);flag3(ss,-30,0,18,0xb8241b);[-20,20].forEach((x,i)=>boat3(R,-260+x,110+i*14,1.4,'w',0.2));P.gz_ss=[-260,26,40];
 [[-100,120,'j'],[0,160,'j'],[80,100,'s'],[-180,170,'s']].forEach(([x,z,k],i)=>boat3(R,x,z,1.2,k,i));houses3(R,{area:[-500,220,500,300],step:16,seed:99,kind:'gable',wall:0xe8e2d4,roof:0x5f646a});trees3(R,scat(30,[-500,-300,500,20],17,'palm',0.8,(x,z)=>x>-160&&x<420&&z>-230));return P}
