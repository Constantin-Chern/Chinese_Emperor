/* ---------- 外邦都城三维 ---------- */
const ring=(cx,cz,rx,rz,n=24)=>[...Array(n)].map((_,i)=>[cx+Math.cos(i/n*6.283)*rx,cz+Math.sin(i/n*6.283)*rz]);
function b3Longcheng(R){const P={},rg=ring(0,0,170,130);wall3(R,rg,5,1.6,0x7a5a3a,{cren:false});houses3(R,{area:[-160,-120,160,120],step:20,seed:7,kind:'yurt',gap:0.3,poly:rg.map(q=>[q[0]*0.9,q[1]*0.9]),avoid:[[-40,-40,40,30],[-140,40,-60,110],[80,-100,140,-40]]});
 const kt=grp(R,0,0,-5);kt.userData.mk='m1';cyl(kt,22,22,11,0xf1e6c8,0,0,0,28);msh(new THREE.ConeGeometry(24,13,28),mat(0xd9a83a,{r:.45,m:.3}),kt,0,17.5,0);cyl(kt,0.6,0.6,16,0x5b4130,0,22,0);[-26,26].forEach(x=>flag3(kt,x,24,22,0xb8241b));P.m1=[0,46,-5];
 const al=grp(R,110,0,-70);al.userData.mk='m2';[0,1,2].forEach(i=>cyl(al,14-i*4,15-i*4,4,0x9a958a,0,i*4,0,8,{flat:true}));[...Array(6)].forEach((_,i)=>flag3(al,Math.cos(i)*16,Math.sin(i)*16,12,[0x3f68b5,0xf2f2f2,0xc0392b,0x2e8b57,0xd9a83a][i%5]));P.m2=[110,28,-70];
 const hs=grp(R,-100,0,75);hs.userData.mk='m3';animals3(hs,0,0,50,80,9,[0x6b4a2a,0x3a2a1a,0xd9c8a8,0x8a5a3a]);P.m3=[-100,16,75];
 [[-400,-500,300,170],[100,-620,360,210],[500,-480,260,140]].forEach(a=>mountain3(R,...a,0x8e9a7a));return P}
function b3Shangjing(R){const P={};wall3(R,rectP(-170,-140,170,120),11,8,0xa48a62);houses3(R,{area:[-160,-130,160,110],step:17,seed:17,kind:'court',roof:0x6b6f74,avoid:[[-60,-120,60,-30],[70,0,150,90]]});
 let g=hall3(R,{z:-80,w:60,d:24,t:2,dbl:1,c:'s',mk:'m1'});T(P,'m1',g,0,-80);g=pagoda3(R,{x:110,z:45,lv:11,w:20,c:'s',b:0xeeeae0,bh:0.3,rr:0.1,mk:'m2'});T(P,'m2',g,110,45,6);
 houses3(R,{area:[200,-120,380,120],step:22,seed:18,kind:'yurt',gap:0.4});const mc=grp(R,-280,0,40);mc.userData.mk='m3';animals3(mc,0,0,40,90,4,[0x6b4a2a,0x3a2a1a,0xd9c8a8]);P.m3=[-280,16,40];
 [[-200,-560,300,160],[300,-600,320,180]].forEach(a=>mountain3(R,...a,0x8e9a7a));return P}
function b3Kaijing(R){const P={};mountain3(R,0,-280,220,170,0x6f8a5e);wall3(R,rectP(-220,-150,220,160),9,6,0x8c857a);
 [0,1,2].forEach(i=>bx(R,150-i*30,5,40,0xbab2a0,0,i*5,-70-i*24,{map:'brick'}));let g=hall3(R,{y:15,z:-118,w:48,d:18,dbl:1,c:'s',colC:0x2e6e68,mk:'m1'});T(P,'m1',g,0,-118);hall3(R,{y:5,z:-70,w:34,d:12,c:'s'});
 g=pagoda3(R,{x:-130,z:40,lv:7,w:14,c:'s',b:0xb0aba0,bh:0.22,rr:0.08,base:1,mk:'m2'});T(P,'m2',g,-130,40);
 const mk=grp(R,110,0,90);mk.userData.mk='m3';stalls3(mk,0,0,10,5);crowd3(mk,0,8,40,40,6);P.m3=[110,20,90];
 houses3(R,{area:[-210,-140,210,150],step:16,seed:27,kind:'gable',wall:0xeae4d8,roof:0x55595e,avoid:[[-90,-170,90,-40],[-150,20,-110,60],[70,70,150,110]]});trees3(R,scat(40,[-500,-300,500,300],27,'pine',1,(x,z)=>Math.abs(x)<225&&Math.abs(z+0)<165));return P}
