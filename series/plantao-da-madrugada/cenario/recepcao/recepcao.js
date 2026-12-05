// Recepção — cenário completo no estilo da série (ver ../../estilo/ESTILO.md).
// Medidas iguais às do SET.recep do motor: 8 x 16 x 3,2 m, z de -8 (balcão) a +8 (portas).
// Uso: const { g, n } = criarRecepcao(THREE);  n.dL/n.dR = portas, n.d1/d2/d3 = gavetas (position.z abre),
//      n.wc = cadeira de rodas, n.radio = rádio, n.lt = lanterna na gaveta, n.upd(t) = lâmpada piscando.
import { criarEstilo } from '../../estilo/estilo.js';
import { criarCadeiraDeRodas } from '../../assets/cadeira-de-rodas.js';
import { criarCadeiraPintada } from '../../assets/cadeira-pintada.js';
import { criarCaixaPapelao } from '../../assets/caixa-papelao.js';
import { criarBoombox } from '../../assets/boombox.js';
import { criarLanterna } from '../../assets/lanterna.js';

export function criarRecepcao(THREE, opcoes = {}) {
  const E = criarEstilo(THREE, 21), { R, entre, canvas, nuvens, manchas, riscos, grao, mat, liso, caixa, cil, plano, grupo } = E;
  const g = new THREE.Group(), n = {}; g.name = 'recepcao';
  const H = 3.2;

  // ---------- paredes, piso e teto (peças 1 e 2) ----------
  const tParede = canvas(1024, 1024, c => {
    c.fillStyle = '#6b6a5a'; c.fillRect(0, 0, 1024, 1024);
    nuvens(c, 90, 60, 200, '35,40,28', .1, .3);
    for (let i = 0; i < 18; i++) { const x = R() * 1024, w = entre(30, 90), h = entre(200, 600), gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(40,32,18,.45)'); gr.addColorStop(1, 'rgba(40,32,18,0)'); c.fillStyle = gr; c.fillRect(x, 0, w, h); }
    for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(18,38,24,${entre(.2, .5)})`; c.beginPath(); c.arc(R() * 1024, R() < .5 ? R() * 150 : entre(780, 940), entre(3, 13), 0, 7); c.fill(); }
    c.strokeStyle = 'rgba(10,10,8,.8)';
    for (let i = 0; i < 7; i++) { let x = R() * 1024, y = R() * 400; c.lineWidth = 2.4; c.beginPath(); c.moveTo(x, y); for (let k = 0; k < 14; k++) { x += entre(-22, 22); y += entre(16, 42); c.lineTo(x, y); } c.stroke(); }
    grao(c, 50000, .08); c.fillStyle = '#2a261d'; c.fillRect(0, 952, 1024, 72); c.fillStyle = 'rgba(0,0,0,.45)'; c.fillRect(0, 948, 1024, 6);
  });
  const parede = (w, x, z, ry) => { const t = tParede.clone(); t.needsUpdate = true; t.repeat.set(w / 3.2, 1); plano(g, w, H, mat(t, { bumpScale: 1.2, roughness: .95 }), x, H / 2, z, ry); };
  parede(8, 0, -8, 0); parede(16, -4, 0, Math.PI / 2); parede(16, 4, 0, -Math.PI / 2); parede(2.8, -2.6, 8, Math.PI); parede(2.8, 2.6, 8, Math.PI);

  const tPiso = canvas(1024, 1024, c => {
    c.fillStyle = '#15150f'; c.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const v = entre(54, 74) | 0; c.fillStyle = `rgb(${v},${v + 2},${v - 4})`; c.fillRect(i * 128 + 3, j * 128 + 3, 122, 122); }
    nuvens(c, 90, 40, 150, '18,14,8', .15, .45); riscos(c, 120, 140, '140,140,128', .08, .22); manchas(c, 90, 2, 9, '10,8,5', .3, .7); grao(c, 60000, .1);
  });
  tPiso.repeat.set(8 / 2.4, 16 / 2.4);
  plano(g, 8, 16, mat(tPiso, { roughness: .7, bumpScale: .8 }), 0, 0, 0, 0, -Math.PI / 2);

  // umidade: manchas irregulares de borda suave (no lugar das poças redondas)
  function umidade(x, z, w, d) {
    const t = canvas(512, 512, c => {
      c.fillStyle = '#000'; c.fillRect(0, 0, 512, 512); // alphaMap lê o verde: fundo preto = transparente
      c.filter = 'blur(16px)';
      for (let i = 0; i < 46; i++) { const an = R() * 6.283, r = Math.pow(R(), .7) * 170; c.fillStyle = 'rgba(255,255,255,.3)'; c.beginPath(); c.ellipse(256 + Math.cos(an) * r, 256 + Math.sin(an) * r * .75, entre(10, 62), entre(8, 40), R() * 3, 0, 7); c.fill(); }
      c.filter = 'none';
    });
    const m = new THREE.MeshStandardMaterial({ color: 0x0b0e10, alphaMap: t, transparent: true, opacity: .62, roughness: .12, metalness: .25, depthWrite: false });
    // alphaMap lê o canal verde: fundo transparente vira zero
    plano(g, w, d, m, x, .004, z, entre(0, 3), -Math.PI / 2);
  }
  umidade(-1.7, -2.6, 2.2, 1.6); umidade(2, -4.3, 1.4, 1.9); umidade(.5, 2.4, 1.6, 1.1); umidade(-3, 5, 1.8, 2.4);

  const tTeto = canvas(1024, 1024, c => {
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const v = entre(78, 96) | 0; c.fillStyle = `rgb(${v},${v},${v - 8})`; c.fillRect(i * 256, j * 256, 256, 256); }
    nuvens(c, 22, 60, 190, '70,48,18', .3, .55); manchas(c, 130, 3, 12, '18,36,22', .25, .55); grao(c, 60000, .12);
    c.fillStyle = '#1a1a14'; for (let k = 0; k <= 4; k++) { c.fillRect(k * 256 - 5, 0, 10, 1024); c.fillRect(0, k * 256 - 5, 1024, 10); }
  });
  const tT = tTeto.clone(); tT.needsUpdate = true; tT.repeat.set(8 / 2.4, 16 / 2.4);
  plano(g, 8, 16, mat(tT, { roughness: 1 }), 0, H, 0, 0, Math.PI / 2);
  const preto = new THREE.MeshBasicMaterial({ color: 0x020305 }), fio = liso(0x0b0b0b), mForro = mat(tTeto, { roughness: 1 });
  [[-1, -4.9, .75], [1.7, -1.3, .55], [-2.2, 1.7, .9], [2.3, 3.5, 0], [.5, -6.7, 0]].forEach(([x, z, ang]) => {
    plano(g, .58, .58, preto, x, H - .004, z, 0, Math.PI / 2);
    if (ang) { const p = grupo(g, x, H - .01, z - .29); p.rotation.x = ang; caixa(p, .58, .025, .58, mForro, 0, 0, .29); }
    for (let k = 0; k < 3; k++) { const dx = entre(-.2, .2), dz = entre(-.2, .2), len = entre(.35, 1); g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[dx * .3, 0, dz * .3], [dx, -len * .4, dz], [dx * 1.7, -len * .8, dz * 1.6], [dx * 1.4, -len, dz * 1.8]].map(p => new THREE.Vector3(x + p[0], H - .01 + p[1], z + p[2]))), 16, .007, 5), fio)); }
  });
  const mCalha = mat(E.metal('#55564f', 30), { metalness: .4, roughness: .6 });
  const tubo = (x, z, aceso) => { caixa(g, 1.3, .06, .24, mCalha, x, H - .03, z); const m = new THREE.MeshStandardMaterial({ color: 0x9aa4ad, emissive: 0xcfe6ff, emissiveIntensity: aceso ? 1 : 0 }); [-.05, .05].forEach(d => { cil(g, .022, .022, 1.2, m, x, H - .075, z + d, 10).rotation.z = Math.PI / 2; }); return m; };
  const tuboA = tubo(-1.2, -3.2, true); tubo(1.6, -6.2, false); tubo(0, 3, false);
  const piscaLuz = new THREE.PointLight(0xcfe6ff, 7, 7, 2); piscaLuz.position.set(-1.2, H - .3, -3.2); g.add(piscaLuz);

  // ---------- janelas com luar ----------
  const tCeu = canvas(512, 384, c => {
    const gr = c.createLinearGradient(0, 0, 0, 384); gr.addColorStop(0, '#2a3d74'); gr.addColorStop(1, '#0d1633'); c.fillStyle = gr; c.fillRect(0, 0, 512, 384);
    const l = c.createRadialGradient(360, 100, 8, 360, 100, 130); l.addColorStop(0, 'rgba(235,242,255,.95)'); l.addColorStop(.25, 'rgba(170,195,255,.35)'); l.addColorStop(1, 'rgba(120,150,255,0)'); c.fillStyle = l; c.fillRect(0, 0, 512, 384); c.fillStyle = '#e8eeff'; c.beginPath(); c.arc(360, 100, 28, 0, 7); c.fill();
    c.strokeStyle = '#060912'; c.lineCap = 'round';
    function galho(x, y, an, len, w) { if (w < 1.2) return; const x2 = x + Math.cos(an) * len, y2 = y + Math.sin(an) * len; c.lineWidth = w; c.beginPath(); c.moveTo(x, y); c.lineTo(x2, y2); c.stroke(); galho(x2, y2, an - entre(.3, .8), len * .75, w * .65); galho(x2, y2, an + entre(.2, .7), len * .72, w * .6); }
    galho(40, 384, -1.3, 100, 18); galho(500, 384, -2, 70, 11);
    riscos(c, 90, 28, '190,210,255', .1, .3, 1.85);
  });
  const mMoldura = mat(E.madeira('#2e2318'), { roughness: .7 });
  const mVidro = new THREE.MeshStandardMaterial({ color: 0x9fb4c8, transparent: true, opacity: .22, roughness: .1, metalness: .4 });
  [2, -3].forEach(z => {
    const j = grupo(g, -3.98, 1.8, z, Math.PI / 2);
    plano(j, 1.6, 1.2, new THREE.MeshBasicMaterial({ map: tCeu }), 0, 0, 0);
    [.65, -.65].forEach(y => caixa(j, 1.84, .1, .12, mMoldura, 0, y, .04)); [-.86, .86].forEach(x => caixa(j, .12, 1.36, .12, mMoldura, x, 0, .04));
    caixa(j, .05, 1.2, .05, mMoldura, 0, 0, .035); caixa(j, 1.6, .05, .05, mMoldura, 0, 0, .035);
    caixa(j, 2, .06, .24, mMoldura, 0, -.73, .1);
    const caco = new THREE.Shape(); caco.moveTo(0, 0); caco.lineTo(.5, 0); caco.lineTo(.34, .12); caco.lineTo(.3, .3); caco.lineTo(.12, .18); caco.lineTo(0, .42);
    const v = new THREE.Mesh(new THREE.ShapeGeometry(caco), mVidro); v.position.set(-.78, -.58, .03); j.add(v);
    const feixe = new THREE.Mesh(new THREE.CylinderGeometry(.75, .35, 3.4, 4, 1, true), new THREE.MeshBasicMaterial({ color: 0x7a9cff, transparent: true, opacity: .028, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    feixe.position.set(-2.65, .9, z); feixe.rotation.z = .98; g.add(feixe);
    const lua = new THREE.SpotLight(0x7f9cec, 55, 11, .6, .6, 2); lua.position.set(-3.8, 2.4, z); lua.target.position.set(-.8, 0, z); lua.castShadow = true; lua.shadow.bias = -.002; g.add(lua, lua.target);
  });

  // ---------- balcão ----------
  const mBalc = mat(E.madeira('#4a3322'), { roughness: .6 }), mTampo = mat(E.madeira('#38261a'), { roughness: .4 });
  const mEsc = liso(0x14110d, { roughness: .9 }), mCromo = liso(0xaeb4bc, { metalness: .9, roughness: .35 });
  const bal = grupo(g, 0, 0, -6);
  [-1.57, -.5, .5, 1.57].forEach(x => caixa(bal, .06, 1, .6, mBalc, x, .5, 0));
  caixa(bal, 3.2, .74, .06, mBalc, 0, .39, -.27); caixa(bal, 3.2, .1, .52, mEsc, 0, .05, 0);
  caixa(bal, 3.2, .66, .05, mBalc, 0, .43, .24);                                       // frente
  [-1.2, -.4, .4, 1.2].forEach(x => { caixa(bal, .64, .5, .02, mTampo, x, .42, .275); caixa(bal, .52, .38, .01, mBalc, x, .42, .29); });
  caixa(bal, 3.36, .06, .76, mTampo, 0, 1.03, 0);
  const folha = mat(E.papel(), { color: 0xa39c8a, roughness: .95, bumpScale: .2 });
  const gaveta = (x, k) => {
    const d = grupo(g, x, .88, -5.7); n[k] = d;
    caixa(d, .92, .22, .035, mBalc, 0, 0, 0); caixa(d, .8, .12, .012, mTampo, 0, 0, .022);
    const p = new THREE.Mesh(new THREE.TorusGeometry(.055, .009, 8, 20, Math.PI), mCromo); p.rotation.x = Math.PI / 2; p.position.set(0, .01, .03); d.add(p);
    caixa(d, .86, .015, .48, mEsc, 0, -.08, -.26); [-.43, .43].forEach(s => caixa(d, .015, .13, .48, mTampo, s, -.02, -.26)); caixa(d, .86, .13, .015, mTampo, 0, -.02, -.5);
    return d;
  };
  const d1 = gaveta(-1.02, 'd1'), d2 = gaveta(0, 'd2'), d3 = gaveta(1.02, 'd3');
  [d1, d2].forEach(d => { for (let i = 0; i < 4; i++) plano(d, .21, .29, folha, entre(-.22, .22), -.07 + i * .004, -.25 + entre(-.05, .05), entre(-.5, .5), -Math.PI / 2); });
  cil(d1, .007, .007, .15, liso(0x1d2f5a), .25, -.045, -.2).rotation.z = Math.PI / 2;
  n.lt = criarLanterna(THREE); n.lt.scale.setScalar(.04); n.lt.position.set(0, -.03, -.25); n.lt.rotation.y = .4; d3.add(n.lt);

  // sobre o balcão: monitores antigos, telefone, rádio e fichas
  const mBege = mat(E.metal('#8d8872', 8), { metalness: .1, roughness: .65 });
  const mTela = liso(0x0c1311, { roughness: .12, metalness: .5 });
  [[-1.15, .2], [1.05, -.25]].forEach(([x, ry]) => { const m = grupo(g, x, 1.06, -6.05, ry); caixa(m, .22, .04, .2, mBege, 0, .02, 0); caixa(m, .4, .32, .3, mBege, 0, .21, 0); caixa(m, .32, .24, .01, mTela, 0, .22, .152); caixa(m, .4, .025, .13, mBege, 0, .015, .27); for (let i = 0; i < 24; i++) caixa(m, .025, .012, .022, mEsc, -.15 + (i % 8) * .043, .033, .235 + (i / 8 | 0) * .032); });
  const mBaq = liso(0x16171a, { roughness: .3 }), tel = grupo(g, .55, 1.06, -5.85, -.3);
  caixa(tel, .22, .06, .18, mBaq, 0, .03, 0); cil(tel, .055, .055, .015, mCromo, 0, .068, .02);
  [-.09, .09].forEach(x => cil(tel, .035, .04, .05, mBaq, x, .095, -.045)); cil(tel, .018, .018, .2, mBaq, 0, .125, -.045).rotation.z = Math.PI / 2;
  n.radio = criarBoombox(THREE); n.radio.scale.setScalar(.14); n.radio.position.set(-.35, 1.06, -6.05); g.add(n.radio);
  for (let i = 0; i < 7; i++) plano(g, .21, .29, folha, entre(-.8, 1.4), 1.062 + i * .0007, -5.9 + entre(-.08, .08), entre(-1, 1), -Math.PI / 2);

  // ---------- parede do balcão ----------
  const placa = (txt, w, h, fundo, x, y, z, ry = 0) => { const t = canvas(512, Math.round(512 * h / w), (c, W, A) => { c.fillStyle = fundo; c.fillRect(0, 0, W, A); c.fillStyle = '#d8d2c0'; c.font = `bold ${A * .55 | 0}px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, W / 2, A / 2, W * .92); nuvens(c, 14, 20, 80, '45,30,10', .2, .5); riscos(c, 40, 60, '0,0,0', .2, .5); grao(c, 5000, .15); }); caixa(grupo(g, x, y, z, ry), w, h, .025, mat(t, { roughness: .75 })); };
  placa('RECEPÇÃO', 2, .4, '#2f4f4a', 0, 2.86, -7.96);
  placa('EMERGÊNCIA', 1.4, .3, '#6d1a1a', 0, 2.82, 7.84, Math.PI);
  const rel = grupo(g, 0, 2.3, -7.95);
  cil(rel, .27, .27, .05, mCalha).rotation.x = Math.PI / 2;
  const tRel = canvas(256, 256, c => { c.fillStyle = '#cfc8b0'; c.fillRect(0, 0, 256, 256); nuvens(c, 12, 30, 90, '100,75,30', .15, .35); c.translate(128, 128); c.fillStyle = '#222'; for (let i = 0; i < 12; i++) { c.save(); c.rotate(i * Math.PI / 6); c.fillRect(-3, -114, 6, 18); c.restore(); } });
  const face = new THREE.Mesh(new THREE.CircleGeometry(.24, 40), mat(tRel)); face.position.z = .028; rel.add(face);
  // ponteiros móveis: n.hora(h) em horas decimais (20 = 8h da noite, 24 = meia-noite)
  const ponteiro = (w, len, z, m) => { const p = grupo(rel, 0, 0, z); caixa(p, w, len + .03, .004, m, 0, len / 2 - .015, 0); return p; };
  const mPont = liso(0x151515, { roughness: .4 }), pH = ponteiro(.018, .12, .033, mPont), pM = ponteiro(.011, .19, .038, mPont), pS = ponteiro(.004, .2, .043, liso(0x8a1d1d, { roughness: .4 }));
  cil(rel, .016, .016, .02, mPont, 0, 0, .042).rotation.x = Math.PI / 2;
  n.hora = h => { pH.rotation.z = -(h % 12) / 12 * 6.2832; pM.rotation.z = -(h % 1) * 6.2832; pS.rotation.z = -((h * 60) % 1) * 6.2832; };
  n.hora(11.25);
  // banco que ele puxa (opcoes.banco): n.puxar(0..1) arrasta do canto do balcão até a frente do relógio
  if (opcoes.banco) {
    const mB = mat(E.madeira('#5a4128'), { roughness: .65 }), b = grupo(g, 0, 0, 0); n.banco = b;
    cil(b, .19, .18, .05, mB, 0, .47, 0, 28);
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([x, z]) => { const p = cil(b, .022, .026, .47, mB, x * .125, .23, z * .125, 10); p.rotation.set(-z * .1, 0, x * .1); });
    [-1, 1].forEach(k => { caixa(b, .27, .025, .025, mB, 0, .17, k * .13); caixa(b, .025, .025, .27, mB, k * .13, .23, 0); });
    n.puxar = a => { const q = a * a * (3 - 2 * a); b.position.set(1.9 + (.15 - 1.9) * q, 0, -5.25 + (-4.1 + 5.25) * q); b.rotation.y = .5 - .5 * q + Math.sin(q * 18) * .05 * (1 - q); };
    n.puxar(0);
  }
  const q = grupo(g, 2.35, 1.75, -7.96);
  caixa(q, .9, .65, .04, mMoldura); caixa(q, .8, .55, .01, mBalc, 0, 0, .025);
  const latao = liso(0x9b7a36, { metalness: .85, roughness: .4 });
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const x = -.28 + i * .187, y = .17 - j * .17; cil(q, .006, .006, .03, mCromo, x, y, .045).rotation.x = Math.PI / 2; if ((i * 5 + j * 3) % 7 > 1) { const k = grupo(q, x, y - .03, .052); k.rotation.z = entre(-.2, .2); k.add(new THREE.Mesh(new THREE.TorusGeometry(.016, .004, 6, 14), latao)); caixa(k, .008, .065, .005, latao, 0, -.045, 0); caixa(k, .022, .008, .005, latao, .008, -.07, 0); } }

  // mural na parede direita
  const mu = grupo(g, 3.96, 1.65, -3.5, -Math.PI / 2);
  caixa(mu, 1.34, 1.06, .04, mMoldura); plano(mu, 1.22, .94, mat(E.tecido('#7a5a38')), 0, 0, .022);
  for (let i = 0; i < 7; i++) { const p = plano(mu, .22, .3, folha, -.42 + (i % 4) * .28, i < 4 ? .2 : -.22, .027 + i * .0004); p.rotation.z = entre(-.18, .18); }

  // pichações
  const picho = (txt, x, y, z, ry, w, h, sz) => {
    if (opcoes.pichacoes === false) return;
    const t = canvas(1024, 512, c => {
      c.translate(512, 220); c.rotate(entre(-.06, .06)); c.fillStyle = c.strokeStyle = '#8a1218'; c.lineCap = 'round';
      if (!txt) { c.lineWidth = 26; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(-390, -140 + i * 52); for (let k = 1; k <= 6; k++) c.lineTo(-390 + k * 128, -140 + i * 52 + (k % 2 ? -46 : 46)); c.stroke(); } return; }
      c.font = `italic 900 ${sz}px Impact,"Arial Black",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
      txt.split('\n').forEach((l, i, L) => { const y0 = (i - (L.length - 1) / 2) * sz * 1.05; c.fillText(l, 0, y0); const tw = c.measureText(l).width; for (let k = 0; k < 10; k++) { const dx = entre(-.45, .45) * tw, len = entre(20, 110); c.fillRect(dx - 3, y0 + sz * .3, 6, len); c.beginPath(); c.arc(dx, y0 + sz * .3 + len, 5, 0, 7); c.fill(); } });
    });
    t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
    plano(g, w, h, new THREE.MeshStandardMaterial({ map: t, transparent: true, opacity: .85, roughness: .55, depthWrite: false }), x, y, z, ry);
  };
  picho('SAIA\nAGORA', -3.975, 1.7, -5.4, Math.PI / 2, 2, 1.1, 210);
  picho('NÃO DURMA\nAQUI', -2.27, 1.7, -7.975, 0, 1.3, .8, 160);
  picho('', opcoes.motor ? 2.9 : 3.975, 1.45, opcoes.motor ? -7.972 : -6.1, opcoes.motor ? 0 : -Math.PI / 2, 1.5, .75, 0);

  // ---------- portas, pilares ----------
  const mPorta = mat(E.madeira('#43342a'), { roughness: .65 });
  const porta = (x, s, k) => { const h = grupo(g, x, 0, 7.98); n[k] = h; caixa(h, 1.18, 2.46, .08, mPorta, s * .59, 1.23, 0); [[.6, .85], [1.65, .95]].forEach(([y, a]) => caixa(h, .86, a, .1, mTampo, s * .59, y, 0)); caixa(h, .52, .8, .11, mTela, s * .59, 1.65, 0); caixa(h, .06, .42, .05, mCromo, s * 1.04, 1.12, -.09); caixa(h, 1, .16, .1, mCalha, s * .59, .16, 0); };
  porta(-1.2, 1, 'dL'); porta(1.2, -1, 'dR');
  [-1.28, 1.28].forEach(x => caixa(g, .16, 2.6, .3, mMoldura, x, 1.3, 7.95)); caixa(g, 2.72, .18, .3, mMoldura, 0, 2.55, 7.95);
  plano(g, 2.4, .56, new THREE.MeshBasicMaterial({ color: 0x080c14 }), 0, 2.92, 8, Math.PI); plano(g, 2.5, 2.5, new THREE.MeshBasicMaterial({ color: 0x0d1524 }), 0, 1.25, 8.3, Math.PI);
  const tPil = tParede.clone(); tPil.needsUpdate = true; tPil.repeat.set(.3, 1); const mPil = mat(tPil, { roughness: .9 });
  [-3.6, 3.6].forEach(x => [4, -1].forEach(z => { caixa(g, .46, H, .46, mPil, x, H / 2, z); caixa(g, .54, .14, .54, mTampo, x, .07, z); caixa(g, .54, .08, .54, mCalha, x, H - .04, z); }));

  // ---------- móveis e objetos ----------
  const poe = (o, x, y, z, ry = 0) => { o.position.set(x, y, z); o.rotation.y = ry; g.add(o); return o; };
  const cad = criarCadeiraPintada(THREE);
  [3, 1.4, -.2].forEach(z => [-2.6, -1.8, 1.8, 2.6].forEach(x => { const c = poe(cad.clone(), x + entre(-.08, .08), 0, z, Math.PI + entre(-.25, .25)); if (R() > .8) { c.rotation.z = Math.PI / 2; c.position.y = .22; } }));
  n.wc = poe(criarCadeiraDeRodas(THREE), 1.35, .33, -2.4, -.6); n.wc.rotation.z = 1.45; n.wc.rotation.order = 'YXZ';
  const cx = criarCaixaPapelao(THREE); cx.scale.setScalar(.45); poe(cx, 3.25, 0, -6.9, .35); const cx2 = cx.clone(); cx2.scale.setScalar(.32); poe(cx2, 3.2, .46, -6.85, -.2); const cx3 = cx.clone(); cx3.scale.setScalar(.38); poe(cx3, -3.3, 0, 6.3, 1.1);

  const mFerro = mat(E.metal('#6d737a', 60), { metalness: .7, roughness: .45 }), mColch = mat(E.tecido('#a9a38a'), { roughness: .95 }), mBorr = liso(0x101113, { roughness: .85 });
  const maca = grupo(g, 3, 0, -4.1, .3);
  [-.35, .35].forEach(x => { cil(maca, .022, .022, 1.9, mFerro, x, .56, 0).rotation.x = Math.PI / 2; cil(maca, .016, .016, 1.3, mFerro, x * 1.15, .8, .1).rotation.x = Math.PI / 2; [-.5, .7].forEach(z => cil(maca, .012, .012, .18, mFerro, x * 1.15, .71, z)); [-.85, .85].forEach(z => { cil(maca, .022, .022, .46, mFerro, x, .33, z); const r = cil(maca, .075, .075, .045, mBorr, x, .075, z); r.rotation.z = Math.PI / 2; }); });
  caixa(maca, .7, .03, 1.84, mFerro, 0, .59, 0); caixa(maca, .68, .12, 1.8, mColch, 0, .665, 0); caixa(maca, .5, .1, .32, mColch, .02, .77, -.68).rotation.y = .12;

  const arm = grupo(g, -3.4, 0, -7.55);
  const mArm = mat(E.metal('#3f5a74', 70), { metalness: .5, roughness: .5 });
  caixa(arm, .9, 1.9, .65, mArm, 0, .95, 0);
  [-.22, .22].forEach(x => { caixa(arm, .42, 1.7, .02, mArm, x, .98, .335); caixa(arm, .02, .16, .025, mCromo, x - Math.sign(x) * .15, 1, .355); for (let i = 0; i < 5; i++) caixa(arm, .26, .018, .01, mEsc, x, 1.62 + i * .035, .348); });

  const soro = grupo(g, -.9, .025, 1.1, .5);
  cil(soro, .015, .015, 1.7, mFerro).rotation.z = Math.PI / 2; for (let i = 0; i < 4; i++) { const p = cil(soro, .012, .012, .3, mFerro, .86, 0, 0); p.rotation.x = i * Math.PI / 4; }
  const bolsa = new THREE.MeshStandardMaterial({ color: 0xbfd8e8, transparent: true, opacity: .55, roughness: .15 });
  caixa(soro, .22, .035, .15, bolsa, -.8, 0, .14);
  soro.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-.7, 0, .14], [-.35, -.018, .38], [0, -.018, .16], [.3, -.018, .42]].map(p => new THREE.Vector3(...p))), 30, .006, 6), bolsa));
  const frasco = [0xb8b2a0, 0x8a2a26, 0x2c5578].map(c => liso(c, { roughness: .35 }));
  for (let i = 0; i < 9; i++) { const f = cil(g, .028, .028, .09, frasco[i % 3], entre(-1.6, -.3), .029, entre(-.4, 1.4), 12); f.rotation.set(Math.PI / 2, 0, R() * 3); f.rotation.order = 'ZXY'; }
  const comp = liso(0xd8d4c8, { roughness: .5 });
  for (let i = 0; i < 24; i++) cil(g, .012, .012, .007, comp, entre(-1.5, -.2), .006, entre(-.8, 1.2), 8);

  // papéis e entulho
  for (let i = 0; i < 40; i++) plano(g, .21, .29, folha, entre(-3.2, 3.2), .008 + i * .0002, entre(-5.2, 5), R() * 6, -Math.PI / 2);
  const mEnt = mat(E.metal('#5c5b50', 0), { metalness: 0, roughness: 1 });
  const pedra = new THREE.DodecahedronGeometry(1, 0);
  [[-3.5, -7.4], [3.5, -.2], [-3.5, 3.6], [3.4, 6.8], [1.8, -4.6]].forEach(([x, z]) => { for (let i = 0; i < 26; i++) { const s = entre(.015, .09) * (i < 4 ? 1.8 : 1), p = new THREE.Mesh(pedra, mEnt); p.scale.set(s, s * entre(.4, .8), s * entre(.7, 1.4)); p.position.set(x + (R() - R()) * .6, s * .4, z + (R() - R()) * .6); p.rotation.set(R() * .6, R() * 6, R() * .6); g.add(p); } });
  [[-3.2, -7, .3], [3.1, .1, 1.2]].forEach(([x, z, ry]) => { const p = caixa(g, .6, .025, .6, mForro, x, .09, z); p.rotation.set(.12, ry, .08); });

  g.add(new THREE.HemisphereLight(0x42507a, 0x14120e, .85));
  g.traverse(o => { if (o.isMesh && !o.material.transparent) { o.castShadow = true; o.receiveShadow = true; } });
  n.upd = t => { const on = !(Math.sin(t * 37) * Math.sin(t * 5.3) > .5 || (Math.sin(t * 1.7) > .93 && Math.sin(t * 61) > 0)), f = on ? 1 : .08; tuboA.emissiveIntensity = f; piscaLuz.intensity = 7 * f; };
  return { g, n };
}
