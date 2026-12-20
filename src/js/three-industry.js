/* ---------- 画像 ---------- */
/* ---------- 三维：产业建模与写实增强 ---------- */
let ANIM=[];const ENV={};
function envFor(sky){const k=sky.join();if(ENV[k])return ENV[k];const es=new THREE.Scene(),g=new THREE.SphereGeometry(100,32,16),cs=[],top=new THREE.Color(sky[0]).convertSRGBToLinear(),hor=new THREE.Color(sky[1]).convertSRGBToLinear(),gnd=new THREE.Color(0x8a7a5c).convertSRGBToLinear(),pa=g.attributes.position;
 for(let i=0;i<pa.count;i++){const y=pa.getY(i)/100,c=y>0?hor.clone().lerp(top,Math.pow(y,0.6)):hor.clone().lerp(gnd,Math.min(1,-y*3));cs.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(cs,3));
 es.add(new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide})));const sun=new THREE.Mesh(new THREE.SphereGeometry(6,12,8),new THREE.MeshBasicMaterial({color:0xfff2d0}));sun.position.set(-50,60,55);es.add(sun);
 const pm=new THREE.PMREMGenerator(V3.r);return ENV[k]=pm.fromScene(es,0.04).texture}
function waterNormalTex(){const N=128,c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d'),im=g.createImageData(N,N),h=(x,y)=>Math.sin(x*0.2)*0.6+Math.sin((x+y)*0.13)*0.5+Math.sin(y*0.31+x*0.07)*0.4+Math.sin((x-y)*0.41)*0.25;
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const dx=h(x+1,y)-h(x-1,y),dy=h(x,y+1)-h(x,y-1),l=Math.hypot(dx,dy,2),i=(y*N+x)*4;im.data[i]=(-dx/l*0.5+0.5)*255;im.data[i+1]=(-dy/l*0.5+0.5)*255;im.data[i+2]=(2/l*0.5+0.5)*255;im.data[i+3]=255}
 g.putImageData(im,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(24,24);return t}
let WMAT=null;
function rowsTex(){return cvT(64,64,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='rgba(0,0,0,.22)';for(let y=0;y<h;y+=8)g.fillRect(0,y,w,3)},1,1)}
function groundTex(){return cvT(256,256,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);for(let i=0;i<140;i++){const r=6+Math.random()*30;g.fillStyle=`rgba(${Math.random()<.5?'60,80,30':'90,70,40'},${0.006+Math.random()*0.014})`;g.beginPath();g.ellipse(Math.random()*w,Math.random()*h,r,r*0.7,Math.random()*3,0,7);g.fill()}for(let i=0;i<2600;i++){g.fillStyle=`rgba(${Math.random()<.5?'0,0,0':'255,255,255'},${Math.random()*0.08})`;g.fillRect(Math.random()*w,Math.random()*h,1.5+Math.random()*2,1.5+Math.random()*2)}},40,40)}
/* 动画元素 */
function smoke3(p,x,y,z){const g=grp(p,x,y,z),ps=[];for(let i=0;i<5;i++){const m=new THREE.MeshStandardMaterial({color:0xd6d3cc,transparent:true,opacity:.3,roughness:1,depthWrite:false});ps.push(msh(new THREE.SphereGeometry(2,10,8),m,g,0,0,0,false))}
 const ph=Math.random()*5;ANIM.push(t=>ps.forEach((o,i)=>{const f=((t*0.22+ph+i/5)%1);o.position.set(Math.sin(f*4+i)*1.6,f*24,Math.cos(f*3+i));o.scale.setScalar(0.6+f*2.2);o.material.opacity=0.42*(1-f)}));return g}
function flag3(p,x,z,h,col){cyl(p,0.25,0.3,h,0x4b3526,x,0,z,6);const f=msh(new THREE.PlaneGeometry(5,3,4,1),mat(col,{ds:true}),p,x+2.5,h-1.6,z,false);const ph=x*0.37+z*0.11;ANIM.push(t=>{f.rotation.y=Math.sin(t*2.6+ph)*0.35});return f}
function boat3(p,x,z,s=1,k='s',ry=0){const g=grp(p,x,0.3,z,ry);bx(g,12*s,1.6*s,4*s,0x5a3a22,0,0,0);bx(g,11*s,0.4*s,3.4*s,0x7a5434,0,1.5*s,0);
 if(k==='p'){bx(g,7*s,3*s,3.4*s,0xb8312a,0,1.6*s,0);bx(g,8.4*s,0.6*s,4.4*s,0xd9a83a,0,4.6*s,0);[-1,1].forEach(u=>msh(new THREE.SphereGeometry(0.6*s,8,6),mat(0xffc04a,{e:0x664400}),g,u*4.6*s,3.6*s,0))}
 else if(k==='s'){const a=msh(new THREE.CylinderGeometry(1.9*s,1.9*s,5*s,10,1,true,0,Math.PI),mat(0x8a6a3a,{ds:true}),g,0,1.6*s,0);a.rotation.z=Math.PI/2}
 else{cyl(g,0.2*s,0.25*s,14*s,0x3a2a1a,0,1.6*s,0,6);const sl=msh(new THREE.PlaneGeometry(7*s,9*s),mat(k==='w'?0x9b2a22:0xb98a52,{ds:true}),g,0.4*s,9*s,0);sl.rotation.y=Math.PI/2}
 const ph=x*0.13+z*0.07;ANIM.push(t=>{g.position.y=0.25+Math.sin(t*1.4+ph)*0.22;g.rotation.z=Math.sin(t*1.1+ph)*0.03});return g}
/* 店铺街 */
function shops3(p,ax,az,bx2,bz,side,seed){sd=seed||9;const dx=bx2-ax,dz=bz-az,L=Math.hypot(dx,dz),ang=Math.atan2(dz,dx),nx=-dz/L*side,nz=dx/L*side,B=[],U=[],Rf=[],S=[];
 for(let d=6;d<L-4;d+=10){const x=ax+dx*d/L+nx*9,z=az+dz*d/L+nz*9,h=4+sr()*1.5,two=sr()<0.6;B.push([x,h/2,z,-ang,9,h,7]);if(two)U.push([x,h+2,z,-ang,8.4,4,6]);Rf.push([x,h+(two?4:0),z,-ang+Math.PI/2,8,2.6,10]);if(sr()<0.7)S.push([x+nx*-4.2,h*0.7,z+nz*-4.2,-ang,1.4,3.6,0.3])}
 inst(p,new THREE.BoxGeometry(1,1,1),mat(0xffffff,{r:.85}),B,[0x8a4a2a,0x7a3e24,0x9b5a34,0x6e4a32]);inst(p,new THREE.BoxGeometry(1,1,1),mat(0xffffff,{r:.85}),U,[0xb04a32,0x8a4a2a,0xa45a3a]);inst(p,prismG(),mat(0xffffff,{map:'tile',r:.55}),Rf,[0x4a4f55,0x585d62]);inst(p,new THREE.BoxGeometry(1,1,1),mat(0xffffff),S,[0xc0392b,0x1f3a6b,0xd9a83a,0x2e6e68])}
/* 庭院加墙与树 */
function courtExtras(p,o){sd=(o.seed||3)+71;const st=o.step||16,[x0,z0,x1,z1]=o.area,W=[],Tr=[];for(let z=z0;z<=z1;z+=st)for(let x=x0;x<=x1;x+=st){const a=sr();if(a<(o.gap??0.12)+0.05)continue;if(o.avoid&&o.avoid.some(r=>x>r[0]-st*0.5&&x<r[2]+st*0.5&&z>r[1]-st*0.5&&z<r[3]+st*0.5))continue;if(o.poly&&!inPoly(x,z,o.poly))continue;
 const hw=st*0.46;W.push([x,1.1,z-hw,0,st*0.92,2.2,0.5],[x,1.1,z+hw,0,st*0.92,2.2,0.5],[x-hw,1.1,z,0,0.5,2.2,st*0.92],[x+hw,1.1,z,0,0.5,2.2,st*0.92]);if(sr()<0.35&&!(INDP&&Object.values(INDP.pos).some(L=>L.some(q=>Math.hypot(q.x-x,q.z-z)<st*0.7))))Tr.push([x+(sr()-0.5)*4,z+(sr()-0.5)*3,0.45+sr()*0.2,sr()<0.5?'round':'blossom'])}
 inst(p,new THREE.BoxGeometry(1,1,1),mat(0x9a9890,{r:.95}),W);if(Tr.length)trees3(p,Tr)}
/* 营造脚手架 */
function scaff3(p,x,z,w,h,pr){const g=grp(p,x,0,z),hh=Math.max(2,h*pr),wd=mat(0x9a7448,{r:.9});bx(g,w,0.4,w*0.8,0x8a7a5a,0,0,0);bx(g,w*0.8,hh,w*0.6,0xcbb48a,0,0.4,0,{r:.9});
 const L=[];[[-1,-1],[1,-1],[1,1],[-1,1],[0,-1],[0,1]].forEach(([u,v])=>L.push([u*w/2,h/2,v*w*0.4,0,0.35,h,0.35]));inst(g,new THREE.BoxGeometry(1,1,1),wd,L);for(let y=3;y<h;y+=3.5){bx(g,w+0.6,0.3,0.6,wd,0,y,w*0.4);bx(g,w+0.6,0.3,0.6,wd,0,y,-w*0.4)}
 const cr=bx(g,0.5,h+6,0.5,0x6a4a2a,w/2+2,0,0);const arm=bx(g,w*0.9,0.4,0.4,0x6a4a2a,w/2+2-w*0.35,h+5.6,0);ANIM.push(t=>{arm.rotation.y=Math.sin(t*0.4+x)*0.5});return g}