function b3Heian(R){const P={};for(let i=-4;i<=4;i++){bx(R,4,0.3,320,0xe6dcc0,i*48,0.3,0);bx(R,420,0.3,4,0xe6dcc0,0,0.3,i*36)}
 houses3(R,{area:[-200,-150,200,150],step:14,seed:37,kind:'gable',wall:0xc9b590,roof:0x4a4038,h:3.4,avoid:[[-70,-160,70,-60],[110,-40,170,20],[-170,60,-110,120],[-10,-160,10,160]]});
 const dn=grp(R,0,0,-110);dn.userData.mk='m1';wall3(dn,rectP(-66,-44,66,44),4,1.5,0xf0ebe0,{cap:'k'});bx(dn,128,0.3,84,0xf1ede4,0,0.2,0);let g=hall3(dn,{w:50,d:20,c:'w',col:0xd9cfbd,colC:0xc0503a,t:1});hall3(dn,{x:-38,z:22,w:22,d:10,c:'w',col:0xd9cfbd,colC:0xc0503a});hall3(dn,{x:38,z:22,w:22,d:10,c:'w',col:0xd9cfbd,colC:0xc0503a});P.m1=[0,g.userData.top+7,-110];
 g=pagoda3(R,{x:140,z:-10,lv:5,w:20,c:'k',b:0x9b3b26,bh:0.36,rr:0.14,mk:'m2'});T(P,'m2',g,140,-10);
 const sj=grp(R,-140,0,90);sj.userData.mk='m3';torii3(sj,0,30,1.2);hall3(sj,{w:20,d:12,c:'w',col:0xf1ebe0,colC:0xc0503a});trees3(sj,scat(10,[-30,-20,30,20],3,'pine',1,(x,z)=>Math.abs(x)<14));P.m3=[-140,26,90];
 river3(R,[[260,-400],[250,0],[270,400]],18);trees3(R,scat(30,[-500,-320,500,320],38,'blossom',1,(x,z)=>Math.abs(x)<210&&Math.abs(z)<160));[[-440,-600,260,150],[80,-700,300,150],[560,-480,240,130]].forEach(a=>mountain3(R,...a,0x6f8a62));return P}
function b3Gaochang(R){const P={};wall3(R,rectP(-180,-150,180,150),14,12,0xb89a68,{cren:true});houses3(R,{area:[-170,-140,170,140],step:15,seed:47,kind:'flat',wall:0xc9ad7a,roof:0xb39668,avoid:[[-70,-130,70,-40],[80,20,150,100],[-150,40,-60,120]]});
 const pal=grp(R,0,0,-85);pal.userData.mk='m1';flatBlock(pal,0,0,70,14,40,0xc2a26e,0xa08050);flatBlock(pal,0,0,40,24,24,0xccae78,0xa08050);dome3(pal,0,0,8,0x4f9fb0);P.m1=[0,48,-85];
 const st=grp(R,115,0,60);st.userData.mk='m2';[0,1,2,3].forEach(i=>bx(st,30-i*6,6,30-i*6,0xc2a26e,0,i*6,0));stupa3(st,0,0,4,0xd2b98a).position.y=24;P.m2=[115,50,60];
 const tr=grp(R,-105,0,80);tr.userData.mk='m3';stalls3(tr,0,0,8,2);animals3(tr,0,-20,14,50,5,[0xc9a46a,0xb08a50],1.3);crowd3(tr,0,10,30,40,7);P.m3=[-105,22,80];
 trees3(R,scat(40,[-300,-260,300,260],9,'poplar',1.2,(x,z)=>Math.abs(x)<190&&Math.abs(z)<160));[[-500,-300,200,40],[400,-350,240,50],[-300,400,200,30]].forEach(a=>hill3(R,...a,0xd9c08a));mountain3(R,0,-650,400,200,0xa48a6a,true);return P}
function b3Xingqing(R){const P={};wall3(R,rectP(-170,-130,170,130),12,9,0xb0946a);houses3(R,{area:[-160,-120,160,120],step:16,seed:57,kind:'court',roof:0x6b6f74,wall:0xd8ccb0,avoid:[[-60,-120,60,-40],[70,10,140,90]]});
 let g=hall3(R,{z:-80,w:54,d:20,t:2,dbl:1,c:'s',mk:'m1'});T(P,'m1',g,0,-80);g=pagoda3(R,{x:105,z:50,lv:11,w:16,c:'s',b:0xd8c8a0,bh:0.3,rr:0.1,mk:'m2'});T(P,'m2',g,105,50,6);
 const wl=grp(R,-320,0,-60);wl.userData.mk='m3';[[0,0,22],[60,30,16],[-50,50,14],[20,-60,12]].forEach(([x,z,r])=>{msh(new THREE.ConeGeometry(r,r*1.5,10,4),mat(0xb8955f,{flat:true}),wl,x,r*0.75,z);wall3(wl,rectP(x-r*1.6,z-r*1.6,x+r*1.6,z+r*1.6),2.5,1,0xb0946a,{cren:false})});P.m3=[-320,45,-60];
 [[-600,-200,300,220],[-560,200,260,180]].forEach(a=>mountain3(R,...a,0x8a7a62));return P}
