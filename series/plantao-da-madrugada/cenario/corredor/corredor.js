// Corredor — estilo da série. Medidas do SET.corr do motor: 3 x 24 x 3 m, z de +12 a -12.
// n.sl = [porta, lado, z]; n.pf = porta do fundo; n.upd(t) pisca as luzes. O fundo é o elevador: use opcoes.fundo = false e some ../elevador/.
import { criarEstilo } from '../../estilo/estilo.js';
import { criarCamaDeFerro } from '../../assets/cama-de-ferro.js';
import { criarCadeiraDeRodas } from '../../assets/cadeira-de-rodas.js';

export function criarCorredor(THREE, opcoes = {}) {
  const E = criarEstilo(THREE, 33), { R, entre, canvas, nuvens, manchas, riscos, grao, mat, liso, caixa, cil, plano, grupo } = E;
  const g = new THREE.Group(), n = { sl: [] }; g.name = 'corredor';
  const abertas = opcoes.abertas !== false;
  const tPar = canvas(1024, 1024, c => {
    c.fillStyle = '#6b6a5a'; c.fillRect(0, 0, 1024, 1024); nuvens(c, 90, 60, 200, '35,40,28', .1, .3);
    for (let i = 0; i < 18; i++) { const h = entre(200, 600), q = c.createLinearGradient(0, 0, 0, h); q.addColorStop(0, 'rgba(40,32,18,.45)'); q.addColorStop(1, 'rgba(40,32,18,0)'); c.fillStyle = q; c.fillRect(R() * 1024, 0, entre(30, 90), h); }
    manchas(c, 200, 3, 12, '18,38,24', .2, .45); riscos(c, 60, 90, '15,14,10', .2, .5); grao(c, 50000, .08);
    c.fillStyle = 'rgba(30,55,52,.75)'; c.fillRect(0, 660, 1024, 364); c.fillStyle = '#1d1b15'; c.fillRect(0, 654, 1024, 12); c.fillRect(0, 960, 1024, 64); manchas(c, 90, 3, 16, '120,115,95', .15, .4);
  });
  const tPiso = canvas(1024, 1024, c => {
    c.fillStyle = '#15150f'; c.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const v = entre(54, 74) | 0; c.fillStyle = `rgb(${v},${v + 2},${v - 4})`; c.fillRect(i * 128 + 3, j * 128 + 3, 122, 122); }
    nuvens(c, 90, 40, 150, '18,14,8', .15, .45); riscos(c, 120, 140, '140,140,128', .08, .22); manchas(c, 90, 2, 9, '10,8,5', .3, .7);
  });
  const tTeto = canvas(1024, 1024, c => {
    c.fillStyle = '#57574d'; c.fillRect(0, 0, 1024, 1024); nuvens(c, 24, 60, 190, '70,48,18', .3, .55); manchas(c, 120, 3, 12, '18,36,22', .25, .55);
    c.fillStyle = '#1a1a14'; for (let k = 0; k <= 4; k++) { c.fillRect(k * 256 - 5, 0, 10, 1024); c.fillRect(0, k * 256 - 5, 1024, 10); }
  });
  const rep = (t, x, y) => { const c = t.clone(); c.needsUpdate = true; c.repeat.set(x, y); return c; };
  plano(g, 3, 24, mat(rep(tPiso, 3 / 2.4, 10), { roughness: .55 }), 0, 0, 0, 0, -Math.PI / 2);
  plano(g, 3, 24, mat(rep(tTeto, 3 / 2.4, 10), { roughness: 1 }), 0, 3, 0, 0, Math.PI / 2);

  const mMad = mat(E.madeira('#43342a'), { roughness: .65 }), mEsc = mat(E.madeira('#2a2016')), mFer = mat(E.metal('#6d737a', 60), { metalness: .7, roughness: .45 });
  const mVidro = liso(0x0a0f12, { roughness: .1, metalness: .5 }), mQuarto = mat(rep(tPar, .6, 1), { color: 0x77808a }), mChao = mat(rep(tPiso, 1, 1));
  const portas = { '-1': [8, 3, -2], 1: [10.5, 5.5, .5] };
  const aberta = (s, z) => abertas && (s < 0 ? z !== 8 : z !== 10.5);
  function folha(s, z) {
    const p = grupo(g, s * 1.46, 0, z + .475); // dobradiça
    caixa(p, .06, 2.1, .95, mMad, 0, 1.05, -.475); [[.55, .8], [1.55, .8]].forEach(([y, h]) => caixa(p, .08, h, .65, mEsc, 0, y, -.475));
    caixa(p, .09, .4, .3, mVidro, 0, 1.65, -.475); caixa(p, .12, .03, .14, mFer, -s * .03, 1.05, -.82);
    return p;
  }
  [-1, 1].forEach(s => {
    // parede com vãos de verdade
    let z0 = -12;
    const trecho = (a, b, y0 = 0, y1 = 3) => { const w = b - a, h = y1 - y0, t = tPar.clone(); t.needsUpdate = true; t.repeat.set(w / 3, h / 3); t.offset.set(a / 3, y0 / 3); plano(g, w, h, mat(t, { roughness: .92 }), s * 1.5, (y0 + y1) / 2, (a + b) / 2, -s * Math.PI / 2); };
    [...portas[s]].sort((a, b) => a - b).forEach(z => {
      trecho(z0, z - .5); trecho(z - .5, z + .5, 2.15, 3); z0 = z + .5;
      [-.53, .53].forEach(d => caixa(g, .1, 2.2, .07, mEsc, s * 1.49, 1.1, z + d)); caixa(g, .1, .08, 1.13, mEsc, s * 1.49, 2.19, z);
      const p = folha(s, z); n.sl.push([p, s, z]);
      if (aberta(s, z)) {
        p.rotation.y = -s * 1.35; // abre para dentro do quarto
        const q = grupo(g, s * 1.5, 0, z);
        plano(q, 2.4, 3, mQuarto, s * 2.2, 1.5, 0, -s * Math.PI / 2); [-1.2, 1.2].forEach(d => plano(q, 2.2, 3, mQuarto, s * 1.1, 1.5, d, d < 0 ? 0 : Math.PI));
        plano(q, 2.2, 2.4, mChao, s * 1.1, .002, 0, 0, -Math.PI / 2);
        const cama = criarCamaDeFerro(THREE); cama.position.set(s * 1.5, 0, -.15); cama.rotation.y = entre(-.15, .15); q.add(cama);
        const l = new THREE.PointLight(0x6f8cdc, 3, 3.5, 2); l.position.set(s * 1.4, 2.2, .5); q.add(l);
      }
    });
    trecho(z0, 12);
    [1, .94].forEach(y => { let a = -12; [...portas[s]].sort((x, y) => x - y).concat(99).forEach(z => { const b = Math.min(z - .6, 12); if (b > a) cil(g, .022, .022, b - a, mFer, s * 1.44, y, (a + b) / 2, 8).rotation.x = Math.PI / 2; a = z + .6; }); });
  });
  if (opcoes.portaFim) {
    // porta no fim do corredor (a mesma do quarto de paciente). n.fim(0..1) abre devagar; n.bater(s) = batida, s em segundos
    const pedaco = (x0, x1, y0, y1) => { const t = tPar.clone(); t.needsUpdate = true; t.repeat.set((x1 - x0) / 3, (y1 - y0) / 3); t.offset.set((x0 + 1.5) / 3, y0 / 3); plano(g, x1 - x0, y1 - y0, mat(t, { roughness: .92 }), (x0 + x1) / 2, (y0 + y1) / 2, -12); };
    pedaco(-1.5, -.6, 0, 3); pedaco(.6, 1.5, 0, 3); pedaco(-.6, .6, 2.25, 3);
    [-.6, .6].forEach(x => caixa(g, .1, 2.25, .18, mEsc, x, 1.125, -12)); caixa(g, 1.3, .1, .18, mEsc, 0, 2.25, -12);
    const porta = grupo(g, -.54, 0, -12), mP = mat(E.madeira('#5a4530'), { roughness: .7 });
    caixa(porta, 1.08, 2.18, .06, mP, .54, 1.09, 0); [.55, 1.15].forEach(y => caixa(porta, .76, .42, .012, mEsc, .54, y, .036));
    caixa(porta, .34, .34, .01, mVidro, .54, 1.72, .036); cil(porta, .028, .028, .06, mFer, .95, 1.04, .06).rotation.x = Math.PI / 2; caixa(porta, .13, .025, .025, mFer, .9, 1.04, .09);
    // o que se vê pela fresta: quarto escuro com luar
    const escuro = mat(rep(tPar, .6, 1), { color: 0x59647a });
    plano(g, 1.8, 3, new THREE.MeshBasicMaterial({ color: 0x0b1322 }), 0, 1.5, -14.2); plano(g, .5, .9, new THREE.MeshBasicMaterial({ color: 0x4a68a8 }), .1, 1.6, -14.19);
    [-.9, .9].forEach(x => plano(g, 2.2, 3, escuro, x, 1.5, -13.1, x < 0 ? Math.PI / 2 : -Math.PI / 2)); plano(g, 1.8, 2.2, mChao, 0, .002, -13.1, 0, -Math.PI / 2);
    const luar = new THREE.PointLight(0x6f8cdc, 5, 4, 1.6); luar.position.set(.2, 2, -13.4); g.add(luar);
    // poeira que salta do batente na pancada
    const N = 160, base = [], geo = new THREE.BufferGeometry(); for (let i = 0; i < N; i++) base.push([entre(-.65, .65), R() < .65 ? 2.22 : entre(.2, 2.2), entre(-.2, .2), entre(.1, .6), entre(.2, 1)]);
    geo.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(N * 3), 3));
    const mPo = new THREE.PointsMaterial({ color: 0x9a8f7a, size: .022, transparent: true, opacity: 0, depthWrite: false }), po = new THREE.Points(geo, mPo); po.frustumCulled = false; g.add(po);
    n.fim = a => { mPo.opacity = 0; porta.rotation.y = a * a * (3 - 2 * a) * 1.7; };
    n.bater = s => {
      const T = .22; let ang = .75; // entreaberta antes da pancada
      if (s >= 0) ang = s < T ? .75 * (1 - (s / T) ** 3) : Math.abs(Math.sin((s - T) * 26)) * .07 * Math.exp(-(s - T) * 7);
      porta.rotation.y = ang;
      const d = s - T, p = geo.attributes.position; mPo.opacity = d > 0 ? Math.max(0, .8 - d * .5) : 0;
      base.forEach(([x, y, z, vz, vy], i) => p.setXYZ(i, x * (1 + Math.max(0, d) * .15), Math.max(.01, y - Math.max(0, d) ** 2 * vy * 1.4), -11.9 + z * .2 + vz * (1 - Math.exp(-Math.max(0, d) * 3)) * .5)); p.needsUpdate = true;
    };
    n.fim(0);
  } else if (opcoes.fundo !== false) plano(g, 3, 3, mat(rep(tPar, 1, 1)), 0, 1.5, -12, 0);
  plano(g, 3, 3, mat(rep(tPar, 1, 1)), 0, 1.5, 12, Math.PI);
  n.pf = grupo(g, -1.46, 0, -8.4); caixa(n.pf, .06, 2.1, .95, mMad, 0, 1.05, .475);

  // canos no teto, luzes vermelhas
  [[.9, .09], [1.15, .045], [-1.2, .06]].forEach(([x, r]) => { cil(g, r, r, 24, mFer, x, 2.84, 0, 12).rotation.x = Math.PI / 2; for (let z = -11; z < 12; z += 3) { cil(g, r + .015, r + .015, .08, mEsc, x, 2.84, z, 12).rotation.x = Math.PI / 2; caixa(g, .02, 3 - 2.84, .04, mFer, x, 2.93, z); } });
  const luzes = [];
  for (let z = 9; z > -12; z -= 6) {
    caixa(g, .56, .05, .26, mFer, 0, 2.97, z);
    const m = new THREE.MeshStandardMaterial({ color: 0x551512, emissive: 0xff3b2e, emissiveIntensity: 1.4 }); caixa(g, .46, .06, .17, m, 0, 2.93, z);
    for (let k = -2; k <= 2; k++) caixa(g, .012, .09, .2, mFer, k * .11, 2.915, z);
    const l = new THREE.PointLight(0xff3b2e, 6, 7, 2); l.position.set(0, 2.7, z); g.add(l); luzes.push([l, m, z]);
  }

  // relógio, placa, macas, cadeira, papéis, umidade
  const tRel = canvas(256, 256, c => { c.fillStyle = '#cfc8b0'; c.fillRect(0, 0, 256, 256); nuvens(c, 12, 30, 90, '100,75,30', .15, .35); c.translate(128, 128); c.fillStyle = '#222'; for (let i = 0; i < 12; i++) { c.save(); c.rotate(i * Math.PI / 6); c.fillRect(-3, -114, 6, 18); c.restore(); } [[(11 + 47 / 60) * Math.PI / 6, 62, 10], [47 * Math.PI / 30, 96, 6]].forEach(([a, l, w]) => { c.save(); c.rotate(a); c.fillRect(-w / 2, -l, w, l + 10); c.restore(); }); });
  const rel = grupo(g, -1.47, 2.4, 6, Math.PI / 2); cil(rel, .27, .27, .05, mFer, 0, 0, 0, 32).rotation.x = Math.PI / 2; const f = new THREE.Mesh(new THREE.CircleGeometry(.24, 40), mat(tRel)); f.position.z = .028; rel.add(f);
  const tAla = canvas(512, 160, c => { c.fillStyle = '#2f4f4a'; c.fillRect(0, 0, 512, 160); c.fillStyle = '#d8d2c0'; c.font = 'bold 90px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('ALA B →', 256, 80); nuvens(c, 14, 20, 80, '45,30,10', .2, .5); riscos(c, 40, 60, '0,0,0', .2, .5); });
  caixa(grupo(g, 1.47, 2.3, 2.5, -Math.PI / 2), .9, .28, .025, mat(tAla));
  const mCol = mat(E.tecido('#a9a38a'), { roughness: .95 }), mBor = liso(0x101113);
  [[-1.05, -5, .08], [1.05, 3.8, -.08]].forEach(([x, z, ry]) => { const m = grupo(g, x, 0, z, ry); caixa(m, .62, .03, 1.8, mFer, 0, .59, 0); caixa(m, .6, .12, 1.76, mCol, 0, .665, 0); caixa(m, .45, .1, .3, mCol, 0, .77, -.66); [-.3, .3].forEach(a => { cil(m, .018, .018, 1.84, mFer, a, .57, 0).rotation.x = Math.PI / 2; [-.8, .8].forEach(b => { cil(m, .02, .02, .46, mFer, a, .33, b); cil(m, .075, .075, .045, mBor, a, .075, b).rotation.z = Math.PI / 2; }); }); });
  const wc = criarCadeiraDeRodas(THREE); wc.position.set(.85, 0, -7); wc.rotation.y = -.7; g.add(wc); n.wc = wc;
  const mFolha = mat(E.papel(), { color: 0xa39c8a });
  for (let i = 0; i < 34; i++) plano(g, .21, .29, mFolha, entre(-1.3, 1.3), .008 + i * .0002, entre(-11, 11), R() * 6, -Math.PI / 2);

  g.add(new THREE.HemisphereLight(0x3a456a, 0x14100e, .7));
  g.traverse(o => { if (o.isMesh && !o.material.transparent) { o.castShadow = true; o.receiveShadow = true; } });
  n.upd = t => luzes.forEach(([l, m, z]) => { const falha = z === -3 && Math.sin(t * 29) * Math.sin(t * 4.1) > .4; l.intensity = falha ? .4 : 6; m.emissiveIntensity = falha ? .1 : 1.4; });
  return { g, n };
}