/* 产业单元 */
const SP=[[-17,-12],[17,-12],[-17,14],[17,14],[0,-12],[0,14]];
const BU={
 chayuan:(g,x,z)=>{for(let i=0;i<3;i++)bx(g,18-i*5,1.5,13-i*3.5,i%2?0x4c7d3a:0x5d9046,x,i*1.5,z,{flat:true});trees3(g,[[x+8,z+6,0.35,'round']])},
 sangcan:(g,x,z)=>{hall3(g,{x,z:z-3,w:12,d:7,c:'s',col:0x8a5a3a});trees3(g,[[x-7,z+6,0.5,'round'],[x+7,z+6,0.5,'round'],[x,z+8,0.45,'round']]);[0xc0392b,0x3f68b5,0xd9a83a].forEach((c2,i)=>bx(g,2.2,3.6,0.2,c2,x-3+i*3,1.2,z+3))},
 ciyao:(g,x,z)=>{const k=msh(new THREE.CylinderGeometry(2.6,2.6,17,12,1,false,0,Math.PI),mat(0x8a4a32,{map:'brick',r:.95}),g,x,0.2,z);k.rotation.z=Math.PI/2;k.rotation.y=0.08;cyl(g,0.9,1.2,8,0x6a3a28,x+8,0,z,8);smoke3(g,x+8,8,z);inst(g,new THREE.CylinderGeometry(0.6,0.7,1,8),mat(0xf2f4f6,{r:.3}),[...Array(8)].map((_,i)=>[x-6+(i%4)*2,0.5+Math.floor(i/4)*1,z+5,0,1,1,1]))},
 yanchang:(g,x,z)=>{for(let i=0;i<4;i++){const px=x+(i%2-0.5)*10,pz=z+(Math.floor(i/2)-0.5)*9;bx(g,9,0.3,8,0x8a8270,px,0,pz);bx(g,8,0.35,7,i%2?0xeef2f4:0xd9e6ec,px,0.05,pz,{r:.4})}hall3(g,{x,z:z-11,w:8,d:5,c:'t',col:0x8a6a4a})},
 yetie:(g,x,z)=>{cyl(g,2.6,4.2,12,0x7a4a32,x,0,z,10,{map:'brick'});msh(new THREE.SphereGeometry(2.2,10,6),new THREE.MeshStandardMaterial({color:0xff7a2a,emissive:0xff5500,emissiveIntensity:1.2}),g,x,12,z,false);smoke3(g,x,13,z);bx(g,10,4,6,0x5a5048,x+8,0,z+4);bx(g,11,0.6,7,0x3e3a36,x+8,4,z+4)},
 fangzhi:(g,x,z)=>{bx(g,17,4,7,0xe7e2d6,x,0,z);const r=msh(prismG(),mat(0x5f646a,{map:'tile',r:.6}),g,x,4,z);r.scale.set(8.4,2.6,18);r.rotation.y=Math.PI/2;bx(g,12,0.2,3,0xf0eadc,x,2,z+6)},
 jiufang:(g,x,z)=>{bx(g,12,4,7,0xd8cbb0,x,0,z-3);const r=msh(prismG(),mat(0x5f646a,{map:'tile',r:.6}),g,x,4,z-3);r.scale.set(8.4,2.4,13);r.rotation.y=Math.PI/2;inst(g,new THREE.SphereGeometry(1,10,8),mat(0x5a3a22,{r:.4}),[...Array(8)].map((_,i)=>[x-7+(i%4)*4.5,1.1,z+5+Math.floor(i/4)*3,0,1.2,1.3,1.2]))},
 chuanchang:(g,x,z)=>{bx(g,6,0.6,20,0x8a6a3a,x,0,z);const h=bx(g,4.5,3.4,15,0x6a4a2a,x,1.6,z);h.rotation.x=-0.08;inst(g,new THREE.BoxGeometry(1,1,1),mat(0x8a6a3a),[...Array(6)].map((_,i)=>[x,4.2,z-6+i*2.4,0,5.4,0.4,0.4]));cyl(g,0.3,0.3,14,0x4a3a2a,x+5,0,z-4,6)},
 yingzao:(g,x,z)=>{for(let i=0;i<6;i++){const l=msh(new THREE.CylinderGeometry(0.8,0.8,12,8),mat(0x9a7448,{r:.9}),g,x-4+(i%3)*1.7+(i>=3?0.85:0),0.8+(i>=3?1.45:0),z);l.rotation.x=Math.PI/2}inst(g,new THREE.BoxGeometry(1,1,1),mat(0xb5ab98,{r:.9}),[[x+6,1,z-4,0,3,2,3],[x+9.5,1,z-4,0,3,2,3],[x+7.7,3,z-4,0,3,2,3]]);const a=bx(g,0.5,14,0.5,0x6a4a2a,x+7,0,z+6);a.rotation.z=0.15;const b=bx(g,0.5,14,0.5,0x6a4a2a,x+9,0,z+6);b.rotation.z=-0.15},
 shiji:(g,x,z)=>{stalls3(g,x-10,z,4,Math.abs(x*7+z));crowd3(g,x,z+6,14,20,Math.abs(x+z*3))},
 qianzhuang:(g,x,z)=>{hall3(g,{x,z,w:13,d:8,dbl:1,c:'k',col:0x7a3a22,rh:4});flag3(g,x+8,z+5,12,0xd9a83a)},
 matou:(g,x,z)=>{waterRect(g,x,z+8,28,14);bx(g,4,0.8,16,0x8a6a3a,x-4,0.2,z+4);bx(g,4,0.8,16,0x8a6a3a,x+5,0.2,z+4);boat3(g,x,z+10,0.8,'j',Math.PI/2)},
 liangcang:(g,x,z)=>{for(let i=0;i<3;i++){const gx=x-9+i*9;cyl(g,3.4,3.4,6,0xcbb88e,gx,0,z,14);msh(new THREE.ConeGeometry(4.3,3.6,14),mat(0x7a6a4a),g,gx,7.8,z)}},
 bingying:(g,x,z)=>{hall3(g,{x,z:z-6,w:18,d:6,c:'s',h:3.6});tents3(g,[[x-6,z+8,3],[x+2,z+8,3]]);flag3(g,x+9,z+8,12,0xb8241b)},
 chengqiang:(g,x,z)=>{bx(g,10,13,10,0x8c857a,x,0,z,{map:'brick'});hall3(g,{x,y:13,z,w:10,d:10,c:'s',pav:1})},
 yinshu:(g,x,z)=>{hall3(g,{x,z:z-3,w:15,d:7,c:'s'});inst(g,new THREE.BoxGeometry(1,1,1),mat(0xeee4cc,{r:.9}),[...Array(9)].map((_,i)=>[x-7+(i%3)*3,0.6+Math.floor(i/3)*1.2,z+6,0,2.4,1.1,3]));bx(g,4,1.2,2.4,0x5a4030,x+6,0,z+6);flag3(g,x+9,z+6,9,0x3f68b5)},
 piaohao:(g,x,z)=>{hall3(g,{x,z,w:14,d:9,dbl:1,c:'k',col:0x4a2a1a,rh:4});bx(g,6,1.6,0.4,0xd9a83a,x,5.2,z+4.8);flag3(g,x+9,z+5,13,0xb8241b);flag3(g,x-9,z+5,13,0xb8241b)},
 yiguan:(g,x,z)=>{hall3(g,{x,z:z-3,w:14,d:7,c:'g'});inst(g,new THREE.CylinderGeometry(1.4,1.4,0.4,12),mat(0xb08a50,{r:.8}),[...Array(6)].map((_,i)=>[x-6+(i%3)*4,1+Math.floor(i/3)*1.6,z+6,0,1,1,1]));bx(g,0.3,3.4,0.3,0x5a4030,x-8,0,z+6);bx(g,0.3,3.4,0.3,0x5a4030,x+4,0,z+6);smoke3(g,x+7,2,z+5)},
 huoqi:(g,x,z)=>{bx(g,14,5,8,0x8c857a,x,0,z-3,{map:'brick'});const r=msh(prismG(),mat(0x4a4a4a,{map:'tile',r:.6}),g,x,5,z-3);r.scale.set(9.4,2.4,15);r.rotation.y=Math.PI/2;[-5,0,5].forEach(dx=>{const c2=cyl(g,0.9,1.2,7,0x2a2a2a,x+dx,1.4,z+6,10);c2.rotation.x=Math.PI/2-0.25});inst(g,new THREE.SphereGeometry(0.6,8,6),mat(0x1a1a1a),[...Array(6)].map((_,i)=>[x-8+i*0.9,0.6,z+9,0,1,1,1]))}};
function fac3(g,x,z,w,d,col,n,ch){bx(g,w,5,d,col,x,0,z,{map:'brick'});const sw=w/n;for(let i=0;i<n;i++){const r=msh(prismG(),mat(0x5a5f66,{r:.6}),g,x-w/2+sw*(i+0.5),5,z);r.scale.set(sw,2.4,d);r.position.z=z-d/2}
 (ch||[]).forEach(([cx,cz,hh])=>{cyl(g,0.9,1.3,hh,0x7a3a28,x+cx,0,z+cz,10,{map:'brick'});smoke3(g,x+cx,hh,z+cz)})}
