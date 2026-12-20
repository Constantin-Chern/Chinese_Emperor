/* ---------- 三维引擎 ---------- */
/* 三维库异步加载：不阻塞游戏；jsDelivr 不通时自动改用国内镜像 */
const chk3=()=>{try{return !!(window.THREE&&THREE.OrbitControls&&document.createElement('canvas').getContext('webgl'))}catch(e){return false}};
let HAS3=chk3(),LOAD3=HAS3?'ok':'loading';
{const SRC=['https://cdn.jsdelivr.net/npm/three@0.128.0/','https://registry.npmmirror.com/three/0.128.0/files/','https://unpkg.com/three@0.128.0/','https://fastly.jsdelivr.net/npm/three@0.128.0/'];
 const ld=(u,ms)=>new Promise((ok,no)=>{const e=document.createElement('script');e.src=u;const t=setTimeout(()=>{e.onload=e.onerror=null;no('timeout')},ms);e.onload=()=>{clearTimeout(t);ok()};e.onerror=()=>{clearTimeout(t);e.remove();no('err')};document.head.appendChild(e)});
 if(!HAS3)(async()=>{for(const b of SRC){try{if(!window.THREE)await ld(b+'build/three.min.js',9000);if(window.THREE&&!THREE.OrbitControls)await ld(b+'examples/js/controls/OrbitControls.js',9000)}catch(_){}if(chk3()){HAS3=true;LOAD3='ok';if(typeof s!=='undefined'&&s&&!s.report)try{render()}catch(_){}return}}LOAD3='fail';if(typeof s!=='undefined'&&s)try{render()}catch(_){}})()}
let T3=null;const MC={},DM={},BM={};
function cvT(w,h,f,rx=1,ry=1){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.encoding=THREE.sRGBEncoding;t.anisotropy=4;t.repeat.set(rx,ry);return t}
function initTex(){if(T3)return;T3={};
 T3.tile=cvT(64,64,(g,w,h)=>{for(let x=0;x<w;x+=8){const gr=g.createLinearGradient(x,0,x+8,0);gr.addColorStop(0,'#8e8e8e');gr.addColorStop(.45,'#ffffff');gr.addColorStop(1,'#858585');g.fillStyle=gr;g.fillRect(x,0,8,h)}g.fillStyle='rgba(0,0,0,.25)';for(let y=0;y<h;y+=8)g.fillRect(0,y,w,1.5)});
 T3.door=cvT(64,64,(g,w,h)=>{g.fillStyle='#a3261b';g.fillRect(0,0,w,h);g.fillStyle='#6e1d10';g.fillRect(6,8,52,50);g.strokeStyle='rgba(235,190,90,.8)';g.lineWidth=1.2;for(let k=0;k<6;k++){g.beginPath();g.moveTo(6,12+k*5);g.lineTo(58,12+k*5);g.stroke()}for(let k=0;k<9;k++){g.beginPath();g.moveTo(9+k*6,10);g.lineTo(9+k*6,40);g.stroke()}g.fillStyle='#c79a2a';g.fillRect(6,42,52,2.5);g.fillStyle='#5a120b';g.fillRect(0,0,5,h);g.fillRect(59,0,5,h);g.fillRect(31,8,2,50)});
 T3.band=cvT(64,16,(g,w,h)=>{g.fillStyle='#2b6f6a';g.fillRect(0,0,w,h);g.fillStyle='#2e4f9a';g.fillRect(0,0,w,5);g.fillStyle='#e0b13a';for(let x=2;x<w;x+=8)g.fillRect(x,8,4,4);g.fillStyle='#1d3a6a';g.fillRect(0,h-3,w,3)});
 T3.brick=cvT(64,32,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='rgba(0,0,0,.2)';for(let y=0;y<h;y+=8){g.fillRect(0,y,w,1.3);const o=(y/8)%2?8:0;for(let x=o;x<w;x+=16)g.fillRect(x,y,1.3,8)}},6,2);
 T3.wn=waterNormalTex();T3.ground0=cvT(128,128,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);for(let i=0;i<1400;i++){g.fillStyle=`rgba(${Math.random()<.5?'0,0,0':'255,255,255'},${Math.random()*0.09})`;g.fillRect(Math.random()*w,Math.random()*h,2+Math.random()*3,2+Math.random()*3)}},70,70);T3.ground=groundTex();
}
function mat(c,o={}){const k=[c,o.map||'',o.r??'',o.m??'',o.ds?1:0,o.flat?1:0,o.op||'',o.vc?1:0,o.e||''].join('|');if(MC[k])return MC[k];
 return MC[k]=new THREE.MeshStandardMaterial({color:new THREE.Color(c).convertSRGBToLinear(),roughness:o.r??0.85,metalness:o.m??0,map:o.map?T3[o.map]:null,side:o.ds?THREE.DoubleSide:THREE.FrontSide,flatShading:!!o.flat,transparent:!!o.op,opacity:o.op||1,vertexColors:!!o.vc,emissive:o.e||0})}