function b3Shancheng(R){const P={};[[-360,-200,240,200],[360,-220,260,220],[0,-480,320,240],[-380,260,220,160],[380,260,240,170]].forEach(a=>mountain3(R,...a,0x8a8f78,true));
 houses3(R,{area:[-180,-120,180,140],step:15,seed:67,kind:'flat',wall:0xa89a80,roof:0x8a7a60,avoid:[[-60,-140,60,-40],[90,0,160,80]]});
 const wz=grp(R,0,0,-90);wz.userData.mk='m1';hill3(wz,0,0,60,24,0x8a8f78);const wt=grp(wz,0,22,0);wall3(wt,rectP(-34,-22,34,22),6,3,0x9a8f7a);flatBlock(wt,0,0,40,12,26,0x9a8f7a,0x7a6a52);P.m1=[0,64,-90];
 const dl=grp(R,125,0,40);dl.userData.mk='m2';[[0,0,30],[22,14,24],[-18,20,20]].forEach(([x,z,h])=>{bx(dl,7,h,7,0x9a8f7a,x,0,z,{map:'brick'});bx(dl,8,1.5,8,0x6b5a42,x,h,z)});P.m2=[125,44,40];
 const mc=grp(R,-140,0,110);mc.userData.mk='m3';animals3(mc,0,0,50,90,13,[0xf2eee4,0x2a2622,0xe6dfd0],0.6);P.m3=[-140,14,110];return P}
function b3Luoxie(R){const P={};[[-420,-300,300,300],[0,-560,380,380],[420,-320,300,320],[-500,250,260,200],[500,240,260,220]].forEach(a=>mountain3(R,...a,0x8f8f80,true));
 const pt=grp(R,0,0,-120);pt.userData.mk='m1';hill3(pt,0,-40,140,62,0x7d7462);for(let i=0;i<6;i++){const w=170-i*18,y=i*13,z=40-i*15;bx(pt,w,14,26,0xf2efe6,0,y,z);inst(pt,new THREE.BoxGeometry(1,1,1),mat(0x2a2420),[...Array(Math.floor(w/10))].map((_,j)=>[-w/2+5+j*10,y+7,z+13.1,0,2,3,0.3]));if(i>=2)bx(pt,w*0.38,14,26.4,0x9a2a22,0,y,z)}[-24,0,24].forEach(x=>hall3(pt,{x,y:78,z:-35,w:14,d:10,c:'y',pav:1,rh:6}));P.m1=[0,112,-150];
 const dz=grp(R,120,0,90);dz.userData.mk='m2';flatBlock(dz,0,0,60,12,50,0xf2efe6,0x9a2a22);hall3(dz,{y:13,w:22,d:14,c:'y'});[-22,22].forEach(x=>hall3(dz,{x,y:13,z:14,w:10,d:8,c:'y',pav:1,rh:4}));P.m2=[120,38,90];
 const bk=grp(R,-110,0,90);bk.userData.mk='m3';crowd3(bk,0,0,70,70,11);stalls3(bk,0,-24,8,6);P.m3=[-110,20,90];
 houses3(R,{area:[-200,20,200,180],step:15,seed:77,kind:'flat',wall:0xf0ece2,roof:0x7a2a1f,avoid:[[80,50,160,130],[-150,60,-70,120]]});return P}
function b3Dali(R){const P={};mountain3(R,-380,-80,240,240,0x6f8a62,true);mountain3(R,-360,240,220,200,0x6f8a62,true);mountain3(R,-400,-380,240,210,0x6f8a62,true);waterRect(R,360,0,300,900);
 wall3(R,rectP(-150,-130,150,140),10,7,0x8c857a);houses3(R,{area:[-140,-120,140,130],step:15,seed:87,kind:'gable',wall:0xf2efe8,roof:0x55595e,avoid:[[-60,-120,60,-50],[60,40,130,110]]});
 const st=grp(R,-220,0,0);st.userData.mk='m1';let g=pagoda3(st,{lv:16,w:16,c:'s',b:0xf2efe6,bh:0.28,rr:0.07,base:1});pagoda3(st,{x:-30,z:40,lv:10,w:10,c:'s',b:0xf2efe6,bh:0.26,rr:0.07,base:1});pagoda3(st,{x:30,z:40,lv:10,w:10,c:'s',b:0xf2efe6,bh:0.26,rr:0.07,base:1});P.m1=[-220,g.userData.top+6,0];
 g=hall3(R,{z:-85,w:46,d:18,t:1,dbl:1,c:'s',mk:'m2'});T(P,'m2',g,0,-85);const eh=grp(R,280,0,40);eh.userData.mk='m3';[0,30,-26].forEach((z,i)=>boat3(eh,i*20,z,1.2,i?'s':'j',i));P.m3=[280,24,40];return P}
