/* ---------- 渲染 ---------- */
const TABS=[['map','舆图'],['econ','产业'],['law','法典'],['corp','公司'],['sci','科学院'],['tour','巡视'],['court','六部'],['palace','宫苑'],['harem','后宫'],['officials','群臣'],['heirs','皇嗣'],['chron','史册']];
const TI={law:'<path d="M12 3v18M5 7h14M7 7l-4 7h8zM17 7l-4 7h8zM8 21h8"/>',corp:'<path d="M4 21V8l6-4v17M10 21V10l10 3v8M3 21h18M13 15h2M17 15h2M13 18h2M17 18h2"/>',sci:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3"/><path d="M7.5 15h9"/>',map:'<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>',econ:'<circle cx="12" cy="12" r="8"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M12 2v2M12 20v2"/>',tour:'<path d="M12 2v3M7 9q5-4 10 0M5 9h14M8 9v4h8V9M6 15q6-3 12 0M9 15v6h6v-6"/>',court:'<path d="M5 13q7-9 14 0zM1 11.5h5M18 11.5h5M7 13h10v4H7zM9 21h6"/>',palace:'<path d="M2 11q10-7 20 0M4 11h16M6 11v9h12v-9M10 20v-5h4v5"/>',harem:'<circle cx="12" cy="12" r="2.6"/><circle cx="12" cy="6.5" r="3"/><circle cx="17.2" cy="10.4" r="3"/><circle cx="15.2" cy="16.6" r="3"/><circle cx="8.8" cy="16.6" r="3"/><circle cx="6.8" cy="10.4" r="3"/>',officials:'<circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><path d="M2 20q6-9 12 0M10 20q6-9 12 0"/>',heirs:'<circle cx="12" cy="7.5" r="3.4"/><path d="M5 21q7-11 14 0M9 4.5l-2-2M15 4.5l2-2"/>',chron:'<path d="M5 3h10l4 4v14H5zM15 3v4h4M8 11h8M8 15h6"/>'};
function render(){if(!s)return;regGen();if(s.emp)s.emp.health=Math.min(s.emp.health,hpCap(s.emp.age));renderTop();$('tabs').innerHTML=TABS.map(([k,n])=>`<button class="rb" data-k="tab" data-v="${k}" aria-current="${s.ui.view===k}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${TI[k]}</svg><span>${n}</span></button>`).join('');
 const v=s.ui.view;$('mainv').innerHTML=({map:mapView,court:courtView,palace:palaceView,tour:tourView,econ:econView,sci:sciView,corp:corpView,law:lawView,harem:haremView,officials:offView,heirs:heirView,chron:chronView})[v]();
 if(v==='sci')document.querySelectorAll('.tscroll[data-sx]').forEach(e=>e.scrollLeft=+e.dataset.sx);
 $('sidev').innerHTML=sideView(v);
 if(HAS3&&(v==='palace'||v==='tour')){const sl=$('slot3d');if(sl){try{if(v==='palace')V3.mount(sl,'palace|'+Object.keys(PX).map(id=>pl(id)+(pcond(id)<40?'r':'')).join()+'|'+s.proj.filter(p=>p.pal).map(p=>p.id+p.lv+'-'+pct(p)).join(),buildPalace);else{const id=s.ui.scene||CAPID();V3.mount(sl,'city|'+id+'|'+C(id).o+'|'+(id==='jingshi'&&built('tiantan'))+'|'+JSON.stringify(C(id).b||{})+'|'+Object.keys((s.tech||{}).done||{}).join()+'|'+s.proj.filter(p=>p.city===id).map(p=>p.k+p.lv+'-'+Math.floor(pct(p)/25)).join(),()=>buildCity(id))}}catch(err){console.error(err);sl.innerHTML='<p class="empty">三维场景加载失败。</p>'}}}
 if(v==='map')mapPan();renderModal();save()}
const RI={tr:'<circle cx="12" cy="12" r="9.5" fill="#e0b13a" stroke="#6a4a10"/><circle cx="12" cy="12" r="7" fill="none" stroke="#f6dc8a"/><rect x="9.3" y="9.3" width="5.4" height="5.4" fill="#5a3e0c"/>',grain:'<path d="M6 9q6-5 12 0l2 11q-8 3-16 0z" fill="#c9a66b" stroke="#6a4a24"/><path d="M8 7l4-4 4 4" fill="none" stroke="#6a4a24" stroke-width="1.6"/><path d="M9 14h6" stroke="#6a4a24"/>',mood:'<circle cx="8" cy="8" r="3.4" fill="#8fc07a"/><circle cx="16" cy="8" r="3.4" fill="#6fa05a"/><path d="M2 21q6-10 12 0z" fill="#8fc07a"/><path d="M10 21q6-10 12 0z" fill="#6fa05a"/>',court:'<rect x="4" y="4" width="16" height="16" rx="2" fill="#b8503f" stroke="#5a1f16"/><path d="M8 9h8M8 12h8M8 15h5" stroke="#f6dcb8" stroke-width="1.6"/>',pres:'<path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z" fill="#e8c56a" stroke="#6a4a10"/>',arm:'<path d="M5 19L18 6l1-3-3 1L3 17z" fill="#b9c2c8" stroke="#3a4448"/><path d="M4 14l6 6M2 22l3-3" stroke="#8a5a2a" stroke-width="2"/>',troops:'<path d="M5 3v18" stroke="#5a3a22" stroke-width="2"/><path d="M6 4h12l-3 4 3 4H6z" fill="#b8241b"/>',hp:'<path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-3 4.5 4.5 0 0 1 8 3c0 6-8 11-8 11z" fill="#d0503a" stroke="#5a1a10"/>',cp:'<path d="M3 21l9-9" stroke="#8a5a2a" stroke-width="2.4"/><path d="M9 6l6-3 6 6-3 6z" fill="#9aa4aa" stroke="#3a4448"/>'};
function renderTop(){
 $('era').innerHTML=`<b>${esc(s.dyn)}</b> · ${dateStr()} · 今上${cn(s.emp.age)}岁`;
 const B=budget(),m=natMood(),lowc=han().slice().sort((a,b)=>a.mood-b.mood).slice(0,3),gd=B.gr-B.use-B.rot;
 const tip=t=>` data-tip="${esc(t)}"`;
 const rs=[['tr','国库',Math.round(s.tr)+'万',s.tr<30,B.net,`<b>国库</b> ${fx(s.tr)}万两<br>岁入 +${fx(B.inc)}（田赋${fx(B.base)} · 产业${fx(B.bt)}）<br>岁出 −${fx(B.exp)}（军饷${fx(B.E.army)} · 俸禄${fx(B.E.court)} · 宫用${fx(B.E.palace)}）`],
  ['grain','粮储',Math.round(s.grain)+'万',s.grain<60,gd,`<b>粮储</b> ${fx(s.grain)}万石<br>月产 ${fx(B.gr)} · 耗用 ${fx(B.use)} · 霉变 ${fx(B.rot)}`],
  ['mood','民心',Math.round(m),m<35,null,`<b>民心</b> 各城按人口加权<br>最低：${lowc.map(c=>`${c.n} ${Math.round(c.mood)}`).join('、')}`],
  ['court','朝纲',Math.round(s.court),s.court<30,null,'<b>朝纲</b> 归零则权臣篡位'],['pres','威望',Math.round(s.pres),s.pres<25,null,'<b>威望</b> 影响民心、议和与外邦态度'],
  ['arm','军备',Math.round(s.arm),s.arm<30,null,'<b>军备</b> 影响攻守战力'],['troops','兵马',fT(troops()),false,null,'<b>兵马</b> 各城驻军合计'],
  ['cp','营造',s.proj.length+'项',false,null,`<b>营造</b> 在建工程 ${s.proj.length} 项，各城并行<br>各城营造力合计 ${cpts()} · 拨款 ${Math.round(BF('build')*100)}%`],['hp','龙体',Math.round(s.emp.health),s.emp.health<30,null,'<b>龙体</b> 耗尽则驾崩传位']];
 $('res').innerHTML=rs.map(([ic,k,v,l,d,t])=>`<span class="r${l?' low':''}"${tip(t)}><svg viewBox="0 0 24 24" aria-hidden="true">${RI[ic]}</svg><span>${k}</span><b>${v}</b>${d!=null?`<em class="${d>=0?'pos':'neg'}">${d>=0?'+':''}${fx(d)}</em>`:''}</span>`).join('');
 const max=s.emp.health<25?6:8;$('ap').innerHTML=Array.from({length:max},(_,i)=>`<span class="pip${i<s.ap?' on':''}"></span>`).join('')+`<span style="font-size:14px;color:#f3ebd5;margin-left:4px">${s.ap}/${max}</span>`}

function mapView(){
 const stc=o=>o==='han'?HAN_C:s.states[o]?.c||'#777';
 let g=`<svg viewBox="${(s.ui.vb||VB0).join(' ')}" id="mapsvg" role="img" aria-label="天下舆图"><defs><linearGradient id="sea" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9fc1c9"/><stop offset="1" stop-color="#6f9aa6"/></linearGradient><radialGradient id="land" cx=".5" cy=".45" r=".7"><stop offset="0" stop-color="#f1e4c4"/><stop offset="1" stop-color="#d9c494"/></radialGradient></defs>
 <rect x="-2400" y="-1200" width="4200" height="3600" fill="url(#sea)"/><path d="M-130 -120H1110V60L1000 90L975 130L985 215L960 295L915 305L885 245L850 212L830 215L760 245L745 330L765 400L830 470L812 560L700 600L625 665L540 720L500 790L540 860L520 940H-130Z" fill="url(#land)" stroke="#8a7550" stroke-width="2"/><path d="M890 395L965 360L1060 405L1100 480L1050 535L960 552L900 525L885 455Z" fill="url(#land)" stroke="#8a7550" stroke-width="2"/><path d="M-130 -120V-300H1110V-120Z" fill="url(#land)"/>
 <path d="M-1420 -330L-130 -330L-130 940L-650 940L-700 430L-880 370L-1100 335L-1300 345L-1450 405L-1645 385L-1655 160L-1505 128L-1425 60Z" fill="url(#land)" stroke="#8a7550" stroke-width="2"/>
 <path d="M-1500 -250C-1440 -240 -1420 -170 -1440 -110C-1450 -40 -1490 -20 -1530 -40C-1560 -90 -1550 -200 -1500 -250Z" fill="url(#land)" stroke="#8a7550" stroke-width="2"/>
 <ellipse cx="-790" cy="245" rx="95" ry="45" fill="url(#sea)" stroke="#8a7550" stroke-width="1.5"/><ellipse cx="-560" cy="200" rx="40" ry="90" fill="url(#sea)" stroke="#8a7550" stroke-width="1.5"/>
 <text x="-1180" y="-230" font-size="34" fill="#6a5434" opacity=".55" letter-spacing="10">欧罗巴</text><text x="-470" y="300" font-size="28" fill="#6a5434" opacity=".4" letter-spacing="8">西域</text><text x="-1720" y="120" font-size="18" fill="#3f6b78" writing-mode="tb">大西洋</text><text x="-1180" y="430" font-size="16" fill="#3f6b78">地中海</text>
 <path d="M-1300 345C-1000 520 -400 760 300 1000" fill="none" stroke="#3f6b78" stroke-width="2" stroke-dasharray="7 6" opacity=".7"/><path d="M-640 -60C-300 -110 100 -150 470 -170" fill="none" stroke="#7a6a4a" stroke-width="2" stroke-dasharray="4 6" opacity=".6"/><path d="M-130 -120H1110" stroke="#f1e4c4" stroke-width="4"/>
 <path d="M860 598L896 588L910 650L890 708L862 688Z M930 738L976 732L992 800L966 872L934 852L924 790Z M440 1036L660 1026L672 1074L452 1086Z M606 694a14 10 0 1 0 28 0a14 10 0 1 0 -28 0Z" fill="url(#land)" stroke="#8a7550" stroke-width="2"/>
 <path d="M-130 938H522L480 1000L410 996L346 1004L338 1050L300 1060L244 1042L196 990L-130 1000Z" fill="url(#land)" stroke="#8a7550" stroke-width="2"/><path d="M-128 939H520" stroke="#e8d8b0" stroke-width="4"/>
 <text x="720" y="960" font-size="18" fill="#3f6b78">南洋</text><text x="1000" y="640" font-size="15" fill="#3f6b78" font-style="italic">西洋航路</text><path d="M1150 560C1060 640 1000 700 990 740" fill="none" stroke="#3f6b78" stroke-width="2" stroke-dasharray="6 5"/>
 <path d="M300,108L420,100L520,118L640,108L760,112L845,132" fill="none" stroke="#7a5a3a" stroke-width="3" stroke-dasharray="7 5"/>
 <path d="M300,300C380,240 430,320 500,305S630,330 745,290" fill="none" stroke="#5e8fa0" stroke-width="4"/><path d="M190,480C300,440 400,490 470,468S620,450 790,495" fill="none" stroke="#5e8fa0" stroke-width="5"/>
 <text x="560" y="300" font-size="15" fill="#4f7d8c" font-style="italic">黄河</text><text x="560" y="485" font-size="15" fill="#4f7d8c" font-style="italic">大江</text><text x="840" y="360" font-size="18" fill="#3f6b78">东海</text>`;
 g+=ADJ.map(([a,b])=>{const A1=C(a),B1=C(b);return `<line x1="${A1.x}" y1="${A1.y}" x2="${B1.x}" y2="${B1.y}" stroke="#7a5a3a" stroke-opacity=".35" stroke-width="1.5" stroke-dasharray="3 4"/>`}).join('');
 g+=s.cities.map(c=>`<circle cx="${c.x}" cy="${c.y}" r="62" fill="${stc(c.o)}" opacity=".16" pointer-events="none"/>`).join('');
 g+=Object.entries(s.states).filter(([,v])=>!(v.reb&&v.dead)).map(([id,v])=>{let p=LAB[id];if(!p){const c=s.cities.find(q=>q.o===id);if(!c)return '';p=[c.x,c.y-30]}return `<text x="${p[0]}" y="${p[1]}" text-anchor="middle" font-size="${v.reb?17:21}" fill="${v.c}" class="brush" style="paint-order:stroke;stroke:#f3e6c6;stroke-width:3px">${v.n}${v.dead?'（已亡）':v.rel==='war'?'·交战':''}</text>`}).join('');
 g+=s.cities.map(c=>{const r=9+Math.min(7,Math.sqrt(Math.max(0,c.pop))*0.6),sel=s.ui.city===c.id,mk=[c.dis?['灾','#d9822b']:null,c.rev?['乱','#b3241c']:null,c.o!=='han'&&s.states[c.o].rel==='war'?['战','#333']:null].filter(Boolean);
  return `<g class="city" data-k="city" data-v="${c.id}" tabindex="0" role="button" aria-label="${c.n}">${sel?`<circle cx="${c.x}" cy="${c.y}" r="${r+7}" fill="none" stroke="#e8bd4f" stroke-width="4"/>`:''}<circle class="dot" cx="${c.x}" cy="${c.y}" r="${r}" fill="${stc(c.o)}" stroke="#fff4dc" stroke-width="2.5"/>${c.cap?`<circle cx="${c.x}" cy="${c.y}" r="${r-5}" fill="none" stroke="#e8bd4f" stroke-width="2"/>`:''}<text x="${c.x}" y="${c.y+r+19}" text-anchor="middle">${c.n}</text>${mk.map((m,i)=>`<text class="mark" x="${c.x+r+4+i*16}" y="${c.y-r+4}" style="fill:${m[1]}">${m[0]}</text>`).join('')}</g>`}).join('');
 return `<div class="paper mapbox"><h2 class="t brush">天下舆图</h2><p class="sub">点选城池查看概况、下旨办事；交战时可自相邻己方城池发兵攻城。拖动平移，滚轮或按钮缩放。</p><div class="mzc"><button class="sb" data-k="mz" data-v="in" aria-label="放大">＋</button><button class="sb" data-k="mz" data-v="out" aria-label="缩小">－</button><button class="sb" data-k="mz" data-v="0">全图</button></div>${g}</svg>
 <div class="legend"><span><i style="background:${HAN_C}"></i>${esc(s.dyn)}（${han().length}城）</span>${Object.values(s.states).filter(v=>!(v.reb&&v.dead)).map(v=>`<span><i style="background:${v.c}"></i>${v.n} · ${v.dead?'已亡':v.rel==='war'?'交战中':'邦交'+Math.round(v.att)}</span>`).join('')}<span>灾＝灾情　乱＝民变　战＝交战</span></div></div>`}

function cityPanel(){
 const c=C(s.ui.city);if(!c)return '';const mine=c.o==='han',st=s.states[c.o];
 const seen=mine||s.intel[c.o]>0;
 const stat=[c.dis?`${c.dis.t}（${c.dis.m}月）`:'',c.rev?'民变':'',c.ex?`免税${c.ex}月`:''].filter(Boolean).join('、')||'安定';
  let h=`<div class="paper"><h3 class="t brush">${c.n}${c.cap?' · 京师':''}</h3><p class="sub">${c.d}</p>
 <dl class="kv"><dt>归属</dt><dd>${mine?esc(s.dyn):`${st.n}（${st.rel==='war'?'交战':'邦交'+Math.round(st.att)}）`}</dd>${mine&&radC(c)?`<dt>贸易港辐射</dt><dd>${Math.round(radC(c)*100)}%<small class="meta">（GDP+${Math.round(radC(c)*12)}%）</small></dd>`:''}<dt>人口</dt><dd>${fx(c.pop)}万${mine?`<small class="meta">（承载上限${fx(popCap(c))}万）</small>`:''}</dd><dt>驻军</dt><dd>${seen?fT(c.garr):'未详（需刺探）'}</dd><dt>城防</dt><dd>${Math.round(c.wall)}</dd>
 ${mine?`${(G=>`<dt>生产总值</dt><dd>${fG(G.t)}两/年<small class="meta">（农${Math.round(G.a/G.t*100)}% · 工${Math.round(G.i/G.t*100)}% · 商服${Math.round(G.s/G.t*100)}%）</small></dd><dt>人均产值</dt><dd>${fx(G.pc)}两 ${wTag(G.pc)}</dd>`)(cityGDP(c))}<dt>年产粮</dt><dd>约${Math.round(cityGrain(c)*12)}万石</dd><dt>月赋税</dt><dd>约${fx(baseTax(c)+cityBT(c))}万两（产业${fx(cityBT(c))}）</dd><dt>物产</dt><dd>${(CRES[c.id]||[]).map(r=>RESN[r]).join('、')||'无'}${c.river?'、临江河':''}</dd><dt>状况</dt><dd>${stat}</dd>`:''}</dl>
 ${mine?bar('民心',c.mood)+bar('繁荣',c.pros)+cityBuildings(c,true):st&&st.eu?`<div class="bsec"><div class="bhd"><span>殖民地建设</span><span class="meta">繁荣${Math.round(c.pros)}</span></div><div class="bchips">${BORD.filter(k=>bl(c,k)).map(k=>`<span class="bch" style="--bc:${BCAT[BT[k].cat]}" title="${BT[k].n}">${BT[k].ic}<sub>${bl(c,k)}</sub></span>`).join('')}</div><p class="meta">可于巡视页「西洋列强据点」远观其城。</p></div>`:''}`;
 const list=mine?CACTS:EACTS;
 h+=list.map((a,i)=>{if(a.show&&!a.show(c))return '';const why=cAvail(a,c),cost=typeof a.cost==='function'?a.cost(c):a.cost;
  const opts=a.pick?CPICK[a.pick](c):null;
  return `<div class="act"><div class="row"><span class="an">${a.n}</span><span><span class="tag">${a.ap}行动</span>${cost?`<span class="tag gold">${cost}万两</span>`:''}</span></div><p>${a.d(c)}</p>
  <div class="row">${opts&&opts.length?`<select id="cp-${i}" aria-label="${a.n}">${opts.map(o=>`<option value="${o.v}">${o.t}</option>`).join('')}</select>`:''}<button class="do" data-k="${mine?'cact':'eact'}" data-v="${i}" ${why?'disabled':''}>下旨</button></div>${why?`<span class="why">${why}</span>`:''}</div>`}).join('');
 return h+'</div>'}

function courtView(){
 return `<div class="paper"><h2 class="t brush">外朝六部</h2><p class="sub">点选衙门，于右侧下旨。部堂主官才干越高，办事越有成效；主官空缺则事倍功半。</p><div class="grid">${Object.entries(PLACES).filter(([,p])=>p.g==='court').map(([id,p])=>{const m=minOf(p.post),m2=p.post2&&minOf(p.post2);
  return `<button class="card dept${s.ui.place===id?' sel':''}" data-k="place" data-v="${id}">${m?mAv(m):av('x','m',{robe:'#999'})}<div><div class="dn brush">${p.n}</div><div class="meta">${PT(p.post)}：${m?m.name:'空缺'}${m2?`<br>大将军：${m2.name}`:''}</div>${m?bar('才干',m.abil,40):''}</div></button>`}).join('')}</div></div>`}

function palaceView(){if(EXILE())return `<div class="paper"><h2 class="t brush">紫禁宫苑</h2><p class="sub">北京已陷敌手，紫禁城沦于敌国，宫苑巡视无从开启。太和殿、养心殿、御书房、御花园、太医院、太庙诸处职事俱废，宫殿加成全部失效。</p><p>朝廷流亡，暂以<b>${CAP().n}</b>为都。收复北京后可还都，然宫室久经兵燹，需重加修缮。</p><div class="row" style="display:flex;gap:8px;flex-wrap:wrap"><button class="sb" data-k="tab" data-v="harem">随驾妃嫔</button><button class="sb" data-k="tab" data-v="heirs">皇嗣</button><button class="sb" data-k="tourcity" data-v="${CAPID()}">巡视新都</button></div></div>`;return `<div class="paper"><h2 class="t brush">紫禁宫苑</h2><p class="sub">紫禁城三维全景：点选殿宇或牌匾前往。虚框处尚未营建；扩建的配殿、角楼与失修的残垣都会在全景中显现。</p>${HAS3?'<div id="slot3d" class="slot3d"></div>':palaceArt()}</div>${palTable()}`}

function empCard(){const e=s.emp,h=heirKid();
 return `<div class="paper"><div class="emp">${av(e.name+s.gen,'e',{age:e.age})}<div><div class="nm" style="font-size:20px">${esc(s.dyn)}皇帝 ${e.name}</div><div class="meta">第${cn(s.gen)}代 · ${esc(s.era)}${cn(s.year)}年 · ${e.age}岁 · 储君：${h?h.name:'未立'}</div></div></div>${bar('龙体',e.health,30)+`<div class="meta" style="font-size:12px">龙体上限 ${Math.round(hpCap(e.age))}${e.age>=60?' · 年迈不可逆衰退':''}</div>`}${bar('学识',e.learn,0)}${bar('武艺',e.mart,0)}</div>`}

function placePanel(id){
 const p=PLACES[id];if(!p)return '';const isB=p.b,has=!isB||built(id),pj=s.proj.find(q=>q.pal&&q.id===id);
 let h=`<div class="paper"><h3 class="t brush">${p.n}</h3><p class="sub">${p.d}</p>`;
 if(EXILE()&&p.g==='palace')return h+`<p class="why">紫禁城已陷敌手，${p.n}诸般职事无从开展。朝廷暂驻${CAP().n}。</p></div>`;
 for(const post of [p.post,p.post2].filter(Boolean)){const m=minOf(post);h+=m?`<div class="who">${mAv(m)}<div><div class="nm">${PT(post)} ${m.name}</div><div class="meta">才干${m.abil} · 忠诚${m.known?Math.round(m.loyal):'未详'} · ${m.known?m.trait:'品性未详'}</div></div></div>`:`<div class="who"><div><div class="nm">${PT(post)}空缺</div><div class="meta">部务事倍功半，请至「群臣」任命。</div></div></div>`}
 if(PX[id]){const L=pl(id),c=pcond(id),w=pWhy(id);h+=`<div class="pinfo"><span class="lvd">${'◆'.repeat(L)}${'◇'.repeat(PMAX-L)}</span> ${L?`${L}级 · 品相${Math.round(c)}${c<40?'（残破）':''} · ${PX[id].e(L)}`:'尚未营建'}${pj?`<div class="meta">${pj.lv>1?'扩建':'营建'}中，已成${pct(pj)}%，${moT(pj)}竣工。</div>`:L<PMAX?`<div class="row"><button class="do" data-k="pexp" data-v="${id}">${L?`扩建至${L+1}级`:'下旨兴建'} · ${pCost(id,L+1)}万两</button><small class="meta">${L?'扩建后':'建成后'}：${PX[id].e(L+1)}</small></div>${w?`<span class="why">${w}</span>`:''}`:''}</div>`}
 if(!has)return h+'</div>';
 h+=(ACTS[id]||[]).map((a,i)=>{const key=id+i,opts=a.pick?PICKS[a.pick]():null,why=avail(a,key,opts),cost=costOf(a),d=typeof a.d==='function'?a.d():a.d;
  return `<div class="act"><div class="row"><span class="an">${a.n}</span><span><span class="tag">${a.ap?a.ap+'行动':'不耗行动'}</span>${cost?`<span class="tag gold">${cost}万两</span>`:''}${a.cd?`<span class="tag">间隔${a.cd}月</span>`:''}</span></div><p>${d}</p>
  <div class="row">${opts&&opts.length?`<select id="p-${key}" aria-label="${a.n}">${opts.map(o=>`<option value="${o.v}">${o.t}</option>`).join('')}</select>`:''}<button class="do" data-k="act" data-v="${id}|${i}" ${why?'disabled':''}>${a.ap?'下旨':'前往'}</button></div>${why?`<span class="why">${why}</span>`:''}</div>`}).join('');
 return h+'</div>'}

function haremView(){
 const fs=s.consorts;
 return `<div class="paper"><h2 class="t brush">后宫</h2><p class="sub">妃嫔${fs.length}/${hcap()}人。临幸可得子嗣；名门晋封可固朝纲，武将之家晋封可增军备，名门失宠则朝纲受损。</p>
 <div class="row" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px"><button class="sb" data-k="place" data-v="neiwu">内务府采选秀女</button><button class="sb" data-k="place" data-v="houg">后宫宴饮</button></div>
 ${fs.length?`<div class="grid">${fs.map(f=>`<div class="card">${av(f.id,'f',{rank:RANKS.indexOf(f.rank)})}<div><div class="nm">${f.name}</div><span class="tag ${f.rank==='皇后'?'red':RANKS.indexOf(f.rank)>=3?'gold':''}">${f.rank}</span><span class="tag">${f.fam}${f.origin?'·'+f.origin:''}</span>
 <div class="meta">${f.age}岁 · 容貌${f.beauty} · 子女${f.kids}${f.preg?` · <b style="color:var(--seal)">有孕${f.preg}月</b>`:''}${f.cold?' · 冷宫':''}</div>${bar('宠爱',f.favor,20)}</div>
 <div class="acts">${Object.entries(CON).filter(([k])=>k!=='recall'||f.cold).filter(([k])=>!(k==='queen'&&(f.rank==='皇后'||s.consorts.some(o=>o.rank==='皇后')))).map(([k,a])=>{const o=a.ok&&a.ok(f);return `<button class="sb" data-k="con" data-v="${f.id}|${k}" ${o||s.ap<a.ap?'disabled':''} title="${o||''}">${a.n}${a.cost?`（${a.cost}万两）`:''}</button>`}).join('')}</div></div>`).join('')}</div>`:'<p class="empty">后宫空虚，请至内务府采选秀女。</p>'}</div>`}

function offView(){
 const posts=Object.keys(POSTS);
 const MD=MODERN();return `<div class="paper"><h2 class="t brush">${MD?'国务院 · 专业官僚':'群臣'}</h2><p class="sub">${MD?'科举已废，官员由各地大学推举的专科人才中遴选。所学专业与职位相符者，部务成效+12%。':''}才干决定部务成效；忠诚过低且才干高者易结党。品性与忠诚需召见、京察或锦衣卫监察方能知晓。</p>
 <div class="grid">${posts.map(p=>{const m=minOf(p);if(!m)return `<div class="card">${av('v'+p,'m',{robe:'#999'})}<div><div class="nm">${PT(p)}</div><div class="meta">空缺 · 请自下方候补中任命</div></div></div>`;
  return `<div class="card">${mAv(m)}<div><div class="nm">${m.name}</div><span class="tag red">${PT(p)}</span><div class="meta">${m.age}岁 · ${m.known?`${m.trait}：${TRD[m.trait]}`:'品性未详'}</div>${m.school?`<div class="meta">${m.school} · ${m.major}${m.ideal===p?' <span class="tag" style="background:#3a5a3a;color:#dff0c8">学以致用</span>':''}</div>`:MD?'<div class="meta">旧科举出身</div>':''}${bar('才干',m.abil,40)}${m.known?bar('忠诚',m.loyal,35):'<div class="meta">忠诚：未详</div>'}</div>
  <div class="acts">${Object.entries(MINA).map(([k,a])=>{const o=a.ok&&a.ok(m);if(k==='seize'&&o)return '';return `<button class="sb" data-k="min" data-v="${m.id}|${k}" ${o||s.ap<a.ap?'disabled':''}>${a.n}${a.cost?`（${a.cost}万两）`:''}</button>`}).join('')}</div></div>`}).join('')}</div>
 <h3 class="t brush" style="margin-top:22px">${MD?'大学推举人才':'候补官员'}</h3><p class="sub">${MD?'各地大学每月推举毕业生，专业与职位相符者成效更佳。':'礼部开科取士可得新人。'}任命耗一次行动，原任官员去职。</p>
 ${s.pool.length?`<div class="grid">${s.pool.map(m=>`<div class="card">${mAv(m)}<div><div class="nm">${m.name}</div><div class="meta">${m.age}岁 · 品性未详</div>${m.school?`<div class="meta">${m.school} · ${m.major} · 宜任${PT(m.ideal)}</div>`:''}${bar('才干',m.abil,40)}</div><div class="acts"><select id="ap-${m.id}" style="min-height:40px;flex:1 1 150px;border:1px solid var(--line);border-radius:6px;background:var(--paper);color:var(--ink)">${posts.map(p=>`<option value="${p}"${m.ideal===p?' selected':''}>${PT(p)}${minOf(p)?'':'（空缺）'}${m.ideal===p?' ★对口':''}</option>`).sort((a,b)=>b.includes('空缺')-a.includes('空缺')).join('')}</select><button class="sb" data-k="appoint" data-v="${m.id}" ${s.ap<1?'disabled':''}>任命</button></div></div>`).join('')}</div>`:'<p class="empty">暂无候补，可于礼部开科取士。</p>'}</div>`}

function heirView(){
 const ks=s.kids.filter(k=>k.alive);
 return `<div class="paper"><h2 class="t brush">皇嗣</h2><p class="sub">成年皇子野心勃勃者，若储位旁落，恐生不臣之心。于太庙册立太子；驾崩或禅位时，太子（或皇长子）继承大统，游戏以新君继续。才学高者继位后学识更高。</p>
 ${ks.length?`<div class="grid">${ks.map(k=>`<div class="card">${av(k.id,'c',{male:k.male})}<div><div class="nm">${k.name}</div><span class="tag ${s.heir===k.id||k.reb?'red':''}">${k.reb?'叛':k.jailed?'圈禁':s.heir===k.id?'皇太子':k.male?'皇子':'公主'}</span><span class="tag">${(k.amb??50)>70?'野心勃勃':(k.amb??50)>40?'沉稳':'恭顺'}</span><div class="meta">${kAge(k)}岁 · 生母${k.mother}</div>${bar('才学',k.talent,0)}</div>
 <div class="acts"><button class="sb" data-k="teach" data-v="${k.id}" ${s.ap<1||kAge(k)>=20||k.reb?'disabled':''}>亲自教导</button>${k.male&&s.heir!==k.id&&!k.reb&&!k.jailed?`<button class="sb" data-k="crown" data-v="${k.id}" ${s.ap<1?'disabled':''}>立为太子</button>`:''}</div></div>`).join('')}</div>`:'<p class="empty">尚无子嗣。多临幸后宫，以延国祚。</p>'}</div>`}

function chronView(){
 return `<div class="paper"><h2 class="t brush">史册</h2><p class="sub">${esc(s.dyn)}立国${cn(s.dy)}年，历${cn(s.gen)}帝。</p>
 <div class="scroll"><table class="chron"><thead><tr><th>谥号</th><th>名讳</th><th>年号</th><th>在位</th><th>结局</th></tr></thead><tbody>${s.chron.map(c=>`<tr><td>${c.shi}</td><td>${c.name}</td><td>${esc(c.era)}</td><td>${c.years}年</td><td>${c.end}</td></tr>`).join('')}<tr><td>今上</td><td>${s.emp.name}</td><td>${esc(s.era)}</td><td>${s.year}年</td><td>在位</td></tr></tbody></table></div>
 <h3 class="t brush" style="margin-top:20px">起居注</h3><ul class="log">${s.log.slice(0,80).map(l=>`<li>${l}</li>`).join('')||'<li>尚无记录。</li>'}</ul></div>`}

function sideView(v){
 if(v==='sci')return sciSide();
 if(v==='corp')return corpSide();
 if(v==='law')return lawSide();
 if(v==='map')return cityPanel();
 if(v==='tour')return tourSide();
 if(v==='econ')return econSide();
 if(v==='court')return placePanel(PLACES[s.ui.place]?.g==='court'?s.ui.place:'neige');
 if(v==='palace')return empCard()+placePanel(PLACES[s.ui.place]?.g==='palace'?s.ui.place:'taihe');
 if(v==='harem')return placePanel('neiwu');
 if(v==='officials')return placePanel('libu');
 if(v==='heirs')return placePanel('taimiao')+placePanel('yushu');
 return empCard()}

function renderModal(){
 const m=$('modal');let h='';
 if(s.over)h=`<div class="seal brush" style="position:static;float:right;transform:rotate(-8deg)">终</div><h2 class="t brush">${s.over.t}</h2><p>${s.over.d}</p><p class="sub">${esc(s.dyn)}立国${s.dy}年，历${s.chron.length}帝而亡。</p><table class="chron"><thead><tr><th>谥号</th><th>名讳</th><th>年号</th><th>在位</th></tr></thead><tbody>${s.chron.map(c=>`<tr><td>${c.shi}</td><td>${c.name}</td><td>${esc(c.era)}</td><td>${c.years}年</td></tr>`).join('')}</tbody></table><div class="btns"><button class="do" data-k="new">另开新朝</button></div>`;
 else if(s.report){const r=s.report;let e=null;if(r.ev){try{e=EV[r.ev.id].m(r.ev.ctx)}catch(_){e=null}if(!e)r.ev=null}
  h=`<h2 class="t brush">${r.t||'月末奏报'}</h2><p class="sub">${dateStr()}</p><ul class="lines">${r.lines.map(l=>`<li>${l}</li>`).join('')}</ul>`;
  if(e)h+=`<div class="evbox"><p class="sub" style="margin:0">${e.f} 急奏</p><h3 class="t brush">${e.t}</h3><p>${e.d}</p>${r.evDone?`<p style="color:var(--seal)"><b>朱批：</b>${r.evDone}</p>`:e.c.map((c,i)=>`<button class="ch" data-k="evc" data-v="${i}">${c[0]}</button>`).join('')}</div>`;
  if(r.askEra)h+=`<label for="newEra" class="sub" style="display:block;margin:6px 0">新君改元，请定年号</label><input id="newEra" maxlength="4" value="${esc(s.newEra||'')}">`;
  h+=`<div class="btns"><button class="do" data-k="rep" ${e&&!r.evDone?'disabled':''}>${e&&!r.evDone?'请先朱批':'继续理政'}</button></div>`}
 else if(s.xiu)h=`<h2 class="t brush">采选秀女</h2><p class="sub">后宫${s.consorts.length}/${hcap()}人。点选纳入宫中，位分依家世而定。</p><div class="grid">${s.xiu.map((f,i)=>`<div class="card">${av(f.id,'f',{rank:RANKS.indexOf(f.rank)})}<div><div class="nm">${f.name}</div><div class="meta">${f.age}岁 · ${f.fam} · 容貌${f.beauty}</div><span class="tag">拟封${f.rank}</span></div><div class="acts"><button class="sb" data-k="xiu" data-v="${i}" ${s.consorts.length>=hcap()?'disabled':''}>留牌子</button></div></div>`).join('')}</div><div class="btns"><button class="do" data-k="xiuend">选毕</button></div>`;
 m.hidden=!h;m.innerHTML=h?`<div class="dlg paper" role="dialog" aria-modal="true">${h}</div>`:''}

function closeReport(){const r=s.report;if(r.askEra){const v=($('newEra')?.value||'').trim()||s.newEra||'新元';s.era=v.slice(0,4);log(`${s.emp.name}即位，改元${esc(s.era)}。`)}
 s.report=null;if(s.emp.health<=0&&!s.over){const L=[];succeed('驾崩',L);s.report={lines:L,ev:null,askEra:true}}checkOver()}

