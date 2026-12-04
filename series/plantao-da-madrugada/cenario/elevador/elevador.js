// Elevador — estilo da série. Encaixa no fundo do corredor (frente em z = -11,9; cabine atrás).
// n.eL / n.eR = portas (como no motor, x = ∓0,33); n.abrir(a) de 0 a 1; n.upd(t) pisca botão e luz da cabine.
import { criarEstilo } from '../../estilo/estilo.js';

export function criarElevador(THREE) {
  const E = criarEstilo(THREE, 47), { R, entre, canvas, nuvens, manchas, riscos, grao, mat, liso, caixa, cil, plano, grupo } = E;
  const g = new THREE.Group(), n = {}; g.name = 'elevador';
  const Z = -11.9;
  const aco = (base, f) => { const t = E.metal(base, f); return mat(t, { metalness: .8, roughness: .38, bumpScale: .5 }); };
  // porta: aço escovado na vertical, mais escuro para a lanterna não estourar
  const tPorta = canvas(512, 512, c => { c.fillStyle = '#4c5258'; c.fillRect(0, 0, 512, 512); nuvens(c, 30, 30, 120, '0,0,0', .15, .35); riscos(c, 1500, 160, '200,208,218', .04, .13, 1.5708); riscos(c, 600, 160, '0,0,0', .08, .2, 1.5708); riscos(c, 30, 60, '215,220,230', .2, .4); manchas(c, 26, 2, 10, '110,60,32', .35, .7); grao(c, 12000, .07); });
  const mPorta = mat(tPorta, { metalness: .75, roughness: .52, bumpScale: .4 }), mBat = aco('#5b6167', 45), mEsc = aco('#2f3338', 30), mCabine = aco('#7a766a', 70);
  const mPreto = liso(0x0b0c0e, { roughness: .8 }), mCromo = liso(0xd5dae0, { metalness: 1, roughness: .2 });

  // parede em volta do vão (1,34 x 2,42)
  const tPar = canvas(512, 512, c => { c.fillStyle = '#6b6a5a'; c.fillRect(0, 0, 512, 512); nuvens(c, 40, 30, 110, '35,40,28', .15, .35); manchas(c, 90, 2, 7, '18,38,24', .2, .45); riscos(c, 24, 70, '15,14,10', .3, .6); grao(c, 14000, .08); });
  const mPar = mat(tPar, { roughness: .95 });
  [-1, 1].forEach(s => plano(g, .83, 3, mPar, s * 1.085, 1.5, Z - .1, 0));
  plano(g, 1.34, .58, mPar, 0, 2.71, Z - .1);
  // batente em dois degraus
  [-1, 1].forEach(s => { caixa(g, .12, 2.5, .22, mBat, s * .73, 1.25, Z); caixa(g, .05, 2.46, .08, mCromo, s * .665, 1.23, Z + .09); });
  caixa(g, 1.58, .13, .22, mBat, 0, 2.485, Z); caixa(g, 1.38, .05, .08, mCromo, 0, 2.425, Z + .09);
  caixa(g, 1.5, .05, .3, mEsc, 0, .025, Z); [-.07, 0, .07].forEach(d => caixa(g, 1.34, .008, .015, mCromo, 0, .052, Z + d));

  // portas de correr
  const porta = s => { const p = grupo(g, s * .335, 0, Z - .02); caixa(p, .668, 2.4, .05, mPorta, 0, 1.22, 0); [[.62, .8], [1.72, 1.1]].forEach(([y, h]) => caixa(p, .5, h, .012, mBat, 0, y, .028)); [[.62, .72], [1.72, 1.02]].forEach(([y, h]) => caixa(p, .42, h, .012, mPorta, 0, y, .036)); caixa(p, .012, 2.4, .06, mPreto, -s * .33, 1.22, 0); caixa(p, .64, .22, .008, mEsc, 0, .15, .03); return p; };
  n.eL = porta(-1); n.eR = porta(1);

  // cabine
  const P = 1.5, zc = Z - .1 - P / 2;
  [-1, 1].forEach(s => { plano(g, P, 2.6, mCabine, s * .8, 1.3, zc, -s * Math.PI / 2); cil(g, .022, .022, P - .1, mCromo, s * .74, .95, zc, 10).rotation.x = Math.PI / 2; });
  plano(g, 1.6, 2.6, mCabine, 0, 1.3, Z - .1 - P);
  cil(g, .022, .022, 1.45, mCromo, 0, .95, Z - .04 - P, 10).rotation.z = Math.PI / 2;
  plano(g, .9, 1.1, liso(0x2c3438, { metalness: .9, roughness: .38 }), 0, 1.65, Z - .095 - P);
  const tPiso = canvas(512, 512, c => { c.fillStyle = '#2a2b2e'; c.fillRect(0, 0, 512, 512); c.strokeStyle = 'rgba(160,165,170,.25)'; c.lineWidth = 6; for (let i = 0; i < 12; i++) for (let j = 0; j < 12; j++) { c.beginPath(); const x = i * 44, y = j * 44, d = (i + j) % 2; c.moveTo(x + 8, y + (d ? 8 : 34)); c.lineTo(x + 34, y + (d ? 34 : 8)); c.stroke(); } nuvens(c, 30, 30, 100, '60,35,15', .2, .5); grao(c, 14000, .1); });
  plano(g, 1.6, P, mat(tPiso, { metalness: .6, roughness: .5 }), 0, .03, zc, 0, -Math.PI / 2);
  plano(g, 1.6, P, mEsc, 0, 2.6, zc, 0, Math.PI / 2);
  const mLuz = new THREE.MeshStandardMaterial({ color: 0x6a6450, emissive: 0xffe6a8, emissiveIntensity: 1 });
  caixa(g, .7, .03, .35, mLuz, 0, 2.575, zc);
  const luz = new THREE.PointLight(0xffe0a0, 5, 3.2, 2); luz.position.set(0, 2.35, zc); g.add(luz);

  // mostrador do andar e placa
  const letreiro = (txt, w, h, fundo, cor, x, y, z, luminoso) => { const t = canvas(256, Math.round(256 * h / w), c => { const H = c.canvas.height; c.fillStyle = fundo; c.fillRect(0, 0, 256, H); c.fillStyle = cor; c.font = `bold ${H * .6 | 0}px monospace`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 128, H / 2, 236); riscos(c, 14, 40, '255,255,255', .05, .2); }); plano(g, w, h, luminoso ? new THREE.MeshBasicMaterial({ map: t }) : mat(t), x, y, z); };
  caixa(g, .9, .3, .08, mEsc, 0, 2.73, Z - .04); letreiro('TÉRREO', .76, .2, '#130604', '#ff3a24', 0, 2.73, Z + .003, true);
  caixa(g, .26, .56, .05, mBat, 1.07, 1.2, Z - .07);
  [-.1, .1].forEach(a => [-.25, .25].forEach(b => cil(g, .01, .01, .012, mCromo, 1.07 + a, 1.2 + b, Z - .04, 8).rotation.x = Math.PI / 2));
  const mBot = new THREE.MeshStandardMaterial({ color: 0x7a1a12, emissive: 0xff3b2e, emissiveIntensity: 1 });
  [[1.3, mBot], [1.1, liso(0x5a1a16)]].forEach(([y, m]) => { cil(g, .062, .062, .02, mCromo, 1.07, y, Z - .04).rotation.x = Math.PI / 2; cil(g, .045, .045, .03, m, 1.07, y, Z - .028).rotation.x = Math.PI / 2; });
  const brilho = new THREE.PointLight(0xff3b2e, .8, 2, 2); brilho.position.set(1.07, 1.3, Z + .15); g.add(brilho);
  letreiro('ELEV 2', .26, .11, '#cfc8b0', '#222', 1.07, 1.66, Z - .09);

  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  n.abrir = a => { const d = Math.max(0, Math.min(1, a)) * .62; n.eL.position.x = -.335 - d; n.eR.position.x = .335 + d; };
  n.upd = t => { const p = .55 + .45 * Math.sin(t * 3.1); mBot.emissiveIntensity = .4 + p; brilho.intensity = .3 + p; const f = Math.sin(t * 23) * Math.sin(t * 3.3) > .7 ? .35 : 1; mLuz.emissiveIntensity = f; luz.intensity = 5 * f; };
  return { g, n };
}