function doorM(b){if(DM[b])return DM[b];const t=T3.door.clone();t.needsUpdate=true;t.repeat.set(b,1);return DM[b]=new THREE.MeshStandardMaterial({map:t,roughness:.75})}
function bandM(n){n=Math.max(1,Math.round(n));if(BM[n])return BM[n];const t=T3.band.clone();t.needsUpdate=true;t.repeat.set(n,1);return BM[n]=new THREE.MeshStandardMaterial({map:t,roughness:.7})}
function msh(g,m,p,x=0,y=0,z=0,sh=true){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=sh;o.receiveShadow=true;if(p)p.add(o);return o}
const MM=(c,o)=>typeof c==='object'?c:mat(c,o);
const RDC=new Set([0xe9e0c8,0xe3d8bc,0xe6dcc0]);let LUW=0,ROADS=[];
function bx(p,w,h,d,c,x=0,y=0,z=0,o){if(LUW&&h===0.3&&y===0.3&&RDC.has(c)&&Math.max(w,d)>=6*Math.min(w,d)){c=0x3b3e44;ROADS.push({x,z,w:w+(w>d?0:2),d:d+(d>w?0:2)});w+=w>d?0:3;d+=d>w?0:3}return msh(new THREE.BoxGeometry(w,h,d),MM(c,o),p,x,y+h/2,z)}
function cyl(p,rt,rb,h,c,x=0,y=0,z=0,seg=12,o){return msh(new THREE.CylinderGeometry(rt,rb,h,seg),MM(c,o),p,x,y+h/2,z)}
function grp(p,x=0,y=0,z=0,ry=0){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;if(p)p.add(g);return g}
function inst(p,geo,m,list,cols){if(!list.length)return;const im=new THREE.InstancedMesh(geo,m,list.length),M4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),v=new THREE.Vector3(),sc=new THREE.Vector3(),cc=new THREE.Color();
 list.forEach((a,i)=>{e.set(0,a[3]||0,0);q.setFromEuler(e);v.set(a[0],a[1],a[2]);sc.set(a[4]??1,a[5]??1,a[6]??1);M4.compose(v,q,sc);im.setMatrixAt(i,M4);if(cols){cc.set(cols[i%cols.length]).convertSRGBToLinear();im.setColorAt(i,cc)}});
 if(cols&&im.instanceColor)im.instanceColor.needsUpdate=true;im.castShadow=true;im.receiveShadow=true;p.add(im);return im}
let PRISM=null;function prismG(){if(PRISM)return PRISM;const s2=new THREE.Shape();s2.moveTo(-0.5,0);s2.lineTo(0.5,0);s2.lineTo(0,1);s2.lineTo(-0.5,0);const g=new THREE.ExtrudeGeometry(s2,{depth:1,bevelEnabled:false});g.translate(0,0,-0.5);return PRISM=g}
const ROOFC={y:0xe2a82a,b:0x2d55a6,g:0x3d8a4d,k:0x4a4f56,s:0x7d838a,t:0xa07e4c,r:0x9c4a32,w:0x6b5442},RIDC={y:0x9a6a10,b:0x13284d,g:0x1f4a28,k:0x1e1e1e,s:0x3a3e44,t:0x6e5530,r:0x5a1f16,w:0x3a2d22};
function roofGeom(w,d,h,o={}){const N=8,S=6,rl=o.rl!=null?o.rl:Math.max(w*0.12,w-d),tM=o.tMax||1,L=o.lift??h*0.3,P=4*S,pos=[],uv=[],idx=[],loops=[];
 for(let k=0;k<=N;k++){const t=tM*k/N,hx=w/2+(rl/2-w/2)*t,hz=d/2+(0.05-d/2)*t,y=h*Math.pow(t,1.6),cs=[[-hx,-hz],[hx,-hz],[hx,hz],[-hx,hz]],lp=[];
  for(let a=0;a<4;a++){const A=cs[a],B=cs[(a+1)%4];for(let j=0;j<S;j++){const f=j/S,cw=Math.pow(Math.max(0,1-Math.min(f,1-f)*3),2),up=L*cw*Math.pow(1-t,2.2),fl=1+0.05*cw*(1-t);lp.push([(A[0]+(B[0]-A[0])*f)*fl,y+up,(A[1]+(B[1]-A[1])*f)*fl])}}
  lp.push(lp[0]);loops.push(lp)}
 const slope=(Math.hypot(w,d)*0.5+h)/6;
 loops.forEach((lp,k)=>{let acc=0;lp.forEach((q,i)=>{if(i)acc+=Math.hypot(q[0]-lp[i-1][0],q[2]-lp[i-1][2]);pos.push(q[0],q[1],q[2]);uv.push(acc/5,k/N*slope)})});
 const Q=P+1;for(let k=0;k<N;k++)for(let i=0;i<P;i++){const a=k*Q+i,b=a+1,c=a+Q,e=c+1;idx.push(a,c,b,b,c,e)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
 g.userData={rl,hips:[0,S,2*S,3*S].map(ci=>loops.map(lp=>lp[ci]))};return g}
function roof3(p,w,d,h,c='y',y=0,o={}){const g=roofGeom(w,d,h,o),thatch=c==='t';msh(g,mat(ROOFC[c]??c,{map:thatch?null:'tile',r:thatch?1:0.42,m:thatch?0:0.12,ds:true}),p,0,y,0);
 const rc=mat(RIDC[c]??0x333333,{r:.5}),rl=g.userData.rl,full=(o.tMax||1)>=1;
 if(full&&rl>0.6){bx(p,rl+1.2,Math.max(0.8,h*0.08),Math.max(0.8,h*0.07),rc,0,y+h-0.35,0);[-1,1].forEach(sg=>bx(p,Math.max(1,w*0.02),Math.max(1.6,h*0.18),Math.max(0.8,h*0.07),rc,sg*(rl/2+0.4),y+h-0.35,0))}
 if(!thatch&&w>8)g.userData.hips.forEach(pts=>msh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(q=>new THREE.Vector3(q[0],q[1]+y+0.25,q[2]))),8,Math.max(0.28,w*0.007),4),rc,p,0,0,0,false));
 return y+h*Math.pow(o.tMax||1,1.6)}
