/* extras kit v1.4：展示走廊導覽小人（立勛 Q 版 3D）。ES module；由 extras.js 以 import() 載入。
   設定：XCFG.guide = { three:'three.module.js 路徑', outfits:{區域:{...}}, works:[{img,full,zh,en,region,hat,cap}], walk,stop,open } */
let THREE;
const TAU = Math.PI * 2;
const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
export async function mount(host, G){
  THREE = await import(new URL(G.three, location.href).href);
  return new Guide(host, G);
}
/* ---------- 材質 ---------- */
let grad = null;
function toon(c, o = {}){
  if (!grad){ const d = new Uint8Array([90, 90, 90, 255, 180, 180, 180, 255, 255, 255, 255, 255]); grad = new THREE.DataTexture(d, 3, 1, THREE.RGBAFormat); grad.minFilter = grad.magFilter = THREE.NearestFilter; grad.needsUpdate = true; }
  return new THREE.MeshToonMaterial(Object.assign({ color: c, gradientMap: grad }, o));
}
const S = (r, c, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), toon(c)); m.position.set(x, y, z); m.scale.set(sx, sy, sz); return m; };
const Cy = (rt, rb, h, c, x = 0, y = 0, z = 0, seg = 20) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), toon(c)); m.position.set(x, y, z); return m; };
const B = (w, h, d, c, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), toon(c)); m.position.set(x, y, z); return m; };
const Co = (r, h, c, x = 0, y = 0, z = 0, seg = 20) => { const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, seg), toon(c)); m.position.set(x, y, z); return m; };
const T = (r, t, c, x = 0, y = 0, z = 0, arc = TAU) => { const m = new THREE.Mesh(new THREE.TorusGeometry(r, t, 10, 28, arc), toon(c)); m.position.set(x, y, z); return m; };
const Ca = (r, l, c, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, l, 6, 14), toon(c)); m.position.set(x, y, z); return m; };
const grp = (...a) => { const g = new THREE.Group(); a.forEach(x => x && g.add(x)); return g; };
function prism(w, h, d, c, y = 0){ const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); g.translate(0, 0, -d / 2); const m = new THREE.Mesh(g, toon(c)); m.position.y = y; return m; }