Object.assign(BU,{
 waixiao:(g,x,z)=>{bx(g,26,0.2,22,0x8fae6a,x,0.02,z+2);bx(g,22,10,9,0xd8cdb4,x,0,z-6);bx(g,22.6,0.8,9.6,0xa85a40,x,10,z-6);bx(g,6,22,6,0xd8cdb4,x+7,0,z-4);msh(new THREE.ConeGeometry(4.6,9,4),mat(0x4a4f5a),g,x+7,26.5,z-4).rotation.y=Math.PI/4;cyl(g,0.2,0.2,4,0xd9a83a,x+7,31,z-4,6);inst(g,new THREE.CylinderGeometry(0.6,0.6,1,8),mat(0xf4f0e6),[...Array(6)].map((_,i)=>[x-9+i*2.6,4,z-1.3,0,1,8,1]));trees3(g,[[x-10,z+7,0.5,'round'],[x+10,z+7,0.5,'round']])},
 yimiaosuo:(g,x,z)=>{bx(g,16,8,8,0xf4f2ec,x,0,z-4);bx(g,16.6,0.6,8.6,0x3f8a6a,x,8,z-4);inst(g,new THREE.BoxGeometry(1,1,1),mat(0x5a8aa8,{r:.2}),[...Array(5)].map((_,i)=>[x-6+i*3,4.5,z+0.1,0,1.6,2.2,0.2]));const gh=msh(new THREE.CylinderGeometry(4,4,10,12,1,false,0,Math.PI),mat(0xcfe6ea,{r:.1}),g,x+2,0,z+8);gh.rotation.set(0,0,Math.PI/2);gh.position.y=0;bx(g,0.3,6,0.3,0x3a3a3a,x-8,0,z+6);bx(g,2.4,1.6,0.2,0x3f8a6a,x-8,5,z+6)},
 kangsheng:(g,x,z)=>{bx(g,18,7,9,0xf2f2f0,x-2,0,z-5);bx(g,18.4,0.6,9.4,0x2f6aa8,x-2,7,z-5);[[-6,6],[0,6],[6,6]].forEach(([dx,dz])=>{cyl(g,2.2,2.2,8,0xd6dadc,x+dx,0,z+dz,16);msh(new THREE.SphereGeometry(2.2,14,8,0,6.3,0,1.6),mat(0xd6dadc,{m:.5,r:.3}),g,x+dx,8,z+dz)});bx(g,16,0.4,0.4,0x9aa0a6,x,7.5,z+6);cyl(g,0.6,0.8,12,0xe8e8e8,x+8,0,z-7,8)},
 shengwuyuan:(g,x,z)=>{bx(g,20,0.2,18,0x8fae6a,x,0.02,z);bx(g,12,16,10,0x9fc0d0,x-4,0,z-4,{r:.15});bx(g,12.4,0.6,10.4,0xe8eef2,x-4,16,z-4);bx(g,8,10,8,0xa8c4d4,x+6,0,z-2,{r:.15});const hx=grp(g,x+4,0,z+6);const sp=[];for(let i=0;i<20;i++){const a=i*0.55,y=1+i*0.6;sp.push([Math.cos(a)*1.6,y,Math.sin(a)*1.6,0,0.7,0.7,0.7],[Math.cos(a+Math.PI)*1.6,y,Math.sin(a+Math.PI)*1.6,0,0.7,0.7,0.7])}inst(hx,new THREE.SphereGeometry(1,8,6),mat(0xffffff,{r:.3}),sp,[0x2f8ad0,0xd04a6a]);cyl(hx,0.2,0.2,13,0xc8c8c8,0,0,0,6)},
 jinrongqu:(g,x,z)=>{BU.yinhang(g,x-6,z-4);bx(g,10,14,9,0xd8d0c0,x+8,0,z+4);msh(new THREE.SphereGeometry(4.6,16,10,0,6.3,0,1.6),mat(0x6f8a7a,{m:.4,r:.4}),g,x+8,14,z+4);bx(g,9,18,7,0x9aa6b0,x-10,0,z+8)},
 daxue:(g,x,z)=>{bx(g,26,0.2,22,0x8fae6a,x,0.02,z+2);bx(g,20,8,8,0xc8b49a,x,0,z-6,{map:'brick'});bx(g,20.6,0.8,8.6,0x5f646a,x,8,z-6);bx(g,5,16,5,0xc8b49a,x,0,z-6,{map:'brick'});msh(new THREE.ConeGeometry(3.8,5,4),mat(0x3f5a4a),g,x,18.5,z-6).rotation.y=Math.PI/4;cyl(g,1.6,1.6,0.3,0xf2efe8,x,12,z-3.4,16).rotation.x=Math.PI/2;bx(g,8,6,1.2,0xe8e0d0,x,0,z+11);bx(g,3,6,1.2,0x3a3a3a,x,0,z+11.2);trees3(g,[[x-10,z+6,0.5,'round'],[x+10,z+6,0.5,'round']])},
 kuangchang:(g,x,z)=>{BU.meikuang(g,x,z);msh(new THREE.ConeGeometry(3.6,3,8),mat(0x9a6a4a,{r:1}),g,x+6,1.5,z+8);msh(new THREE.ConeGeometry(3,2.6,8),mat(0xd8d0c0,{r:1}),g,x-8,1.3,z+2)},
 qichechang:(g,x,z)=>{fac3(g,x,z-4,20,9,0xa8a29a,4,[[9,2,12]]);inst(g,new THREE.BoxGeometry(1,1,1),mat(0xffffff,{r:.35}),[...Array(10)].map((_,i)=>[x-9+(i%5)*4.4,0.9,z+5+Math.floor(i/5)*4,0,3.6,1.6,2]),[0xc0392b,0x2f5fa8,0xf2f2f2,0x232323,0xd9a83a]);bx(g,22,0.15,9,0x555a60,x,0.02,z+7)},
 feijichang:(g,x,z)=>{bx(g,22,6,16,0xa9aea8,x,0,z-3);const r=msh(new THREE.CylinderGeometry(11,11,16,18,1,false,0,Math.PI),mat(0x8a9096,{r:.5}),g,x,6,z-3);r.rotation.x=Math.PI/2;r.rotation.z=Math.PI/2;r.rotation.set(Math.PI/2,0,Math.PI/2);plane3(g,x,0,z+9,0.8,0xe8e8ea,0)},
 meikuang:(g,x,z)=>{[-3,3].forEach(dx=>{const a=bx(g,0.6,14,0.6,0x3a3a3a,x+dx,0,z-3);a.rotation.z=dx>0?-0.12:0.12});bx(g,8,0.8,1,0x3a3a3a,x,13,z-3);cyl(g,1.8,1.8,0.6,0x2a2a2a,x,13.6,z-3,12).rotation.x=Math.PI/2;msh(new THREE.ConeGeometry(4,3.4,8),mat(0x1e1e1e,{r:1}),g,x-6,1.7,z+6);msh(new THREE.ConeGeometry(3,2.6,8),mat(0x262626,{r:1}),g,x+5,1.3,z+7);bx(g,8,3.4,5,0x7a5a3a,x+5,0,z-4)},
 jifang:(g,x,z)=>fac3(g,x,z,20,10,0x9a5a3e,4,[[9,6,16]]),
 gangchang:(g,x,z)=>{fac3(g,x,z,16,9,0x7a4a38,2,[[-4,6,18],[2,6,18]]);cyl(g,2.6,3,10,0x4a4a4a,x+9,0,z+5,12);msh(new THREE.SphereGeometry(1.6,10,6),new THREE.MeshStandardMaterial({color:0xffa040,emissive:0xff6a00,emissiveIntensity:1.4}),g,x+9,10,z+5,false)},
 huagong:(g,x,z)=>{bx(g,10,4.5,8,0xb8b0a0,x-5,0,z-4);[[4,-4],[8,2],[2,4]].forEach(([dx,dz],i)=>{cyl(g,2.4,2.4,7+i,0xd8d4c8,x+dx,0,z+dz,14);msh(new THREE.SphereGeometry(2.4,12,6,0,6.3,0,1.6),mat(0xcfcac0),g,x+dx,7+i,z+dz)});inst(g,new THREE.CylinderGeometry(0.35,0.35,1,6),mat(0x6a6a6a),[[x+5,6,z-1,0,1,8,1],[x+3,6,z+0.5,0,1,6,1]]);cyl(g,0.7,0.9,14,0xe8e2d6,x-8,0,z-6,8);smoke3(g,x-8,14,z-6)},
 dianchang:(g,x,z)=>{fac3(g,x,z,14,9,0x8a5040,2,[[-3,5,20],[3,5,20]]);[[-9,-6],[-9,6],[10,-6],[10,6]].forEach(([dx,dz])=>bx(g,0.5,12,0.5,0x2e2e2e,x+dx,0,z+dz));inst(g,new THREE.BoxGeometry(1,1,1),mat(0x1a1a1a),[[x+0.5,11.6,z-6,0,19,0.15,0.15],[x+0.5,11.6,z+6,0,19,0.15,0.15]])},
 binggong:(g,x,z)=>{fac3(g,x,z,18,9,0x6a5a4a,3,[[8,6,14]]);[-6,0,6].forEach(dx=>{const c2=cyl(g,1,1.4,8,0x2a2a2a,x+dx,1.6,z+8,10);c2.rotation.x=Math.PI/2-0.3;cyl(g,1.4,1.4,0.5,0x4a3a2a,x+dx-1.6,1.4,z+7,10).rotation.z=Math.PI/2});flag3(g,x-10,z+7,13,0xb8241b)},
 tielu:(g,x,z)=>{inst(g,new THREE.BoxGeometry(1,1,1),mat(0x4a3a2a),[...Array(13)].map((_,i)=>[x-12+i*2,0.25,z+6,0,0.6,0.3,4]));inst(g,new THREE.BoxGeometry(1,1,1),mat(0x8a8a8a,{r:.3,m:.6}),[[x,0.55,z+4.8,0,26,0.3,0.3],[x,0.55,z+7.2,0,26,0.3,0.3]]);bx(g,4,3,2.4,0x1e1e1e,x-6,0.6,z+6);cyl(g,1.2,1.2,6,0x1e1e1e,x-2,1.8,z+6,10).rotation.z=Math.PI/2;cyl(g,0.5,0.6,2.4,0x1e1e1e,x+0.6,3,z+6,8);bx(g,5,2.6,2.4,0x7a2a1e,x+5,0.6,z+6);hall3(g,{x,z:z-4,w:18,d:6,c:'k',col:0xb8a080})},
 dianbao:(g,x,z)=>{bx(g,10,7,7,0xc8bca6,x-3,0,z-3,{map:'brick'});bx(g,10.6,0.6,7.6,0x5a4a3a,x-3,7,z-3);bx(g,0.6,16,0.6,0x3a3a3a,x+6,0,z+4);[0,1].forEach(i=>bx(g,4,0.3,0.3,0x3a3a3a,x+6,14-i*2,z+4));[-10,-2].forEach(dx=>bx(g,0.4,10,0.4,0x5a4030,x+dx,0,z+7));inst(g,new THREE.BoxGeometry(1,1,1),mat(0x111111),[[x-2,9.8,z+5.5,0.3,16,0.08,0.08]])},
 yinhang:(g,x,z)=>{bx(g,16,1.2,11,0xd8d0c0,x,0,z);bx(g,14,8,8,0xe6dfd0,x,1.2,z-1);inst(g,new THREE.CylinderGeometry(0.6,0.6,1,10),mat(0xf2ece0),[...Array(6)].map((_,i)=>[x-5+i*2,5.2,z+3.6,0,1,8,1]));const r=msh(prismG(),mat(0xd8d0c0),g,x,9.2,z+3.6);r.scale.set(14,2.6,1);bx(g,14.6,0.8,8.6,0xcfc6b2,x,9.2,z-1)},
 yiyuan:(g,x,z)=>{bx(g,16,7,8,0xf2efe8,x,0,z-2);bx(g,16.6,0.6,8.6,0x8a8a8a,x,7,z-2);bx(g,3,0.8,0.4,0xc0392b,x,4.4,z+2.2);bx(g,0.8,3,0.4,0xc0392b,x,3.3,z+2.2);trees3(g,[[x-8,z+7,0.5,'round'],[x+8,z+7,0.5,'round']])},
 baoguan:(g,x,z)=>{bx(g,10,9,8,0xb87a5a,x,0,z-2,{map:'brick'});bx(g,10.6,0.6,8.6,0x4a3a2a,x,9,z-2);bx(g,7,1.4,0.3,0xf0e6cc,x,6.4,z+2.2);inst(g,new THREE.BoxGeometry(1,1,1),mat(0xeee6d2),[...Array(4)].map((_,i)=>[x-6+i*1.6,0.5,z+6,0,1.2,1,1.6]))},
 xuetang:(g,x,z)=>{bx(g,18,6,8,0xd6c6a8,x,0,z-3,{map:'brick'});const r=msh(prismG(),mat(0x5f646a,{map:'tile',r:.6}),g,x,6,z-3);r.scale.set(9,2.6,19);r.rotation.y=Math.PI/2;r.position.x=x+9.5;bx(g,4,9,4,0xd6c6a8,x,0,z+1,{map:'brick'});bx(g,0.3,9,0.3,0x5a4030,x+7,0,z+6);bx(g,3,2,0.1,0xd9a83a,x+8.6,7.6,z+6);bx(g,22,0.2,6,0xcdb98c,x,0.05,z+7)}});
{const of=BU.fangzhi,oy=BU.yetie,oc=BU.ciyao,ob=BU.chuanchang;
 BU.fangzhi=(g,x,z)=>{of(g,x,z);if(hasT('shuizhuan')){const w=msh(new THREE.TorusGeometry(3.6,0.5,6,14),mat(0x6a4a2a,{r:.9}),g,x+10,3.6,z);w.rotation.y=Math.PI/2;inst(g,new THREE.BoxGeometry(1,1,1),mat(0x6a4a2a),[...Array(6)].map((_,i)=>[x+10,3.6+Math.sin(i)*3.4,z+Math.cos(i)*3.4,0,0.4,0.4,0.4]));bx(g,3,0.4,14,0x3a7489,x+12,0,z)}};
 BU.yetie=(g,x,z)=>{oy(g,x,z);if(hasT('guangang')){cyl(g,2.2,3.6,16,0x6a3a28,x-7,0,z-3,10,{map:'brick'});msh(new THREE.SphereGeometry(1.8,10,6),new THREE.MeshStandardMaterial({color:0xff9a3a,emissive:0xff6600,emissiveIntensity:1.3}),g,x-7,16,z-3,false);smoke3(g,x-7,17,z-3)}};
 BU.ciyao=(g,x,z)=>{oc(g,x,z);if(hasT('guanyao')){inst(g,new THREE.SphereGeometry(1,10,8),mat(0x2f5fa8,{r:.25}),[...Array(6)].map((_,i)=>[x-6+(i%3)*3,1,z-6+Math.floor(i/3)*2.6,0,0.9,1.3,0.9]));hall3(g,{x:x-2,z:z-10,w:12,d:5,c:'y'})}};
 BU.chuanchang=(g,x,z)=>{ob(g,x,z);if(hasT('zhinan'))boat3(g,x-9,z,1.25,'j',0)}}