function hall3(p,o){const g=grp(p,o.x||0,o.y||0,o.z||0,o.ry||0);let y=0;const w=o.w,d=o.d,t=o.t||0,c=o.c||'y';
 for(let i=0;i<t;i++){const k=t-1-i,tw=w*(1.2+0.18*k),td=d*(1.45+0.3*k),th=Math.max(1.4,w*0.035),bc=mat(0xf7f4ee);bx(g,tw,th,td,0xebe6da,0,y,0,{r:.9});
  bx(g,tw,1,0.5,bc,0,y+th,td/2-0.3);bx(g,tw,1,0.5,bc,0,y+th,-td/2+0.3);bx(g,0.5,1,td,bc,tw/2-0.3,y+th,0);bx(g,0.5,1,td,bc,-tw/2+0.3,y+th,0);
  for(let j=0;j<3;j++)bx(g,w*0.18,th*(3-j)/3,2,0xe0d9c8,0,y,td/2+1+j*2);y+=th}
 const bh=o.h||Math.max(4,w*0.17),bw=w*0.8,bd=d*0.72,bays=Math.max(3,Math.round(bw/7)),side=mat(o.col||0xa8231b,{r:.8}),dm=o.col?side:doorM(bays);
 msh(new THREE.BoxGeometry(bw,bh,bd),[side,side,side,side,dm,dm],g,0,y+bh/2,0);
 if(w>10){const n=bays+1,L=[];for(let i=0;i<n;i++){const x=-bw/2-0.6+(bw+1.2)*i/(n-1);L.push([x,y+bh/2,bd/2+1.2,0,1,bh,1],[x,y+bh/2,-bd/2-1.2,0,1,bh,1])}inst(g,new THREE.CylinderGeometry(w*0.008+0.35,w*0.008+0.42,1,8),mat(o.colC||0x8e1a12,{r:.6}),L)}
 y+=bh;const bH=Math.max(0.9,bh*0.16);msh(new THREE.BoxGeometry(bw+3,bH,bd+3.4),bandM(bw/8),g,0,y+bH/2,0);y+=bH;
 const rw=w*1.1+2,rd=d*1.22+2,rh=o.rh||Math.max(5,d*0.5);
 if(o.dbl){const sk=roof3(g,rw,rd,rh,c,y-0.5,{tMax:0.42,lift:rh*0.28});const ub=bh*0.5;y=sk-1;msh(new THREE.BoxGeometry(bw*0.74,ub,bd*0.72),[side,side,side,side,dm,dm],g,0,y+ub/2,0);y+=ub;msh(new THREE.BoxGeometry(bw*0.74+2,bH*0.8,bd*0.72+2),bandM(bw*0.74/8),g,0,y+bH*0.4,0);y+=bH*0.8;y=roof3(g,rw*0.86,rd*0.82,rh*0.9,c,y-0.4,{rl:o.pav?0:undefined})}
 else y=roof3(g,rw,rd,rh,c,y-0.4,{rl:o.pav?0:undefined});
 g.userData.top=(o.y||0)+y;if(o.mk)g.userData.mk=o.mk;return g}
function gate3(p,o){const g=grp(p,o.x,0,o.z,o.ry||0),W=o.w*1.3,H=o.h||o.w*0.32,D=o.d*1.5;msh(new THREE.BoxGeometry(W,H,D),mat(o.wc||0x8c857a,{map:o.wc?null:'brick',r:.95}),g,0,H/2,0);
 const nA=o.arch||1;for(let i=0;i<nA;i++)bx(g,W*0.1,H*0.55,D+0.4,0x2a221c,(i-(nA-1)/2)*W*0.24,0,0);
 const h=hall3(g,{y:H,w:o.w,d:o.d,dbl:1,c:o.c||'s',col:o.col});g.userData.top=h.userData.top;if(o.mk)g.userData.mk=o.mk;return g}