/* ---------- 立勛 Q 版小人 ---------- */
function makeHero(){
  const root = new THREE.Group();
  const skin = '#FAD3B8';
  const P = {};
  // 腿
  P.legL = grp(Ca(.11, .2, '#3A3352', 0, -.16, 0), S(.13, '#6B4A2A', 0, -.34, .05, 1, .6, 1.4)); P.legL.position.set(-.13, .5, 0);
  P.legR = grp(Ca(.11, .2, '#3A3352', 0, -.16, 0), S(.13, '#6B4A2A', 0, -.34, .05, 1, .6, 1.4)); P.legR.position.set(.13, .5, 0);
  // 身體
  P.body = new THREE.Group(); P.body.position.y = .82;
  P.torso = Ca(.27, .3, '#FFFFFF', 0, 0, 0); P.body.add(P.torso);
  P.vestL = B(.2, .5, .5, '#3D8FD8', -.15, -.02, 0); P.vestR = B(.2, .5, .5, '#3D8FD8', .15, -.02, 0);
  P.vestL.scale.set(1, 1, 1.12); P.vestR.scale.set(1, 1, 1.12);
  P.body.add(P.vestL, P.vestR);
  P.sash = T(.285, .045, '#F6C46E', 0, -.2, 0); P.sash.rotation.x = Math.PI / 2; P.body.add(P.sash);
  P.scarf = T(.16, .05, '#EA3C3C', 0, .3, .02); P.scarf.rotation.x = Math.PI / 2; P.body.add(P.scarf);
  P.dots = new THREE.Group(); P.body.add(P.dots);
  // 手
  const arm = side => { const g = grp(Ca(.08, .22, '#FFFFFF', 0, -.16, 0), S(.09, skin, 0, -.34, 0)); g.position.set(side * .36, 1.03, 0); g.rotation.z = side * .18; return g; };
  P.armL = arm(-1); P.armR = arm(1);
  // 頭
  P.head = new THREE.Group(); P.head.position.y = 1.55;
  P.head.add(S(.52, skin, 0, 0, 0, 1, .95, .96));
  P.head.add(S(.09, skin, -.51, -.02, 0), S(.09, skin, .51, -.02, 0));
  for (const s of [-1, 1]){
    P.head.add(S(.06, '#2B2430', s * .17, -.02, .46, 1, 1.25, .6));
    P.head.add(S(.018, '#FFFFFF', s * .17 + .02, .02, .5));
    const ring = T(.13, .016, '#C9CED6', s * .18, -.01, .5); P.head.add(ring);
    const lens = new THREE.Mesh(new THREE.CircleGeometry(.125, 24), new THREE.MeshBasicMaterial({ color: '#EAF4FF', transparent: true, opacity: .25 })); lens.position.set(s * .18, -.01, .505); P.head.add(lens);
    const tm = B(.32, .02, .02, '#C9CED6', s * .4, .02, .3); tm.rotation.y = s * 1.2; P.head.add(tm);
    P.head.add(B(.12, .025, .03, '#5E5A5A', s * .17, .14, .47));
    P.head.add(S(.075, '#F7A9B8', s * .3, -.15, .4, 1, .6, .4));
  }
  P.head.add(B(.07, .02, .02, '#C9CED6', 0, 0, .51));
  const smile = T(.1, .02, '#B5523B', 0, -.17, .47, Math.PI); smile.rotation.z = Math.PI; P.head.add(smile);
  P.head.add(S(.04, '#F2B89A', 0, -.07, .5));
  // 捲髮（灰白相間）
  const hairC = ['#5E5A5A', '#7D7877', '#A7A2A0', '#6A6564'];
  let k = 0;
  for (let i = 0; i < 70; i++){
    const u = (i * 0.618034) % 1, v = i / 70;
    const th = u * TAU, ph = Math.acos(1 - v * 1.25);
    const x = Math.sin(ph) * Math.cos(th), y = Math.cos(ph), z = Math.sin(ph) * Math.sin(th);
    if (z > .35 && y < .62) continue;
    if (y < -.05) continue;
    P.head.add(S(.13 + (i % 3) * .02, hairC[k++ % 4], x * .52, y * .5 + .05, z * .5));
  }
  P.hat = new THREE.Group(); P.hat.position.y = .47; P.head.add(P.hat);
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(.45, 24), new THREE.MeshBasicMaterial({ color: '#5b2333', transparent: true, opacity: .16 }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = .01;
  root.add(P.legL, P.legR, P.body, P.armL, P.armR, P.head, shadow);
  root.userData.P = P;
  return root;
}
function setOutfit(hero, o){
  const P = hero.userData.P;
  P.torso.material.color.set(o.shirt); P.armL.children[0].material.color.set(o.shirt); P.armR.children[0].material.color.set(o.shirt);
  for (const v of [P.vestL, P.vestR]){ v.visible = !!o.vest; if (o.vest) v.material.color.set(o.vest); }
  P.sash.visible = !!o.sash; if (o.sash) P.sash.material.color.set(o.sash);
  P.scarf.visible = !!o.scarf; if (o.scarf) P.scarf.material.color.set(o.scarf);
  for (const l of [P.legL, P.legR]){ l.children[0].material.color.set(o.pants); l.children[1].material.color.set(o.shoes || '#6B4A2A'); }
  P.dots.clear();
  (o.dots || []).forEach((c, i) => { const a = -.9 + i * .45; P.dots.add(S(.045, c, Math.sin(a) * .3, -.05 + (i % 2) * .16, Math.cos(a) * .3)); });
}
/* ---------- 地標帽子／配件 ---------- */
const columns = (n, r, h, c, rad, y, zf = 1) => { const g = new THREE.Group(); for (let i = 0; i < n; i++){ const a = i / n * TAU; g.add(Cy(r, r, h, c, Math.cos(a) * rad, y, Math.sin(a) * rad * zf, 10)); } return g; };
const rowCols = (xs, z, r, h, c, y) => grp(...xs.map(x => Cy(r, r * 1.1, h, c, x, y, z, 10)));
export const HATS = {
  corinthian(){ return grp(Cy(.3, .34, .08, '#F4F1EA', 0, .04), Cy(.16, .18, .42, '#F4F1EA', 0, .29), ...[0, 1, 2, 3, 4, 5].map(i => S(.09, i % 2 ? '#9BC27A' : '#C9B26A', Math.cos(i / 6 * TAU) * .17, .55, Math.sin(i / 6 * TAU) * .17)), B(.5, .07, .5, '#F4F1EA', 0, .64)); },
  cruise(){ const f = Cy(.12, .15, .32, '#EA3C3C', .05, .42); f.rotation.z = -.2; return grp(Cy(.42, .44, .2, '#FFFFFF', 0, .1), Cy(.43, .43, .06, '#0F4C8A', 0, .16), f, Cy(.125, .125, .06, '#2B2430', .085, .58), S(.08, '#FFFFFF', .2, .78), S(.06, '#FFFFFF', .3, .9)); },
  celsus(){ return grp(B(.86, .08, .4, '#E6CFA8', 0, .04), rowCols([-.3, -.1, .1, .3], .12, .04, .26, '#F1E2C4', .21), B(.86, .06, .4, '#D8B98A', 0, .37), rowCols([-.3, -.1, .1, .3], .12, .035, .2, '#F1E2C4', .5), B(.86, .06, .4, '#D8B98A', 0, .63), prism(.3, .14, .38, '#E6CFA8', .66), B(.86, .6, .06, '#CFB487', 0, .33, -.12)); },
  domes(){ return grp(Cy(.36, .4, .16, '#D9DEE6', 0, .08), S(.33, '#7FA5C9', 0, .16, 0, 1, .85, 1), Cy(.015, .015, .14, '#F6C46E', 0, .5), S(.035, '#F6C46E', 0, .58), ...[-1, 1].map(s => grp(Cy(.035, .04, .62, '#E8ECF2', s * .42, .31), Co(.05, .16, '#7FA5C9', s * .42, .7)))); },
  belltower(){ return grp(B(.36, .5, .36, '#F3E6CC', 0, .25), B(.12, .16, .37, '#8A5E36', 0, .32), B(.37, .16, .12, '#8A5E36', 0, .32), S(.2, '#D9573C', 0, .52, 0, 1, .9, 1), Cy(.012, .012, .16, '#F6C46E', 0, .74), S(.03, '#F6C46E', 0, .82)); },
  trullo(){ const g = grp(Cy(.42, .44, .2, '#F7F4EE', 0, .1), Co(.45, .72, '#A3A09B', 0, .56)); for (let i = 1; i <= 4; i++) g.add(T(.45 - i * .085, .012, '#8C8984', 0, .2 + i * .13, 0)).children.at(-1).rotation.x = Math.PI / 2; g.add(Cy(.035, .05, .1, '#F7F4EE', 0, .95), S(.055, '#F7F4EE', 0, 1.03), Co(.03, .08, '#F7F4EE', 0, 1.1)); return g; },
  parthenon(){ return grp(B(.95, .07, .55, '#F4F1EA', 0, .035), rowCols([-.38, -.19, 0, .19, .38], .2, .045, .32, '#F4F1EA', .23), rowCols([-.38, -.19, 0, .19, .38], -.2, .045, .32, '#F4F1EA', .23), B(.98, .07, .58, '#E8DFCC', 0, .42), prism(.98, .2, .58, '#F4F1EA', .45)); },
  caryatids(){ const g = grp(B(.8, .07, .45, '#F4F1EA', 0, .035)); [-.24, 0, .24].forEach(x => g.add(Cy(.06, .08, .26, '#F1ECE1', x, .2, .1, 12), S(.06, '#F1ECE1', x, .37, .1), Cy(.07, .05, .05, '#E6DDCB', x, .44, .1, 12))); g.add(B(.84, .08, .48, '#E8DFCC', 0, .5)); return g; },
  laurel(){ const g = new THREE.Group(); for (let i = 0; i < 18; i++){ const a = i / 18 * TAU; const l = S(.075, i % 2 ? '#7FAE5A' : '#9BC27A', Math.cos(a) * .44, .04, Math.sin(a) * .44, 1.6, .45, .8); l.rotation.y = -a; g.add(l); } g.add(S(.05, '#F6C46E', 0, .05, .45)); g.position.y = -.12; return grp(g); },
  meteora(){ return grp(Cy(.3, .38, .5, '#B08A62', 0, .25, 0, 9), S(.3, '#A27D57', 0, .5, 0, 1, .4, 1), B(.3, .16, .22, '#F3E6CC', 0, .66), prism(.34, .14, .25, '#C8553D', .74), Cy(.012, .012, .1, '#8A5E36', .1, .86)); },
  tomato(){ const g = grp(S(.36, '#EA3C3C', 0, .22, 0, 1, .82, 1), S(.08, '#FF9A8A', -.14, .34, .22, 1, .7, .6)); for (let i = 0; i < 5; i++){ const a = i / 5 * TAU; const l = S(.09, '#5CA04A', Math.cos(a) * .1, .5, Math.sin(a) * .1, 1.5, .3, .6); l.rotation.y = -a; g.add(l); } g.add(Cy(.025, .03, .12, '#4E8A3C', 0, .56)); return g; },
  cistern(){ const g = grp(Cy(.42, .44, .06, '#C9B28A', 0, .03)); for (let i = 0; i < 8; i++){ const a = i / 8 * TAU; g.add(Cy(.035, .035, .26, '#D8C3A0', Math.cos(a) * .36, .19, Math.sin(a) * .36, 8)); const ar = T(.14, .025, '#C9A877', Math.cos(a + TAU / 16) * .34, .32, Math.sin(a + TAU / 16) * .34, Math.PI); ar.rotation.y = -(a + TAU / 16) + Math.PI / 2; g.add(ar); } g.add(Cy(.44, .44, .05, '#BFA57A', 0, .38)); return g; },
  oldtown(){ const cs = ['#F6C46E', '#ED6578', '#61CEE1', '#9BC27A', '#F6925A', '#F894BB']; const g = new THREE.Group(); cs.forEach((c, i) => { const a = i / 6 * TAU; const h = grp(B(.2, .26, .14, c, 0, .13), prism(.2, .14, .14, '#C8553D', .26), B(.05, .07, .01, '#FFFFFF', 0, .15, .075)); h.position.set(Math.cos(a) * .34, 0, Math.sin(a) * .34); h.rotation.y = -a + Math.PI / 2; g.add(h); }); return g; },
  parapet(){ const g = grp(Cy(.4, .42, .22, '#F3E6CC', 0, .11)); for (let i = 0; i < 10; i++){ const a = i / 10 * TAU; const b = i % 2 ? B(.12, .16, .05, '#E8D6B0', Math.cos(a) * .4, .3, Math.sin(a) * .4) : grp(Cy(.03, .05, .2, '#E8D6B0', Math.cos(a) * .4, .32, Math.sin(a) * .4, 8), S(.04, '#E8D6B0', Math.cos(a) * .4, .45, Math.sin(a) * .4)); b.rotation.y = -a; g.add(b); } return g; },
  gable(){ const g = new THREE.Group(); [.8, .62, .46, .3, .16].forEach((w, i) => g.add(B(w, .14, .3, i % 2 ? '#B5523B' : '#A2452F', 0, .07 + i * .14))); g.add(B(.08, .3, .01, '#7A2E22', -.16, .3, .151), B(.08, .3, .01, '#7A2E22', .16, .3, .151), B(.08, .4, .01, '#7A2E22', 0, .35, .151)); const hs = new THREE.Shape(); hs.moveTo(0, -.09); hs.bezierCurveTo(-.16, .02, -.08, .14, 0, .06); hs.bezierCurveTo(.08, .14, .16, .02, 0, -.09); const hm = new THREE.Mesh(new THREE.ExtrudeGeometry(hs, { depth: .04, bevelEnabled: false }), toon('#A86B3C')); hm.position.set(.3, .12, .18); g.add(hm); return g; },
  chimney(){ const g = grp(Cy(.38, .4, .1, '#B5523B', 0, .05), Cy(.12, .16, .7, '#B5523B', 0, .45), Cy(.15, .15, .06, '#8A3A2A', 0, .8)); g.userData.smoke = [S(.09, '#FFFFFF', 0, .95), S(.12, '#F4F1F6', .08, 1.1), S(.15, '#FFFFFF', .2, 1.28)]; g.userData.smoke.forEach(s => g.add(s)); return g; },
  basket(){ const g = grp(Cy(.34, .26, .28, '#C9965A', 0, .14), Cy(.35, .35, .04, '#A87A44', 0, .28)); for (let i = 0; i < 3; i++) g.add(T(.3 - i * .02, .012, '#A87A44', 0, .06 + i * .08, 0)).children.at(-1).rotation.x = Math.PI / 2; const h = T(.28, .025, '#A87A44', 0, .28, 0, Math.PI); g.add(h); g.add(S(.08, '#EA3C3C', -.1, .33, .05), S(.07, '#F6C46E', .1, .32, -.05), S(.06, '#9BC27A', .02, .34, .12)); return g; },
  dwarf(){ const c = Co(.36, .7, '#E0413B', 0, .38); c.rotation.z = -.12; const g = grp(T(.38, .07, '#FFFFFF', 0, .04, 0), c, S(.06, '#FFFFFF', .1, .74)); g.children[0].rotation.x = Math.PI / 2; return g; },
  zuraw(){ return grp(Cy(.14, .16, .36, '#B5523B', -.24, .18), Cy(.14, .16, .36, '#B5523B', .24, .18), B(.5, .34, .36, '#4A3426', 0, .42), prism(.56, .18, .38, '#3A2A1E', .59), B(.03, .26, .03, '#4A3426', .3, .5, .2)); },
  castle(){ const g = grp(Cy(.3, .34, .5, '#B5523B', 0, .25, 0, 10)); for (let i = 0; i < 8; i++){ const a = i / 8 * TAU; g.add(B(.1, .1, .1, '#A2452F', Math.cos(a) * .3, .55, Math.sin(a) * .3)); } g.add(Cy(.01, .01, .3, '#5E5A5A', 0, .7), B(.16, .1, .01, '#FFFFFF', .08, .8), B(.16, .05, .012, '#EA3C3C', .08, .77, .001)); return g; },
  crooked(){ const g = new THREE.Group(); const w = B(.6, .42, .4, '#F3E6CC', 0, .21); w.rotation.z = .08; const r1 = S(.36, '#3D8F8A', 0, .5, 0, 1.1, .4, .8); r1.rotation.z = -.15; g.add(w, r1, B(.1, .12, .01, '#61CEE1', -.14, .22, .201), B(.1, .12, .01, '#61CEE1', .14, .25, .201), S(.07, '#3D8F8A', .2, .66, .1, 1, .6, 1)); return g; },
  lighthouse(){ return grp(Cy(.16, .24, .6, '#B5523B', 0, .3, 0, 8), Cy(.17, .17, .04, '#2B2430', 0, .62, 0, 8), Cy(.12, .12, .14, '#FFF3B0', 0, .71, 0, 8), Co(.16, .14, '#2B2430', 0, .85, 0, 8), Cy(.3, .32, .06, '#B5523B', 0, .03)); },
  waveroof(){ const g = grp(B(.8, .2, .36, '#F3E6CC', 0, .1), B(.8, .1, .37, '#61CEE1', 0, .13)); for (let i = 0; i < 4; i++) g.add(S(.15, '#8C8984', -.3 + i * .2, .26 + (i % 2) * .05, 0, 1, .45, 1.25)); return g; },
  miner(){ const g = grp(S(.42, '#F7F4EE', 0, .04, 0, 1, .62, 1), T(.42, .04, '#E8E2D6', 0, 0, 0), Cy(.08, .08, .08, '#5E5A5A', 0, .14, .38), Cy(.06, .06, .02, '#FFF3B0', 0, .14, .43)); g.children[1].rotation.x = Math.PI / 2; g.children[2].rotation.x = g.children[3].rotation.x = Math.PI / 2; const o = new THREE.Mesh(new THREE.OctahedronGeometry(.08), toon('#FFFFFF', { transparent: true, opacity: .9 })); o.position.set(.26, .28, 0); g.add(o); return g; },
  palace(){ return grp(B(.62, .16, .5, '#E3D7C2', 0, .08), B(.42, .2, .36, '#E3D7C2', 0, .26), B(.26, .22, .24, '#D9CBB2', 0, .47), B(.16, .14, .16, '#D9CBB2', 0, .65), Co(.08, .34, '#D9CBB2', 0, .89, 0, 4)); },
  /* —— 台北島（v1.3） —— */
  presidential(){ const g = grp(B(.86, .2, .4, '#C8553D', 0, .1), B(.88, .04, .42, '#FFF6E6', 0, .16), B(.24, .62, .24, '#C8553D', 0, .31)); for (let i = 0; i < 4; i++) g.add(B(.26, .03, .26, '#FFF6E6', 0, .2 + i * .14)); g.add(B(.16, .14, .16, '#FFF6E6', 0, .69), Co(.1, .12, '#8C8984', 0, .82, 0, 4)); return g; },
  redhouse(){ return grp(Cy(.36, .38, .32, '#B5523B', 0, .16, 0, 8), Cy(.37, .37, .04, '#FFF6E6', 0, .2, 0, 8), Cy(.37, .37, .04, '#FFF6E6', 0, .05, 0, 8), Cy(.22, .26, .14, '#B5523B', 0, .39, 0, 8), Co(.25, .12, '#5E5A5A', 0, .52, 0, 8), Cy(.05, .05, .1, '#FFF6E6', 0, .62, 0, 8)); },
  templeroof(){ const g = grp(B(.62, .2, .36, '#D9573C', 0, .1), prism(.86, .2, .46, '#F6925A', .2)); for (const s of [-1, 1]){ const t = Co(.05, .2, '#F6925A', s * .45, .42, 0, 8); t.rotation.z = -s * 1.0; g.add(t); } g.add(B(.7, .04, .05, '#5CC24E', 0, .41), B(.7, .03, .05, '#F6C46E', 0, .44)); return g; },
  steamer(){ const g = new THREE.Group(); for (let i = 0; i < 3; i++){ g.add(Cy(.36, .36, .14, '#D9B77A', 0, .07 + i * .15)); g.add(T(.36, .02, '#B8915A', 0, .14 + i * .15, 0)).children.at(-1).rotation.x = Math.PI / 2; } g.add(S(.36, '#D9B77A', 0, .45, 0, 1, .3, 1), S(.11, '#FFFDF6', 0, .58, 0, 1, .8, 1), Co(.03, .06, '#FFFDF6', 0, .67)); return g; },
  nightmarket(){ const g = grp(B(.78, .3, .4, '#FFF6E6', 0, .15)); for (let i = 0; i < 6; i++){ const st = B(.13, .06, .46, i % 2 ? '#EA3C3C' : '#F6C46E', -.33 + i * .13, .34, .04); st.rotation.x = .25; g.add(st); } g.add(S(.06, '#FFF3B0', -.2, .2, .23), S(.06, '#FFF3B0', .2, .2, .23), B(.4, .1, .02, '#EA3C3C', 0, .5, 0)); return g; },
  coffee(){ const g = grp(Cy(.4, .4, .03, '#FFFFFF', 0, .02), Cy(.24, .18, .28, '#FFFFFF', 0, .17), Cy(.22, .22, .02, '#8A5E36', 0, .3)); const h = T(.08, .025, '#FFFFFF', .26, .18, 0); g.add(h); g.add(S(.05, '#FFFFFF', 0, .42), S(.04, '#FFFFFF', .06, .52)); return g; },
  grandhotel(){ const g = grp(B(.74, .14, .4, '#D9373C', 0, .07)); [-.27, -.09, .09, .27].forEach(x => g.add(Cy(.03, .03, .2, '#D9373C', x, .24, .16, 8))); g.add(B(.92, .06, .52, '#F6C46E', 0, .37)); for (const s of [-1, 1]) g.add(Co(.04, .14, '#F6C46E', s * .46, .43, 0, 6)).children.at(-1).rotation.z = -s * .9; g.add(B(.5, .12, .3, '#D9373C', 0, .46), B(.66, .05, .4, '#F6C46E', 0, .55), prism(.5, .14, .3, '#F6C46E', .57)); return g; },
  sunyatsen(){ const g = grp(Cy(.38, .4, .06, '#E8D6B0', 0, .03), columns(10, .025, .26, '#F3E6CC', .32, .19)); const r = prism(1.0, .26, .6, '#F6C46E', .32); g.add(r, B(1.04, .04, .62, '#E9B44C', 0, .32)); for (const s of [-1, 1]){ const t = Co(.05, .22, '#F6C46E', s * .52, .4, 0, 6); t.rotation.z = -s * .7; g.add(t); } return g; },
  palaceroof(){ const g = grp(B(.7, .22, .36, '#F3E6CC', 0, .11), prism(.9, .22, .46, '#4E9A6E', .22), B(.9, .03, .06, '#F6C46E', 0, .44)); for (const s of [-1, 1]){ const t = Co(.04, .16, '#4E9A6E', s * .46, .28, 0, 6); t.rotation.z = -s * .9; g.add(t); } return g; },
  tower101(){ const g = grp(B(.3, .12, .3, '#7FB8B0', 0, .06)); for (let i = 0; i < 6; i++){ const m = Cy(.17, .12, .13, i % 2 ? '#6FAFA6' : '#86C2BA', 0, .18 + i * .12, 0, 4); m.rotation.y = Math.PI / 4; g.add(m); } g.add(B(.12, .1, .12, '#86C2BA', 0, .93), Cy(.012, .012, .3, '#C9CED6', 0, 1.13)); return g; },
  tpac(){ return grp(B(.7, .26, .4, '#F7F4EE', 0, .13), S(.22, '#9AA3AE', -.12, .34, .08), B(.26, .2, .26, '#D9DEE6', .22, .36, -.04), B(.7, .03, .4, '#2B2430', 0, .02)); },
  tfam(){ const a = B(.86, .16, .22, '#F7F4EE', 0, .1); const b = B(.22, .16, .86, '#F7F4EE', 0, .28); const c = B(.86, .16, .22, '#F7F4EE', 0, .46, .0); c.rotation.y = .0; const d = B(.22, .16, .86, '#EDE8DE', .2, .64); return grp(a, b, c, d, B(.84, .02, .2, '#61CEE1', 0, .1, .111)); },
  fubon(){ return grp(B(.8, .06, .4, '#9BC27A', 0, .03), B(.7, .06, .34, '#61CEE1', 0, .09), B(.84, .26, .42, '#F7F4EE', 0, .25), B(.86, .03, .44, '#E8E2D6', 0, .39)); },
  /* 希臘三柱式（v1.4）：柱頭帽＋人體比喻配件＋神廟外形（宗教建築只取外形） */
  doric(){ const g = grp(Cy(.17, .19, .14, '#F4F1EA', 0, .07, 0, 16), T(.175, .014, '#ED6578', 0, .12, 0), T(.175, .014, '#F894BB', 0, .145, 0), Cy(.32, .18, .13, '#F4F1EA', 0, .22), B(.64, .11, .64, '#F4F1EA', 0, .34), B(.66, .04, .66, '#F894BB', 0, .34)); g.children[1].rotation.x = g.children[2].rotation.x = Math.PI / 2; return g; },
  ionic(){ const g = grp(Cy(.16, .17, .12, '#F4F1EA', 0, .06, 0, 16), Cy(.21, .17, .07, '#F4F1EA', 0, .15), B(.6, .11, .28, '#F4F1EA', 0, .24), B(.52, .04, .3, '#F894BB', 0, .32)); for (let i = 0; i < 8; i++){ const a = i / 8 * TAU; g.add(S(.035, i % 2 ? '#F6925A' : '#ED6578', Math.cos(a) * .2, .15, Math.sin(a) * .2, 1, 1.3, .7)); } for (const x of [-.32, .32]) for (const z of [.14, -.14]){ g.add(T(.11, .032, '#F4F1EA', x, .2, z), T(.065, .026, '#ED6578', x, .2, z + Math.sign(z) * .01), S(.032, '#EA3C3C', x, .2, z + Math.sign(z) * .02)); } return g; },
  capitals(){ const g = grp(Cy(.4, .44, .1, '#F894BB', 0, .2), T(.42, .025, '#F6925A', 0, .25, 0)); g.children[1].rotation.x = Math.PI / 2; [['doric', -.26, .12], ['ionic', .26, .12], ['corinthian', 0, -.2]].forEach(([k, x, z]) => { const h = HATS[k](); h.scale.setScalar(.58); h.position.set(x, .25, z); g.add(h); }); return g; },
  scroll(){ const Y = .3; const r = Cy(.1, .1, .82, '#FFF7E6', 0, Y); r.rotation.z = Math.PI / 2; const rib = T(.107, .025, '#EA3C3C', 0, Y, 0); rib.rotation.y = Math.PI / 2; const sh = B(.62, .02, .36, '#FFF7E6', 0, .19, .12); sh.rotation.x = .25; const ln = [0, 1, 2].map(i => { const l = B(.42, .02, .025, '#F894BB', 0, .2 - i * .018, .06 + i * .07); l.rotation.x = .25; return l; }); return grp(sh, ...ln, r, rib, S(.07, '#E9A84C', -.45, Y), S(.07, '#E9A84C', .45, Y)); },
  volutecurls(){ const band = T(.47, .045, '#F894BB', 0, -.02, 0); band.rotation.x = Math.PI / 2 - .25; const g = grp(band, S(.07, '#F6925A', 0, .07, .45)); for (const x of [-.56, .56]){ const c = grp(T(.15, .05, '#ED6578'), T(.085, .04, '#F894BB'), S(.04, '#EA3C3C')); c.position.set(x, -.22, .05); c.rotation.y = Math.sign(x) * Math.PI / 2; g.add(c); } return g; },
  acanthusbasket(){ const g = grp(Cy(.27, .2, .26, '#D2A466', 0, .13, 0, 18), T(.25, .016, '#A87A42', 0, .07, 0), T(.265, .016, '#A87A42', 0, .17, 0), B(.52, .045, .52, '#F4F1EA', 0, .29)); g.children[1].rotation.x = g.children[2].rotation.x = Math.PI / 2; for (let i = 0; i < 8; i++){ const a = i / 8 * TAU; const l = S(.085, i % 2 ? '#7FB069' : '#9BC27A', Math.cos(a) * .27, .2, Math.sin(a) * .27, .55, 1.5, .35); l.rotation.y = -a; l.rotation.z = Math.cos(a) * .35; g.add(l); } for (const [x, z] of [[-.24, -.24], [.24, -.24], [-.24, .24], [.24, .24]]) g.add(S(.045, '#9BC27A', x, .33, z)); return g; },
  artemis(){ return grp(B(.98, .05, .6, '#EADFC8', 0, .025), B(.92, .05, .54, '#F4F1EA', 0, .075), rowCols([-.36, -.18, 0, .18, .36], .2, .035, .3, '#F7EEDD', .25), rowCols([-.36, -.18, 0, .18, .36], -.2, .035, .3, '#F7EEDD', .25), ...[-.36, -.18, 0, .18, .36].map(x => S(.03, '#ED6578', x, .41, .21, 1.6, .7, .7)), B(.96, .06, .58, '#E8DFCC', 0, .45), prism(.96, .17, .58, '#F7EEDD', .48)); },
  olympieion(){ const g = grp(B(.92, .06, .42, '#E8DFCC', 0, .03)); [[-.33, .1], [-.13, .1], [.07, .1], [.27, .1], [-.23, -.1], [.17, -.1]].forEach(([x, z]) => g.add(Cy(.045, .05, .62, '#EADFC8', x, .37, z, 12), S(.065, '#9BC27A', x, .7, z, 1, .65, 1), B(.13, .03, .13, '#F4F1EA', x, .745, z))); g.add(B(.44, .06, .15, '#E8DFCC', -.23, .79, .1)); return g; },
  sunhat(){ const g = grp(Cy(.5, .5, .03, '#F6E2A8', 0, .02), Cy(.3, .34, .2, '#F6E2A8', 0, .12), Cy(.345, .345, .06, '#F894BB', 0, .08)); return g; }
};
/* ---------- 走廊 ---------- */
function labelTex(a, b){
  const c = document.createElement('canvas'); c.width = 512; c.height = 96; const x = c.getContext('2d');
  x.fillStyle = '#FFFFFF'; x.beginPath(); x.roundRect(4, 4, 504, 88, 40); x.fill(); x.lineWidth = 6; x.strokeStyle = '#F894BB'; x.stroke();
  x.fillStyle = '#5b2333'; x.textAlign = 'center'; x.font = '800 36px system-ui, "Noto Sans TC", sans-serif'; x.fillText(a, 256, 48);
  x.font = '500 22px system-ui, sans-serif'; x.fillStyle = '#a0586c'; x.fillText(b, 256, 80);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function floorTex(){
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
  x.fillStyle = '#FFE9EF'; x.fillRect(0, 0, 128, 128); x.fillStyle = '#FFD6E2'; x.fillRect(0, 0, 64, 64); x.fillRect(64, 64, 64, 64);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return t;
}
class Guide {
  constructor(host, G){
    this.G = G; this.host = host; this.works = G.works; this.N = this.works.length;
    this.SP = 4.2; this.walkSpeed = G.walkSpeed || 1.9; this.tStop = G.stop || 1; this.tOpen = G.open || 3;
    host.innerHTML = `<div class="gstage" role="img" aria-label="${G.alt || ''}"><canvas></canvas><div class="ghud"><b class="gnum"></b><span class="gname"></span><small class="gdress"></small></div><div class="gzoom" hidden><figure><img alt=""><figcaption></figcaption></figure></div></div>
    <div class="xbtnrow gctl" style="justify-content:center"><button type="button" class="xbtn alt" data-g="prev" aria-label="上一件 Previous">◀ 上一件</button><button type="button" class="xbtn" data-g="pause" aria-pressed="false">⏸ 暫停 Pause</button><button type="button" class="xbtn alt" data-g="next" aria-label="下一件 Next">下一件 ▶</button></div>`;
    this.cv = host.querySelector('canvas'); this.zoom = host.querySelector('.gzoom');
    const r = this.renderer = new THREE.WebGLRenderer({ canvas: this.cv, antialias: true, preserveDrawingBuffer: !!G.capture });
    r.setPixelRatio(Math.min(2, devicePixelRatio || 1)); r.outputColorSpace = THREE.SRGBColorSpace;
    const sc = this.scene = new THREE.Scene(); sc.background = new THREE.Color('#FFF6F3'); sc.fog = new THREE.Fog('#FFF6F3', 14, 30);
    this.cam = new THREE.PerspectiveCamera(36, 1, .1, 80);
    sc.add(new THREE.HemisphereLight('#FFFFFF', '#F8C9D6', 1.6)); const d = new THREE.DirectionalLight('#FFFFFF', 1.5); d.position.set(3, 8, 6); sc.add(d);
    const L = this.N * this.SP + 20;
    const ft = floorTex(); ft.repeat.set(L / 1.2, 6 / 1.2);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(L, 6), new THREE.MeshLambertMaterial({ map: ft })); floor.rotation.x = -Math.PI / 2; floor.position.set(L / 2 - 10, 0, 1); sc.add(floor);
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(L, 5), new THREE.MeshLambertMaterial({ color: '#FFF1E6', emissive: '#FFE6DC', emissiveIntensity: .55 })); wall.position.set(L / 2 - 10, 2.5, -2); sc.add(wall);
    sc.add(Object.assign(B(L, .3, .1, '#F894BB', L / 2 - 10, .15, -1.95)));
    sc.add(Object.assign(B(L, .08, .1, '#F6925A', L / 2 - 10, 3.9, -1.95)));
    const tl = new THREE.TextureLoader();
    this.frames = this.works.map((w, i) => {
      const x = i * this.SP, g = new THREE.Group(); g.position.set(x, 2.05, -1.9);
      g.add(B(2.5, 1.95, .08, '#FFFFFF', 0, 0, 0), B(2.62, 2.07, .05, ['#F894BB', '#ED6578', '#F6925A', '#F6C46E'][i % 4], 0, 0, -.03));
      const mat = new THREE.MeshBasicMaterial({ color: '#F3E6E0' }); const pic = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 1.72), mat); pic.position.z = .05; g.add(pic);
      tl.load(w.img, t => { t.colorSpace = THREE.SRGBColorSpace; const a = t.image.width / t.image.height; if (a > 2.3 / 1.72){ t.repeat.set((2.3 / 1.72) / a, 1); t.offset.set((1 - t.repeat.x) / 2, 0); } else { t.repeat.set(1, a / (2.3 / 1.72)); t.offset.set(0, (1 - t.repeat.y) / 2); } mat.map = t; mat.color.set('#FFFFFF'); mat.needsUpdate = true; });
      const lab = new THREE.Mesh(new THREE.PlaneGeometry(1.8, .34), new THREE.MeshBasicMaterial({ map: labelTex(w.zh, w.en || ''), transparent: true })); lab.position.set(0, -1.28, .06); g.add(lab);
      const lamp = grp(Cy(.03, .03, .35, '#5E5A5A', 0, 1.35, .25), Co(.18, .16, '#F6C46E', 0, 1.15, .4)); g.add(lamp);
      sc.add(g); return g;
    });
    this.hero = makeHero(); this.hero.position.set(-3, 0, .2); sc.add(this.hero);
    this.curRegion = null; this.curHat = null;
    this.i = 0; this.phase = 'walk'; this.pt = 0; this.paused = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
    this.walkT = 0; this.pop = 0;
    this.dress(0, true);
    this.hero.position.x = this.targetX(0) - 3.2;
    this.camX = this.hero.position.x + 1;
    host.querySelectorAll('[data-g]').forEach(b => b.addEventListener('click', () => this.cmd(b.dataset.g)));
    this.zoom.addEventListener('click', () => { if (this.phase === 'open') { this.pt = this.tOpen; } });
    this.pbtn = host.querySelector('[data-g="pause"]'); this.syncBtn();
    this.ro = new ResizeObserver(() => this.resize()); this.ro.observe(this.cv.parentElement); this.resize();
    this.last = performance.now(); this.raf = requestAnimationFrame(t => this.tick(t));
    this.hud();
    window.__xguide = this;
  }
  targetX(i){ return i * this.SP - 1.55; }
  dress(i, now){
    const w = this.works[i], o = this.G.outfits[w.region];
    if (w.region !== this.curRegion){ setOutfit(this.hero, o); this.curRegion = w.region; }
    if (w.hat !== this.curHat){ const H = this.hero.userData.P.hat; H.clear(); const f = HATS[w.hat]; if (f){ const h = f(); h.scale.setScalar(w.hatScale || 1); H.add(h); this.hatObj = h; } this.curHat = w.hat; this.pop = now ? 1 : 0; }
  }
  hud(){
    const w = this.works[this.i], o = this.G.outfits[w.region];
    this.host.querySelector('.gnum').textContent = `${this.i + 1}／${this.N}`;
    this.host.querySelector('.gname').textContent = w.zh;
    this.host.querySelector('.gdress').textContent = `${o.zh}${w.hatZh ? '＋' + w.hatZh : ''}`;
  }
  cmd(c){
    if (c === 'pause'){ this.paused = !this.paused; this.syncBtn(); return; }
    this.closeZoom(true);
    this.i = (this.i + (c === 'next' ? 1 : -1) + this.N) % this.N;
    this.hero.position.x = this.targetX(this.i) - 2.2; this.phase = 'walk'; this.pt = 0; this.dress(this.i, true); this.hud();
  }
  syncBtn(){ this.pbtn.setAttribute('aria-pressed', this.paused); this.pbtn.textContent = this.paused ? '▶ 繼續 Play' : '⏸ 暫停 Pause'; this.host.querySelector('.gstage').classList.toggle('paused', this.paused); }
  openZoom(){ const w = this.works[this.i]; const im = this.zoom.querySelector('img'); im.src = w.full || w.img; im.alt = w.cap || w.zh; this.zoom.querySelector('figcaption').textContent = w.cap ? `${w.zh}｜${w.cap}` : w.zh; this.zoom.hidden = false; requestAnimationFrame(() => this.zoom.classList.add('on')); }
  closeZoom(fast){ this.zoom.classList.remove('on'); if (fast) this.zoom.hidden = true; else setTimeout(() => { if (!this.zoom.classList.contains('on')) this.zoom.hidden = true; }, 380); }
  resize(){ const el = this.cv.parentElement; const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; this.renderer.setSize(w, h, false); this.cam.aspect = w / h; this.cam.fov = w / h < 1.1 ? 46 : 36; this.cam.updateProjectionMatrix(); }
  tick(t){
    if (this.dead) return;
    const dt = Math.min(.05, (t - this.last) / 1000); this.last = t;
    if (!this.manual) this.frame(dt);
    this.raf = requestAnimationFrame(tt => this.tick(tt));
  }
  advance(dt){ this.frame(dt); }
  frame(dt){
    if (!this.paused) this.step(dt);
    this.pose(this.paused ? 0 : dt);
    const nar = this.cam.aspect < 1.1;
    const hx = this.hero.position.x; this.camX += (hx + (nar ? .8 : 1.1) - this.camX) * Math.min(1, dt * 3);
    this.cam.position.set(this.camX, nar ? 2.2 : 2.1, nar ? 7.4 : 6.6); this.cam.lookAt(this.camX, 1.55, -.6);
    this.renderer.render(this.scene, this.cam);
  }
  step(dt){
    this.pt += dt;
    const H = this.hero, tx = this.targetX(this.i);
    if (this.phase === 'walk'){
      const dx = tx - H.position.x;
      if (Math.abs(dx) < .03){ H.position.x = tx; this.phase = 'stop'; this.pt = 0; }
      else { H.position.x += Math.sign(dx) * Math.min(Math.abs(dx), this.walkSpeed * dt); this.walkT += dt * 9; }
    } else if (this.phase === 'stop'){ if (this.pt >= this.tStop){ this.phase = 'open'; this.pt = 0; this.openZoom(); } }
    else if (this.phase === 'open'){ if (this.pt >= this.tOpen){ this.phase = 'close'; this.pt = 0; this.closeZoom(); } }
    else if (this.phase === 'close'){ if (this.pt >= .45){ this.i = (this.i + 1) % this.N; if (this.i === 0) H.position.x = this.targetX(0) - 3.2; this.dress(this.i, true); this.hud(); this.phase = 'walk'; this.pt = 0; } }
  }
  pose(dt){
    const P = this.hero.userData.P, walking = this.phase === 'walk' && !this.paused;
    const sw = walking ? Math.sin(this.walkT) : 0; const point0 = this.phase === 'stop' || this.phase === 'open';
    P.legL.rotation.x = sw * .6; P.legR.rotation.x = -sw * .6;
    P.armL.rotation.x = -sw * .5; P.armR.rotation.x = point0 ? 0 : sw * .5;
    const bob = walking ? Math.abs(Math.sin(this.walkT)) * .06 : 0;
    P.body.position.y = .82 + bob; P.head.position.y = 1.55 + bob;
    const face = this.phase === 'walk' ? Math.PI / 2 : .35;
    this.hero.rotation.y += (face - this.hero.rotation.y) * Math.min(1, (dt || .016) * 6);
    const point = this.phase === 'stop' || this.phase === 'open';
    P.armR.rotation.z += ((point ? 2.1 : .18) - P.armR.rotation.z) * Math.min(1, (dt || .016) * 6);
    P.head.rotation.z = walking ? Math.sin(this.walkT * .5) * .05 : 0;
    if (this.pop > 0){ this.pop = Math.max(0, this.pop - (dt || 0) * 2.2); const s = 1 + Math.sin(this.pop * Math.PI) * .35; P.hat.scale.setScalar(s); }
    if (this.hatObj && this.hatObj.userData.smoke && dt){ this.hatObj.userData.smoke.forEach((s, k) => { s.position.y += dt * .25; if (s.position.y > 1.5) s.position.y = .95; s.scale.setScalar(.8 + (s.position.y - .95)); }); }
  }
  destroy(){ this.dead = true; cancelAnimationFrame(this.raf); try { this.ro.disconnect(); } catch (e) {} this.renderer.dispose(); if (window.__xguide === this) window.__xguide = null; }
}
