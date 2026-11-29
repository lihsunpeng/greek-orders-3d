/* extras kit v1.4：會動的設計作品應用／色彩計劃／心智圖（共用引擎，資料在各專案 extras/project.js） */
(function(){
'use strict';
const C = window.XCFG, R = window.XREFS;
if (!C || !R) return;
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const base = C.base || 'extras/';
const TABS = [
  {id:'motion', zh:'會動應用', en:'Motion', full:'會動的設計作品應用', fullEn:'Motion Design Application', icon:'✦'},
  {id:'color',  zh:'色彩計劃', en:'Color Plan', full:'色彩計劃', fullEn:'Color Plan', icon:'●'},
  {id:'mind',   zh:'心智圖',   en:'Mind Map', full:'心智圖', fullEn:'Mind Map', icon:'✣'}
];
function srcList(src){ return (src||[]).map(s => `<a href="${esc(s.u)}" target="_blank" rel="noopener noreferrer">${esc(s.t)}</a>`).join('；'); }
function luminance(hex){ const v=hex.replace('#',''); const n=[0,2,4].map(i=>parseInt(v.substr(i,2),16)/255).map(c=>c<=.03928?c/12.92:Math.pow((c+.055)/1.055,2.4)); return .2126*n[0]+.7152*n[1]+.0722*n[2]; }
function contrast(a,b){ const x=luminance(a), y=luminance(b); return (Math.max(x,y)+.05)/(Math.min(x,y)+.05); }

/* ---------- dock ---------- */
const dock = document.createElement('div');
dock.id = 'xdock';
dock.setAttribute('role','toolbar');
dock.setAttribute('aria-label','設計應用 Design extras');
dock.innerHTML = `<button type="button" class="xtoggle" aria-expanded="false">✦ 設計<small>Design</small></button><div class="xitems">${TABS.map(t=>`<button type="button" data-x="${t.id}">${t.icon} ${t.zh}<small>${t.en}</small></button>`).join('')}</div>`;
document.body.appendChild(dock);
const tog = dock.querySelector('.xtoggle');
tog.addEventListener('click', () => { const o = dock.classList.toggle('open'); tog.setAttribute('aria-expanded', o); });
dock.querySelectorAll('[data-x]').forEach(b => b.addEventListener('click', () => { dock.classList.remove('open'); tog.setAttribute('aria-expanded', false); open(b.dataset.x); }));

/* ---------- overlay ---------- */
const ov = document.createElement('div');
ov.id = 'xov'; ov.hidden = true;
ov.setAttribute('role','dialog'); ov.setAttribute('aria-modal','true');
ov.innerHTML = `<div id="xovbar"><div id="xovt"></div><nav id="xovtabs" aria-label="切換 Switch">${TABS.map(t=>`<button type="button" data-x="${t.id}">${t.zh}<small>${t.en}</small></button>`).join('')}</nav><button type="button" id="xovclose" aria-label="關閉 Close">✕ 關閉</button></div><div id="xovbody"></div>`;
document.body.appendChild(ov);
const tryBar = document.createElement('div');
tryBar.id = 'xtry'; tryBar.hidden = true;
tryBar.innerHTML = `<span id="xtryt"></span><button type="button" id="xtryreset">還原 Reset</button>`;
document.body.appendChild(tryBar);
ov.querySelector('#xovclose').addEventListener('click', close);
ov.querySelectorAll('#xovtabs [data-x]').forEach(b => b.addEventListener('click', () => open(b.dataset.x)));
document.addEventListener('keydown', e => { if (ov.hidden) return; e.stopPropagation(); if (e.key === 'Escape') { if (!lb.hidden) lbClose(); else close(); } }, true);
/* ---------- lightbox（心智圖縮圖放大） ---------- */
const lb = document.createElement('div');
lb.id = 'xlb'; lb.hidden = true; lb.setAttribute('role','dialog'); lb.setAttribute('aria-modal','true'); lb.setAttribute('aria-label','照片放大 Enlarged photo');
lb.innerHTML = `<figure><img id="xlbimg" alt=""><figcaption id="xlbcap"></figcaption></figure><button type="button" id="xlbclose" aria-label="關閉放大 Close">✕ 關閉</button>`;
document.body.appendChild(lb);
let lbFocus = null;
function lbOpen(src, cap){ lbFocus = document.activeElement; const im = lb.querySelector('#xlbimg'); im.src = src; im.alt = cap || ''; lb.querySelector('#xlbcap').textContent = cap || ''; lb.hidden = false; lb.querySelector('#xlbclose').focus({preventScroll:true}); }
function lbClose(){ lb.hidden = true; lb.querySelector('#xlbimg').removeAttribute('src'); if (lbFocus && lbFocus.focus) lbFocus.focus({preventScroll:true}); }
lb.addEventListener('click', e => { if (e.target === lb || e.target.closest('#xlbclose')) lbClose(); });
let lastFocus = null, current = null;
function open(id){
  const t = TABS.find(x => x.id === id) || TABS[0];
  if (ov.hidden) lastFocus = document.activeElement;
  current = t.id;
  ov.hidden = false; document.body.classList.add('xov-open');
  ov.setAttribute('aria-label', t.full + ' ' + t.fullEn);
  ov.querySelector('#xovt').innerHTML = `${esc(C.projectZh)}｜${esc(t.full)}<small>${esc(C.projectEn)} · ${esc(t.fullEn)}</small>`;
  ov.querySelectorAll('#xovtabs [data-x]').forEach(b => { const on = b.dataset.x === t.id; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  const body = ov.querySelector('#xovbody');
  if (window.__xguide) { try { window.__xguide.destroy(); } catch (e) {} }
  body.innerHTML = `<div class="xwrap">${t.id==='motion'?motionHtml():t.id==='color'?colorHtml():mindHtml()}</div>`;
  body.scrollTop = 0;
  if (t.id==='motion') motionBind(body); else if (t.id==='color') colorBind(body); else mindBind(body);
  if (history.replaceState) history.replaceState(null, '', location.pathname + location.search + '#x-' + t.id);
  ov.querySelector('#xovclose').focus({preventScroll:true});
}
function close(){
  if (!lb.hidden) lbClose();
  if (window.__xguide) { try { window.__xguide.destroy(); } catch (e) {} }
  ov.hidden = true; document.body.classList.remove('xov-open'); current = null;
  ov.querySelector('#xovbody').innerHTML = '';
  if (history.replaceState) history.replaceState(null, '', location.pathname + location.search);
  if (lastFocus && lastFocus.focus) lastFocus.focus({preventScroll:true});
}
window.XEXTRAS = { open, close, lbOpen, lbClose };

/* ---------- motion ---------- */
const FOOT = '<svg viewBox="0 0 20 34" aria-hidden="true"><ellipse cx="10" cy="20" rx="7" ry="11" fill="#F894BB"/><circle cx="4.5" cy="5.5" r="2.4" fill="#ED6578"/><circle cx="9" cy="3.2" r="2.6" fill="#ED6578"/><circle cx="13.8" cy="4.4" r="2.3" fill="#ED6578"/><circle cx="17" cy="8" r="1.9" fill="#ED6578"/></svg>';
function motionStage(m){
  const W = m.W, H = m.H, pc = (v, d) => (v / d * 100).toFixed(2) + '%';
  const layers = m.layers.map(l => `<div class="mlayer ${l.kind==='bob'?'bob':'sway'}" style="left:${pc(l.x,W)};top:${pc(l.y,H)};width:${pc(l.w,W)};height:${pc(l.h,H)};--a:${l.a||4}deg;--d:${l.d||3.6}s;--dl:${l.dl||0}s;--b:${l.b||3}px;--dx:${l.dx||0}px;transform-origin:${l.pivotX||50}% ${l.pivotY==null?(l.kind==='bob'?85:0):l.pivotY}%"><img src="${base}${esc(l.file)}" alt="" decoding="async"></div>`).join('');
  const glows = (m.glows||[]).map(g => `<i class="mglow" style="left:${pc(g.x,W)};top:${pc(g.y,H)};--d:${g.d||2.4}s;--dl:${g.dl||0}s"></i>`).join('');
  const steps = (m.steps||[]).map(s => `<i class="mstep" style="left:${pc(s.x,W)};top:${pc(s.y,H)};--s:${s.s||1};--r:${s.r||0}deg;--dl:${s.dl||0}s">${FOOT}</i>`).join('');
  let petals = '';
  for (let i = 0; i < (m.petals||0); i++) petals += `<i class="mpetal" style="left:${(8 + (i * 37) % 86)}%;--d:${6 + (i % 4)}s;--dl:${(i * 1.3).toFixed(1)}s;--dx:${(i % 2 ? 1 : -1) * (20 + i * 4)}px;${i%3===2?'background:var(--x4)':''}"></i>`;
  const g = 61.8;
  const grid = `<svg class="mgrid" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="#EA3C3C" stroke-width=".35"><line x1="0" y1="${g}" x2="100" y2="${g}"/><line x1="${g}" y1="0" x2="${g}" y2="${g}"/><line x1="${g}" y1="${g*0.382}" x2="100" y2="${g*0.382}"/><line x1="${g + (100-g)*0.618}" y1="${g*0.382}" x2="${g + (100-g)*0.618}" y2="${g}"/><line x1="0" y1="${g + (100-g)*0.618}" x2="100" y2="${g + (100-g)*0.618}"/></g></svg>`;
  return `<div class="mstage" id="mstage" role="img" aria-label="${esc(m.alt||'')}"><div class="mimg"><img class="mbg" src="${base}${esc(m.bg)}" alt="" decoding="async">${glows}${layers}${steps}${petals}</div><div class="mband"><p class="mt">${esc(m.titleZh)}</p><p class="ms">${esc(m.sub)}</p><button type="button" class="mcta" id="mcta">${esc(m.cta)} ›</button></div>${grid}</div>`;
}
function guideHtml(){
  const g = C.guide; if (!g) return '';
  return `<section class="xsec"><h2>${esc(g.title||'會動的設計作品應用：立勛導覽小人')}<small>${esc(g.titleEn||'Motion Design Application · Li-Hsun the 3D guide')}</small></h2>
  <p>${esc(g.intro||'')}</p>
  <div id="gguide" class="gguide"><p class="xen" style="text-align:center">3D 導覽載入中… Loading the 3D guide…</p></div>
  <p class="xen" style="text-align:center">${esc(g.introEn||'')}</p></section>
  <div class="xcols"><section class="xsec"><h2>小人怎麼設計<small>How the guide is designed</small></h2><ol>${(g.how||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ol></section>
  <section class="xsec"><h2>服裝與地標帽子<small>Outfits &amp; landmark hats</small></h2><ul class="ghats">${(g.works||[]).map((w,i)=>`<li><b>${i+1}. ${esc(w.zh)}</b>：${esc((g.outfits[w.region]||{}).zh||'')}${w.hatZh?'＋'+esc(w.hatZh):''}</li>`).join('')}</ul></section></div>`;
}
function motionHtml(){
  const m = C.motion;
  return `${guideHtml()}<section class="xsec"><h2>${C.guide?'次要版本：':''}會動的設計作品應用${C.guide?'（Threads 式局部動態）':''}<small>Motion Design Application · ${esc(m.subtitleEn||'')}</small></h2>
  <p>${esc(m.intro)}</p>
  ${motionStage(m)}
  <div class="xbtnrow" style="justify-content:center"><button type="button" class="xbtn alt" id="mpause" aria-pressed="false">⏸ 暫停 Pause</button><button type="button" class="xbtn alt" id="mgrid" aria-pressed="false">黃金比例格線 Golden grid</button></div>
  <p class="xen" style="text-align:center">${esc(m.introEn||'')}</p></section>
  <div class="xcols">
  <section class="xsec"><h2>參考範例怎麼做<small>How the Threads reference works</small></h2>
  <p>參考：<a href="${esc(R.threads.url)}" target="_blank" rel="noopener noreferrer">${esc(R.threads.zh)}</a>。我們把影片逐格比對（動態熱度圖），看懂它的做法：</p>
  <ol>${(m.howRef||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ol></section>
  <section class="xsec"><h2>套用到本專案<small>Applied to this project</small></h2><ol>${(m.howOurs||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ol>
  <h3>還可以用在 More uses</h3><ul>${(m.uses||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></section>
  </div>
  <section class="xsec"><h2>SOP 規則<small>Rules for every project</small></h2><ul>${(C.sopMotion||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></section>`;
}
function guideBind(root){
  const el = root.querySelector('#gguide'); if (!el || !C.guide) return;
  import(new URL(base + 'guide.js?v=' + (C.guide.v || 1), location.href).href).then(m => m.mount(el, C.guide)).catch(err => { el.innerHTML = '<p class="xnote">3D 導覽無法載入（瀏覽器不支援 WebGL）。The 3D guide could not load.</p>'; console.warn(err); });
}
function motionBind(root){
  guideBind(root);
  const st = root.querySelector('#mstage');
  const p = root.querySelector('#mpause'), g = root.querySelector('#mgrid');
  p.addEventListener('click', () => { const on = st.classList.toggle('paused'); p.setAttribute('aria-pressed', on); p.textContent = on ? '▶ 播放 Play' : '⏸ 暫停 Pause'; });
  g.addEventListener('click', () => { const on = st.classList.toggle('showgrid'); g.setAttribute('aria-pressed', on); });
  root.querySelector('#mcta').addEventListener('click', () => { close(); if (typeof C.motion.ctaAction === 'function') C.motion.ctaAction(); });
}

/* ---------- color ---------- */
function sw(list){ return `<div class="sw">${list.map(c=>`<div class="c"><i style="background:${esc(c.hex)}"></i><span><b>${esc(c.zh||'')}</b> ${esc(c.en||'')}<br>${esc(c.hex)}${c.role?` · ${esc(c.role)}`:''}</span></div>`).join('')}</div>`; }
function mock(p){ const L = C.color.mockLabels || ['地球 Globe','導覽 Tour','下一站 ▶']; return `<div class="mock" style="background:${esc(p.bg||'#fff6f3')}"><div><span class="mt1" style="border-color:${esc(p.p1)};color:${esc(p.p2)}">${esc(C.projectZh)}</span><div class="mb" style="margin-top:6px"><i style="background:${esc(p.p2)}">${esc(L[0])}</i><i style="background:${esc(p.p4)}">${esc(L[1])}</i><i style="background:${esc(p.p3)}">${esc(L[2])}</i></div></div><div class="pin" style="background:${esc(p.p3)}"></div></div>`; }
function colorHtml(){
  const P = C.color;
  const ink = P.ink || '#6b2a3a', bg = P.bg || '#fff6f3';
  const ord = P.main ? [...R.color.filter(r=>r.id===P.main), ...R.color.filter(r=>r.id!==P.main)] : R.color;
  const cards = ord.map((r, i) => { const a = (P.apply||{})[r.id] || {}; const pal = a.palette || {}; const isMain = P.main === r.id; return `<article class="ccard${isMain?' cmain':''}"><h3>${i+1}. ${esc(r.zh)}${isMain?' <span class="cbadge">★ 本專案主架構 Main</span>':''}</h3><div class="meta">${esc(r.en)}｜${esc(r.where)}｜${esc(r.when)}｜${esc(r.who)}</div>
    <div class="strip">${r.palette.map(h=>`<i style="background:${h}" title="${h}"></i>`).join('')}</div>
    <p style="font-size:13px;margin:4px 0">${esc(r.why)}</p><p style="font-size:13px;margin:4px 0"><b>學到：</b>${esc(r.lesson)}</p>
    <p style="font-size:13px;margin:6px 0 2px;color:var(--x2)"><b>套用到本專案：</b>${esc(a.how||'')}</p>
    ${pal.p1?mock(pal):''}
    ${pal.p1?`<div class="xbtnrow"><button type="button" class="xbtn" data-try="${esc(r.id)}">試套用到畫面 Try on page</button></div>`:''}
    <div class="xsrc">來源 Source：${srcList(r.src)}</div></article>`; }).join('');
  return `<section class="xsec"><h2>本專案色彩計劃<small>Color Plan · ${esc(C.projectEn)}</small></h2>
  <p>${esc(P.intro)}</p>
  ${P.mainNote?`<div class="xmain"><b>本專案色彩主架構：</b>${esc(P.mainNote)}</div>`:''}
  <h3>主色票（定版）Core palette</h3>${sw(P.core)}
  <div class="ratio" aria-label="配色比例 60-30-10">${P.ratio.map(r=>`<div style="flex:${r.pct};background:${esc(r.hex)}">${esc(r.label)} ${r.pct}%</div>`).join('')}</div>
  <p class="xen">${esc(P.ratioNote||'')}</p>
  ${(P.accents||[]).length?`<h3>${esc(P.accentTitle||'地方色 Local accents')}</h3><p style="font-size:13px">${esc(P.accentNote||'')}</p>${P.accents.map(a=>`<p style="margin:8px 0 0;font-weight:800;font-size:13.5px">${esc(a.zh)} <span class="xen">${esc(a.en)}</span></p>${sw(a.colors)}`).join('')}`:''}
  <div class="xnote">文字對比 Contrast：深色字 ${esc(ink)} 在底色 ${esc(bg)} 上為 <b>${contrast(ink,bg).toFixed(1)} : 1</b>（WCAG AA 一般文字需 ≥ 4.5）；白字在 ${esc(P.core[1]?P.core[1].hex:'')} 按鈕上為 ${P.core[1]?contrast('#ffffff',P.core[1].hex).toFixed(1):''} : 1，所以白字只用在粗體大按鈕。</div>
  </section>
  <section class="xsec"><h2>五個成功的國外色彩計劃，分別套用<small>Five overseas color plans, each applied to this project</small></h2>
  <p style="font-size:13px">色條是依公開照片取樣的示意色（非官方色號）。${esc(C.color.tryNote||'按「試套用到畫面」會暫時換掉本頁介面的四個主色（3D 場景不變），隨時可以還原。')}</p>
  <div class="ccards">${cards}</div></section>
  <section class="xsec"><h2>SOP 規則<small>Rules for every project</small></h2><ul>${(C.sopColor||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></section>`;
}
const ROOTVARS = ['--p1','--p2','--p3','--p4'];
function applyTry(id){
  const a = (C.color.apply||{})[id]; const r = R.color.find(x=>x.id===id);
  if (!a || !a.palette) return;
  const s = document.documentElement.style;
  ROOTVARS.forEach((v,i) => s.setProperty(v, a.palette['p'+(i+1)]));
  if (typeof C.color.onTry === 'function') { try { C.color.onTry(a.palette, id); } catch (e) {} }
  tryBar.querySelector('#xtryt').textContent = '試套用中：' + (r ? r.zh : id);
  tryBar.hidden = false;
}
tryBar.querySelector('#xtryreset').addEventListener('click', () => { const s = document.documentElement.style; ROOTVARS.forEach(v => s.removeProperty(v)); if (typeof C.color.onReset === 'function') { try { C.color.onReset(); } catch (e) {} } tryBar.hidden = true; });
function colorBind(root){ root.querySelectorAll('[data-try]').forEach(b => b.addEventListener('click', () => { applyTry(b.dataset.try); close(); })); }

/* ---------- mind map ---------- */
const kt = k => typeof k === 'string' ? k : (k && k.t) || '';
const hasImgs = M => M.branches.some(b => b.img || b.kids.some(k => k && k.img));
let thumbN = 0;
function thumb(x, y, r, o, color, label){
  const id = 'xmc' + (thumbN++), full = o.full || o.img, cap = o.cap || label;
  return `<g class="mmimg" tabindex="0" role="button" aria-label="放大照片：${esc(cap)}" data-full="${esc(full)}" data-cap="${esc(cap)}"><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><circle class="mmring" cx="${x}" cy="${y}" r="${r + 3.5}" fill="#fff" stroke="${color}" stroke-width="3"/><image href="${esc(o.img)}" x="${x - r}" y="${y - r}" width="${r * 2}" height="${r * 2}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/><circle class="mmhit" cx="${x}" cy="${y}" r="${r + 4}" fill="transparent"/></g>`;
}
function mindSvg(M){
  const IM = hasImgs(M);
  const VW = IM ? 1500 : 1200, VH = IM ? 900 : 840, cx = VW / 2, cy = VH / 2, RAD = IM ? 320 : 300;
  thumbN = 0;
  const n = M.branches.length;
  const right = Math.ceil(n/2), left = n - right;
  const pos = [];
  const spread = (k, i) => k === 1 ? 0 : (-62 + 124 * i / (k - 1));
  for (let i = 0; i < right; i++) pos.push({ side: 1, ang: spread(right, i) });
  for (let i = 0; i < left; i++) pos.push({ side: -1, ang: spread(left, i) });
  let paths = '', texts = '', kidsPos = [];
  M.branches.forEach((b, i) => {
    const p = pos[i], th = p.ang * Math.PI / 180;
    const mx = cx + p.side * RAD * Math.cos(th), my = cy + RAD * Math.sin(th);
    const c1x = cx + p.side * 120, c1y = cy + (my - cy) * 0.15;
    paths += `<path d="M${cx},${cy} Q${c1x},${c1y} ${mx},${my}" stroke="${b.color}" stroke-width="13" fill="none" stroke-linecap="round"/>`;
    const lw = Math.max(110, (b.zh.length * 19) + 24);
    const lx = p.side > 0 ? mx : mx - lw;
    if (b.img) texts += thumb(lx + lw / 2, my - 58, 30, b, b.color, b.zh);
    texts += `<g><rect x="${lx}" y="${my - 22}" width="${lw}" height="44" rx="22" fill="#fff" stroke="${b.color}" stroke-width="4"/><text x="${lx + lw/2}" y="${my - 1}" text-anchor="middle" font-size="18" font-weight="800" fill="${b.text||'#5b2333'}">${esc(b.zh)}</text><text x="${lx + lw/2}" y="${my + 15}" text-anchor="middle" font-size="10.5" fill="#a0586c">${esc(b.en)}</text></g>`;
    const k = b.kids.length, gap = IM ? 60 : 36;
    const sx = p.side > 0 ? lx + lw : lx;
    kidsPos[i] = [];
    b.kids.forEach((kid0, j) => {
      const kid = kt(kid0), ko = typeof kid0 === 'object' && kid0 && kid0.img ? kid0 : null;
      const ky = my + (j - (k - 1) / 2) * gap;
      const kx0 = sx + p.side * 18, kx1 = kx0 + p.side * 40;
      const off = ko ? 58 : 0;
      const tw = Math.min(250, kid.length * 15.5 + 8) + off;
      const kx2 = kx1 + p.side * tw;
      paths += `<path d="M${sx},${my} C${sx + p.side * 18},${my} ${kx0},${ky} ${kx1},${ky} L${kx2},${ky}" stroke="${b.color}" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".9"/>`;
      if (ko) texts += thumb(kx1 + p.side * 28, ky, 24, ko, b.color, kid);
      texts += `<text x="${p.side > 0 ? kx1 + 4 + off : kx1 - 4 - off}" y="${ky - 6}" text-anchor="${p.side > 0 ? 'start' : 'end'}" font-size="15" fill="#5b2333">${esc(kid)}</text>`;
      kidsPos[i][j] = { x: (kx1 + p.side * off + kx2) / 2, y: ky };
    });
  });
  let links = '';
  (M.links||[]).forEach(L => { const a = (kidsPos[L[0]]||[])[L[1]], b = (kidsPos[L[2]]||[])[L[3]]; if (!a || !b) return; const mx = (a.x + b.x) / 2, my = Math.min(a.y, b.y) - 70; links += `<path d="M${a.x},${a.y} Q${mx},${my} ${b.x},${b.y}" stroke="#a0586c" stroke-width="1.6" stroke-dasharray="5 5" fill="none" opacity=".7"/><text x="${mx}" y="${(a.y + b.y) / 4 + my / 2 - 6}" text-anchor="middle" font-size="12" fill="#a0586c" font-style="italic" paint-order="stroke" stroke="#fffdfd" stroke-width="4">${esc(L[4]||'')}</text>`; });
  const cw = Math.max(220, M.center.length * 26 + 40);
  const center = `<g><ellipse cx="${cx}" cy="${cy}" rx="${cw/2}" ry="58" fill="url(#xcg)" stroke="#fff" stroke-width="5"/><text x="${cx}" y="${cy - 2}" text-anchor="middle" font-size="25" font-weight="900" fill="#fff">${esc(M.center)}</text><text x="${cx}" y="${cy + 24}" text-anchor="middle" font-size="13" fill="#fff">${esc(M.centerEn||'')}</text></g>`;
  return `<svg viewBox="0 0 ${VW} ${VH}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(M.center)} 心智圖 Mind map" font-family="inherit"><defs><linearGradient id="xcg" x1="0" x2="1"><stop offset="0" stop-color="#F894BB"/><stop offset="1" stop-color="#ED6578"/></linearGradient></defs>${links}${paths}${texts}${center}</svg>`;
}
function mindHtml(){
  const M = C.mind;
  const refs = R.mind.map((r,i) => `<article class="ccard"><h3>${i+1}. ${esc(r.zh)}</h3><div class="meta">${esc(r.en)}｜${esc(r.where)}｜${esc(r.when)}</div><p style="font-size:13px;margin:4px 0">${esc(r.why)}</p><p style="font-size:13px;margin:4px 0"><b>學到：</b>${esc(r.lesson)}</p><p style="font-size:13px;margin:4px 0;color:var(--x2)"><b>本專案怎麼用：</b>${esc((M.refUse||{})[r.id]||'')}</p><div class="xsrc">來源 Source：${srcList(r.src)}</div></article>`).join('');
  return `<section class="xsec"><h2>本專案心智圖<small>Mind Map · ${esc(C.projectEn)}</small></h2><p>${esc(M.intro)}</p>
  <div class="mmtools"><button type="button" data-z="-1" aria-label="縮小 Zoom out">－</button><button type="button" data-z="0">適合 Fit</button><button type="button" data-z="1" aria-label="放大 Zoom in">＋</button></div>
  <div class="mmwrap" id="mmwrap">${mindSvg(M)}</div>
  ${hasImgs(M)?'<p class="xen">每個節點都配上本專案的照片或畫面截圖，點圓形縮圖可放大（再點 ✕ 或空白處關閉）。Tap a thumbnail to enlarge.</p>':''}
  <p class="xen">虛線＝跨枝關係（借用 Lombardi 網絡圖）。手機可左右拖曳、用 ＋／－ 放大縮小。Dashed lines link related ideas across branches.</p>
  <h3>文字版 Outline</h3><div class="mmout">${M.branches.map(b=>`<details style="--c:${b.color}"><summary>${esc(b.zh)} <span class="xen">${esc(b.en)}</span></summary>${esc(b.kids.map(kt).join('、'))}${b.kids.some(x=>x&&x.img)?`<div class="mmthumbs">${b.kids.filter(x=>x&&x.img).map(x=>`<button type="button" class="mmimg" data-full="${esc(x.full||x.img)}" data-cap="${esc(x.cap||x.t)}" aria-label="放大照片：${esc(x.cap||x.t)}"><img src="${esc(x.img)}" alt="" loading="lazy"><span>${esc(x.t)}</span></button>`).join('')}</div>`:''}</details>`).join('')}</div></section>
  <section class="xsec"><h2>全世界五個出色的心智圖範例<small>Five outstanding mind maps from around the world</small></h2><div class="ccards">${refs}</div></section>
  <section class="xsec"><h2>SOP 規則<small>Rules for every project</small></h2><ul>${(C.sopMind||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></section>`;
}
function mindBind(root){
  const w = root.querySelector('#mmwrap');
  const narrow = () => w.clientWidth < 700;
  const VWn = hasImgs(C.mind) ? 1500 : 1200;
  let z = narrow() ? (VWn > 1200 ? 1200 : 820) : 0;
  const hit = e => { const g = e.target.closest && e.target.closest('.mmimg'); if (!g) return; e.preventDefault(); lbOpen(g.getAttribute('data-full'), g.getAttribute('data-cap')); };
  root.addEventListener('click', hit);
  root.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest && e.target.closest('.mmimg')) hit(e); });
  const set = () => { w.style.setProperty('--mmw', z ? z + 'px' : '100%'); };
  set();
  const center = () => { w.scrollLeft = Math.max(0, (w.scrollWidth - w.clientWidth) / 2); w.scrollTop = Math.max(0, (w.scrollHeight - w.clientHeight) / 2); };
  requestAnimationFrame(center);
  root.querySelectorAll('[data-z]').forEach(b => b.addEventListener('click', () => {
    const d = +b.dataset.z;
    if (d === 0) z = 0; else { const cur = z || w.clientWidth; z = Math.max(w.clientWidth, Math.min(2400, Math.round(cur * (d > 0 ? 1.25 : 0.8)))); if (z <= w.clientWidth + 2) z = 0; }
    set(); requestAnimationFrame(center);
  }));
}

/* deep link: #x-motion / #x-color / #x-mind */
const h = (location.hash || '').match(/^#x-(motion|color|mind)$/);
if (h) setTimeout(() => open(h[1]), 300);
})();