function b3Jiaozhi(R){const P={};river3(R,[[-600,160],[-200,140],[0,170],[300,150],[600,180]],60);wall3(R,rectP(-160,-140,160,90),7,6,0x9a7a52,{cren:false});
 houses3(R,{area:[-150,-130,150,80],step:16,seed:97,kind:'stilt',wall:0xb8936a,roof:0xa07e4c,avoid:[[-60,-130,60,-40],[70,-20,140,60]]});houses3(R,{area:[-400,100,400,240],step:20,seed:98,kind:'stilt',wall:0xb8936a,roof:0xa07e4c,gap:0.5,skip:(x,z)=>z>120&&z<200});
 let g=hall3(R,{z:-85,w:48,d:20,t:1,dbl:1,c:'r',col:0x8a2a1a,mk:'m1'});T(P,'m1',g,0,-85);const ft=grp(R,105,0,20);ft.userData.mk='m2';g=hall3(ft,{w:28,d:14,c:'y',t:1});pagoda3(ft,{x:0,z:-26,lv:5,w:10,c:'r',b:0xd9b77a});P.m2=[105,32,20];
 const md=grp(R,-60,0,150);md.userData.mk='m3';[-40,0,40,80].forEach((x,i)=>boat3(md,x,(i%2)*14,1.2,i%2?'s':'j',i*0.4));bx(md,60,1.4,10,0x8a6a3a,0,0,-24);P.m3=[-60,26,150];
 trees3(R,scat(70,[-500,-300,500,100],5,'palm',1,(x,z)=>Math.abs(x)<170&&z>-150&&z<100));mountain3(R,-300,-520,260,140,0x5f8a58);return P}
function b3Zhancheng(R){const P={};waterRect(R,420,0,400,1200);
 const tw=grp(R,-60,0,-40);tw.userData.mk='m1';[[0,0,1],[-28,10,0.75],[28,10,0.75]].forEach(([x,z,s2])=>{let y=0;for(let i=0;i<4;i++){const w=(18-i*3.6)*s2,h=(i?6:12)*s2;bx(tw,w,h,w,0xa0522d,x,y,z,{map:'brick'});bx(tw,w+1.5,1,w+1.5,0x8a4024,x,y+h,z);y+=h+1}msh(new THREE.ConeGeometry(3*s2,8*s2,8),mat(0xa0522d),tw,x,y+4*s2,z)});P.m1=[-60,56,-40];
 let g=hall3(R,{x:-170,z:40,w:40,d:16,c:'t',col:0x8a5a3a,t:1,mk:'m2'});T(P,'m2',g,-170,40);
 const gk=grp(R,190,0,40);gk.userData.mk='m3';[0,1,2].forEach(i=>boat3(gk,30+i*30,i*20-20,1.4,'j',1.6));ship3(gk,90,60,1,1.4);bx(gk,40,1.4,10,0x8a6a3a,-20,0,0);P.m3=[190,30,40];
 houses3(R,{area:[-260,-160,160,160],step:18,seed:107,kind:'stilt',wall:0xb8936a,roof:0xa07e4c,avoid:[[-110,-80,-10,0],[-200,20,-140,70]]});trees3(R,scat(60,[-500,-300,200,300],6,'palm',1,(x,z)=>x>-270&&x<170&&z>-170&&z<170));mountain3(R,-450,-400,260,150,0x5f8a58);return P}

/* ---------- 外邦都城 ---------- */
const fA={calm:(cid,n='抚慰遗民')=>SA(n,1,{cd:6,d:'该城民心+10',run:()=>{cm(cid,10);return `${n}：${C(cid).n}遗民感念天朝恩德。`}}),
 loot:(cid,n='收缴府库')=>SA(n,1,{cd:24,d:'国库+15~30',run:()=>{const v=rnd(15,30);s.tr+=v;return `${n}，得银${v}万两。`}}),
 troop:(cid,n='整编降军')=>SA(n,1,{cost:5,cd:6,d:'该城驻军+5千',run:()=>{C(cid).garr+=5;return `${n}，${C(cid).n}驻军+5千。`}}),
 trade:(cid,n='开设榷场')=>SA(n,1,{cd:6,d:'国库+8，该城繁荣+4',run:()=>{s.tr+=8;const c=C(cid);c.pros=cl(c.pros+4,5);return `${n}，商旅往来。`}}),
 pray:(cid,n='礼敬寺庙')=>SA(n,1,{cd:6,d:'该城民心+6，威望+1',run:()=>{cm(cid,6);s.pres=cl(s.pres+1);return `${n}，遗民感念。`}})};