function pagoda3(p,o){const g=grp(p,o.x,o.y||0,o.z);let y=0;const lv=o.lv,w=o.w,c=o.c||'s',bc=o.b||0xd8c8a0;if(o.base){bx(g,w*1.4,w*0.16,w*1.4,0xd6cdb6,0,0,0);y+=w*0.16}
 for(let i=0;i<lv;i++){const k=1-i*(0.45/lv),bw=w*0.62*k,bh=w*(o.bh||0.32)*k;bx(g,bw,bh,bw,bc,0,y,0,{r:.9});bx(g,bw*0.24,bh*0.45,bw+0.2,0x3a2a1a,0,y+bh*0.18,0);y+=bh;y=roof3(g,w*0.95*k,w*0.95*k,w*(o.rr||0.16)*k,c,y-0.3,{tMax:0.55,lift:w*0.07*k,rl:0})-0.2}
 cyl(g,0.2,Math.max(0.4,w*0.05),w*0.45,0xb8861a,0,y,0,8,{m:.4,r:.4});[0.12,0.22,0.32].forEach(f=>{const r2=msh(new THREE.TorusGeometry(w*0.07,w*0.015,6,12),mat(0xb8861a,{m:.4,r:.4}),g,0,y+w*f,0);r2.rotation.x=Math.PI/2});
 g.userData.top=(o.y||0)+y+w*0.45;if(o.mk)g.userData.mk=o.mk;return g}
function round3(p,o){const g=grp(p,o.x,0,o.z);let y=0;const r=o.r;
 for(let i=0;i<3;i++){const rr=r*(1.9-i*0.25),h=r*0.1;cyl(g,rr,rr,h,0xece8de,0,y,0,40);const t2=msh(new THREE.TorusGeometry(rr-0.3,0.3,4,40),mat(0xf7f4ee),g,0,y+h+0.4,0);t2.rotation.x=Math.PI/2;y+=h}
 cyl(g,r*0.75,r*0.75,r*0.42,0xa8231b,0,y,0,24);y+=r*0.42;
 for(let i=0;i<3;i++){const rr=r*(1.05-i*0.22),h=r*0.32,pf=[];for(let k=0;k<=10;k++){const t=k/10;pf.push(new THREE.Vector2(rr*(1-t)+0.01,h*Math.pow(t,1.4)))}msh(new THREE.LatheGeometry(pf,32),mat(ROOFC.b,{map:'tile',r:.35,m:.15,ds:true}),g,0,y,0);y+=h*0.5;if(i<2){cyl(g,rr*0.6,rr*0.6,r*0.16,0xa8231b,0,y-0.6,0,24);y+=r*0.14}}
 msh(new THREE.SphereGeometry(r*0.08,12,8),mat(0xe0b13a,{m:.6,r:.3}),g,0,y+r*0.12,0);g.userData.top=y+r*0.2;if(o.mk)g.userData.mk=o.mk;return g}
let CWL=null;
function cwall3(p,pts,h,t,col,o){const L=CWL.lv,q=CWL.q,n=pts.length;let hh=h,tt=t;
 if(L===0){if(!o.nobase){hh=h*0.6;tt=t*0.85;wall3(p,pts,hh,tt,0xb39a70,{cren:false,raw:1})}}
 else{hh=h*(1+0.2*(L-1));tt=t*(1+0.18*(L-1));wall3(p,pts,hh,tt,col,{map:'brick',raw:1})}
 const cx=pts.reduce((a,q)=>a+q[0],0)/n,cz=pts.reduce((a,q)=>a+q[1],0)/n,bs=[];
 pts.forEach((a,i)=>{const b=pts[(i+1)%n],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz),ang=Math.atan2(dz,dx);let nx=dz/len,nz=-dx/len;const mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2;if((mx-cx)*nx+(mz-cz)*nz<0){nx=-nx;nz=-nz}
  if(L>=2)for(let f=40;f<len-25;f+=52)bs.push([a[0]+dx*f/len+nx*tt*0.85,hh/2,a[1]+dz*f/len+nz*tt*0.85,-ang,tt*1.2,hh,tt*1.1]);
  if(L>=3){const off=tt/2+24,m=msh(new THREE.PlaneGeometry(len+2*off+16,16),WM(),p,mx+nx*off,0.35,mz+nz*off,false);m.rotation.x=-HP;m.rotation.z=-ang}});
 if(bs.length)inst(p,new THREE.BoxGeometry(1,1,1),mat(col,{map:'brick',r:.95}),bs);
 if(L>=2)pts.forEach(([x,z])=>hall3(p,{x,y:hh,z,w:tt+5,d:tt+5,dbl:L>=3?1:0,c:'s'}));
 if(q){const per=[];pts.forEach((a,i)=>{const b=pts[(i+1)%n];per.push([a,b,Math.hypot(b[0]-a[0],b[1]-a[1])])});const tot=per.reduce((s2,x)=>s2+x[2],0),k=Math.max(4,Math.round(10*pct(q)/100));
  for(let j=0;j<k;j++){let d=(j+0.5)/k*tot;for(const[a,b,l]of per){if(d<=l){scaff3(p,a[0]+(b[0]-a[0])*d/l,a[1]+(b[1]-a[1])*d/l,tt+6,hh+4,pct(q)/100);break}d-=l}}}}