function seqUnit(k,g,i,x,z){if(k==='shuyuan'){if(i===0){hall3(g,{x:0,z:-8,w:22,d:9,c:'s',t:1});trees3(g,[[-20,10,0.8,'pine'],[20,10,0.8,'pine']])}else if(i===1)hall3(g,{x:-14,z:12,w:14,d:7,c:'s'});else hall3(g,{x:14,z:12,w:14,d:7,c:'s'});return}
 if(k==='siyuan'){if(i===0)hall3(g,{x:-8,z:-4,w:22,d:10,c:'y',t:1});else if(i===1)pagoda3(g,{x:16,z:-6,lv:5,w:10,b:0xd2bd92});else hall3(g,{x:-12,z:16,w:10,d:10,c:'g',pav:1,dbl:1});return}
 BU[k](g,x,z)}
function unitSpot(k,i){if(k==='shuyuan'||k==='siyuan')return[[0,-8],[-14,12],[14,12]][i]||[0,0];return SP[i%6]}
function cellsOf(lots){const C2=[];for(const[a,b,c2,d]of lots){const nx=Math.floor((c2-a)/64),nz=Math.floor((d-b)/64);for(let j=0;j<nz;j++)for(let i=0;i<nx;i++)C2.push([a+32+i*64+((c2-a)-nx*64)/2,b+32+j*64+((d-b)-nz*64)/2])}return C2}
let INDQ=null,INDP=null,APT=null,APTPOS=null,YLG=null,YLPOS=null;
function expAreas(c,cfg){const lv=bl(c,'kuocheng')+bl(c,'qiaoqu');if(!lv)return[];const[x0,z0,x1,z1]=cfg.bnd||bounds3(cfg),eu=!!(s.states[c.o]||{}).eu,sea=eu&&!(s.states[c.o]||{}).ru;
 const so=c.river&&!SCN[c.id]?90:0,RG={s:[x0-40,z1+25+so,x1+40,z1+120+so],e:[x1+25,z0,x1+125,z1],w:[x0-125,z0,x0-25,z1],n:[x0-40,z0-120,x1+40,z0-25],x:[x0-240,z0,x0-140,z1]},ORD={suhang:'wnx',guangzhou:'wen',jinling:'ewn',luoyang:'ewn'}[c.id]||(sea?'enw':'sewn');
 const rings=ORD.split('').map(k=>RG[k]);return rings.concat(rings.map(r=>[r[0]+(r[0]<0?-100:100)*(r[2]-r[0]>r[3]-r[1]?0:1),r[1]+(r[1]<0?-100:100)*(r[2]-r[0]>r[3]-r[1]?1:0),r[2]+(r[2]<0?-100:100)*(r[2]-r[0]>r[3]-r[1]?0:1),r[3]+(r[3]<0?-100:100)*(r[2]-r[0]>r[3]-r[1]?1:0)])).slice(0,Math.min(lv,rings.length*2))}
function exp3(R,c,cfg){const P={},lv0=bl(c,'kuocheng'),lq=bl(c,'qiaoqu'),q=qd(c,'kuocheng')||qd(c,'qiaoqu'),lv=lv0+lq;if(!lv&&!q)return P;const[x0,z0,x1,z1]=cfg.bnd||bounds3(cfg),eu=!!(s.states[c.o]||{}).eu,sea=eu&&!(s.states[c.o]||{}).ru;
 const so=c.river&&!SCN[c.id]?90:0,RG={s:[x0-40,z1+25+so,x1+40,z1+120+so],e:[x1+25,z0,x1+125,z1],w:[x0-125,z0,x0-25,z1],n:[x0-40,z0-120,x1+40,z0-25],x:[x0-240,z0,x0-140,z1]},ORD={suhang:'wnx',guangzhou:'wen',jinling:'ewn',luoyang:'ewn'}[c.id]||(sea?'enw':'sewn');
 const rings=ORD.split('').map(k=>RG[k]);
 const areas=rings.concat(rings.map(r=>[r[0]+(r[0]<0?-100:100)*(r[2]-r[0]>r[3]-r[1]?0:1),r[1]+(r[1]<0?-100:100)*(r[2]-r[0]>r[3]-r[1]?1:0),r[2]+(r[2]<0?-100:100)*(r[2]-r[0]>r[3]-r[1]?0:1),r[3]+(r[3]<0?-100:100)*(r[2]-r[0]>r[3]-r[1]?1:0)])).slice(0,Math.min(lv,rings.length*2));
 const av=[cfg.farm].filter(Boolean);
 areas.forEach((a,i)=>{const fo=i>=lv0;houses3(R,{area:a,step:17,seed:c.id.length*11+i*7,kind:eu||fo?'gable':'court',wall:eu||fo?0xf0e6d4:0xe4ddd0,roof:eu||fo?0xb0503a:0x5f646a,wallCols:fo?[0xf0e6d4,0xe8d2a8,0xd8c09a,0xc8d8d0]:undefined,roofCols:fo?[0xb0503a,0x9a4a32,0x5f6a7a]:undefined,avoid:av,noInd:1,noExtra:1,gap:0.12});if(fo&&!P.b_qiaoqu)P.b_qiaoqu=[(a[0]+a[2])/2,24,(a[1]+a[3])/2]});
 if(areas.length){const a=areas[0];bx(R,a[2]-a[0],0.3,8,0xe3d8bc,(a[0]+a[2])/2,0.3,(a[1]+a[3])/2);P.b_kuocheng=[(a[0]+a[2])/2,24,(a[1]+a[3])/2]}
 if(q){const a=rings[Math.min(rings.length-1,lv)]||rings[0];const cx=(a[0]+a[2])/2,cz=(a[1]+a[3])/2;[-40,0,40].forEach(o=>scaff3(R,cx+o,cz,14,6,pct(q)/100));if(!P.b_kuocheng)P.b_kuocheng=[cx,24,cz]}
 return P}
function plane3(g,x,y,z,s,col,ry,jet){const p=grp(g,x,y,z,ry||0);const f=cyl(p,1*s,0.8*s,13*s,col,0,0,0,10);f.rotation.z=Math.PI/2;f.position.y=1.4*s;
 if(jet){const w=msh(new THREE.ConeGeometry(6*s,9*s,3),mat(col),p,-1*s,1.4*s,0);w.rotation.z=Math.PI/2;w.scale.set(1,1,0.08)}else bx(p,3*s,0.3*s,16*s,col,0,1.2*s,0);
 bx(p,2*s,0.25*s,6*s,col,-5.6*s,1.6*s,0);bx(p,2.2*s,3*s,0.3*s,col,-5.8*s,1.6*s,0);msh(new THREE.SphereGeometry(0.9*s,8,6),mat(0x2e3a44,{r:.3}),p,6.2*s,1.6*s,0);return p}
