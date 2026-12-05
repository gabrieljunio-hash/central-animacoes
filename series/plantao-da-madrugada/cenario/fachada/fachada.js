// Frente do hospital — estilo da série. Mesmas posições da cena antiga "noite": portão z=-18, prédio z=-25, poste (3.5,-12).
// n.portao(a) abre o portão (0..1), n.portas(a) abre a entrada, n.janela (luz no 3º andar, .visible), n.upd(t) chuva e poste.
import { criarEstilo } from '../../estilo/estilo.js';

export function criarFachada(THREE, opcoes = {}) {
  const E = criarEstilo(THREE, 61), { R, entre, canvas, nuvens, manchas, riscos, grao, mat, liso, caixa, cil, plano, grupo } = E;
  const g = new THREE.Group(), n = {}; g.name = 'fachada';
  const tex = (w, h, base, fn) => canvas(w, h, c => { c.fillStyle = base; c.fillRect(0, 0, w, h); fn && fn(c); });
  const rep = (t, x, y) => { const k = t.clone(); k.repeat.set(x, y); k.needsUpdate = true; return k; };

  // reboco velho com escorridos, musgo e trincas
  const reboco = base => tex(1024, 1024, base, c => {
    nuvens(c, 90, 30, 200, '35,32,24', .12, .35); nuvens(c, 30, 30, 120, '170,160,135', .06, .16);
    for (let i = 0; i < 120; i++) { const x = R() * 1024, y = R() * 900, gr = c.createLinearGradient(0, y, 0, y + entre(80, 380)); gr.addColorStop(0, `rgba(25,22,14,${entre(.15, .4)})`); gr.addColorStop(1, 'rgba(25,22,14,0)'); c.fillStyle = gr; c.fillRect(x, y, entre(3, 16), 380); }
    manchas(c, 70, 6, 34, '120,108,90', .25, .55); manchas(c, 160, 2, 9, '30,46,30', .25, .5);
    c.strokeStyle = 'rgba(15,12,10,.6)'; for (let i = 0; i < 26; i++) { let x = R() * 1024, y = R() * 1024; c.lineWidth = entre(.6, 2.2); c.beginPath(); c.moveTo(x, y); for (let k = 0; k < 9; k++) { x += entre(-24, 24); y += entre(4, 34); c.lineTo(x, y); } c.stroke(); }
    grao(c, 60000, .1);
  });
  const tPar = reboco('#77736a');
  const mPar = mat(rep(tPar, 2.4, 1.1), { roughness: .95, bumpScale: 2 }), mAla = mat(rep(tPar, 1, .8), { roughness: .95, color: 0xb4b0a8 });
  const tCon = tex(512, 512, '#6d6a63', c => { nuvens(c, 50, 20, 110, '25,24,20', .15, .4); manchas(c, 60, 2, 12, '30,42,30', .2, .45); grao(c, 40000, .14); });
  const mCon = mat(tCon, { roughness: .9, bumpScale: 2 }), mFer = mat(E.metal('#2b2c2e', 140), { metalness: .7, roughness: .55 }), mMad = mat(E.madeira('#3a281b'), { roughness: .75 });
  const mTabua = mat(E.madeira('#5a4330'), { roughness: .9 });

  // chão: terra/asfalto molhado e caminho de lajes
  const tChao = tex(1024, 1024, '#25261f', c => { nuvens(c, 120, 20, 130, '8,9,6', .2, .5); nuvens(c, 50, 20, 80, '70,66,45', .1, .25); riscos(c, 1800, 14, '110,112,72', .15, .4); manchas(c, 900, 1, 4, '130,125,110', .15, .4); grao(c, 70000, .12); });
  plano(g, 60, 60, mat(rep(tChao, 10, 10), { roughness: .8, bumpScale: 3 }), 0, 0, -12, 0, -Math.PI / 2);
  const tLaje = tex(512, 512, '#46484a', c => { nuvens(c, 40, 20, 100, '10,12,14', .2, .45); c.strokeStyle = 'rgba(8,8,8,.85)'; c.lineWidth = 5; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(0, i * 128); c.lineTo(512, i * 128); c.stroke(); for (let k = 0; k < 3; k++) { const x = k * 190 + (i % 2) * 90; c.beginPath(); c.moveTo(x, i * 128); c.lineTo(x + entre(-8, 8), i * 128 + 128); c.stroke(); } } manchas(c, 30, 2, 14, '40,52,34', .3, .6); grao(c, 30000, .14); });
  plano(g, 4.4, 27, mat(rep(tLaje, 1.4, 9), { roughness: .42, bumpScale: 3 }), 0, .012, -8.5, 0, -Math.PI / 2);
  // poças suaves
  const tPoca = tex(256, 256, '#000', c => { for (let i = 0; i < 14; i++) { const x = entre(70, 186), y = entre(70, 186), r = entre(20, 60), gr = c.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(255,255,255,.7)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gr; c.fillRect(x - r, y - r, r * 2, r * 2); } });
  const mPoca = new THREE.MeshStandardMaterial({ color: 0x151b24, roughness: .06, metalness: .6, transparent: true, alphaMap: tPoca, depthWrite: false });
  [[-.8, -3, 2.2], [1.1, -8, 1.6], [-1.4, -13, 2.4], [.9, -16, 1.4], [3, -11, 2.6], [-4, -6, 3]].forEach(([x, z, s]) => plano(g, s, s * entre(.8, 1.5), mPoca, x, .02, z, 0, -Math.PI / 2));

  // janelas: moldura, vidro sujo/quebrado, algumas com tábuas
  const vidro = quebrado => tex(256, 320, '#0b0f15', c => { const gr = c.createLinearGradient(0, 0, 256, 320); gr.addColorStop(0, 'rgba(90,110,140,.35)'); gr.addColorStop(.5, 'rgba(90,110,140,0)'); c.fillStyle = gr; c.fillRect(0, 0, 256, 320); nuvens(c, 20, 20, 90, '95,85,60', .08, .25); if (quebrado) { const x = entre(60, 200), y = entre(60, 260); c.fillStyle = '#010101'; c.beginPath(); for (let i = 0; i < 11; i++) { const a = i / 11 * 6.283, r = entre(20, 75); c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } c.fill(); c.strokeStyle = 'rgba(170,185,200,.55)'; for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + entre(-170, 170), y + entre(-190, 190)); c.stroke(); } } grao(c, 6000, .1); });
  const vidros = [vidro(false), vidro(false), vidro(true), vidro(true)].map(t => mat(t, { roughness: .18, metalness: .4 }));
  function janela(x, y, z, w = 1.2, h = 1.7) {
    const j = grupo(g, x, y, z);
    plano(j, w, h, vidros[R() * 4 | 0], 0, 0, .02);
    [-1, 1].forEach(s => caixa(j, .1, h + .1, .14, mCon, s * (w / 2 + .03), 0, .05));
    caixa(j, w + .3, .16, .2, mCon, 0, h / 2 + .09, .08); caixa(j, w + .34, .1, .28, mCon, 0, -h / 2 - .06, .12);
    caixa(j, .045, h, .05, mFer, 0, 0, .05); caixa(j, w, .045, .05, mFer, 0, .18, .05);
    if (R() < .2) for (let i = 0; i < 3; i++) caixa(j, w + .28, .2, .04, mTabua, entre(-.05, .05), (i - 1) * .48 + entre(-.08, .08), .13).rotation.z = entre(-.18, .18);
  }
  // bloco central e alas
  caixa(g, 18, 12, 6, mPar, 0, 6, -28);
  [-1, 1].forEach(s => { caixa(g, 8, 9, 6, mAla, s * 13, 4.5, -29.5); caixa(g, 8.4, .4, 6.4, mCon, s * 13, 9.1, -29.5); [-2.4, 0, 2.4].forEach(dx => [2.2, 4.9, 7.4].forEach(y => janela(s * 13 + dx, y, -26.48, 1.1, 1.5))); });
  [.35, 4.2, 7.1, 12.1].forEach((y, i) => caixa(g, 18.5, i === 3 ? .55 : i ? .22 : .7, 6.4, mCon, 0, y, -28));
  caixa(g, 7, 1.2, .5, mCon, 0, 12.9, -25.1); caixa(g, .22, 1.3, .18, mFer, 0, 13.9, -25.1); caixa(g, .8, .22, .18, mFer, 0, 14.15, -25.1);
  [-7.4, -5, -2.6, 2.6, 5, 7.4].forEach(x => [2.35, 5.75, 9.2].forEach(y => janela(x, y, -24.98)));
  [-1.1, 1.1].forEach(x => janela(x, 9.2, -24.98));
  n.janela = plano(g, 1.12, 1.62, new THREE.MeshBasicMaterial({ color: 0xffc46a, transparent: true, opacity: .8 }), -2.6, 9.2, -24.93); n.janela.visible = false;
  // canos e trepadeira
  [-8.6, 8.6].forEach(x => { cil(g, .08, .08, 11.6, mFer, x, 5.9, -24.88, 10); [2, 5, 8, 11].forEach(y => caixa(g, .26, .07, .2, mFer, x, y, -24.9)); });
  const mFolha = liso(0x1c2a18, { roughness: .9, side: THREE.DoubleSide }), folha = new THREE.PlaneGeometry(.13, .16), hera = new THREE.InstancedMesh(folha, mFolha, 1400), o = new THREE.Object3D();
  for (let i = 0; i < 1400; i++) { const lado = i % 3 ? -1 : 1, alto = Math.pow(R(), 1.7) * (lado < 0 ? 9 : 5); o.position.set(lado * (8.9 - Math.abs(R() - R()) * 2.8 * (1 - alto / 11)), alto + .1, -24.9 + R() * .1); o.rotation.set(entre(-.6, .6), entre(-.6, .6), entre(0, 6.3)); o.updateMatrix(); hera.setMatrixAt(i, o.matrix); } g.add(hera);

  // pórtico: degraus, colunas, marquise, portas e placa
  for (let i = 0; i < 3; i++) caixa(g, 8 - i * .5, .16, 3.6 - i * .45, mCon, 0, .08 + i * .16, -23.4 - i * .22);
  [-3.4, -1.55, 1.55, 3.4].forEach(x => { cil(g, .22, .27, 3.5, mCon, x, 2.2, -22.9, 20); caixa(g, .7, .22, .7, mCon, x, .55, -22.9); caixa(g, .66, .2, .66, mCon, x, 4, -22.9); });
  caixa(g, 8, .5, 3, mCon, 0, 4.35, -23.7); caixa(g, 8.3, .16, 3.25, mCon, 0, 4.66, -23.7);
  const tPlaca = tex(1024, 128, '#4a332a', c => { nuvens(c, 30, 20, 90, '20,12,6', .2, .5); c.font = 'bold 66px serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#cdbb9c'; c.fillText('HOSPITAL SÃO MIGUEL', 512, 68); manchas(c, 60, 3, 14, '74,51,42', .5, 1); riscos(c, 60, 60, '10,6,4', .3, .6); });
  plano(g, 5.6, .7, mat(tPlaca, { roughness: .8 }), 0, 4.36, -22.18);
  plano(g, 2.7, 3.2, liso(0x020202), 0, 2.05, -24.97);
  caixa(g, 3, .22, .24, mCon, 0, 3.76, -24.9); [-1, 1].forEach(s => caixa(g, .18, 3.25, .24, mCon, s * 1.42, 2.05, -24.9));
  const folhas = [-1, 1].map(s => { const p = grupo(g, s * 1.32, .48, -24.88); caixa(p, 1.31, 3.14, .09, mMad, -s * .655, 1.57, 0); [.65, 1.65].forEach(y => caixa(p, .9, .75, .03, mTabua, -s * .655, y, .055)); caixa(p, .8, .7, .02, vidros[2], -s * .655, 2.6, .055); caixa(p, .05, .34, .08, mFer, -s * 1.16, 1.5, .08); return p; });
  n.portas = a => folhas.forEach((p, i) => p.rotation.y = (i ? 1 : -1) * a * 1.4);

  // muro com grade e portão de ferro
  const barra = (pai, x, h) => { cil(pai, .022, .022, h, mFer, x, h / 2, 0, 8); const p = new THREE.Mesh(new THREE.ConeGeometry(.045, .16, 6), mFer); p.position.set(x, h + .07, 0); pai.add(p); };
  [-1, 1].forEach(s => {
    caixa(g, 11.6, .6, .4, mAla, s * 8.4, .3, -18); const gr = grupo(g, 0, 0, -18); for (let x = 2.85; x < 14; x += .22) barra(gr, s * x, 2.35 + entre(-.02, .02)); [.8, 2.05].forEach(y => caixa(g, 11.5, .06, .06, mFer, s * 8.4, y, -18));
    caixa(g, .55, 3.2, .55, mCon, s * 2.4, 1.6, -18); caixa(g, .72, .18, .72, mCon, s * 2.4, 3.28, -18); const bola = new THREE.Mesh(new THREE.SphereGeometry(.2, 20, 14), mCon); bola.position.set(s * 2.4, 3.55, -18); g.add(bola);
  });
  const meias = [-1, 1].map(s => { const p = grupo(g, s * 2.12, 0, -18); for (let x = .12; x < 2.1; x += .19) barra(p, -s * x, 2.2 + .4 * Math.sin(x / 2.1 * 1.5708)); [.25, 1.1, 2.05].forEach(y => caixa(p, 2.08, .07, .06, mFer, -s * 1.05, y, 0)); caixa(p, .07, 2.4, .08, mFer, -s * .05, 1.2, 0); return p; });
  n.portao = a => { meias[0].rotation.y = .12 + a * 1.35; meias[1].rotation.y = -.18 - a * 1.35; }; n.portao(0);

  // poste
  cil(g, .06, .11, 5, mFer, 3.5, 2.5, -12, 12); caixa(g, .8, .07, .07, mFer, 3.15, 5, -12); cil(g, .12, .3, .22, mFer, 2.8, 4.93, -12);
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(.13, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffd9a0 })); lamp.position.set(2.8, 4.8, -12); g.add(lamp);
  const luz = new THREE.PointLight(0xffbe70, 40, 20, 1.6); luz.position.set(2.8, 4.65, -12); g.add(luz);

  // árvores secas
  const mTronco = mat(E.madeira('#26201a'), { roughness: 1, bumpScale: 4 });
  function galho(pai, len, r, nivel) { const m = cil(pai, r * .6, r, len, mTronco, 0, len / 2, 0, 7); if (!nivel) return m; const k = nivel > 2 ? 3 : 2; for (let i = 0; i < k; i++) { const p = grupo(pai, 0, len * entre(.6, 1), 0, entre(0, 6.3)); p.rotation.z = entre(.35, 1); galho(p, len * entre(.6, .78), r * .55, nivel - 1); } }
  [[-8, -12, 1.2], [9, -14, 1.4], [-12, -22, 1.6], [12.5, -21, 1.3], [-6, -4, 1], [7.5, -3, 1.1]].forEach(([x, z, s]) => galho(grupo(g, x, 0, z, entre(0, 6)), 2.1 * s, .2 * s, 4));
  // mato e entulho
  const tufo = new THREE.ConeGeometry(.018, .3, 3), mato = new THREE.InstancedMesh(tufo, liso(0x3a3d24, { roughness: 1 }), 2600);
  for (let i = 0; i < 2600; i++) { const s = R() < .5 ? -1 : 1, muro = R() < .35; o.position.set(s * (muro ? entre(2.8, 12) : entre(2.15, 2.2) + Math.pow(R(), 2) * 8), .1, muro ? -17.65 + R() * .4 : entre(-22, 3)); o.rotation.set(entre(-.5, .5), 0, entre(-.5, .5)); o.scale.setScalar(entre(.5, 1.5)); o.updateMatrix(); mato.setMatrixAt(i, o.matrix); } g.add(mato);
  for (let i = 0; i < 60; i++) caixa(g, entre(.05, .22), entre(.03, .1), entre(.05, .2), mCon, entre(-5, 5), .05, entre(-22.4, -19)).rotation.set(entre(-.3, .3), entre(0, 6), 0);

  // chuva
  const N = opcoes.chuva === false ? 0 : 1400, pos = new Float32Array(N * 6), base = [];
  for (let i = 0; i < N; i++) base.push([entre(-14, 14), R() * 10, entre(-30, 4)]);
  const gc = new THREE.BufferGeometry(); gc.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const chuva = new THREE.LineSegments(gc, new THREE.LineBasicMaterial({ color: 0x9fb8d0, transparent: true, opacity: .28 })); chuva.frustumCulled = false; g.add(chuva);
  n.upd = t => {
    base.forEach(([x, y, z], i) => { const h = (((y - t * 9) % 10) + 10) % 10; pos.set([x, h, z, x + .02, h + .28, z], i * 6); }); gc.attributes.position.needsUpdate = true;
    luz.intensity = 40 * (Math.sin(t * 13) + Math.sin(t * 31) > 1.6 ? .25 : 1); lamp.visible = luz.intensity > 20;
  };
  n.upd(0);
  return { g, n };
}
