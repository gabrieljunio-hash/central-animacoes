// Carro do guarda — estilo da série. Olho do motorista em (0, 1.4, 0), frente para -Z (como na cena antiga "noite").
// n.porta(a) abre a porta do motorista (0..1), n.farois(on), n.w1/n.w2 limpadores, n.volante, n.upd(t, chovendo).
import { criarEstilo } from '../../estilo/estilo.js';

export function criarCarro(THREE) {
  const E = criarEstilo(THREE, 83), { R, entre, canvas, nuvens, manchas, riscos, grao, mat, liso, caixa, cil, plano, grupo } = E;
  const g = new THREE.Group(), n = {}; g.name = 'carro';
  const C = .38; // eixo central do carro (motorista à esquerda)
  const tex = (w, h, base, fn) => canvas(w, h, c => { c.fillStyle = base; c.fillRect(0, 0, w, h); fn && fn(c); });
  const tPint = tex(1024, 1024, '#4a1f1c', c => { nuvens(c, 70, 30, 160, '10,6,5', .15, .35); nuvens(c, 35, 20, 100, '140,95,80', .08, .2); manchas(c, 120, 2, 14, '120,66,30', .35, .8); riscos(c, 260, 70, '210,185,170', .08, .25); grao(c, 50000, .09); });
  tPint.repeat.set(.8, .8);
  const pint = mat(tPint, { metalness: .45, roughness: .34, bumpScale: .25, side: THREE.DoubleSide });
  const preto = liso(0x0c0d0f, { roughness: .75 }), borracha = liso(0x111113, { roughness: .95 }), cromo = mat(E.metal('#9aa0a6', 90), { metalness: .9, roughness: .3 });
  const tCouro = tex(512, 512, '#231d1a', c => { nuvens(c, 40, 20, 90, '0,0,0', .15, .4); nuvens(c, 20, 20, 60, '120,90,60', .06, .16); riscos(c, 500, 26, '150,125,100', .05, .18); grao(c, 60000, .16); });
  const couro = mat(tCouro, { roughness: .7, bumpScale: 2 }), painel = mat(tCouro, { color: 0x8a8a8a, roughness: .55 });
  const vidro = new THREE.MeshStandardMaterial({ color: 0x8fa6bd, transparent: true, opacity: .13, roughness: .04, metalness: .3, side: THREE.DoubleSide, depthWrite: false });

  const forma = (pts, buracos = []) => { const s = new THREE.Shape(pts.map(p => new THREE.Vector2(p[0], p[1]))); buracos.forEach(b => s.holes.push(new THREE.Path(b.map(p => new THREE.Vector2(p[0], p[1]))))); return s; };
  // chapa lateral: desenhada em (z, y) e extrudada em x
  function chapa(pai, pts, x, esp, m, b = .015) { const geo = new THREE.ExtrudeGeometry(forma(pts.map(([z, y]) => [-z, y])), { depth: esp, bevelEnabled: b > 0, bevelSize: b, bevelThickness: b, bevelSegments: 3 }); geo.translate(0, 0, -esp / 2); geo.rotateY(Math.PI / 2); const o = new THREE.Mesh(geo, m); o.position.x = x; pai.add(o); return o; }
  const arco = (z, r = .4) => Array.from({ length: 9 }, (_, i) => { const a = i / 8 * Math.PI; return [z + Math.cos(a) * r, .33 + Math.sin(a) * r]; });
  const barra = (pai, a, b, r, m) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), o = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 10), m); o.position.copy(A).addScaledVector(d, .5); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); pai.add(o); return o; };
  const quad = (pai, p, m) => { const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute([0, 1, 2, 0, 2, 3].flatMap(i => p[i]), 3)); geo.computeVertexNormals(); const o = new THREE.Mesh(geo, m); pai.add(o); return o; };

  const XE = C - .83, XD = C + .83;
  [XE, XD].forEach(x => {
    // para-lama dianteiro e traseiro com as caixas de roda
    chapa(g, [[-2.2, .45], [-1.9, .33], ...arco(-1.45).reverse(), [-.92, .33], [-.92, 1.0], [-1.5, .95], [-2.15, .84], [-2.24, .62]], x, .07, pint);
    chapa(g, [[.82, .33], ...arco(1.35).reverse(), [1.98, .38], [2.06, .62], [2.0, .96], [.82, 1.02]], x, .07, pint);
    chapa(g, [[-.94, .28], [.84, .28], [.84, .37], [-.94, .37]], x, .09, preto);
  });
  // porta direita fixa e porta do motorista
  function porta(pai, x, dz) {
    chapa(pai, [[-.9 + dz, .38], [.8 + dz, .38], [.8 + dz, 1.01], [-.9 + dz, 1.0]], x, .06, pint, .01);
    const dentro = x < C ? .045 : -.045;
    caixa(pai, .025, .5, 1.5, couro, x + dentro, .7, -.05 + dz); caixa(pai, .07, .06, .6, painel, x + dentro, .8, .1 + dz); caixa(pai, .02, .03, .13, cromo, x + dentro * 1.5, .9, -.2 + dz);
    caixa(pai, .02, .035, .15, cromo, x - dentro, .86, .55 + dz); caixa(pai, .075, .035, 1.7, borracha, x, 1.02, -.05 + dz);
    const s = x < C ? 1 : -1;
    barra(pai, [x, 1.01, -.9 + dz], [x + s * .13, 1.66, -.34 + dz], .028, preto); barra(pai, [x + s * .13, 1.66, -.34 + dz], [x + s * .13, 1.67, .66 + dz], .028, preto); barra(pai, [x + s * .13, 1.67, .66 + dz], [x, 1.01, .78 + dz], .035, preto);
    quad(pai, [[x, 1.02, -.88 + dz], [x + s * .13, 1.65, -.34 + dz], [x + s * .13, 1.66, .65 + dz], [x, 1.02, .76 + dz]], vidro);
    caixa(pai, .07, .09, .15, pint, x - s * .12, 1.1, -.78 + dz); barra(pai, [x - s * .02, 1.03, -.8 + dz], [x - s * .1, 1.08, -.79 + dz], .015, preto);
  }
  porta(g, XD, 0);
  const pm = grupo(g, XE, 0, -.9); const interno = grupo(pm, -XE, 0, .9); porta(interno, XE, 0);
  n.porta = a => pm.rotation.y = -a * 1.15;

  // capô, porta-malas, teto, assoalho e frente/traseira
  const tampa = (pts, larg, m) => chapa(g, pts, C, larg, m, .03);
  tampa([[-2.16, .8], [-1.5, .92], [-.98, .97], [-.98, 1.0], [-1.5, .97], [-2.18, .85]], 1.56, pint);
  tampa([[1.22, .98], [2.0, .93], [2.02, .97], [1.22, 1.03]], 1.56, pint);
  tampa([[-.36, 1.67], [.1, 1.72], [.68, 1.68], [.68, 1.65], [.1, 1.68], [-.36, 1.64]], 1.36, pint);
  caixa(g, 1.6, .06, 3.1, preto, C, .31, .05);
  caixa(g, 1.62, .46, .09, pint, C, .62, -2.19); caixa(g, 1.62, .5, .09, pint, C, .68, 2.01);
  [-2.27, 2.1].forEach(z => caixa(g, 1.74, .13, .1, cromo, C, .43, z));
  for (let i = 0; i < 6; i++) caixa(g, .74, .018, .02, cromo, C, .56 + i * .033, -2.245);
  const mFarol = new THREE.MeshStandardMaterial({ color: 0xd8d4c0, emissive: 0xffe6b0, emissiveIntensity: 0, roughness: .15, metalness: .4 });
  const mLant = new THREE.MeshStandardMaterial({ color: 0x5a0d0a, emissive: 0xff2010, emissiveIntensity: 0, roughness: .25 });
  const luzes = [-.6, .6].map(d => { const f = cil(g, .11, .11, .06, mFarol, C + d, .67, -2.25, 24); f.rotation.x = Math.PI / 2; const aro = new THREE.Mesh(new THREE.TorusGeometry(.115, .015, 8, 24), cromo); aro.position.set(C + d, .67, -2.28); g.add(aro);
    caixa(g, .24, .12, .05, mLant, C + d, .76, 2.07);
    const l = new THREE.SpotLight(0xffe6b0, 0, 24, .42, .6, 1.4); l.position.set(C + d, .67, -2.3); l.target.position.set(C + d, .2, -9); g.add(l, l.target); return l; });
  n.farois = on => { mFarol.emissiveIntensity = on ? 2.5 : 0; mLant.emissiveIntensity = on ? 1 : 0; luzes.forEach(l => l.intensity = on ? 60 : 0); }; n.farois(false);
  const tPlaca = tex(256, 80, '#b9bcbf', c => { c.fillStyle = '#1d3c8c'; c.fillRect(0, 0, 256, 18); c.fillStyle = '#151515'; c.font = 'bold 46px monospace'; c.textAlign = 'center'; c.fillText('SMG4D66', 128, 66); manchas(c, 30, 2, 8, '90,70,45', .3, .7); });
  plano(g, .4, .125, mat(tPlaca), C, .43, -2.325, Math.PI); plano(g, .4, .125, mat(tPlaca), C, .56, 2.065);

  // para-brisa, vidro traseiro, colunas
  quad(g, [[XE + .02, 1.0, -.96], [XD - .02, 1.0, -.96], [XD - .14, 1.66, -.37], [XE + .14, 1.66, -.37]], vidro);
  quad(g, [[XE + .02, 1.02, 1.22], [XD - .02, 1.02, 1.22], [XD - .14, 1.66, .69], [XE + .14, 1.66, .69]], vidro);
  [[XE, 1], [XD, -1]].forEach(([x, s]) => { barra(g, [x, .99, -.98], [x + s * .14, 1.66, -.37], .035, pint); barra(g, [x + s * .14, 1.66, .69], [x, 1.0, 1.24], .06, pint); });
  barra(g, [XE + .14, 1.66, -.37], [XD - .14, 1.66, -.37], .03, preto);

  // rodas
  [-1.45, 1.35].forEach(z => [XE + .02, XD - .02].forEach(x => { const s = x < C ? -1 : 1; const pneu = new THREE.Mesh(new THREE.TorusGeometry(.24, .095, 14, 32), borracha); pneu.position.set(x, .33, z); pneu.rotation.y = Math.PI / 2; g.add(pneu); const d = cil(g, .18, .18, .14, cromo, x, .33, z, 24); d.rotation.z = Math.PI / 2; const c = cil(g, .07, .09, .05, preto, x + s * .08, .33, z, 16); c.rotation.z = Math.PI / 2; }));

  // interior: painel, mostradores, rádio, volante
  chapa(g, [[-.98, .72], [-.72, .72], [-.66, .93], [-.72, .99], [-.98, 1.0]], C, 1.58, painel, .02);
  const tMost = tex(512, 192, '#0b0c0d', c => { [[130, 100, 78], [330, 100, 78], [455, 120, 40]].forEach(([x, y, r]) => { c.strokeStyle = '#8f8a78'; c.lineWidth = 5; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); for (let i = 0; i <= 10; i++) { const a = 2.4 + i * .46; c.lineWidth = 3; c.beginPath(); c.moveTo(x + Math.cos(a) * r * .78, y + Math.sin(a) * r * .78); c.lineTo(x + Math.cos(a) * r * .93, y + Math.sin(a) * r * .93); c.stroke(); } c.strokeStyle = '#c2502e'; c.beginPath(); c.moveTo(x, y); c.lineTo(x - r * .55, y + r * .45); c.stroke(); }); grao(c, 4000, .1); });
  const mMost = new THREE.MeshStandardMaterial({ map: tMost, emissive: 0xffffff, emissiveMap: tMost, emissiveIntensity: .35, roughness: .25 });
  const most = plano(g, .38, .14, mMost, 0, .9, -.655, 0, -.28); caixa(g, .42, .02, .1, painel, 0, .985, -.69);
  caixa(g, .24, .09, .03, preto, C, .86, -.67); caixa(g, .1, .025, .01, liso(0x1a3a20, { emissive: 0x2a6a30, emissiveIntensity: .6 }), C, .875, -.652); [-.09, .09].forEach(d => cil(g, .014, .014, .02, cromo, C + d, .84, -.65).rotation.x = Math.PI / 2);
  [-.2, .24, .9].forEach(x => { for (let i = 0; i < 4; i++) caixa(g, .13, .008, .012, preto, x, .935 + i * .014, -.672 - i * .008); });
  n.volante = grupo(g, 0, .91, -.5); n.volante.rotation.x = -.42; const aro = new THREE.Mesh(new THREE.TorusGeometry(.19, .022, 12, 48), couro); n.volante.add(aro); cil(n.volante, .055, .065, .05, painel).rotation.x = Math.PI / 2; [0, 2.35, -2.35].forEach(a => caixa(n.volante, .03, .17, .018, painel, Math.sin(a) * -.1, -Math.cos(a) * .1, 0).rotation.z = -a);
  barra(g, [0, .9, -.52], [0, .78, -.75], .032, preto);
  // bancos, câmbio, retrovisor com terço
  const banco = (x, z) => { const b = grupo(g, x, 0, z); caixa(b, .56, .14, .54, couro, 0, .52, 0); const e = grupo(b, 0, .56, .27); e.rotation.x = .16; caixa(e, .56, .66, .13, couro, 0, .33, 0); [-.26, .26].forEach(d => caixa(e, .09, .6, .18, couro, d, .32, -.02)); caixa(e, .27, .17, .09, couro, 0, .79, 0); };
  banco(0, .3); banco(C * 2, .3); caixa(g, 1.45, .14, .5, couro, C, .55, .95); caixa(g, 1.45, .55, .13, couro, C, .85, 1.18);
  caixa(g, .24, .2, 1.1, painel, C, .43, -.2); barra(g, [C, .5, -.38], [C, .74, -.3], .014, cromo); const bola = new THREE.Mesh(new THREE.SphereGeometry(.033, 16, 12), preto); bola.position.set(C, .75, -.3); g.add(bola);
  barra(g, [.3, 1.66, -.4], [.3, 1.6, -.55], .01, preto); caixa(g, .2, .06, .025, preto, .3, 1.59, -.56); plano(g, .18, .046, liso(0x8a9aaa, { metalness: 1, roughness: .08 }), .3, 1.59, -.543);
  const terco = grupo(g, .3, 1.56, -.57); terco.scale.setScalar(.45); for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283, c = new THREE.Mesh(new THREE.SphereGeometry(.008, 8, 6), liso(0x3a2415)); c.position.set(Math.sin(a) * .035, -.09 + Math.cos(a) * .085, 0); terco.add(c); } caixa(terco, .01, .05, .006, cromo, 0, -.2, 0); caixa(terco, .03, .01, .006, cromo, 0, -.19, 0);

  // limpadores sobre o para-brisa
  const limpador = x => { const base = grupo(g, x, 1.01, -.975); base.rotation.x = .84; const w = grupo(base, 0, 0, 0); caixa(w, .014, .46, .012, preto, 0, .23, 0); caixa(w, .03, .36, .014, borracha, 0, .3, -.008); return w; };
  n.w1 = limpador(-.12); n.w2 = limpador(C + .25);
  n.upd = (t, chovendo = true) => { n.w1.rotation.z = n.w2.rotation.z = chovendo ? Math.sin(t * 3.2) * .75 - .1 : 1.45; terco.rotation.z = Math.sin(t * 1.7) * .09; };
  n.upd(0, false);
  return { g, n };
}
