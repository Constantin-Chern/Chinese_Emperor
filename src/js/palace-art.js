/* ---------- 紫禁城 ---------- */
const PSPOT={taihe:[450,348],yangxin:[285,300],yushu:[615,300],houg:[450,172],yuhua:[548,150],taiyi:[615,444],taimiao:[790,560],yanwu:[106,458],neiwu:[285,444],tiantan:[790,384],yuanming:[108,148],wenyuan:[615,534],guanxing:[790,176],chuxiu:[264,200]};
function palaceArt(){
 const B=built,PJ=id=>s.proj.find(q=>q.pal&&q.id===id);
 const gst=(x,y,w,h,id,el)=>{const p=PJ(id),sh=el?`<ellipse cx="${x}" cy="${y-h/2}" rx="${w/2}" ry="${h/2}"`:`<rect x="${x-w/2}" y="${y-h}" width="${w}" height="${h}" rx="6"`;return sh+` fill="#000" fill-opacity=".05" stroke="#7a6a4a" stroke-width="2" stroke-dasharray="7 5"/>`+(p?`<path d="M${x-w/3} ${y}V${y-h*0.8}M${x} ${y}V${y-h*0.9}M${x+w/3} ${y}V${y-h*0.8}M${x-w/3} ${y-h*0.4}H${x+w/3}M${x-w/3} ${y-h*0.7}H${x+w/3}" stroke="#8a6a3a" stroke-width="2"/><text x="${x}" y="${y-8}" text-anchor="middle" font-size="13" fill="#5a4630">营建中·${pct(p)}%</text>`:'')};
 let g=`<svg viewBox="0 0 900 720" class="art" role="img" aria-label="紫禁宫城全图">${DEFS}<rect width="900" height="720" fill="#d6cba9"/>`;
 g+=`<path d="M352 84Q450 4 548 84Z" fill="#6f8f55"/>`+pine(395,78,0.8)+pine(505,78,0.8)+hall(450,42,30);
 g+=B('yuanming')?`<rect x="20" y="150" width="176" height="190" rx="16" fill="#a9bb8c"/>`+lake(108,252,68,42)+`<ellipse cx="96" cy="254" rx="20" ry="9" fill="#8fa86e"/>`+hall(96,256,26,{c:'g'})+hall(62,200,36,{c:'g',t:1})+hall(160,206,30,{c:'g'})+willow(40,320,1)+willow(178,320,1)+`<path d="M140 292Q155 282 170 292" stroke="#efe9dc" stroke-width="5" fill="none"/>`+boat(120,284,0.7,'p'):gst(108,340,176,190,'yuanming');
 g+=B('guanxing')?`<path d="M735 262L750 222H830L845 262Z" fill="#b5ad98" stroke="#7a705e"/>`+armil(790,222,1.1):gst(790,262,110,80,'guanxing');
 g+=B('tiantan')?`<ellipse cx="790" cy="452" rx="92" ry="34" fill="#cfd5b5" stroke="#a8231b" stroke-width="3"/>`+round(790,456,62):gst(790,470,170,110,'tiantan',1);
 g+=`<rect x="712" y="560" width="158" height="104" fill="#e2d8bf" stroke="#a8231b" stroke-width="4"/>`+pine(728,600,0.8)+pine(855,600,0.8)+hall(790,646,110,{t:1,d:1})+pine(728,662,0.8)+pine(855,662,0.8);
 g+=`<rect x="22" y="462" width="168" height="186" rx="6" fill="#cbb07c" stroke="#8a6a3a" stroke-width="2"/>`+[52,106,160].map(x=>`<circle cx="${x}" cy="510" r="12" fill="#f2ead8" stroke="#b8241b" stroke-width="4"/><circle cx="${x}" cy="510" r="4" fill="#b8241b"/>`).join('')+`<path d="M40 560H172" stroke="#8a6a3a" stroke-dasharray="4 4"/>`+hall(106,640,62,{c:'s'})+flag(36,600)+flag(176,600,'#d9a83a');
 g+=`<rect x="212" y="88" width="476" height="580" fill="none" stroke="#7fa9b6" stroke-width="14"/><rect x="226" y="102" width="448" height="552" fill="#e8dec4"/><rect x="441" y="104" width="18" height="550" fill="#f4f0e6"/>`;
 g+=`<rect x="335" y="398" width="230" height="182" fill="#efe8d8" stroke="#a8231b" stroke-width="3"/><rect x="226" y="314" width="448" height="6" fill="#a8231b"/><rect x="436" y="312" width="28" height="10" fill="#f4f0e6"/>`;
 g+=`<rect x="226" y="102" width="448" height="552" fill="none" stroke="#a8231b" stroke-width="10"/><rect x="226" y="102" width="448" height="552" fill="none" stroke="#e0b13a" stroke-width="2.5"/>`;
 g+=river('M300 612Q450 652 600 612',8)+[0,1,2,3,4].map(i=>`<rect x="${416+i*15}" y="624" width="8" height="12" rx="2" fill="#f4f0e6" stroke="#b9b2a3"/>`).join('');
 const six=(x0,skip)=>{let h='';for(let r=0;r<3;r++)for(let c=0;c<2;c++){const x=x0+c*46,y=148+r*54;if(skip&&r===1&&c===0)continue;h+=`<rect x="${x}" y="${y}" width="40" height="46" fill="#e2d8bf" stroke="#a8231b" stroke-width="2"/>`+hall(x+20,y+40,30)}return h};
 g+=six(244,true)+six(612,false);
 g+=B('chuxiu')?`<rect x="244" y="202" width="40" height="46" fill="#efe3c4" stroke="#d9a83a" stroke-width="3"/>`+hall(264,244,38,{t:1}):gst(264,248,40,46,'chuxiu');
 g+=gate(450,108,64,{wc:'#a8231b',c:'y'})+garden(368,114,164,64,3)+hall(450,172,30,{c:'g'});
 g+=hall(450,226,98,{t:1})+hall(450,290,124,{t:1,d:1})+hall(450,322,64);
 g+=hall(285,352,92,{t:1})+hall(615,352,92,{t:1})+hall(450,378,118,{t:1,d:1})+hall(450,402,52);
 g+=hall(285,492,84,{t:1})+hall(615,492,84,{t:1})+hall(450,512,190,{t:3,d:1});
 g+=hall(285,592,78)+(B('wenyuan')?hall(615,592,80,{d:1,c:'k'}):gst(615,592,80,60,'wenyuan'))+hall(450,598,96,{t:1,d:1});
 g+=`<rect x="330" y="652" width="40" height="52" fill="#a8231b"/><rect x="530" y="652" width="40" height="52" fill="#a8231b"/>`+hall(350,652,44,{d:1})+hall(550,652,44,{d:1})+gate(450,704,150,{wc:'#a8231b',c:'y'});
 g+=[[226,102],[674,102],[226,654],[674,654]].map(([x,y])=>hall(x,y+14,44,{d:1})).join('');
 for(const[id,[x,y]]of Object.entries(PSPOT)){const p=PLACES[id];g+=spot(id,x,y,p.n,s.ui.place===id,'place',p.b&&!B(id))}
 return g+'</svg>'}