function bounds3(cfg){const pts=cfg.wallPoly||cfg.wallPts||[[-250,-200],[250,200]];return[Math.min(...pts.map(q=>q[0])),Math.min(...pts.map(q=>q[1])),Math.max(...pts.map(q=>q[0])),Math.max(...pts.map(q=>q[1]))]}
function modern3(R,c,cfg){const P={};if(!DEVC(c))return P;const[x0,z0,x1,z1]=bounds3(cfg),lv=bl(c,'luwang'),qL=qd(c,'luwang');
 if(lv&&!ROADS.length){const cx=(x0+x1)/2,cz=(z0+z1)/2;bx(R,x1-x0,0.3,10,0xe3d8bc,cx,0.3,cz);bx(R,10,0.3,z1-z0,0xe3d8bc,cx,0.3,cz)}
 if(qL)[[x0+40,(z0+z1)/2],[(x0+x1)/2,z0+40]].forEach(([x,z])=>scaff3(R,x,z,12,6,pct(qL)/100));
 if(lv&&ROADS.length){const ln=[],lp=[],cars=[],cols=[0xc0392b,0x2f5fa8,0xf2f2f2,0x232323,0xd9a83a,0x3a7a4a,0x8a8f96];
  ROADS.forEach((r,ri)=>{const ax=r.w>r.d,L=ax?r.w:r.d,W=ax?r.d:r.w;for(let t=-L/2+3;t<L/2-3;t+=9)ln.push(ax?[r.x+t,0.66,r.z,0,4,0.06,0.5]:[r.x,0.66,r.z+t,0,0.5,0.06,4]);
   if(lv>=2)for(let t=-L/2+10;t<L/2;t+=34)[1,-1].forEach(sg=>lp.push(ax?[r.x+t,3.5,r.z+sg*(W/2+1.5),0,0.35,7,0.35]:[r.x+sg*(W/2+1.5),3.5,r.z+t,0,0.35,7,0.35]));
   const n=Math.max(2,Math.round(L/(lv>=3?26:lv>=2?36:50)));for(let i=0;i<n;i++){const dir=i%2?1:-1;cars.push({r,ax,L,o:i/n+hsh(i,ri)*0.1,sp:(0.018+hsh(ri,i)*0.02)*dir,sd:dir*W*0.22,c:cols[(i+ri)%cols.length],bus:lv>=3&&i%7===3})}});
  inst(R,new THREE.BoxGeometry(1,1,1),mat(0xf4f0e0),ln);if(lp.length){inst(R,new THREE.BoxGeometry(1,1,1),mat(0x4a4a4a),lp);inst(R,new THREE.SphereGeometry(0.8,8,6),new THREE.MeshStandardMaterial({color:0xfff1c0,emissive:0xffd27a,emissiveIntensity:0.6}),lp.map(q=>[q[0],7.2,q[2],0,1,1,1]))}
  const im=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),mat(0xffffff,{r:.35}),cars.length),M=new THREE.Matrix4(),cc=new THREE.Color();cars.forEach((q,i)=>{im.setColorAt(i,cc.set(q.bus?0xd9a83a:q.c).convertSRGBToLinear())});im.castShadow=true;R.add(im);
  const up=tt=>{cars.forEach((q,i)=>{let f=(q.o+tt*q.sp)%1;if(f<0)f+=1;const t=(f-0.5)*(q.L-6),x=q.ax?q.r.x+t:q.r.x+q.sd,z=q.ax?q.r.z+q.sd:q.r.z+t,ln2=q.bus?9:4.2;M.makeScale(q.ax?ln2:2.2,q.bus?3:1.8,q.ax?2.2:ln2);M.setPosition(x,q.bus?2.2:1.6,z);im.setMatrixAt(i,M)});im.instanceMatrix.needsUpdate=true};up(0);ANIM.push(up);
  P.b_luwang=[ROADS[0].x,20,ROADS[0].z]}
 const ld=bl(c,'ditie'),qD=qd(c,'ditie');if((ld||qD)&&ROADS.length){const ki=[];ROADS.forEach((r,ri)=>{const ax=r.w>r.d,L=ax?r.w:r.d,W=ax?r.d:r.w;[-0.3,0.3,0].slice(0,1+ld).forEach((f,j)=>{const t=f*L,sg=(ri+j)%2?1:-1;ki.push(ax?[r.x+t,r.z+sg*(W/2+4)]:[r.x+sg*(W/2+4),r.z+t])})});
  ki.slice(0,ld?4*ld:2).forEach(([x,z])=>{if(qD&&!ld){scaff3(R,x,z,6,5,pct(qD)/100);return}bx(R,5,3,4,0x9fb8c8,x,0,z,{r:.2});bx(R,5.6,0.4,4.6,0x5a6470,x,3,z);bx(R,0.3,6,0.3,0x5a6470,x+3.2,0,z);bx(R,2,2,0.3,0xc0392b,x+3.2,6,z)});P.b_ditie=[ki[0][0],18,ki[0][1]];
  if(ld>=2){const r=ROADS.reduce((a,b)=>Math.max(a.w,a.d)>=Math.max(b.w,b.d)?a:b),ax=r.w>r.d,L=Math.max(r.w,r.d),W=Math.min(r.w,r.d),off=W/2+9,pil=[];for(let t=-L/2+8;t<L/2;t+=22)pil.push(ax?[r.x+t,7,r.z+off,0,1.6,14,1.6]:[r.x+off,7,r.z+t,0,1.6,14,1.6]);inst(R,new THREE.BoxGeometry(1,1,1),mat(0xcfc9be),pil);bx(R,ax?L:6,1.2,ax?6:L,0xd8d2c6,ax?r.x:r.x+off,14,ax?r.z+off:r.z);
   const tr=grp(R,0,0,0);bx(tr,ax?34:3.6,3.4,ax?3.6:34,0xe8e8ea,0,15.2,0);bx(tr,ax?34.2:3.8,1,ax?3.8:34.2,0x3f68b5,0,16.4,0);ANIM.push(tt=>{const f=Math.sin(tt*0.12)*0.42*(L-40);tr.position.set(ax?r.x+f:r.x+off,0,ax?r.z+off:r.z+f)})}}
 const az=Math.max(z1,...(cfg.lots||[]).map(l=>l[3]))+120,acx=(x0+x1)/2;const la=bl(c,'jichang'),qa=qd(c,'jichang'),ax0=acx-230;if(la||qa){if(!la){scaff3(R,ax0,az,30,10,pct(qa)/100);P.b_jichang=[ax0,30,az]}else{const g=grp(R,ax0,0,az,Math.PI/2);g.userData.mk='b_jichang';bx(g,150,0.3,400,0xb8b4a8,0,0.05,0);bx(g,32,0.4,380,0x3b3e44,-40,0.2,0);inst(g,new THREE.BoxGeometry(1,1,1),mat(0xf4f0e0),[...Array(18)].map((_,i)=>[-40,0.62,-180+i*21,0,0.8,0.06,9]));
   bx(g,26,10,110,0xb9c8d4,40,0,-40,{r:.2});bx(g,30,1.4,114,0xe8e4da,40,10,-40);const tw=cyl(g,3,3.6,26,0xe8e4da,52,0,70,12);cyl(g,6,5,5,0x7fa2b8,52,26,70,12);bx(g,48,0.2,60,0x9a968c,12,0.25,60);
   [...Array(2+la)].forEach((_,i)=>plane3(g,10,0,-80+i*34,1.3,0xf2f2f2,Math.PI/2));const fl=grp(g,0,0,0);plane3(fl,90,90,0,1.6,0xf2f2f2,Math.PI/2);ANIM.push(tt=>{fl.rotation.y=tt*0.15});if(la>=2){bx(g,26,10,70,0xb9c8d4,40,0,120,{r:.2});bx(g,30,1.4,74,0xe8e4da,40,10,120)}P.b_jichang=[ax0+40,40,az]}}
 const lk=bl(c,'kongjun'),qk=qd(c,'kongjun'),kx=acx+230;if(lk||qk){if(!lk){scaff3(R,kx,az,30,10,pct(qk)/100);P.b_kongjun=[kx,30,az]}else{const g=grp(R,kx,0,az,Math.PI/2);g.userData.mk='b_kongjun';bx(g,170,0.3,400,0x9a9a7a,0,0.05,0);bx(g,26,0.4,380,0x44474c,20,0.2,0);
   [...Array(2*lk)].forEach((_,i)=>{const hz=-150+i*44,hx=-50;bx(g,30,8,26,0x6a7058,hx,0,hz);const r=msh(new THREE.CylinderGeometry(13,13,30,16,1,false,0,Math.PI),mat(0x5c6450,{r:.6}),g,hx,8,hz);r.rotation.z=Math.PI/2});
   [...Array(4*lk)].forEach((_,i)=>plane3(g,-14,0,-160+i*22,0.9,0x7d858c,Math.PI/2,1));bx(g,0.4,22,0.4,0x3a3a3a,60,0,170);bx(g,8,5,0.2,0xb8241b,64,17,170);
   const rd=grp(g,60,0,-170);cyl(rd,1,1.4,10,0x5a5a5a,0,0,0,8);const dish=grp(rd,0,11,0);bx(dish,10,4,0.6,0xdedede,0,-2,0);ANIM.push(tt=>{dish.rotation.y=tt*1.2});
   const fl=grp(g,0,0,0);[0,1,2].forEach(i=>plane3(fl,120+i*14,70+i*3,i*12,1,0x7d858c,Math.PI/2,1));ANIM.push(tt=>{fl.rotation.y=-tt*0.25});P.b_kongjun=[kx-150,40,az]}}
 const ly=bl(c,'yuanyanggang'),qy=qd(c,'yuanyanggang'),lh=bl(c,'haijun'),qh=qd(c,'haijun');
 if(ly||qy||lh||qh){const ap=['jichang','kongjun'].some(k=>bl(c,k)||qd(c,k)),hz=az+(ap?120:-40)+140,W=980;waterRect(R,acx,hz+40,W,220);bx(R,W,1.4,14,0xb8b0a0,acx,0,hz-77);
  const yx=acx-230,nx=acx+240;
  if(qy&&!ly){scaff3(R,yx,hz-60,24,10,pct(qy)/100);P.b_yuanyanggang=[yx,30,hz-60]}
  if(ly){const g=grp(R,yx,0,hz);g.userData.mk='b_yuanyanggang';bx(g,300,1.2,40,0xa8a29a,0,0,-60);[-100,0,100].slice(0,ly).forEach(px=>bx(g,18,1.4,90,0x9a948a,px,0,-5));
   [-130,-60,10,80].forEach((wx,i)=>bx(g,46,10,22,[0xb07a52,0x8a8f96,0xa06048,0x7d8a6a][i],wx,1.2,-72));
   const cr=[];[-120,-20,80].slice(0,ly+1).forEach(cx=>{cr.push([cx,12,-40,0,1.4,24,1.4],[cx+10,12,-40,0,1.4,24,1.4],[cx+5,25,-30,0,2,2,40])});inst(g,new THREE.BoxGeometry(1,1,1),mat(0xc0392b),cr);
   inst(g,new THREE.BoxGeometry(1,1,1),mat(0xffffff,{r:.6}),[...Array(18)].map((_,i)=>[-140+(i%9)*9,2.6+Math.floor(i/9)*2.4,-48,0,8,2.2,3]),[0xc0392b,0x2f5fa8,0x3a7a4a,0xd9a83a,0x8a8f96]);
   [-100,0,100].slice(0,ly).forEach((px,i)=>liner3(g,px+26,30,1.25+i*0.1,i));const lt=grp(g,148,0,70);cyl(lt,3,4,26,0xf2efe8,0,0,0,12);bx(lt,6,1,6,0xc0392b,0,26,0);
   const mv=grp(g,0,0,0);liner3(mv,0,0,1.4,3);ANIM.push(tt=>{const f=(tt*0.02)%1;mv.position.set(-420+f*840,0,90);mv.rotation.y=0});P.b_yuanyanggang=[yx,40,hz-40]}
  if(qh&&!lh){scaff3(R,nx,hz-60,24,10,pct(qh)/100);P.b_haijun=[nx,30,hz-60]}
  if(lh){const g=grp(R,nx,0,hz);g.userData.mk='b_haijun';bx(g,300,1.2,40,0x8f9290,0,0,-60);[-110,-10,90].slice(0,lh).forEach(px=>bx(g,16,1.4,96,0x7d8080,px,0,-2));
   bx(g,40,4,70,0x6a6e70,130,0,-20);waterRect(g,130,-20,30,62);
   [[-140,-74],[-60,-74],[20,-74]].forEach(([x,z])=>{bx(g,30,9,20,0x6a7058,x,1.2,z);bx(g,32,1,22,0x4a5048,x,10.2,z)});
   [[-150,-42],[150,-42]].forEach(([x,z])=>{bx(g,14,4,14,0x8c857a,x,1.2,z,{map:'brick'});const gu=cyl(g,0.8,1,12,0x2a2a2a,x,7,z+4,8);gu.rotation.x=Math.PI/2-0.15});
   bx(g,0.5,24,0.5,0x3a3a3a,0,1.2,-50);bx(g,10,6,0.2,0xd9a83a,5.2,19,-50);
   [-110,-10,90].slice(0,lh).forEach((px,i)=>bship3(g,px+24,32,1.3,i));
   const pt=grp(g,0,0,0);bship3(pt,0,0,1.15,5);bship3(pt,-60,18,0.8,6);ANIM.push(tt=>{const a=tt*0.05;pt.position.set(Math.sin(a)*300,0,100);pt.rotation.y=Math.cos(a)>0?0:Math.PI});P.b_haijun=[nx,40,hz-40]}}
 return P}
function liner3(g,x,z,s,v){const p=grp(g,x,0,z,Math.PI/2);const hc=[0x23272c,0x1e2a3a,0x3a1e1e,0x23272c][v%4];bx(p,10*s,6*s,80*s,hc,0,-1,0);const bw=msh(prismG(),mat(hc),p,0,-1,40*s);bw.scale.set(10*s,6*s,8*s);bw.rotation.x=Math.PI/2;bw.rotation.set(-Math.PI/2,0,0);
 bx(p,10*s,1*s,80*s,0xc0392b,0,-1,0);bx(p,9*s,4*s,52*s,0xf2efe8,0,5*s,-4*s);bx(p,8*s,3*s,36*s,0xf2efe8,0,9*s,-6*s);inst(p,new THREE.BoxGeometry(1,1,1),mat(0x2e3a44),[...Array(12)].map((_,i)=>[4.6*s,6.6*s,-26*s+i*4.4*s,0,0.2,1*s,2.4*s]).concat([...Array(12)].map((_,i)=>[-4.6*s,6.6*s,-26*s+i*4.4*s,0,0.2,1*s,2.4*s])));
 [-14,-2,10].forEach((fz,i)=>{if(i===2&&v%2)return;cyl(p,2.2*s,2.4*s,9*s,i===1?0xd9a83a:0xd9a83a,0,12*s,fz*s,12);cyl(p,2.25*s,2.25*s,2*s,0x111111,0,19*s,fz*s,12)});return p}
