// Sala dos cachorros — estilo da série. Medidas do SET.sala3/sala4 do motor: 4,4 x 5,4 x 3 m, z de -3 (janela) a +2,4 (porta).
// n.win / n.win2 = folhas da janela (rotation.y: 0 fechada); n.curt = cortina; n.bw = vasilhas; n.encher(a) ração/água;
// n.fold = bilhete na mesa; n.upd(t) balança a cortina. Cachorros (personagens) ficam para depois.
import { criarEstilo } from '../../estilo/estilo.js';
import { criarCamaDeFerro } from '../../assets/cama-de-ferro.js';
import { criarMesaDeMetal } from '../../assets/mesa-de-metal.js';
import { criarCaixaPapelao } from '../../assets/caixa-papelao.js';

export function criarSalaCachorros(THREE) {
  const E = criarEstilo(THREE, 58), { R, entre, canvas, nuvens, manchas, riscos, grao, mat, liso, caixa, cil, plano, grupo } = E;
  const g = new THREE.Group(), n = {}; g.name = 'sala-dos-cachorros';
  const tPar = canvas(1024, 1024, c => {
    c.fillStyle = '#6d7169'; c.fillRect(0, 0, 1024, 1024); nuvens(c, 80, 60, 200, '35,42,30', .1, .3);
    for (let i = 0; i < 14; i++) { const h = entre(180, 560), q = c.createLinearGradient(0, 0, 0, h); q.addColorStop(0, 'rgba(45,34,18,.45)'); q.addColorStop(1, 'rgba(45,34,18,0)'); c.fillStyle = q; c.fillRect(R() * 1024, 0, entre(30, 90), h); }
    manchas(c, 180, 3, 11, '18,38,24', .2, .45); riscos(c, 70, 90, '15,14,10', .2, .55); grao(c, 50000, .08); c.fillStyle = '#2a261d'; c.fillRect(0, 955, 1024, 69);
  });
  const tPiso = canvas(1024, 1024, c => {
    c.fillStyle = '#15150f'; c.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const v = entre(54, 76) | 0; c.fillStyle = `rgb(${v},${v + 1},${v - 5})`; c.fillRect(i * 128 + 3, j * 128 + 3, 122, 122); }
    nuvens(c, 90, 40, 150, '20,14,8', .15, .45); riscos(c, 140, 140, '140,140,128', .08, .22); manchas(c, 90, 2, 9, '10,8,5', .3, .7);
  });
  const par = (w, h, x, y, z, ry) => { const t = tPar.clone(); t.needsUpdate = true; t.repeat.set(w / 3, h / 3); t.offset.set(0, (y - h / 2) / 3); plano(g, w, h, mat(t, { roughness: .95 }), x, y, z, ry); };
  // parede do fundo com vão real da janela (x -0,35 a 1,15; y 1,15 a 2,35)
  par(1.85, 3, -1.275, 1.5, -3, 0); par(1.05, 3, 1.675, 1.5, -3, 0); par(1.5, 1.15, .4, .575, -3, 0); par(1.5, .65, .4, 2.675, -3, 0);
  par(5.4, 3, -2.2, 1.5, -.3, Math.PI / 2); par(5.4, 3, 2.2, 1.5, -.3, -Math.PI / 2);
  [-1.7, 1.7].forEach(x => par(1, 3, x, 1.5, 2.4, Math.PI)); par(2.4, .5, 0, 2.75, 2.4, Math.PI);
  const tP = tPiso.clone(); tP.needsUpdate = true; tP.repeat.set(4.4 / 2.4, 5.4 / 2.4);
  plano(g, 4.4, 5.4, mat(tP, { roughness: .7 }), 0, 0, -.3, 0, -Math.PI / 2);
  const tT = canvas(512, 512, c => { c.fillStyle = '#55574f'; c.fillRect(0, 0, 512, 512); nuvens(c, 20, 30, 110, '70,48,18', .3, .6); manchas(c, 70, 2, 8, '18,36,22', .25, .55); grao(c, 12000, .1); });
  plano(g, 4.4, 5.4, mat(tT, { roughness: 1 }), 0, 3, -.3, 0, Math.PI / 2);

  const mMad = mat(E.madeira('#2e2318')), mFer = mat(E.metal('#6d737a', 60), { metalness: .7, roughness: .45 });
  [-1.22, 1.22].forEach(x => caixa(g, .08, 2.54, .14, mMad, x, 1.27, 2.38)); caixa(g, 2.52, .08, .14, mMad, 0, 2.54, 2.38);
  plano(g, 2.4, 2.5, new THREE.MeshBasicMaterial({ color: 0x05070a }), 0, 1.25, 2.7, Math.PI);

  // janela aberta, céu com lua, cortina
  const tCeu = canvas(512, 420, c => {
    const q = c.createLinearGradient(0, 0, 0, 420); q.addColorStop(0, '#2a3d74'); q.addColorStop(1, '#0d1633'); c.fillStyle = q; c.fillRect(0, 0, 512, 420);
    nuvens(c, 1, 120, 121, '180,205,255', .45, .45); c.fillStyle = '#e8eeff'; c.beginPath(); c.arc(340, 130, 30, 0, 7); c.fill();
    c.strokeStyle = '#060912'; c.lineCap = 'round';
    (function galho(x, y, a, l, w) { if (w < 1.2) return; const x2 = x + Math.cos(a) * l, y2 = y + Math.sin(a) * l; c.lineWidth = w; c.beginPath(); c.moveTo(x, y); c.lineTo(x2, y2); c.stroke(); galho(x2, y2, a - entre(.3, .8), l * .75, w * .65); galho(x2, y2, a + entre(.2, .7), l * .72, w * .6); })(50, 420, -1.3, 110, 18);
  });
  plano(g, 2.1, 1.7, new THREE.MeshBasicMaterial({ map: tCeu, fog: false }), .4, 1.75, -3.25);
  [1.1, 2.4].forEach(y => caixa(g, 1.72, .1, .16, mMad, .4, y, -2.98)); [-.4, 1.2].forEach(x => caixa(g, .1, 1.4, .16, mMad, x, 1.75, -2.98)); caixa(g, 1.9, .05, .26, mMad, .4, 1.06, -2.9);
  const vidro = new THREE.MeshStandardMaterial({ color: 0x9fb4c8, transparent: true, opacity: .16, roughness: .08, metalness: .4, side: THREE.DoubleSide });
  const folha = (x, s) => { const p = grupo(g, x, 1.75, -2.9); [.575, -.575].forEach(y => caixa(p, .75, .05, .045, mMad, s * .375, y, 0)); [.02, .73].forEach(a => caixa(p, .045, 1.2, .045, mMad, s * a, 0, 0)); caixa(p, .7, .035, .035, mMad, s * .375, 0, 0); plano(p, .68, 1.12, vidro, s * .375, 0, 0); return p; };
  n.win = folha(-.35, 1); n.win2 = folha(1.15, -1); n.win.rotation.y = -1.1; n.win2.rotation.y = 1.1;
  const cg = new THREE.PlaneGeometry(.55, 1.55, 24, 12), base = cg.attributes.position.array.slice();
  n.curt = new THREE.Mesh(cg, mat(E.tecido('#6d6a5c'), { side: THREE.DoubleSide, roughness: .95 })); n.curt.position.set(1.12, 1.67, -2.72); g.add(n.curt);
  cil(g, .015, .015, 1.95, mFer, .4, 2.48, -2.74).rotation.z = Math.PI / 2;
  const lua = new THREE.SpotLight(0x7f9cec, 45, 9, .55, .6, 2); lua.position.set(.6, 2.7, -3.15); lua.target.position.set(0, 0, -.9); lua.castShadow = true; lua.shadow.bias = -.002; g.add(lua, lua.target);

  // cama, maca quebrada, soro, armário, banquinho, mesa do canto
  const cama = criarCamaDeFerro(THREE); cama.position.set(-1.65, 0, .45); g.add(cama);
  const mCol = mat(E.tecido('#a9a38a'), { roughness: .95 }), mBor = liso(0x101113);
  const maca = grupo(g, 1.35, .06, -.9, .35); maca.rotation.z = .2;
  caixa(maca, .66, .03, 1.8, mFer, 0, .55, 0); caixa(maca, .62, .11, 1.7, mCol, .03, .62, .05).rotation.y = .06;
  [-.31, .31].forEach(a => { cil(maca, .018, .018, 1.84, mFer, a, .53, 0).rotation.x = Math.PI / 2; [-.8, .8].forEach(b => { if (a > 0 && b > 0) return; cil(maca, .02, .02, .46, mFer, a, .31, b); cil(maca, .07, .07, .045, mBor, a, .07, b).rotation.z = Math.PI / 2; }); });
  const bolsa = new THREE.MeshStandardMaterial({ color: 0xbfd8e8, transparent: true, opacity: .5, roughness: .12 });
  const soro = (x, z, ry, inc) => { const s = grupo(g, x, 0, z, ry); s.rotation.z = inc; cil(s, .014, .014, 1.7, mFer, 0, .87, 0); for (let i = 0; i < 4; i++) { const p = grupo(s, 0, .03, 0, i * Math.PI / 2); cil(p, .011, .011, .28, mFer, 0, 0, .14).rotation.x = Math.PI / 2; cil(p, .028, .028, .025, mBor, 0, -.008, .28).rotation.z = Math.PI / 2; } cil(s, .008, .008, .3, mFer, 0, 1.72, 0).rotation.z = Math.PI / 2; caixa(s, .11, .2, .035, bolsa, .12, 1.58, 0); s.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[.12, 1.48, 0], [.2, 1, .05], [.05, .7, .1], [.14, .35, .02]].map(p => new THREE.Vector3(...p))), 24, .005, 5), bolsa)); };
  soro(.55, -.35, .7, 0); soro(-.75, 1.3, -1.2, .04);
  const mArm = mat(E.metal('#5d6a66', 80), { metalness: .5, roughness: .5 });
  const arm = grupo(g, 1.85, 0, -2.7); caixa(arm, .55, 1.45, .4, mArm, 0, .725, 0);
  [-.13, .13].forEach(x => { caixa(arm, .25, .62, .018, mArm, x, .36, .21); caixa(arm, .012, .1, .018, mFer, x - Math.sign(x) * .09, .45, .23); caixa(arm, .22, .56, .008, vidro, x, 1.06, .205); });
  [.82, 1.08, 1.34].forEach(y => { caixa(arm, .5, .015, .36, mArm, 0, y, .02); for (let i = 0; i < 4; i++) cil(arm, .028, .028, entre(.06, .13), liso([0x8a6a3a, 0x3a5a4a, 0xb8b2a0][i % 3], { roughness: .3 }), -.18 + i * .12, y + .06, .12, 10); });
  const banco = grupo(g, -.7, 0, -2.72); cil(banco, .17, .17, .05, mMad, 0, .42, 0); for (let i = 0; i < 3; i++) { const p = grupo(banco, 0, 0, 0, i * 2.094); cil(p, .016, .022, .42, mFer, 0, .21, .1); }
  const mesa = criarMesaDeMetal(THREE); mesa.scale.set(.46, .95, .55); mesa.position.set(1.9, 0, 1.55); mesa.rotation.y = -Math.PI / 2; g.add(mesa); n.mesa = mesa;
  const mFolha = mat(E.papel(), { color: 0xa39c8a });
  n.fold = grupo(g, 1.82, .76, 1.45, .35); caixa(n.fold, .12, .008, .18, mFolha); caixa(n.fold, .12, .003, .004, mMad, 0, .006, 0);

  // ninho de trapos
  const trapos = ['#6a5a48', '#7a7a6c', '#5b4a3a', '#8a8470', '#6b5f58'].map(c => mat(E.tecido(c), { roughness: 1, side: THREE.DoubleSide }));
  [[0, 0, .9], [.28, .16, 1.9], [-.28, .1, .4], [.14, -.24, 2.8], [-.12, -.18, 1.4]].forEach(([a, b, ry], i) => {
    const geo = new THREE.PlaneGeometry(.62 - i * .04, .46, 16, 12), p = geo.attributes.position;
    for (let k = 0; k < p.count; k++) { const x = p.getX(k), y = p.getY(k); p.setZ(k, .022 * Math.sin(x * 17 + i) * Math.cos(y * 14) + .018 * Math.sin(y * 29 + x * 9)); }
    geo.computeVertexNormals(); const m = new THREE.Mesh(geo, trapos[i]); m.rotation.set(-Math.PI / 2, 0, ry); m.position.set(-1.5 + a, .05 + i * .016, -2.45 + b); g.add(m);
  });
  // borda do ninho: dobras de pano irregulares ao redor
  for (let k = 0; k < 11; k++) {
    const a = k / 11 * 5.2, pts = [0, 1, 2, 3].map(i => { const q = a + i * .2, r = .36 + entre(-.05, .05); return new THREE.Vector3(-1.52 + Math.cos(q) * r, .045 + entre(-.015, .03), -2.45 + Math.sin(q) * r * .85); });
    g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 14, entre(.022, .042), 7), trapos[k % 5]));
  }

  // vasilhas improvisadas, ração e água
  n.bw = grupo(g);
  const vasilha = (x, z, r0, r1, h, m) => { const v = new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, 24, 1, true), m); v.material.side = THREE.DoubleSide; v.position.set(x, h / 2, z); n.bw.add(v); cil(n.bw, r1, r1, .008, m, x, .004, z, 24); const aro = new THREE.Mesh(new THREE.TorusGeometry(r0, .007, 8, 32), m); aro.rotation.x = Math.PI / 2; aro.position.set(x, h, z); n.bw.add(aro); };
  vasilha(-.28, -.6, .13, .1, .075, mat(E.metal('#7a6a50', 40), { metalness: .4 }));
  vasilha(.24, -.62, .14, .11, .055, mat(E.metal('#9a978a', 30), { metalness: .5 }));
  const graoG = new THREE.DodecahedronGeometry(.014, 0), mGrao = liso(0x8a5a32, { roughness: .85 }), racao = grupo(n.bw, -.28, .012, -.6);
  for (let i = 0; i < 110; i++) { const a = R() * 6.28, r = Math.sqrt(R()) * .09, o = new THREE.Mesh(graoG, mGrao); o.position.set(Math.cos(a) * r, R() * .05 * (1 - r / .1), Math.sin(a) * r); o.rotation.set(R() * 3, R() * 3, 0); racao.add(o); }
  for (let i = 0; i < 9; i++) { const o = new THREE.Mesh(graoG, mGrao); o.position.set(-.28 + entre(-.24, .24), .01, -.6 + entre(-.2, .2)); n.bw.add(o); }
  const agua = new THREE.Mesh(new THREE.CircleGeometry(.125, 32), new THREE.MeshStandardMaterial({ color: 0x4a6a80, roughness: .05, metalness: .5, transparent: true, opacity: .85 })); agua.rotation.x = -Math.PI / 2; agua.position.set(.24, .04, -.62); n.bw.add(agua);
  n.encher = a => { racao.visible = a > 0; racao.scale.set(1, Math.max(.05, Math.min(1, a)), 1); agua.visible = a >= 1; };

  // papéis, entulho, caixa
  for (let i = 0; i < 12; i++) plano(g, .21, .29, mFolha, entre(-.9, 1.8), .008 + i * .0003, entre(-2.2, 2), R() * 6, -Math.PI / 2);
  const pedra = new THREE.DodecahedronGeometry(1, 0), mEnt = liso(0x5c5b50, { roughness: 1 });
  [[2, -.1], [-1.9, 2.1]].forEach(([x, z]) => { for (let i = 0; i < 18; i++) { const s = entre(.012, .06), o = new THREE.Mesh(pedra, mEnt); o.scale.set(s, s * .6, s); o.position.set(x + entre(-.18, .18), s * .4, z + entre(-.25, .25)); o.rotation.y = R() * 6; g.add(o); } });
  const cx = criarCaixaPapelao(THREE); cx.scale.setScalar(.34); cx.position.set(-1.8, 0, 2.02); cx.rotation.y = .5; g.add(cx);

  g.add(new THREE.HemisphereLight(0x42507a, 0x14120e, .8));
  g.traverse(o => { if (o.isMesh && !o.material.transparent && !o.material.isMeshBasicMaterial) { o.castShadow = true; o.receiveShadow = true; } });
  n.encher(1);
  n.upd = t => { const p = cg.attributes.position, aberta = Math.min(1, Math.abs(n.win2.rotation.y)); for (let i = 0; i < p.count; i++) { const x = base[i * 3], y = base[i * 3 + 1], solto = (.775 - y) / 1.55; p.setZ(i, .028 * Math.sin(x * 34) + aberta * solto * .13 * (1 + Math.sin(t * 2.2 + y * 3 + x * 4)) ); } p.needsUpdate = true; cg.computeVertexNormals(); };
  n.upd(0);
  return { g, n };
}