const FCAP={
 longcheng:['龙城','北狄王庭。毡帐连绵，草原无垠，阴山横亘于北。',['#a7c6e0','#ece6cf'],0xa9a86a,b3Longcheng,[['m1','大汗金帐','北狄可汗的黄金大帐。','loot','收缴汗帐珍宝'],['m2','祭天台','狄人祭祀长生天的石台，彩幡飘扬。','calm','宣抚诸部'],['m3','马场','万马奔腾的牧场。','troop','收编狄骑']]],
 shangjing:['上京','契丹皇都。汉城与毡帐并立，辽塔高耸入云。',['#a9c4dc','#ede4cc'],0xb8ad80,b3Shangjing,[['m1','皇城宫殿','契丹皇帝的殿宇，兼采汉制。','loot'],['m2','辽塔','八角密檐砖塔，层层叠叠。','pray'],['m3','马场','契丹铁骑的牧场。','troop','收编契丹铁骑']]],
 kaijing:['开京','高丽王都。背倚松岳山，王宫筑于满月台上。',['#a9c8dc','#eee6d0'],0xbfb48e,b3Kaijing,[['m1','满月台王宫','依山层叠的高丽王宫。','loot'],['m2','石塔','高丽寺院的石造佛塔。','pray'],['m3','市井','开京商旅云集之地。','trade']]],
 heian:['平安京','倭国之都。棋盘街巷，五重塔与神社掩映于樱花之间。',['#b3cde0','#f2e6d8'],0xc9bd9c,b3Heian,[['m1','大内里','倭王宫城，桧皮葺屋顶，白砂铺地。','loot'],['m2','五重塔','朱红五重塔，倭国寺院的标志。','pray'],['m3','神社','朱红鸟居后的神社。','calm']]],
 gaochang:['高昌','回鹘王城。丝路绿洲，土城高耸，驼铃不绝。',['#b9d2e2','#f1e2c0'],0xd8c08a,b3Gaochang,[['m1','王宫','土木筑就的回鹘王宫，圆顶闪耀。','loot'],['m2','佛塔','层层收分的土坯佛塔。','pray'],['m3','驼队市集','西域商队云集的市集。','trade']]],
 xingqing:['兴庆','西夏都城。背靠贺兰山，城外王陵如丘。',['#b0c8d8','#efe2c4'],0xc4b086,b3Xingqing,[['m1','宫城','西夏皇帝的宫城。','loot'],['m2','承天寺塔','十一层密檐砖塔。','pray'],['m3','西夏王陵','贺兰山下的夯土陵台。','calm','祭扫王陵以安民心']]],
 shancheng:['鄯城','西羌王寨。群山环抱，碉楼林立。',['#a8c4d8','#e8e4d4'],0xa8a07c,b3Shancheng,[['m1','王寨','依山而建的羌王石寨。','loot'],['m2','碉楼','高耸的石砌碉楼。','troop','收编羌兵'],['m3','牧场','牦牛与羊群遍野。','trade','开设茶马互市']]],
 luoxie:['逻些','吐蕃王城。雪山环抱，红宫白宫依山而建。',['#8fb6dc','#e8eef2'],0xa89c80,b3Luoxie,[['m1','红山宫','依红山层叠而上的吐蕃王宫。','loot'],['m2','大昭寺','金顶辉煌的大寺。','pray'],['m3','八廓街','转经人流与市集。','trade']]],
 dalicheng:['大理','苍山洱海间的佛国都城，崇圣寺三塔巍然。',['#a6c8e0','#eef0e4'],0xb8b08a,b3Dali,[['m1','崇圣寺三塔','千寻塔与南北二塔鼎立。','pray'],['m2','王宫','段氏王宫。','loot'],['m3','洱海','渔舟点点的高原湖泊。','trade','通洱海商路']]],
 jiaozhi:['交趾','南越都城。河网纵横，竹楼临水，椰林成荫。',['#aed0dc','#f2ead2'],0xa8a874,b3Jiaozhi,[['m1','王宫','南越王宫。','loot'],['m2','佛寺','南国佛寺与小塔。','pray'],['m3','码头','红河之畔的码头。','trade']]],
 zhancheng:['占城','占婆王都。红砖塔林立，海港番舶往来。',['#a8d0e0','#f4ead0'],0xb8a878,b3Zhancheng,[['m1','婆那加塔','占婆红砖神塔群。','pray'],['m2','王宫','茅顶木构的占婆王宫。','loot'],['m3','海港','南海番舶往来之港。','trade']]]};