function bship3(g,x,z,s,v){const p=grp(g,x,0,z,Math.PI/2),hc=0x6f777e;bx(p,11*s,5*s,74*s,hc,0,-1,0);const bw=msh(prismG(),mat(hc),p,0,-1,37*s);bw.scale.set(11*s,5*s,9*s);bw.rotation.set(-Math.PI/2,0,0);bx(p,11.1*s,0.8*s,74*s,0x7a2a1e,0,-1,0);
 bx(p,7*s,5*s,18*s,0x7d858c,0,4*s,-2*s);bx(p,4*s,8*s,5*s,0x7d858c,0,9*s,2*s);bx(p,0.6*s,14*s,0.6*s,0x4a4a4a,0,17*s,2*s);cyl(p,1.8*s,2*s,7*s,0x6a7076,0,9*s,-8*s,10);
 [[20,4],[30,4],[-22,4],[-30,4]].forEach(([tz,ty])=>{const t=grp(p,0,ty*s,tz*s,tz>0?0:Math.PI);cyl(t,3*s,3.4*s,2.6*s,0x7d858c,0,0,0,12);[-0.9,0.9].forEach(bxo=>{const b2=cyl(t,0.35*s,0.4*s,12*s,0x3a3e42,bxo*s,1.4*s,6*s,8);b2.rotation.x=Math.PI/2})});return p}
function euro3(p,cs,st){const B=[],BC=[],CR=[],CL=[],pal=[0xe8e0cc,0xd8cdb4,0xcfc6b0,0xa85a40,0xd4d6d2,0xb8a890];
 cs.forEach(([x,z],i)=>{const hv=hsh(x,z),w=st*0.86,d=st*0.62,H=9+hv*12;B.push([x,H/2,z,0,w,H,d]);BC.push(pal[Math.floor(hv*6)]);CR.push([x,H+0.4,z,0,w+0.8,0.8,d+0.8]);CR.push([x,H*0.55,z,0,w+0.3,0.5,d+0.3]);
  for(let k=0;k<5;k++)CL.push([x-w*0.36+k*w*0.18,H*0.28,z+d/2+0.5,0,0.7,H*0.5,0.7]);
  if(hv<0.18)msh(new THREE.SphereGeometry(d*0.42,14,8,0,6.3,0,1.6),mat(0x5f8a7a,{m:.4,r:.4}),p,x,H+0.8,z);
  else if(hv<0.32){bx(p,4,10,4,pal[0],x+w*0.3,H,z);msh(new THREE.ConeGeometry(3.2,4,4),mat(0x4a4f5a),p,x+w*0.3,H+12,z).rotation.y=Math.PI/4;cyl(p,1.2,1.2,0.3,0xf2efe8,x+w*0.3,H+7,z+2.1,12).rotation.x=Math.PI/2}});
 if(B.length){inst(p,new THREE.BoxGeometry(1,1,1),mat(0xfffffe,{r:.85}),B,BC);inst(p,new THREE.BoxGeometry(1,1,1),mat(0xf4f0e6,{r:.8}),CR);inst(p,new THREE.CylinderGeometry(1,1,1,8),mat(0xf4f0e6,{r:.7}),CL)}}
function port3(R,c,P){if(c.id!=='suhang')return;const lv=bl(c,'maoyigang'),q=qd(c,'maoyigang');if(!lv&&!q)return;
 if(!lv){[60,180,300].forEach(x=>scaff3(R,x,300,20,10,pct(q)/100));P.b_maoyigang=[180,30,300];return}
 const g=grp(R,0,0,0);g.userData.mk='b_maoyigang';waterRect(g,200,272,560,96);bx(g,560,1.6,16,0xb8b0a0,200,0,330);
 const cr=[],ct=[];[-40,40,120,200,280,360,440].slice(0,3+lv*1).forEach(x=>{cr.push([x,14,318,0,1.4,28,1.4],[x+10,14,318,0,1.4,28,1.4],[x+5,28,300,0,2,2,46])});inst(g,new THREE.BoxGeometry(1,1,1),mat(0xc0392b),cr);
 for(let i=0;i<28*lv;i++)ct.push([-60+(i%28)*18,2.4+Math.floor(i/28)*2.4,346+(i%3)*3,0,8,2.2,3]);inst(g,new THREE.BoxGeometry(1,1,1),mat(0xffffff,{r:.6}),ct,[0xc0392b,0x2f5fa8,0x3a7a4a,0xd9a83a,0x8a8f96,0x6a3a8a]);
 [-70,30,130,230,330,430].slice(0,2+lv).forEach((x,i)=>bx(g,60,12,22,[0xb07a52,0x8a8f96,0xa06048,0x7d8a6a,0xb8a890][i%5],x,1.6,372));
 const cu=grp(g,470,0,350);bx(cu,40,16,24,0xd8cdb4,0,0,0);bx(cu,12,30,12,0xd8cdb4,0,0,-6);msh(new THREE.ConeGeometry(8,8,4),mat(0x4a4f5a),cu,0,34,-6).rotation.y=Math.PI/4;cyl(cu,3,3,0.4,0xf2efe8,0,24,0.2,16).rotation.x=Math.PI/2;
 [40,140,240,340].slice(0,1+lv).forEach((x,i)=>liner3(g,x,288,1.0+i*0.05,i));const mv=grp(g,0,0,0);liner3(mv,0,0,0.9,2);ANIM.push(tt=>{const f=(tt*0.018)%1;mv.position.set(-600+f*1300,0,207)});P.b_maoyigang=[200,40,320]}
function apt3(p,cs,st){const AB=[],AC=[],GL=[],RF=[],pal=[0xe2d9c8,0xd4c3a6,0xcfd2d0,0xe8dccb,0xc9b79a];
 for(const[x,z]of cs){const hv=hsh(x,z),fl=4+(APT.lv||1)+Math.floor(hv*3),fh=2.7,H=fl*fh,L=st*0.82,W=st*0.27,col=pal[Math.floor(hv*5)];
  [z-st*0.21,z+st*0.21].forEach(zz=>{AB.push([x,H/2,zz,0,L,H,W]);AC.push(col);RF.push([x,H+0.3,zz,0,L+0.5,0.6,W+0.5]);for(let k=0;k<fl;k++)GL.push([x,k*fh+1.5,zz,0,L+0.12,1,W+0.12])})}
 if(AB.length){inst(p,new THREE.BoxGeometry(1,1,1),mat(0xffffff,{r:.9}),AB,AC);inst(p,new THREE.BoxGeometry(1,1,1),mat(0x4b5a66,{r:.3}),GL);inst(p,new THREE.BoxGeometry(1,1,1),mat(0x8a8a86,{r:.9}),RF)}}
function sky3(g,i){const H=[95,125,155][i%3],W=[15,13,14][i%3],gl=[0x7d97ad,0x6f8a9e,0x8ba2b2][i%3];bx(g,W+8,5,W+8,0xcfc8b8,0,0,0);
 const b1=H*0.72;bx(g,W,b1,W,gl,0,5,0);bx(g,W*0.76,H-b1,W*0.76,gl,0,5+b1,0);
 inst(g,new THREE.BoxGeometry(1,1,1),mat(0x2e3a44,{r:.4}),[...Array(Math.floor(b1/4))].map((_,k)=>[0,7+k*4,0,0,W+0.2,0.35,W+0.2]).concat([...Array(Math.floor((H-b1)/4))].map((_,k)=>[0,7+b1+k*4,0,0,W*0.76+0.2,0.35,W*0.76+0.2])));
 inst(g,new THREE.BoxGeometry(1,1,1),mat(0xdedad0,{r:.6}),[[-W/2,5+b1/2,-W/2,0,0.8,b1,0.8],[W/2,5+b1/2,-W/2,0,0.8,b1,0.8],[-W/2,5+b1/2,W/2,0,0.8,b1,0.8],[W/2,5+b1/2,W/2,0,0.8,b1,0.8]]);
 bx(g,W*0.5,3,W*0.5,0xdedad0,0,5+H,0);cyl(g,0.25,0.4,i%3===2?22:14,0x9a9a9a,0,8+H,0,6)}
function houses3(p,o){sd=o.seed||3;const st=o.step||16,[x0,z0,x1,z1]=o.area,kind=o.kind||'court',B=[],Rf=[],X=[],cells=[];
 for(let z=z0;z<=z1;z+=st)for(let x=x0;x<=x1;x+=st){const a=sr(),jx=x+(sr()-0.5)*2.5,jz=z+(sr()-0.5)*2.5,rr=sr();if(a<(o.gap??0.12))continue;
  if(o.avoid&&o.avoid.some(r=>jx>r[0]-st*0.5&&jx<r[2]+st*0.5&&jz>r[1]-st*0.5&&jz<r[3]+st*0.5))continue;if(o.poly&&!inPoly(jx,jz,o.poly))continue;if(o.skip&&o.skip(jx,jz))continue;cells.push([jx,jz,rr,0])}
 if(INDQ&&INDQ.length&&cells.length>10&&!o.noInd)allocInd(cells,st);
 if(APT&&(APT.f>0||APT.q>0)&&kind!=='yurt'&&kind!=='stilt'&&cells.length>10){const fr=cells.filter(c=>!c[3]);if(fr.length){const cx=fr.reduce((a,c)=>a+c[0],0)/fr.length,cz=fr.reduce((a,c)=>a+c[1],0)/fr.length,md=Math.max(...fr.map(c=>Math.hypot(c[0]-cx,c[1]-cz)))||1;fr.forEach(c=>c.v=0.6*Math.hypot(c[0]-cx,c[1]-cz)/md+0.4*hsh(c[0],c[1]));fr.sort((a,b)=>a.v-b.v);const na=Math.round(fr.length*APT.f),nq=Math.round(fr.length*APT.q);fr.slice(0,na).forEach(c=>c[3]=2);fr.slice(na,na+nq).forEach(c=>c[3]=3);if((na||nq)&&!APTPOS)APTPOS=[fr[0][0],40,fr[0][1]];
  apt3(p,fr.slice(0,na),st);fr.slice(na,na+nq).forEach(c=>scaff3(p,c[0],c[1],st*0.7,8+APT.lv*2,APT.pr))}}
 if(YLG&&YLG.f>0&&kind!=='yurt'&&kind!=='stilt'&&cells.length>10){const fr=cells.filter(c=>!c[3]);if(fr.length){const[ax,az]=YLG.anc;fr.sort((a,b)=>Math.hypot(a[0]-ax,a[1]-az)-Math.hypot(b[0]-ax,b[1]-az));const n=Math.round(fr.length*YLG.f);const sel=fr.slice(0,n);sel.forEach(c=>c[3]=4);if(sel.length&&!YLPOS)YLPOS=[sel[0][0],34,sel[0][1]];euro3(p,sel,st)}}
 for(const[jx,jz,rr,used]of cells){if(used)continue;
  if(kind==='court'){const L=st*0.72,W=st*0.26,h=3.4;[[jx,jz-st*0.3,0,L,W],[jx-st*0.3,jz+st*0.06,Math.PI/2,L*0.6,W*0.9],[jx+st*0.3,jz+st*0.06,Math.PI/2,L*0.6,W*0.9],[jx,jz+st*0.34,0,L*0.8,W*0.7]].forEach((q,i)=>{if(i&&sr()<0.25)return;B.push([q[0],h/2,q[1],q[2],q[3],h,q[4]]);Rf.push([q[0],h,q[1],q[2]+Math.PI/2,q[4]+1.4,2.4,q[3]+1])})}
  else if(kind==='yurt'){const r=st*(0.16+rr*0.1);X.push([jx,0,jz,0,r,r*0.9,r])}
  else{const L=st*(0.4+rr*0.3),W=st*(0.3+sr()*0.2),h=(o.h||3.6)*(0.8+sr()*0.5),rot=sr()<0.5?0:Math.PI/2,lift=kind==='stilt'?3.2:0;B.push([jx,lift+h/2,jz,rot,L,h,W]);
   if(kind==='flat')Rf.push([jx,lift+h+0.4,jz,rot,L+0.6,0.8,W+0.6]);else Rf.push([jx,lift+h,jz,rot+Math.PI/2,W+1.6,kind==='stilt'||kind==='thatch'?h*1.1:2.6,L+1.2]);
   if(kind==='stilt')[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([u,v])=>X.push([jx+u*L*0.4,lift/2,jz+v*W*0.4,0,0.5,lift,0.5]))}}
 if(B.length)inst(p,new THREE.BoxGeometry(1,1,1),mat(0xffffff,{r:.95}),B,o.wallCols||[o.wall||0xe4ddd0]);
 const thatch=kind==='stilt'||kind==='thatch';
 if(Rf.length)inst(p,kind==='flat'?new THREE.BoxGeometry(1,1,1):prismG(),mat(0xffffff,{r:thatch?1:.6,map:kind==='flat'||thatch?null:'tile'}),Rf,o.roofCols||[o.roof||0x5f646a]);
 if(kind==='yurt'&&X.length){inst(p,new THREE.CylinderGeometry(1,1,1,14),mat(0xffffff,{r:.95}),X.map(q=>[q[0],q[5]/2,q[2],0,q[4],q[5],q[4]]),[0xf1ece0,0xe8e0cc]);inst(p,new THREE.ConeGeometry(1.08,0.6,14),mat(0xffffff,{r:.95}),X.map(q=>[q[0],q[5]+q[4]*0.3,q[2],0,q[4],q[4],q[4]]),[0xe6dcc4,0xd9cbb0])}
 if(kind==='stilt')inst(p,new THREE.BoxGeometry(1,1,1),mat(0x5b4130),X);if(kind==='court'&&!o.noExtra)courtExtras(p,o)}
