// Asset 3D (código): Cadeira de balanço de madeira — O Plantão da Madrugada
// Recriada em código a partir do modelo "Rockingchair 01" (Poly Haven) como referência visual.
// Uso: import { criarCadeiraDeBalanco } from './cadeira-de-balanco.js';
//      scene.add(criarCadeiraDeBalanco(THREE));
// Orientação: frente (assento) para +Z, encosto em -Z. Os balanços tocam o chão (y = 0).
// Origem: centro dos balanços no chão. Medidas estimadas: 0,6 (largura) x 1,0 (comprimento) x 1,06 (altura).

export function criarCadeiraDeBalanco(THREE) {
  function rng(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const R = rng(11);
  function blobs(g, n, r0, r1, col, a0, a1) { for (let i = 0; i < n; i++) { const x = R() * 512, y = R() * 512, r = r0 + R() * (r1 - r0); g.fillStyle = 'rgba(' + col + ',' + (a0 + R() * (a1 - a0)) + ')'; g.beginPath(); for (let k = 0; k < 7; k++) { const a = k / 7 * 6.283, rr = r * (0.5 + R() * 0.7); const px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr; k ? g.lineTo(px, py) : g.moveTo(px, py); } g.closePath(); g.fill(); } }
  function lines(g, n, L, col, a0, a1) { for (let i = 0; i < n; i++) { const x = R() * 512, y = R() * 512; g.strokeStyle = 'rgba(' + col + ',' + (a0 + R() * (a1 - a0)) + ')'; g.lineWidth = 0.6 + R() * 1.2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (R() - .5) * 4, y + R() * L * 3); g.stroke(); } }
  function tex(base, fn) { const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'); g.fillStyle = base; g.fillRect(0, 0, 512, 512); fn(g); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return t; }
  function M(geo, m, x, y, z, p) { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); if (p) { if (p.rx) o.rotation.x = p.rx; if (p.rz) o.rotation.z = p.rz; } return o; }
  function ext(shape, depth, bev, m) { const g = new THREE.ExtrudeGeometry(shape, { depth: depth, bevelEnabled: bev > 0, bevelThickness: bev, bevelSize: bev, bevelSegments: 2, curveSegments: 12 }); g.rotateX(-Math.PI / 2); return new THREE.Mesh(g, m); }
  function sh(pts) { const s = new THREE.Shape(); pts.forEach((p, i) => i ? s.lineTo(p[0], p[1]) : s.moveTo(p[0], p[1])); return s; }
  function turned(h, r) { const p = [[r * .7, 0], [r, 0.02], [r, h * .25], [r * .7, h * .28], [r * .75, h * .33], [r * 1.15, h * .37], [r, h * .4], [r, h * .95], [r * 1.1, h]]; return new THREE.LatheGeometry(p.map(a => new THREE.Vector2(a[0], a[1])), 20); }

  const woodT = tex('#4a2c1c', g => { lines(g, 600, 60, '15,6,2', .2, .4); lines(g, 300, 60, '170,110,65', .06, .14); blobs(g, 30, 10, 40, '20,8,3', .1, .25); });
  const mWood = new THREE.MeshStandardMaterial({ map: woodT, bumpMap: woodT, bumpScale: 1, roughness: 0.4 });

  const g = new THREE.Group(); g.name = 'cadeira-de-balanco'; const SY = 0.46;
  const yb = z => 0.64 * z * z;
  // balanços e pernas dianteiras torneadas
  [-1, 1].forEach(s => {
    const top = [], bot = []; for (let i = 0; i <= 24; i++) { const z = -0.5 + i / 24; top.push([z, yb(z) + 0.04]); bot.push([z, yb(z)]); }
    const sp = sh(top.concat(bot.reverse())); const gm = new THREE.ExtrudeGeometry(sp, { depth: 0.04, bevelEnabled: false }); gm.rotateY(Math.PI / 2);
    g.add(M(gm, mWood, s * 0.24 - 0.02, 0, 0.03));
    g.add(M(turned(0.71, 0.022), mWood, s * 0.235, 0.06, 0.2));
  });
  // assento
  const seatS = new THREE.Shape(); seatS.moveTo(-0.23, 0.26); seatS.lineTo(0.23, 0.26); seatS.lineTo(0.27, 0); seatS.lineTo(0.29, -0.2); seatS.quadraticCurveTo(0.27, -0.29, 0, -0.29); seatS.quadraticCurveTo(-0.27, -0.29, -0.29, -0.2); seatS.lineTo(-0.27, 0);
  const seat = ext(seatS, 0.04, 0.008, mWood); seat.position.y = SY; g.add(seat);
  // braços
  const armP = [[0.17, 0.21], [0.225, 0.21], [0.27, -0.05], [0.30, -0.2], [0.28, -0.27], [0.22, -0.28], [0.2, -0.22], [0.2, -0.05]];
  const arm = ext(sh(armP), 0.025, 0.004, mWood); arm.position.y = 0.77; g.add(arm);
  const arm2 = ext(sh(armP), 0.025, 0.004, mWood); arm2.position.y = 0.77; arm2.scale.x = -1; g.add(arm2);
  // encosto inclinado: postes, espaldar em "I" e travessa superior
  const back = new THREE.Group(); back.position.set(0, 0.06, -0.22); back.rotation.x = -0.07; g.add(back);
  [-1, 1].forEach(s => back.add(M(turned(1.0, 0.022), mWood, s * 0.2, 0, 0)));
  const spl = ext(sh([[-0.05, 0], [0.05, 0], [0.045, 0.2], [0.075, 0.38], [0.1, 0.5], [-0.1, 0.5], [-0.075, 0.38], [-0.045, 0.2]]), 0.02, 0.003, mWood);
  spl.geometry.rotateX(Math.PI / 2); spl.position.set(0, 0.44, 0.01); back.add(spl);
  back.add(M(new THREE.BoxGeometry(0.56, 0.11, 0.03), mWood, 0, 0.99, 0));
  // balaústres laterais e travessas
  [-1, 1].forEach(s => {
    for (let i = 0; i < 5; i++) g.add(M(new THREE.CylinderGeometry(0.011, 0.011, 0.27, 8), mWood, s * 0.215, 0.635, -0.16 + i * 0.065));
    g.add(M(new THREE.CylinderGeometry(0.012, 0.012, 0.4, 8), mWood, s * 0.22, 0.22, 0, { rx: Math.PI / 2 }));
  });
  [-0.2, 0.2].forEach(z => g.add(M(new THREE.CylinderGeometry(0.012, 0.012, 0.44, 8), mWood, 0, 0.22, z, { rz: Math.PI / 2 })));

  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}