function wh3(g,x,z,w,d,h,wc,rc){bx(g,w,h,d,wc,x,0,z);const r=msh(new THREE.ConeGeometry(Math.hypot(w,d)/2*1.02,h*0.55,4),mat(rc,{map:'tile',r:.6}),g,x,h+h*0.275,z);r.rotation.y=Math.PI/4;r.scale.set(w/Math.hypot(w,d)*1.41,1,d/Math.hypot(w,d)*1.41)}
function galleon3(g,x,z,s,fl,ry){const p=grp(g,x,0,z,ry||0);bx(p,7*s,4*s,30*s,0x5a3a22,0,-0.6,0);bx(p,7.2*s,3*s,7*s,0x6a4a2a,0,3*s,-12*s);[-9,0,9].forEach((mz,i)=>{cyl(p,0.35*s,0.45*s,(i===1?26:20)*s,0x4a3424,0,3*s,mz*s,6);[0,1].forEach(k=>bx(p,9*s*(1-k*0.25),5*s,0.3,0xf2efe6,0,(8+k*7)*s,mz*s))});const f=msh(new THREE.PlaneGeometry(4*s,2.4*s),mat(fl[0],{ds:true}),p,0,(i=>i)(29)*s,0,false);return p}
function steamer3(g,x,z,s,fl){const p=grp(g,x,0,z);bx(p,8*s,4*s,34*s,0x2b2f34,0,-1,0);bx(p,7*s,4*s,16*s,0xece8de,0,3*s,-2*s);cyl(p,1.6*s,1.8*s,8*s,fl[2],0,7*s,2*s,10);cyl(p,0.3*s,0.3*s,16*s,0x3a3a3a,0,3*s,-10*s,6);return p}
function flagN(g,x,z,h,fl){cyl(g,0.3,0.35,h,0xdcdcdc,x,0,z,6);fl.forEach((c2,i)=>msh(new THREE.PlaneGeometry(7,1.4),mat(c2,{ds:true}),g,x+3.6,h-1-i*1.4,z,false))}
function b3Colony(R,cid){{const cf=sceneOf(cid).c3;cf.lots=[[-470,-200,-250,90]];cf.farm=[-470,-330,-260,-220];cf.railZ=-240;cf.wallPoly=null;cf.bnd=[-240,-195,235,135]}const P={},st=s.states[CITIES.find(c=>c.id===cid).o]||STATES[CITIES.find(c=>c.id===cid).o],fl=st.fl||[0xf2f2f2,0x2a4ea0,0xc0392b],ru=!!st.ru,sd=cid.length*7+3;
 const home=!!(CITIES.find(c=>c.id===cid)||{}).cap||['liwupu','masai','lutedan','saiweiliya','mosike','yekaterinbao'].includes(cid),sea=!ru||cid==='haishenwai'||cid==='shengbidebao';if(sea){waterRect(R,0,330,1600,380);bx(R,240,1.6,14,0xb8ad94,40,0,150);[[-20,175],[100,175]].forEach(([x,z])=>bx(R,12,1.4,60,0x8a7a5a,x,0,z))}
 // fort
 const fx0=-150,fz0=-30,fr=ru?75:85,pts=[];for(let i=0;i<10;i++){const a=i/10*6.283-Math.PI/2,r=i%2?fr*0.72:fr;pts.push([fx0+Math.cos(a)*r,fz0+Math.sin(a)*r])}
 if(ru){wall3(R,pts,9,2.2,0x7a5634,{cren:false});pts.filter((_,i)=>i%2===0).forEach(([x,z])=>{bx(R,10,14,10,0x6a4a2c,x,0,z);const r2=msh(new THREE.ConeGeometry(8,6,4),mat(0x5a3a22),R,x,17,z);r2.rotation.y=Math.PI/4})}
 else{wall3(R,pts,10,6,0xbcae90,{cren:false});const gun=[];pts.filter((_,i)=>i%2===0).forEach(([x,z])=>{const dx=x-fx0,dz=z-fz0,l=Math.hypot(dx,dz);gun.push([x-dx/l*4,10.5,z-dz/l*4,-Math.atan2(dz,dx)+Math.PI/2,1,1,6])});inst(R,new THREE.CylinderGeometry(0.6,0.7,1,8),mat(0x2a2a2a),gun.map(q=>[q[0],q[1],q[2],q[3],1,6,1]))}
 const gv=grp(R,fx0,0,fz0);gv.userData.mk='m1';if(ru){bx(gv,34,10,20,0x8a6440,0,0,0);const rr=msh(prismG(),mat(0x5a3a22),gv,0,10,-10);rr.scale.set(20,7,1);rr.rotation.y=0;rr.scale.set(20,7,20);rr.position.z=-10;rr.rotation.y=Math.PI/2;rr.position.set(-17,10,0);rr.scale.set(20,7,34)}else{bx(gv,40,13,22,0xf1ece2,0,0,0);inst(gv,new THREE.CylinderGeometry(0.7,0.7,1,10),mat(0xfbfaf6),[...Array(8)].map((_,i)=>[-14+i*4,6.5,11.6,0,1,13,1]));bx(gv,42,1.2,24,0xd8d2c4,0,13,0);wh3(gv,0,0,30,16,14,0xf1ece2,0xa0503a)}flagN(gv,0,-16,30,fl);P.m1=[fx0,44,fz0];
 // town
 houses3(R,{area:[-60,-170,230,110],step:17,seed:sd,kind:'gable',wall:ru?0x8a6440:0xf0e6d4,roof:ru?0x4f6a4a:0xb0503a,wallCols:ru?[0x8a6440,0x7a5634,0x9a7450]:[0xf0e6d4,0xe8d2a8,0xf2ece2,0xd8c09a,0xc8d8d0],roofCols:ru?[0x4f6a4a,0x5a3a22,0x3f5a7a]:[0xb0503a,0x9a4a32,0xc06a44],avoid:[[60,-110,120,-40],[20,60,140,110]],noExtra:1});
 // church
 const ch=grp(R,90,0,-75);ch.userData.mk='m2';bx(ch,16,13,32,ru?0xf2ece2:0xe8e0d0,0,0,0);const nr=msh(prismG(),mat(ru?0x3f7a5a:0x7a3a2a,{map:'tile'}),ch,0,13,-16);nr.scale.set(16,7,32);
 if(ru){[[0,-18,9],[-6,10,5],[6,10,5]].forEach(([x,z,r])=>{cyl(ch,r*0.8,r*0.8,8,0xf2ece2,x,13,z,12);msh(new THREE.SphereGeometry(r,14,10),mat(r>6?0xd9a83a:0x2f6aa8,{r:.3,m:.4}),ch,x,21+r*0.6,z);msh(new THREE.ConeGeometry(r*0.4,r*1.4,10),mat(0xd9a83a,{m:.5}),ch,x,21+r*1.9,z)});P.m2=[90,58,-75]}
 else{bx(ch,9,26,9,0xe8e0d0,0,0,20);msh(new THREE.ConeGeometry(6.4,18,4),mat(0x4a4f5a),ch,0,35,20).rotation.y=Math.PI/4;cyl(ch,0.3,0.3,4,0xd9a83a,0,44,20,6);bx(ch,3,0.4,0.4,0xd9a83a,0,45,20);P.m2=[90,56,-55]}
 // trade/garrison
 const tr=grp(R,80,0,ru?60:118);tr.userData.mk='m3';if(sea){[[-40,0],[0,0],[40,0]].forEach(([x,z],i)=>bx(tr,32,12,20,[0xb07a52,0xa06048,0xc09060][i],x,0,z-6));[0,1,2,3].forEach(i=>bx(tr,6,4,6,0x8a6a3a,-50+i*8,0,14))}else{[-30,0,30].forEach(x=>bx(tr,22,7,12,0x7a5634,x,0,0));flagN(tr,45,0,18,fl)}P.m3=[80,30,ru?60:118];
 if(sea){[[-200,280,0.4],[220,300,-0.3],[40,360,0.1]].forEach(([x,z,r],i)=>i<2?galleon3(R,x,z,1.3,fl,r):steamer3(R,x,z,1.3,fl));const mv=grp(R,0,0,0);galleon3(mv,0,0,1.1,fl,Math.PI/2);ANIM.push(tt=>{const f=(tt*0.015)%1;mv.position.set(-600+f*1200,0,420)})}
 trees3(R,scat(30,[-400,-350,400,120],sd,ru?'pine':'palm',1,(x,z)=>Math.hypot(x-fx0,z-fz0)<110||(x>-80&&x<250&&z>-190&&z<130)));
 [[-450,-520,300,170],[350,-560,320,190]].forEach(a=>mountain3(R,...a,ru?0x8a9a8a:0x7fa06a));return P}