/* 将产业单元分配入城中街坊：同业聚集成片，傍水之业近水 */
function allocInd(cells,st){const groups={},left=[];INDQ.forEach(u=>(groups[u.k]=groups[u.k]||[]).push(u));const wp=INDP.water;
 for(const k of Object.keys(groups)){const free=cells.filter(c=>!c[3]);if(free.length<groups[k].length+2){left.push(...groups[k]);continue}
  let anc;if(k==='motian'){const cx=free.reduce((a,c)=>a+c[0],0)/free.length,cz=free.reduce((a,c)=>a+c[1],0)/free.length;anc=free.reduce((a,c)=>Math.hypot(c[0]-cx,c[1]-cz)<Math.hypot(a[0]-cx,a[1]-cz)?c:a)}else if((k==='matou'||k==='chuanchang')&&wp)anc=free.reduce((a,c)=>Math.hypot(c[0]-wp[0],c[1]-wp[1])<Math.hypot(a[0]-wp[0],a[1]-wp[1])?c:a);else anc=free[Math.floor(sr()*free.length)];
  const near=free.slice().sort((a,b)=>Math.hypot(a[0]-anc[0],a[1]-anc[1])-Math.hypot(b[0]-anc[0],b[1]-anc[1]));
  groups[k].forEach((u,i)=>{const c=k==='tsin'?cells.filter(q=>!q[3]).sort((a,b)=>Math.hypot(a[0]-anc[0],a[1]-anc[1])-Math.hypot(b[0]-anc[0],b[1]-anc[1]))[0]:near[i];if(!c)return;c[3]=1;if(k==='tsin')cells.forEach(q=>{if(Math.hypot(q[0]-c[0],q[1]-c[1])<st*1.5)q[3]=1});(INDP.pos[k]=INDP.pos[k]||[]).push({x:c[0],z:c[1],st,u})})}
 INDQ=left}
function urbanUnit(k,g,i,u){if(k==='tsin'){tsInside(g,u.t);return}if(k==='motian'){sky3(g,i);return}if(k==='shuyuan'){if(i===0){hall3(g,{z:-2,w:18,d:8,c:'s',t:1});trees3(g,[[-9,8,0.5,'pine'],[9,8,0.5,'pine']])}else{hall3(g,{w:16,d:8,c:'s'});trees3(g,[[0,8,0.5,'pine']])}return}
 if(k==='siyuan'){if(i===0)hall3(g,{w:18,d:9,c:'y',t:1});else if(i===1)pagoda3(g,{x:0,z:0,lv:5,w:11,b:0xd2bd92});else hall3(g,{w:11,d:11,c:'g',pav:1,dbl:1});return}
 BU[k](g,0,0)}
const RURAL=['nongzhuang','shuili','chayuan','yanchang'],SPECIAL=['tese','gongyu','luwang','ditie','jichang','kongjun','yuanyanggang','haijun','kuocheng','maoyigang','yanglou','qiaoqu'];
function fields3(R,f,c){const P={},nf=bl(c,'nongzhuang'),qf=qd(c,'nongzhuang'),ns=bl(c,'shuili'),qs=qd(c,'shuili'),nt=bl(c,'chayuan'),qt=qd(c,'chayuan'),ny=bl(c,'yanchang'),qy=qd(c,'yanchang');
 if(!(nf||qf||ns||qs||nt||qt||ny||qy))return P;
 const[a,b,c2,d]=f,cols=Math.max(1,Math.floor((c2-a)/40)),rows=Math.max(1,Math.floor((d-b)/30)),rt=T3.rows||(T3.rows=rowsTex()),cs=[0x7aa04a,0xb8a84a,0x92b05a,0xc9b25a,0x6f9a42],L=[];
 for(let i=0;i<nf*4;i++)L.push('n');if(qf)L.push('N','N');for(let i=0;i<nt*2;i++)L.push('t');if(qt)L.push('T');for(let i=0;i<ny*2;i++)L.push('y');if(qy)L.push('Y');
 const KEY={n:'nongzhuang',t:'chayuan',y:'yanchang'};
 L.slice(0,cols*rows).forEach((t0,i)=>{const t=t0.toLowerCase(),q=t0!==t,cx=a+20+(i%cols)*40,cz=b+15+Math.floor(i/cols)*30,k=KEY[t],g=grp(R,cx,0,cz);g.userData.mk='b_'+k;if(!P['b_'+k])P['b_'+k]=[cx,12,cz];
  if(t==='n'){const m=new THREE.MeshStandardMaterial({color:new THREE.Color(q?0x8a6a44:cs[i%5]).convertSRGBToLinear(),map:rt,roughness:1}),pl=msh(new THREE.PlaneGeometry(36,26),m,g,0,0.22,0,false);pl.rotation.x=-Math.PI/2;if(i%2)pl.rotation.z=Math.PI/2}
  else if(t==='t'){for(let j=0;j<3;j++)bx(g,34-j*9,1.3,24-j*7,q?0x8a6a44:(j%2?0x3f7032:0x4f8a3e),0,j*1.3,0,{flat:true});inst(g,new THREE.BoxGeometry(1,1,1),mat(0x355f2c),[...Array(5)].map((_,r)=>[0,3.9+0.3,-8+r*4,0,12,0.6,1.4]))}
  else{for(let j=0;j<4;j++){const px=(j%2-0.5)*17,pz=(Math.floor(j/2)-0.5)*12;bx(g,16,0.3,11,0x8a8270,px,0,pz);if(!q)bx(g,15,0.35,10,j%2?0xeef2f4:0xd5e3ea,px,0.05,pz,{r:.35})}}
  if(q)scaff3(g,0,0,8,4,0.5)});
 const fh=[];for(let i=0;i<Math.max(1,Math.min(4,nf));i++)fh.push([a+10+i*30,b-8]);fh.forEach(([x,z])=>{bx(R,8,3.2,6,0xd8cbb0,x,0,z);const r=msh(prismG(),mat(0xa07e4c,{r:1}),R,x,3.2,z);r.scale.set(7.4,2.6,9);r.rotation.y=Math.PI/2});trees3(R,fh.map(([x,z])=>[x+7,z,0.6,'round']));
 const nw=ns+(qs?1:0);for(let i=0;i<nw;i++){const x=a+40+i*80;if(x>c2-10)break;waterRect(R,x,(b+d)/2,4,d-b);const wh=grp(R,x+3.5,5,(b+d)/2);wh.userData.mk='b_shuili';const tr=msh(new THREE.TorusGeometry(4.2,0.4,6,20),mat(0x7a5434),wh,0,0,0);tr.rotation.y=Math.PI/2;for(let k=0;k<4;k++){const sp=bx(wh,0.3,8.4,0.3,0x7a5434,0,-4.2,0);sp.rotation.x=k*Math.PI/4}ANIM.push(t=>{wh.rotation.x=t*0.6});if(qs&&i===nw-1)scaff3(R,x+12,(b+d)/2,8,8,qs.done/qs.need)}
 if(ns||qs)P.b_shuili=[a+44,18,(b+d)/2];return P}
const DEVC=c=>c&&(c.o==='han'||!!(s.states[c.o]||{}).eu);
function indQueue(c,S){const Q=[];if(!DEVC(c))return Q;const wall=!!(S.c3&&(S.c3.wallPts||S.c3.wallPoly))||S.generic;
 for(const k of BORD){if(RURAL.includes(k)||SPECIAL.includes(k)||(k==='chengqiang'&&wall))continue;const lv=Math.min(6,bl(c,k)),q=qd(c,k);for(let i=0;i<lv;i++)Q.push({k,i});if(q&&lv<6)Q.push({k,i:lv,q})}(c.tese||[]).forEach((t,i)=>{if(t.loc==='in')Q.push({k:'tsin',i,t})});return Q}