function wall3(p,pts,h,t,col,o={}){if(CWL&&o.map==='brick'&&!o.raw)return cwall3(p,pts,h,t,col,o);const n=pts.length,segs=o.open?n-1:n,cm=[];
 for(let i=0;i<segs;i++){const a=pts[i],b=pts[(i+1)%n],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz),ang=Math.atan2(dz,dx);
  const m=msh(new THREE.BoxGeometry(L+t,h,t),mat(col,{map:o.map||null,r:.95}),p,(a[0]+b[0])/2,h/2,(a[1]+b[1])/2);m.rotation.y=-ang;
  if(o.cap){const cp=msh(new THREE.BoxGeometry(L+t,0.9,t+2.2),mat(ROOFC[o.cap],{map:'tile',r:.45}),p,(a[0]+b[0])/2,h+0.45,(a[1]+b[1])/2);cp.rotation.y=-ang}
  else if(o.cren!==false)for(let q=1.5;q<L;q+=3.4){const f=q/L,x=a[0]+dx*f,z=a[1]+dz*f;[1,-1].forEach(sg=>cm.push([x-dz/L*sg*(t/2-0.6),h+0.8,z+dx/L*sg*(t/2-0.6),-ang,1.6,1.6,1.1]))}}
 if(cm.length)inst(p,new THREE.BoxGeometry(1,1,1),mat(col,{r:.95}),cm)}