const EUC={lundun:['伦敦','泰晤士河畔的王都。','白金汉宫','威斯敏斯特教堂','伦敦港'],liwupu:['利物浦','英吉利大港。','市政厅','利物浦座堂','码头区'],bali:['巴黎','塞纳河畔的花都。','卢浮宫','巴黎圣母院','塞纳河码头'],masai:['马赛','地中海港城。','市政厅','守护圣母院','旧港'],amusitedan:['阿姆斯特丹','运河之城。','王宫','老教堂','东印度公司码头'],lutedan:['鹿特丹','莱茵河口。','市政厅','圣劳伦斯教堂','港区'],madeli:['马德里','西班牙王都。','马德里王宫','阿穆德纳圣母主教座堂','马约尔广场'],saiweiliya:['塞维利亚','白银之港。','塞维利亚王宫','塞维利亚主教座堂','黄金塔码头'],shengbidebao:['圣彼得堡','涅瓦河畔帝都。','冬宫','喀山大教堂','涅瓦河码头'],mosike:['莫斯科','俄罗斯古都。','克里姆林宫','圣瓦西里大教堂','红场'],yekaterinbao:['叶卡捷琳堡','乌拉尔矿城。','督军衙署','东正教堂','哥萨克营'],xianggang:['香港','维多利亚港畔，英吉利炮台与商馆。','总督府','圣约翰座堂','怡和洋行码头'],xingzhou:['星洲','海峡要冲，英吉利商港。','总督府','圣安德烈教堂','海峡码头'],xigong:['西贡','法兰西南国港城。','总督府','红教堂','西贡港'],jinbian:['金边','湄公河畔的法兰西保护城。','驻扎官署','天主堂','湄公河商埠'],
 relanzhe:['热兰遮','荷兰人的棱堡要塞。','长官公署','新教礼拜堂','东印度公司仓栈'],badaweiya:['巴达维亚','荷兰东印度公司总部。','总督府','新教堂','公司仓栈'],manila:['马尼拉','西班牙王城。','总督府','马尼拉大教堂','大帆船码头'],
 yakesa:['雅克萨','黑龙江畔的俄罗斯木堡。','督军衙署','东正教堂','哥萨克营'],nibuchu:['尼布楚','西伯利亚边城。','督军衙署','东正教堂','哥萨克营'],haishenwai:['海参崴','俄罗斯太平洋军港。','滨海督署','东正教堂','军港']};