function drawIndustry(R,c,cfg){const P={};if(!DEVC(c))return P;Object.assign(P,fields3(R,cfg.farm||[-470,-160,-310,160],c));
 const wp=cfg.wallPts,lw=bl(c,'chengqiang'),qw=qd(c,'chengqiang');
 if(cfg.wallPoly&&(lw||qw)){wall3(R,cfg.wallPoly,11,7,0x8c857a,{map:'brick',nobase:!lw});[[cfg.wallPoly[0][0]+(cfg.wallPoly[1][0]-cfg.wallPoly[0][0])/2,cfg.wallPoly[2][1]]].forEach(([x,z])=>lw&&gate3(R,{x,z,w:26,d:10}));P.b_chengqiang=[cfg.wallPoly[0][0],34,cfg.wallPoly[0][1]]}
 if(wp&&(lw||qw)){for(let i=0;i<Math.min(wp.length,lw*2);i++){bx(R,14,15,14,0x8c857a,wp[i][0],0,wp[i][1],{map:'brick'});hall3(R,{x:wp[i][0],y:15,z:wp[i][1],w:13,d:13,c:'s',dbl:1})}if(qw&&wp[lw*2])scaff3(R,wp[lw*2][0],wp[lw*2][1],14,15,pct(qw)/100);P.b_chengqiang=[wp[0][0],38,wp[0][1]]}
 if(bl(c,'tielu')){const zs=(cfg.wallPts||cfg.wallPoly||[[0,200]]).map(q=>q[1]),rz=cfg.railZ??Math.max(...zs)+46,n=110;inst(R,new THREE.BoxGeometry(1,1,1),mat(0x4a3a2a),[...Array(n)].map((_,i)=>[-1100+i*20,0.3,rz,0,1.6,0.4,9]));inst(R,new THREE.BoxGeometry(1,1,1),mat(0x8d8f94,{r:.3}),[[0,0.7,rz-2.6,0,2200,0.5,0.5],[0,0.7,rz+2.6,0,2200,0.5,0.5]]);const tr=grp(R,-380,0,rz);bx(tr,10,5,5,0x1e1e1e,0,0.9,0);cyl(tr,2,2,10,0x1e1e1e,7,3.4,0,10).rotation.z=Math.PI/2;cyl(tr,0.8,1,4,0x1e1e1e,10,5,0,8);smoke3(tr,10,9,0);[16,30,44].forEach((dx,i)=>bx(tr,12,5,5,i%2?0x6a2a1e:0x2f4a3a,-dx+4,0.9,0));if(bl(c,'tielu')>=2){const t2=grp(R,420,0,rz);bx(t2,10,5,5,0x1e1e1e,0,0.9,0);[-13,-26].forEach(dx=>bx(t2,12,5,5,0x5a5048,dx,0.9,0))}}
 if(APTPOS)P.b_gongyu=APTPOS;
 Object.assign(P,exp3(R,c,cfg));port3(R,c,P);if(YLPOS)P.b_yanglou=YLPOS;
 teseCity(R,c,cfg,P);Object.assign(P,modern3(R,c,cfg));
 const pos=(INDP&&INDP.pos)||{};
 for(const k in pos)pos[k].forEach((o,i)=>{const g=grp(R,o.x,0,o.z);g.userData.mk='b_'+k;if(k==='tsin'){g.userData.mk='b_ts'+o.u.t.id;P['b_ts'+o.u.t.id]=[o.x,(o.u.t.ok?o.u.t.h*0.55:o.u.t.h*0.2)+8,o.z]}bx(g,o.st*0.9,0.22,o.st*0.9,0x8f8268,0,0.04,0,{r:1});const ug=grp(g,0,0,0);ug.scale.setScalar(o.st/24);if(o.u.q)scaff3(ug,0,0,14,10,o.u.q.done/o.u.q.need);else urbanUnit(k,ug,o.u.i,o.u);if(!P['b_'+k])P['b_'+k]=[o.x,16,o.z]});
 const left=INDQ||[];if(left.length){const cells=cellsOf(cfg.lots||[[-300,200,300,330]]),ks=[...new Set(left.map(u=>u.k))];
  ks.forEach((k,i)=>{const cell=cells[i];if(!cell)return;const g=grp(R,cell[0],0,cell[1]);g.userData.mk='b_'+k;if(k==='tsin'){const t0=left.find(u=>u.k===k).t;g.userData.mk='b_ts'+t0.id;P['b_ts'+t0.id]=[cell[0],t0.h*0.55+8,cell[1]]}bx(g,62,0.25,62,0x9c8c6a,0,0.05,0,{r:1});const ug=grp(g,0,0,0);ug.scale.setScalar(1.1);left.filter(u=>u.k===k).forEach((u,j)=>{const[sx,sz]=SP[j%6],sg=grp(ug,sx,0,sz);if(u.q)scaff3(sg,0,0,14,10,u.q.done/u.q.need);else urbanUnit(k,sg,u.i,u)});P['b_'+k]=[cell[0],22,cell[1]]})}
 return P}

/* 通用城池 */
const GS={};
function genericScene(id){const c=C(id),gA=(n,d,run,o={})=>SA(n,1,{d,run,...o});
 const gh=Math.round(70+Math.min(110,c.pop*0.9)),ghz=Math.round(gh*0.8),gport=(CRES[c.id]||[]).includes('port');
 return{n:c.n,d:c.d,generic:1,c3:{sky:['#a9c6d8','#f0e4c8'],ground:0xaaa67c,water:c.river?[0,ghz]:gport?[gh,0]:null,wallPts:[[-gh,-ghz],[gh,-ghz],[-gh,ghz],[gh,ghz],[0,-ghz],[-gh,0]]},b3:R=>b3Generic(R,C(id)),marks:[
  {id:id+'_g1',n:'府衙',d:'知府坐堂理事之所。',acts:[gA('审理积案',`${c.n}民心+6`,()=>{cm(id,6);return `亲审${c.n}积案，百姓称颂。`},{cd:6})]},
  {id:id+'_g2',n:'城门',d:'城池正门与瓮城。',acts:[gA('巡查城防',`${c.n}城防+5`,()=>{const q=C(id);q.wall=cl(q.wall+5);return `巡视${q.n}城防。`},{cd:6})]},
  {id:id+'_g3',n:'市井',d:'街市店铺林立。',acts:[gA('体察市井',`${c.n}繁荣+3`,()=>{const q=C(id);q.pros=cl(q.pros+3,5);return `微服${q.n}市井，体察民情。`},{cd:6})]}]}}
const sceneOf=id=>SCN[id]||GS[id]||(GS[id]=genericScene(id));
function b3Generic(R,c){const P={},h=Math.round(70+Math.min(110,c.pop*0.9)),hz=Math.round(h*0.8),rv=!!c.river,port=(CRES[c.id]||[]).includes('port'),seed=c.id.length*13+c.x;
 const cfg=sceneOf(c.id).c3;cfg.lots=[[-h-110,hz+(rv?120:45),h+110,hz+(rv?250:180)]].concat(port?[]:[[h+30,-hz,h+170,hz]]);cfg.farm=[-h-250,-hz,-h-40,hz];cfg.wallPts=[[-h,-hz],[h,-hz],[-h,hz],[h,hz],[0,-hz],[-h,0]];cfg.cam={p:[0,h*1.7+180,h*2+260],t:[0,0,hz*0.4]};
 if(rv)river3(R,[[-900,hz+70],[-300,hz+60],[300,hz+82],[900,hz+70]],34);if(port){waterRect(R,h+330,0,500,2000);boat3(R,h+120,40,1.3,'j',1.5);boat3(R,h+140,-40,1.2,'j',1.4)}
 [[-h-300,-hz-420,320,180],[h,-hz-520,360,220],[-200,-hz-600,300,170]].forEach(a=>mountain3(R,...a,0x8fa08a));
 bx(R,10,0.3,hz*2,0xe3d8bc,0,0.3,0);bx(R,h*2,0.3,10,0xe3d8bc,0,0.3,0);
 wall3(R,rectP(-h,-hz,h,hz),11,7,0x8c857a,{map:'brick'});let g=gate3(R,{x:0,z:hz,w:30,d:11,mk:id2(c,'g2')});T(P,'g2',g,0,hz);[[-h,0],[h,0]].forEach(([x,z])=>gate3(R,{x,z,w:22,d:9,ry:Math.PI/2}));gate3(R,{x:0,z:-hz,w:22,d:9});
 const ym=grp(R,0,0,-hz*0.45);ym.userData.mk=id2(c,'g1');wall3(ym,rectP(-30,-24,30,24),4,1.5,0xa8231b,{cap:'s'});g=hall3(ym,{z:-6,w:30,d:12,t:1,c:'s'});hall3(ym,{z:14,w:16,d:7,c:'s'});P.g1=[0,g.userData.top+8,-hz*0.45];
 const mk=grp(R,-h*0.45,0,hz*0.4);mk.userData.mk=id2(c,'g3');stalls3(mk,0,0,10,seed);crowd3(mk,0,8,40,40,seed+1);P.g3=[-h*0.45,20,hz*0.4];
 hall3(R,{x:h*0.5,z:-hz*0.4,w:22,d:10,c:'g',t:1});pagoda3(R,{x:h*0.5+22,z:-hz*0.4-10,lv:5,w:9});
 const av=[[-34,-hz*0.45-30,34,-hz*0.45+30],[-h*0.45-34,hz*0.4-18,-h*0.45+34,hz*0.4+30],[h*0.5-20,-hz*0.4-26,h*0.5+34,-hz*0.4+12],[-8,-hz,8,hz],[-h,-8,h,8]];
 const ho={area:[-h+12,-hz+12,h-12,hz-12],step:17,seed,kind:'court',avoid:av};houses3(R,ho);shops3(R,0,10,0,hz-12,1,seed);shops3(R,0,10,0,hz-12,-1,seed+1);
 trees3(R,scat(50,[-h-300,-hz-260,h+300,hz+300],seed,'round',1,(x,z)=>Math.abs(x)<h+20&&Math.abs(z)<hz+20||cfg.lots.some(r=>x>r[0]&&x<r[2]&&z>r[1]&&z<r[3])||(x>cfg.farm[0]&&x<cfg.farm[2]&&z>cfg.farm[1]&&z<cfg.farm[3])||(rv&&Math.abs(z-hz-70)<30)||(port&&x>h+70)));
 return P}
const id2=(c,s2)=>c.id+'_'+s2;
const LOTS={jingshi:{water:[-100,-145],lots:[[-400,250,-70,370],[70,250,400,370],[285,-190,420,180]],farm:[-470,-200,-290,200],wallPts:[[-260,-200],[260,-200],[-260,200],[260,200],[-130,-200],[130,-200]]},
 changan:{lots:[[-430,200,200,340],[-440,-160,-265,160]],farm:[-300,-345,300,-200],wallPts:[[-240,-170],[240,-170],[-240,170],[240,170],[-120,-170],[120,170]]},
 luoyang:{water:[0,30],lots:[[-300,-345,300,-215],[-450,-180,-255,30]],farm:[-450,95,-245,330],wallPts:[[-230,-190],[230,-190],[-230,36],[230,36],[0,-190],[-115,-190]]},
 jinling:{water:[0,125],lots:[[60,200,430,330],[-440,220,-130,340]],farm:[-480,-160,-285,200],wallPts:[[-230,-110],[130,60],[80,170],[-200,170],[-250,40],[100,-60]]},
 suhang:{water:[-200,60],lots:[[-420,232,-80,362]],farm:[-390,-345,0,-180],wallPoly:rectP(-376,-156,-24,156)},
 guangzhou:{water:[100,20],lots:[[-420,312,420,432]],farm:[-100,-385,420,-245],wallPoly:rectP(-162,-236,434,28)},
 heian:{lots:[[-240,190,220,330]]},dalicheng:{lots:[[-300,170,180,320]]},zhancheng:{lots:[[-300,190,200,330]]},jiaozhi:{lots:[[-300,215,300,345]]},shancheng:{lots:[[-200,180,200,310]]}};

for(const k in LOTS)if(SCN[k])Object.assign(SCN[k].c3,LOTS[k]);