const rectP=(x0,z0,x1,z1)=>[[x0,z0],[x1,z0],[x1,z1],[x0,z1]];
function houses3__old(){}
const TK={round:{c:[0x4d7a3c,0x5e8a45,0x3f6b35],g:()=>new THREE.IcosahedronGeometry(1,1),sc:[4,3.6,4],tr:4},pine:{c:[0x2f5a3a,0x355f3c],g:()=>new THREE.ConeGeometry(1,1,7),sc:[3.2,11,3.2],tr:3},poplar:{c:[0x6f8f3a,0x7a9a45],g:()=>new THREE.IcosahedronGeometry(1,1),sc:[1.8,7,1.8],tr:3},willow:{c:[0x86a95a,0x7aa04e],g:()=>new THREE.IcosahedronGeometry(1,1),sc:[4.2,3.4,4.2],tr:4},blossom:{c:[0xe9a3b8,0xf2c1cf,0xd97e9a],g:()=>new THREE.IcosahedronGeometry(1,1),sc:[3.8,3.2,3.8],tr:3.5},palm:{c:[0x4f8a3a,0x5d9a42],g:()=>new THREE.ConeGeometry(1,1,7),sc:[5.5,1.8,5.5],tr:10}};
function trees3(p,list){const by={};list.forEach(t=>{const k=t[3]||'round';(by[k]=by[k]||[]).push(t)});for(const k in by){const K=TK[k],L=by[k];inst(p,new THREE.CylinderGeometry(0.35,0.5,1,5),mat(0x5b4130),L.map(t=>[t[0],K.tr*t[2]/2,t[1],0,t[2],K.tr*t[2],t[2]]));inst(p,K.g(),mat(0xffffff,{r:.9,flat:true}),L.map((t,i)=>[t[0],K.tr*t[2]+K.sc[1]*t[2]*(k==='pine'?0.5:0.6),t[1],i,K.sc[0]*t[2],K.sc[1]*t[2],K.sc[2]*t[2]]),K.c)}}
function scat(n,a,seed,kind,s0=1,avoid){sd=seed;const L=[];let tr=0;while(L.length<n&&tr<n*10){tr++;const x=a[0]+sr()*(a[2]-a[0]),z=a[1]+sr()*(a[3]-a[1]);if(avoid&&avoid(x,z))continue;L.push([x,z,s0*(0.7+sr()*0.6),kind])}return L}
const WM=()=>WMAT||(WMAT=new THREE.MeshStandardMaterial({color:new THREE.Color(0x3a7489).convertSRGBToLinear(),roughness:0.08,metalness:0.25,normalMap:T3.wn,normalScale:new THREE.Vector2(0.55,0.55),side:THREE.DoubleSide}));
function waterRect(p,x,z,w,d){const m=msh(new THREE.PlaneGeometry(w,d),WM(),p,x,0.3,z,false);m.rotation.x=-Math.PI/2;return m}
function waterEll(p,x,z,rx,rz){const m=msh(new THREE.CircleGeometry(1,48),WM(),p,x,0.35,z,false);m.rotation.x=-Math.PI/2;m.scale.set(rx,rz,1);return m}
function river3(p,pts,w){const cv=new THREE.CatmullRomCurve3(pts.map(q=>new THREE.Vector3(q[0],0.3,q[1]))),N=90,pos=[],idx=[],uv=[];for(let i=0;i<=N;i++){const t=i/N,c=cv.getPoint(t),tg=cv.getTangent(t),l=Math.hypot(tg.x,tg.z)||1,nx=-tg.z/l,nz=tg.x/l;pos.push(c.x+nx*w/2,0.3,c.z+nz*w/2,c.x-nx*w/2,0.3,c.z-nz*w/2);uv.push(t*cv.getLength()/40,0,t*cv.getLength()/40,w/40);if(i<N){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();msh(g,WM(),p,0,0,0,false);return cv}
const hsh=(x,z)=>{const v=Math.sin(x*12.9898+z*78.233)*43758.5453;return v-Math.floor(v)};
function mountain3(p,x,z,r,h,col,snow){const g=new THREE.ConeGeometry(r,h,11,5),pa=g.attributes.position,cs=[],c1=new THREE.Color(col),c2=new THREE.Color(0xf4f6f8),c3=new THREE.Color(col).multiplyScalar(0.72);
 for(let i=0;i<pa.count;i++){const y=pa.getY(i),px=Math.round(pa.getX(i)*10)/10,pz=Math.round(pa.getZ(i)*10)/10;if(y<h/2-0.01){const f=1+(hsh(px,pz)-0.5)*0.4;pa.setX(i,pa.getX(i)*f);pa.setZ(i,pa.getZ(i)*f);pa.setY(i,y+(hsh(pz,px)-0.5)*h*0.08)}const t=(pa.getY(i)+h/2)/h,cc=(snow&&t>0.66?c2:(t<0.3?c3:c1)).clone().convertSRGBToLinear();cs.push(cc.r,cc.g,cc.b)}
 g.setAttribute('color',new THREE.Float32BufferAttribute(cs,3));g.computeVertexNormals();return msh(g,mat(0xffffff,{vc:true,flat:true,r:.95}),p,x,h/2-1,z)}
function hill3(p,x,z,r,h,col){const m=msh(new THREE.SphereGeometry(1,28,14),mat(col,{r:.95}),p,x,0,z);m.scale.set(r,h,r);return m}
function ship3(p,x,z,s=1,ry=0){const g=grp(p,x,0.3,z,ry);bx(g,30*s,4*s,8*s,0x4b3324,0,0,0);bx(g,8*s,3*s,7*s,0x6b4a34,-10*s,4*s,0);[-8,2,11].forEach((o,i)=>{cyl(g,0.3*s,0.35*s,(26-i*3)*s,0x3a2a1a,o*s,4*s,0,6);[0,1].forEach(j=>{const sl=msh(new THREE.PlaneGeometry(8*s,6*s),mat(0xf3eee2,{ds:true}),g,o*s,(12+j*7-i*1.5)*s,0);sl.rotation.y=Math.PI/2})});return g}
function armil3(p,x,y,z,r){const g=grp(p,x,y,z),bm=mat(0x8a6a2a,{m:.6,r:.4});cyl(g,r*0.15,r*0.3,r*0.6,bm,0,0,0,8);[[0,0],[Math.PI/2,0],[Math.PI/2,Math.PI/2],[1.1,0.4]].forEach(([a,b])=>{const t2=msh(new THREE.TorusGeometry(r,r*0.06,6,32),bm,g,0,r*1.6,0);t2.rotation.set(a,b,0)});return g}
function stalls3(p,x,z,n,seed){sd=seed;const A=[],Cn=[];for(let i=0;i<n;i++){const sx=x+(i%5-2)*12+(sr()-0.5)*3,sz=z+Math.floor(i/5)*12-6;Cn.push([sx,1,sz,0,7,2,4]);A.push([sx,5,sz,0,9,0.4,6])}inst(p,new THREE.BoxGeometry(1,1,1),mat(0x8a6a3a),Cn);inst(p,new THREE.BoxGeometry(1,1,1),mat(0xffffff),A,[0xc0392b,0x2e6e68,0xd9a83a,0x3f68b5,0x8e44ad]);inst(p,new THREE.BoxGeometry(1,1,1),mat(0x4b3526),A.flatMap(a=>[[a[0]-4,2.5,a[2]-2.6,0,0.4,5,0.4],[a[0]+4,2.5,a[2]+2.6,0,0.4,5,0.4]]))}
function crowd3(p,x,z,n,sp,seed){sd=seed;const L=[],Hd=[];for(let i=0;i<n;i++){const px=x+(sr()-0.5)*sp,pz=z+(sr()-0.5)*sp*0.6;L.push([px,0.9,pz,sr()*3,0.9,1.8,0.6]);Hd.push([px,2.1,pz,0,0.35,0.35,0.35])}inst(p,new THREE.BoxGeometry(1,1,1),mat(0xffffff),L,[0x3a4a6a,0x7a3a2a,0x2e5a4a,0x6a5a3a,0x5a3a6a,0xb0a080]);inst(p,new THREE.SphereGeometry(1,8,6),mat(0xe5c7a2),Hd)}
function animals3(p,x,z,n,sp,seed,cols,sz=1){sd=seed;inst(p,new THREE.BoxGeometry(1,1,1),mat(0xffffff),[...Array(n)].map(()=>[x+(sr()-0.5)*sp,1.6*sz,z+(sr()-0.5)*sp*0.6,sr()*6,4*sz,2.2*sz,1.3*sz]),cols)}
function tents3(p,list){inst(p,new THREE.ConeGeometry(1,1,8),mat(0xf0ebdf),list.map(q=>[q[0],(q[2]||5)*0.6,q[1],0,q[2]||5,(q[2]||5)*1.2,q[2]||5]))}
function ghost3(p,x,z,w,h,d,pj,mk){const g=grp(p,x,0,z);g.userData.mk=mk;const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({color:0x3b2a1a,wireframe:true,transparent:true,opacity:.45}));m.position.y=h/2;g.add(m);bx(g,w,0.3,d,0xb7a988,0,0,0);
 if(pj){[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([u,v])=>cyl(g,0.3,0.3,h*0.8,0x8a6a3a,u*w/2.2,0,v*d/2.2,5));bx(g,w*0.9,0.4,d*0.9,0x8a6a3a,0,h*0.4,0);bx(g,w*0.5,h*0.3,d*0.5,0xa8231b,0,0,0)}return g}
const torii3=(p,x,z,s=1)=>{const g=grp(p,x,0,z);[-1,1].forEach(u=>cyl(g,0.7*s,0.8*s,12*s,0xd0402a,u*5*s,0,0,10));bx(g,15*s,1*s,1.4*s,0x1e1e1e,0,12*s,0);bx(g,12*s,0.8*s,1*s,0xd0402a,0,9.5*s,0);return g};
function stupa3(p,x,z,r,col=0xf2efe6){const g=grp(p,x,0,z);bx(g,r*2.6,r*0.5,r*2.6,0xd6cdb6,0,0,0);bx(g,r*2.1,r*0.4,r*2.1,0xe2dacb,0,r*0.5,0);const d=msh(new THREE.SphereGeometry(r,24,12,0,Math.PI*2,0,Math.PI/2),mat(col,{r:.8}),g,0,r*0.9,0);bx(g,r*0.5,r*0.4,r*0.5,0xd6cdb6,0,r*1.9,0);cyl(g,0.15,r*0.22,r*1.3,0xd9a83a,0,r*2.3,0,10,{m:.5,r:.35});g.userData.top=r*3.6;return g}
function dome3(p,x,z,r,col){const g=grp(p,x,0,z);cyl(g,r,r,r*0.9,0xd8c49a,0,0,0,20);msh(new THREE.SphereGeometry(r,24,12,0,Math.PI*2,0,Math.PI/2),mat(col,{r:.5,m:.1}),g,0,r*0.9,0);g.userData.top=r*1.9;return g}
function flatBlock(p,x,z,w,h,d,col,trim){const g=grp(p,x,0,z);bx(g,w,h,d,col,0,0,0,{r:.95});if(trim)bx(g,w+0.6,1,d+0.6,trim,0,h,0);g.userData.top=h+1;return g}
function base3(o){const sc=new THREE.Scene(),cv=document.createElement('canvas');cv.width=4;cv.height=256;const gx=cv.getContext('2d'),gr=gx.createLinearGradient(0,0,0,256);gr.addColorStop(0,o.sky[0]);gr.addColorStop(1,o.sky[1]);gx.fillStyle=gr;gx.fillRect(0,0,4,256);const bt=new THREE.CanvasTexture(cv);bt.encoding=THREE.sRGBEncoding;sc.background=bt;
 sc.fog=new THREE.Fog(new THREE.Color(o.sky[1]).convertSRGBToLinear(),o.fogN||1000,o.fogF||2900);sc.environment=envFor(o.sky);sc.add(new THREE.HemisphereLight(0xdfeaff,0x6a5a40,0.22));
 const dl=new THREE.DirectionalLight(0xffe6c0,1.55);dl.position.set(-280,460,320);dl.castShadow=true;const S=o.shadow||520;Object.assign(dl.shadow.camera,{left:-S,right:S,top:S,bottom:-S,near:10,far:1800});dl.shadow.camera.updateProjectionMatrix();dl.shadow.mapSize.set(2048,2048);dl.shadow.bias=-0.0006;dl.shadow.normalBias=0.5;sc.add(dl);
 const gm=msh(new THREE.PlaneGeometry(6000,6000),new THREE.MeshStandardMaterial({color:new THREE.Color(o.ground||0xcbbd98).convertSRGBToLinear(),map:T3.ground,roughness:1}),sc,0,0,0,false);gm.rotation.x=-Math.PI/2;return sc}
const V3={el:null,sc:null,key:null,labs:[],marks:[],shown:new Set(),
 init(){if(this.el)return;initTex();const r=this.r=new THREE.WebGLRenderer({antialias:true});r.setPixelRatio(Math.min(2,window.devicePixelRatio||1));r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.outputEncoding=THREE.sRGBEncoding;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.0;
  const el=this.el=document.createElement('div');el.className='v3d';el.appendChild(r.domElement);this.lab=document.createElement('div');this.lab.className='v3lab';el.appendChild(this.lab);
  el.insertAdjacentHTML('beforeend','<div class="v3hint">左键/单指拖动平移 · 右键/双指旋转 · 滚轮缩放 · 方向键或右下按钮移动 · 单击建筑显示名称</div><button class="v3rs" type="button">复位视角</button><div class="v3pad"><button type="button" data-p="0,-1" aria-label="向上">▲</button><button type="button" data-p="-1,0" aria-label="向左">◀</button><button type="button" data-p="1,0" aria-label="向右">▶</button><button type="button" data-p="0,1" aria-label="向下">▼</button></div>');
  this.cam=new THREE.PerspectiveCamera(38,1.6,2,7000);const c=this.ctl=new THREE.OrbitControls(this.cam,r.domElement);Object.assign(c,{enableDamping:true,dampingFactor:0.08,maxPolarAngle:1.36,minDistance:30,maxDistance:1500,screenSpacePanning:false,panSpeed:1.2});c.mouseButtons={LEFT:THREE.MOUSE.PAN,MIDDLE:THREE.MOUSE.DOLLY,RIGHT:THREE.MOUSE.ROTATE};c.touches={ONE:THREE.TOUCH.PAN,TWO:THREE.TOUCH.DOLLY_ROTATE};
  new ResizeObserver(()=>this.size()).observe(el);
  r.domElement.addEventListener('pointerdown',e=>{this.dn=[e.clientX,e.clientY]});r.domElement.addEventListener('pointerup',e=>{if(!this.dn)return;const d=Math.hypot(e.clientX-this.dn[0],e.clientY-this.dn[1]);this.dn=null;if(d<6)this.pick(e)});
  el.querySelector('.v3rs').addEventListener('click',()=>this.home());el.querySelectorAll('.v3pad button').forEach(b=>b.addEventListener('click',()=>{const[a,d]=b.dataset.p.split(',').map(Number);this.pan(a,d)}));addEventListener('keydown',e=>{if(!el.isConnected||/INPUT|SELECT|TEXTAREA/.test((e.target||{}).tagName||''))return;const m={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(m){e.preventDefault();this.pan(...m)}});this.lab.addEventListener('click',e=>{const b=e.target.closest('.plq');if(b){e.stopPropagation();this.shown.delete(b.dataset.v)}});
  const loop=()=>{requestAnimationFrame(loop);if(!el.isConnected||!this.sc)return;const tt=performance.now()/1000;if(this.flyF)this.flyF();(this.sc.userData.anim||[]).forEach(f=>f(tt));if(T3.wn){T3.wn.offset.set(tt*0.012,tt*0.007)}this.ctl.update();this.r.render(this.sc,this.cam);this.place()};loop()},
 size(){if(!this.el)return;const w=this.el.clientWidth||800,h=Math.round(Math.min(680,Math.max(360,w*0.64)));this.el.style.height=h+'px';this.r.setSize(w,h,false);this.r.domElement.style.width=w+'px';this.r.domElement.style.height=h+'px';this.cam.aspect=w/h;this.cam.updateProjectionMatrix()},
 mount(slot,key,build){this.init();slot.appendChild(this.el);if(key!==this.key){this.dispose();ANIM=[];const res=build();res.sc.userData.anim=ANIM;this.sc=res.sc;this.key=key;this.shown=new Set();this.view=res.cam;this.marks=res.marks;this.lab.innerHTML=res.marks.map(m=>`<button type="button" class="plq${m.gh?' gh':''}${m.bd?' bd':''}" data-k="${m.k}" data-v="${m.id}">${m.n}${m.sfx||''}</button>`).join('');this.labs=[...this.lab.children];this.home()}this.size();this.sel()},
 sel(){const cur=s.ui.view==='palace'?s.ui.place:s.ui.mark;this.labs.forEach(b=>b.classList.toggle('on',b.dataset.v===cur))},
 fly(id){const m=this.marks.find(q=>q.id===id);if(!m)return;const t0=this.ctl.target.clone(),p0=this.cam.position.clone(),t1=new THREE.Vector3(m.pos[0],0,m.pos[2]),d=m.bd?1:1.5,p1=t1.clone().add(new THREE.Vector3(0,110*d,150*d)),st=performance.now();this.flyF=()=>{const f=Math.min(1,(performance.now()-st)/800),e=f<.5?2*f*f:1-Math.pow(-2*f+2,2)/2;this.ctl.target.lerpVectors(t0,t1,e);this.cam.position.lerpVectors(p0,p1,e);if(f>=1)this.flyF=null}},
 pan(a,d){this.flyF=null;const st=this.cam.position.distanceTo(this.ctl.target)*0.18,f=new THREE.Vector3();this.cam.getWorldDirection(f);f.y=0;f.normalize();const rt=new THREE.Vector3(-f.z,0,f.x),mv=rt.multiplyScalar(a*st).add(f.multiplyScalar(-d*st));this.cam.position.add(mv);this.ctl.target.add(mv)},
 home(){this.flyF=null;const v=this.view;this.cam.position.set(...v.p);this.ctl.target.set(...v.t);this.ctl.update()},
 place(){const w=this.el.clientWidth,h=this.el.clientHeight,v=new THREE.Vector3();this.marks.forEach((m,i)=>{const b=this.labs[i];if(!b)return;v.set(...m.pos).project(this.cam);if(!this.shown.has(m.id)||v.z>1||Math.abs(v.x)>1.05||Math.abs(v.y)>1.05){b.style.display='none';return}b.style.display='';b.style.transform=`translate(${((v.x+1)/2*w).toFixed(1)}px,${((1-v.y)/2*h).toFixed(1)}px) translate(-50%,-100%)`})},
 pick(e){const rc=this.r.domElement.getBoundingClientRect(),m=new THREE.Vector2((e.clientX-rc.left)/rc.width*2-1,-(e.clientY-rc.top)/rc.height*2+1),ray=new THREE.Raycaster();ray.setFromCamera(m,this.cam);
  for(const h of ray.intersectObjects(this.sc.children,true)){let o=h.object;while(o&&!o.userData.mk)o=o.parent;if(o){const mk=o.userData.mk,b=this.labs.find(b=>b.dataset.v===mk||b.dataset.v.endsWith('_'+mk));if(b){const id=b.dataset.v;if(this.shown.has(id))this.shown.delete(id);else{this.shown.add(id);const t=document.createElement('button');t.dataset.k=b.dataset.k;t.dataset.v=id;t.hidden=true;document.body.appendChild(t);t.click();t.remove()}}return}}},
 dispose(){if(!this.sc)return;this.sc.traverse(o=>{if(o.geometry&&o.geometry!==PRISM)o.geometry.dispose()});this.sc=null;this.key=null}};

