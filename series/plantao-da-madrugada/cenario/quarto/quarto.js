// Quarto de paciente (aparição) — estilo da série. 5 x 6,5 x 3 m. Porta em z=+3 (parede x=0), janela no fundo z=-3,5.
// n.porta(a) abre devagar (0..1), n.apagao(on), n.cortina, n.upd(t). A aparição fica em (0, 0, -2.7), virada para a janela (rotation.y = PI).
import { criarEstilo } from '../../estilo/estilo.js';
import { criarCamaDeFerro } from '../../assets/cama-de-ferro.js';
import { criarCadeiraDeRodas } from '../../assets/cadeira-de-rodas.js';
import { criarCadeiraPintada } from '../../assets/cadeira-pintada.js';

export function criarQuarto(THREE) {
  const E = criarEstilo(THREE, 97), { R, entre, canvas, nuvens, manchas, riscos, grao, mat, liso, caixa, cil, plano, grupo } = E;
  const g = new THREE.Group(), n = {}; g.name = 'quarto';
  const tex = (w, h, base, fn) => canvas(w, h, c => { c.fillStyle = base; c.fillRect(0, 0, w, h); fn && fn(c); });

  // paredes: reboco em cima, meia parede pintada, escorridos, mofo e tinta descascada
  const tPar = tex(1024, 1024, '#8a8876', c => {
    c.fillStyle = '#4f6258'; c.fillRect(0, 620, 1024, 404); c.fillStyle = '#2c2a22'; c.fillRect(0, 612, 1024, 12);
    nuvens(c, 80, 30, 180, '45,40,25', .1, .32);
    for (let i = 0; i < 70; i++) { const x = R() * 1024, y = R() * 300, gr = c.createLinearGradient(0, y, 0, y + 420); gr.addColorStop(0, `rgba(55,40,16,${entre(.15, .4)})`); gr.addColorStop(1, 'rgba(55,40,16,0)'); c.fillStyle = gr; c.fillRect(x, y, entre(3, 15), 420); }
    manchas(c, 50, 8, 36, '150,142,118', .5, .85); manchas(c, 25, 5, 20, '90,80,62', .5, .8); manchas(c, 220, 2, 7, '22,34,20', .2, .5); nuvens(c, 16, 40, 120, '15,25,12', .3, .55);
    c.strokeStyle = 'rgba(18,14,10,.55)'; for (let i = 0; i < 18; i++) { let x = R() * 1024, y = R() * 800; c.lineWidth = entre(.6, 2); c.beginPath(); c.moveTo(x, y); for (let k = 0; k < 8; k++) { x += entre(-24, 24); y += entre(5, 32); c.lineTo(x, y); } c.stroke(); }
    grao(c, 60000, .09);
  });
  const mPar = mat(tPar, { roughness: .95, bumpScale: 1.6 });
  const tPiso = tex(1024, 1024, '#7a7668', c => { for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { c.fillStyle = (i + j) % 2 ? '#55584e' : '#8b877a'; c.fillRect(i * 128, j * 128, 128, 128); } c.strokeStyle = 'rgba(15,12,8,.8)'; c.lineWidth = 4; for (let i = 0; i <= 8; i++) { c.beginPath(); c.moveTo(i * 128, 0); c.lineTo(i * 128, 1024); c.moveTo(0, i * 128); c.lineTo(1024, i * 128); c.stroke(); } nuvens(c, 90, 30, 160, '30,22,10', .15, .4); riscos(c, 600, 50, '210,200,180', .05, .2); manchas(c, 60, 3, 18, '40,28,16', .3, .6); grao(c, 60000, .12); });
  tPiso.repeat.set(1.3, 1.7);
  plano(g, 5, 6.5, mat(tPiso, { roughness: .45, bumpScale: 1.5 }), 0, 0, -.25, 0, -Math.PI / 2);
  const tForro = tex(512, 512, '#77756a', c => { nuvens(c, 50, 20, 100, '60,40,12', .15, .45); manchas(c, 60, 3, 14, '30,28,18', .2, .5); grao(c, 30000, .1); });
  plano(g, 5, 6.5, mat(tForro, { roughness: 1 }), 0, 3, -.25, 0, Math.PI / 2);
  plano(g, 6.5, 3, mPar, -2.5, 1.5, -.25, Math.PI / 2); plano(g, 6.5, 3, mPar, 2.5, 1.5, -.25, -Math.PI / 2);
  // parede com recorte (u,v proporcionais, para a pintura não repetir em cada pedaço)
  function parede(z, ry, vao) {
    const s = new THREE.Shape([[-2.5, 0], [2.5, 0], [2.5, 3], [-2.5, 3]].map(p => new THREE.Vector2(...p)));
    s.holes.push(new THREE.Path([[vao[0], vao[2]], [vao[1], vao[2]], [vao[1], vao[3]], [vao[0], vao[3]]].map(p => new THREE.Vector2(...p))));
    const geo = new THREE.ShapeGeometry(s), uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 5 + .5, uv.getY(i) / 3);
    const m = mat(tPar, { roughness: .95, bumpScale: 1.6, side: THREE.DoubleSide }); const o = new THREE.Mesh(geo, m); o.position.z = z; o.rotation.y = ry; g.add(o);
  }
  parede(-3.5, 0, [-.8, .8, .95, 2.45]); parede(3, 0, [-.55, .55, .001, 2.2]);
  const mRod = mat(E.madeira('#3a2a1c'), { roughness: .8 });
  [-2.47, 2.47].forEach(x => caixa(g, .05, .14, 6.5, mRod, x, .07, -.25)); [-1.65, 1.65].forEach(x => { caixa(g, 1.7, .14, .05, mRod, x, .07, -3.47); caixa(g, 1.9, .14, .05, mRod, x * .98, .07, 2.97); });

  // janela: céu, árvore, grade, vidro sujo, moldura e cortina rasgada
  const tCeu = tex(512, 512, '#1b2740', c => { const gr = c.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#26385c'); gr.addColorStop(1, '#0b1120'); c.fillStyle = gr; c.fillRect(0, 0, 512, 512); nuvens(c, 30, 40, 140, '150,170,210', .06, .18); const l = c.createRadialGradient(370, 130, 20, 370, 130, 110); l.addColorStop(0, 'rgba(230,238,255,1)'); l.addColorStop(.3, 'rgba(200,215,250,.8)'); l.addColorStop(1, 'rgba(160,180,230,0)'); c.fillStyle = l; c.fillRect(0, 0, 512, 512); c.strokeStyle = '#05070c'; const galho = (x, y, a, len, w, k) => { const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len; c.lineWidth = w; c.beginPath(); c.moveTo(x, y); c.lineTo(x2, y2); c.stroke(); if (k) { galho(x2, y2, a - entre(.3, .8), len * .75, w * .65, k - 1); galho(x2, y2, a + entre(.3, .8), len * .7, w * .6, k - 1); } }; galho(80, 512, -1.45, 150, 22, 5); c.fillStyle = '#070a12'; c.fillRect(0, 450, 512, 62); });
  plano(g, 2.2, 2, new THREE.MeshBasicMaterial({ map: tCeu, color: 0x9aa4bc }), 0, 1.7, -3.75);
  const mCx = mat(E.madeira('#6a6354'), { roughness: .85 }), mFer = mat(E.metal('#33363a', 120), { metalness: .7, roughness: .55 });
  [-.82, 0, .82].forEach(x => caixa(g, x ? .1 : .06, 1.6, .12, mCx, x, 1.7, -3.5)); [.95, 1.78, 2.45].forEach((y, i) => caixa(g, 1.76, i === 1 ? .05 : .1, .13, mCx, 0, y, -3.5)); caixa(g, 1.9, .07, .24, mCx, 0, .9, -3.42);
  for (let x = -.6; x <= .61; x += .24) cil(g, .012, .012, 1.5, mFer, x, 1.7, -3.62, 8);
  const tSujo = tex(256, 256, '#000', c => { nuvens(c, 40, 10, 60, '255,255,255', .1, .5); riscos(c, 60, 90, '255,255,255', .1, .4, 1.57); });
  plano(g, 1.6, 1.5, new THREE.MeshStandardMaterial({ color: 0x8a8670, transparent: true, opacity: .22, alphaMap: tSujo, roughness: .3, depthWrite: false }), 0, 1.7, -3.52);
  const tCort = tex(512, 1024, '#8d8a7c', c => { for (let x = 0; x < 512; x += 34) { c.fillStyle = 'rgba(30,26,18,.35)'; c.fillRect(x, 0, 12, 1024); } nuvens(c, 40, 30, 120, '90,60,20', .2, .5); grao(c, 30000, .12); c.globalCompositeOperation = 'destination-out'; c.fillStyle = '#000'; for (let x = 0; x < 512; x += 40) { c.beginPath(); c.moveTo(x, 1024); c.lineTo(x + entre(10, 30), 1024 - entre(40, 260)); c.lineTo(x + 40, 1024); c.fill(); } manchas(c, 14, 6, 30, '0,0,0', 1, 1); });
  n.cortina = [-1, 1].map(s => { const geo = new THREE.PlaneGeometry(.55, 1.9, 24, 12), p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 42) * .04); geo.computeVertexNormals(); const o = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tCort, color: 0x8a877c, alphaTest: .5, side: THREE.DoubleSide, roughness: 1 })); o.position.set(s * .98, 1.55, -3.36); g.add(o); return o; });
  cil(g, .016, .016, 2.7, mFer, 0, 2.54, -3.37, 8).rotation.z = Math.PI / 2;

  // porta com visor, abre para dentro
  [-.6, .6].forEach(x => caixa(g, .1, 2.25, .18, mRod, x, 1.125, 3)); caixa(g, 1.3, .1, .18, mRod, 0, 2.25, 3);
  const mPorta = mat(E.madeira('#5a4530'), { roughness: .7 });
  const porta = grupo(g, -.54, 0, 3); caixa(porta, 1.08, 2.18, .06, mPorta, .54, 1.09, 0);
  [-1, 1].forEach(s => { [.55, 1.15].forEach(y => caixa(porta, .76, .42, .012, mRod, .54, y, s * .036)); caixa(porta, .34, .34, .01, liso(0x0a0e14, { roughness: .1, metalness: .5 }), .54, 1.72, s * .036); cil(porta, .028, .028, .06, mFer, .95, 1.04, s * .06).rotation.x = Math.PI / 2; caixa(porta, .13, .025, .025, mFer, .9, 1.04, s * .09); });
  n.porta = a => porta.rotation.y = a * 1.7;

  // móveis
  const cama = (z, tombo) => { const c = criarCamaDeFerro(THREE); c.rotation.y = Math.PI / 2; c.position.set(-1.42, 0, z); g.add(c); return c; };
  cama(-1.5); cama(1.05);
  const tLen = tex(512, 512, '#9a968a', c => { nuvens(c, 30, 20, 100, '100,70,25', .2, .5); nuvens(c, 4, 30, 80, '70,18,12', .25, .5); riscos(c, 500, 30, '40,35,25', .05, .16); grao(c, 20000, .1); });
  const mLen = mat(tLen, { roughness: 1, side: THREE.DoubleSide });
  // colchão apoiado na tela de molas (y=.37), lençol por cima e travesseiro afundado nele
  const mCol = mat(tLen, { color: 0x8f8a7a, roughness: 1 });
  [-1.5, 1.05].forEach(z => {
    caixa(g, 1.9, .15, .92, mCol, -1.42, .44, z);
    const geo = new THREE.PlaneGeometry(1.3, 1.14, 40, 40), p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), fora = Math.max(0, Math.abs(y) - .47); if (fora) p.setY(i, Math.sign(y) * (.47 + fora * .12)); p.setZ(i, Math.sin(x * 13 + y * 7) * .006 + Math.sin(x * 29 - y * 19) * .003 - fora * 2.2); } geo.computeVertexNormals();
    const o = new THREE.Mesh(geo, mLen); o.rotation.x = -Math.PI / 2; o.position.set(-1.2, .527, z); g.add(o);
    const tg = new THREE.SphereGeometry(1, 32, 20), tp = tg.attributes.position, q = v => Math.sign(v) * Math.pow(Math.abs(v), .5); for (let i = 0; i < tp.count; i++) { const x = tp.getX(i), y = tp.getY(i), w = tp.getZ(i); tp.setXYZ(i, q(x) * .17, y * .065, q(w) * .3); } tg.computeVertexNormals();
    const t = new THREE.Mesh(tg, mLen); t.position.set(-2.1, .565, z); g.add(t);
  });
  const rodas = criarCadeiraDeRodas(THREE); rodas.position.set(1.75, 0, -2.5); rodas.rotation.y = -.9; g.add(rodas);
  const cad = criarCadeiraPintada(THREE); cad.position.set(2.05, 0, .5); cad.rotation.y = -1.8; g.add(cad);
  const mArm = mat(E.metal('#68756d', 100), { metalness: .5, roughness: .55 });
  const criado = (x, z) => { const k = grupo(g, x, 0, z); caixa(k, .45, .04, .45, mArm, 0, .72, 0); caixa(k, .42, .24, .42, mArm, 0, .58, 0); caixa(k, .14, .02, .01, mFer, .22, .58, 0); [[-.2, -.2], [.2, -.2], [-.2, .2], [.2, .2]].forEach(([a, b]) => cil(k, .012, .012, .46, mFer, a, .23, b, 8)); cil(k, .04, .035, .11, liso(0x8a8f86, { roughness: .3 }), -.08, .8, .05); };
  criado(-2.2, -.55); criado(-2.2, 2);
  const soro = grupo(g, -1.05, 0, -2.45); cil(soro, .014, .014, 1.75, mFer, 0, .9, 0, 8); caixa(soro, .3, .015, .015, mFer, 0, 1.75, 0); for (let i = 0; i < 4; i++) caixa(grupo(soro, 0, .03, 0, i * 1.57), .24, .025, .025, mFer, .12, 0, 0); caixa(soro, .11, .2, .04, new THREE.MeshStandardMaterial({ color: 0x9ab0a0, transparent: true, opacity: .45, roughness: .15 }), .13, 1.6, 0);
  // armário, quadro torto, prontuário, lâmpada apagada, entulho
  const arm = grupo(g, 2.22, 0, -1.2, -Math.PI / 2); caixa(arm, .9, 1.8, .45, mArm, 0, .9, 0); [-.22, .22].forEach(x => { caixa(arm, .42, 1.7, .02, mArm, x, .9, .235); caixa(arm, .02, .14, .02, mFer, x * .2, .95, .26); for (let i = 0; i < 4; i++) caixa(arm, .2, .012, .01, mFer, x, 1.5 + i * .05, .25); });
  const tQ = tex(256, 320, '#b9b199', c => { nuvens(c, 14, 20, 70, '100,70,30', .2, .5); c.strokeStyle = 'rgba(60,40,30,.8)'; c.lineWidth = 3; c.beginPath(); c.moveTo(20, 170); for (let x = 20; x < 236; x += 18) c.lineTo(x, 170 + entre(-50, 40)); c.stroke(); c.fillStyle = '#3a2a20'; c.font = 'bold 28px serif'; c.textAlign = 'center'; c.fillText('LEITO 13', 128, 50); grao(c, 3000, .12); });
  plano(g, .4, .5, mat(tQ), -2.49, 1.55, -.55, Math.PI / 2).rotation.z = .09;
  cil(g, .008, .008, .45, mFer, 0, 2.77, -.4, 6); cil(g, .05, .22, .14, mFer, 0, 2.5, -.4, 24);
  const bulbo = new THREE.Mesh(new THREE.SphereGeometry(.06, 16, 12), new THREE.MeshStandardMaterial({ color: 0x777266, emissive: 0xffd9a0, emissiveIntensity: 0, roughness: .2 })); bulbo.position.set(0, 2.43, -.4); g.add(bulbo);
  const mPapel = mat(E.papel(), { color: 0x9a947f, side: THREE.DoubleSide });
  for (let i = 0; i < 26; i++) plano(g, .21, .29, mPapel, entre(-1, 2.2), .006 + i * .0002, entre(-3, 2.6), 0, -Math.PI / 2).rotation.z = entre(0, 6.3);
  for (let i = 0; i < 50; i++) caixa(g, entre(.02, .09), entre(.008, .03), entre(.02, .08), mPar, (R() < .5 ? -1 : 1) * entre(1.9, 2.4), .015, entre(-3.3, 2.7)).rotation.y = entre(0, 6);

  // luz da lua pela janela
  const lua = new THREE.SpotLight(0x93acf0, 28, 12, .62, .8, 1.5); lua.position.set(.5, 2.9, -4.4); lua.target.position.set(0, .2, -1.2); g.add(lua, lua.target);
  const halo = new THREE.PointLight(0x7f9ae0, 2, 4, 1.6); halo.position.set(0, 1.9, -3.15); g.add(halo);
  n.apagao = on => { lua.visible = halo.visible = !on; };
  n.upd = t => { n.cortina.forEach((o, i) => { o.rotation.z = Math.sin(t * .9 + i * 2) * .015; o.position.z = -3.36 + Math.sin(t * 1.3 + i) * .012; }); };
  return { g, n };
}