for(const[cid,[n,d,a,b,c3]]of Object.entries(EUC)){const ru=['yakesa','nibuchu','haishenwai','shengbidebao','mosike','yekaterinbao'].includes(cid);FCAP[cid]=[n,d,ru?['#a9bfd2','#e6e8e2']:['#a6cfe0','#f4ead2'],ru?0xa6a88a:0xa8b07c,R=>b3Colony(R,cid),[['m1',a,'列强的统治中枢。','loot'],['m2',b,'西洋式礼拜堂。','calm','安抚教民'],['m3',c3,ru?'哥萨克骑兵驻地。':'洋行与货栈林立的码头。',ru?'troop':'trade',ru?'收编哥萨克':undefined]]]}
const FORDER=Object.keys(FCAP);
for(const[cid,[n,d,sky,ground,b3,ms]]of Object.entries(FCAP))SCN[cid]={n,d,foreign:1,c3:{sky,ground},b3,marks:ms.map(([id,mn,md,a,an])=>({id:cid+'_'+id,n:mn,d:md,acts:[fA[a](cid,an)]}))};
Object.assign(SCN.jingshi,{b3:b3Jing,c3:{sky:['#a9c6d8','#f0e4c8'],ground:0xb9b08a,cam:{p:[0,620,840],t:[0,0,90]}}});
Object.assign(SCN.changan,{b3:b3Changan,c3:{sky:['#b4cad8','#f1e2c0'],ground:0xbcae86,cam:{p:[-30,600,840],t:[-30,0,80]}}});
Object.assign(SCN.luoyang,{b3:b3Luoyang,c3:{sky:['#b0c8d6','#f0e2c4'],ground:0xb3ac84,cam:{p:[-60,640,820],t:[-60,0,10]}}});
Object.assign(SCN.jinling,{b3:b3Jinling,c3:{sky:['#accbd8','#eee5cc'],ground:0xa7a97c,cam:{p:[0,600,840],t:[0,0,60]}}});
Object.assign(SCN.suhang,{b3:b3Suhang,c3:{sky:['#b8d4d6','#f2e8cf'],ground:0x9fa77a,cam:{p:[0,620,880],t:[0,0,90]}}});
Object.assign(SCN.guangzhou,{b3:b3Guang,c3:{sky:['#accfdc','#f3e4c4'],ground:0x9aa574,cam:{p:[0,600,900],t:[0,0,130]}}});

