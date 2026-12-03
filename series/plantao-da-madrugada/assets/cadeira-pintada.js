// Asset 3D (código): Cadeira de madeira pintada — O Plantão da Madrugada
// Recriada em código a partir do modelo "Painted Wooden Chair" (Poly Haven) como referência visual.
// Uso: import { criarCadeiraPintada } from './cadeira-pintada.js';
//      scene.add(criarCadeiraPintada(THREE));
// Orientação: frente (assento) para +Z, encosto em -Z. Pés no chão (y = 0).
// Origem: centro da cadeira no chão. Medidas estimadas: 0,44 (largura) x 0,4 (profundidade) x 0,95 (altura); assento a 0,45.

export function criarCadeiraPintada(THREE) {
  function rng(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const R = rng(11);
  function blobs(g, n, r0, r1, col, a0, a1) { for (let i = 0; i < n; i++) { const x = R() * 512, y = R() * 512, r = r0 + R() * (r1 - r0); g.fillStyle = 'rgba(' + col + ',' + (a0 + R() * (a1 - a0)) + ')'; g.beginPath(); for (let k = 0; k < 7; k++) { const a = k / 7 * 6.283, rr = r * (0.5 + R() * 0.7); const px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr; k ? g.lineTo(px, py) : g.moveTo(px, py); } g.closePath(); g.fill(); } }
  function lines(g, n, L, col, a0, a1, vert) { for (let i = 0; i < n; i++) { const x = R() * 512, y = R() * 512; g.strokeStyle = 'rgba(' + col + ',' + (a0 + R() * (a1 - a0)) + ')'; g.lineWidth = 0.6 + R() * 1.2; g.beginPath(); g.moveTo(x, y); g.lineTo(vert ? x + (R() - .5) * 4 : x + (R() - .5) * L * 2, vert ? y + R() * L * 3 : y + (R() - .5) * 8); g.stroke(); } }
  function tex(base, fn) { const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'); g.fillStyle = base; g.fillRect(0, 0, 512, 512); fn(g); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return t; }
  function M(geo, m, x, y, z, p) { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); if (p) { if (p.rx) o.rotation.x = p.rx; if (p.rz) o.rotation.z = p.rz; } return o; }
  function ext(shape, depth, bev, m) { const g = new THREE.ExtrudeGeometry(shape, { depth: depth, bevelEnabled: bev > 0, bevelThickness: bev, bevelSize: bev, bevelSegments: 2, curveSegments: 12 }); g.rotateX(-Math.PI / 2); return new THREE.Mesh(g, m); }

  // tinta azul-acinzentada descascada, mostrando a madeira por baixo
  const paintT = tex('#7e929a', g => { blobs(g, 35, 25, 70, '50,62,68', .08, .2); blobs(g, 110, 3, 14, '125,110,92', .55, .9); blobs(g, 45, 3, 10, '80,95,102', .4, .7); lines(g, 500, 60, '255,255,255', .03, .07, true); lines(g, 80, 40, '60,50,40', .2, .4, false); });
  const mPaint = new THREE.MeshStandardMaterial({ map: paintT, bumpMap: paintT, bumpScale: 1, roughness: 0.75 });

  const g = new THREE.Group(); g.name = 'cadeira-pintada'; const SY = 0.45;
  const rr = new THREE.Shape(); rr.moveTo(-0.19, -0.2); rr.lineTo(0.19, -0.2); rr.quadraticCurveTo(0.22, -0.2, 0.22, -0.17); rr.lineTo(0.22, 0.17); rr.quadraticCurveTo(0.22, 0.2, 0.19, 0.2); rr.lineTo(-0.19, 0.2); rr.quadraticCurveTo(-0.22, 0.2, -0.22, 0.17); rr.lineTo(-0.22, -0.17); rr.quadraticCurveTo(-0.22, -0.2, -0.19, -0.2);
  const seat = ext(rr, 0.03, 0.006, mPaint); seat.position.y = SY - 0.036; g.add(seat);
  // pernas dianteiras, travessas laterais e avental
  [-1, 1].forEach(s => {
    g.add(M(new THREE.BoxGeometry(0.036, 0.415, 0.036), mPaint, s * 0.185, 0.2075, 0.17));
    [0.17, 0.30].forEach(y => g.add(M(new THREE.CylinderGeometry(0.013, 0.013, 0.34, 8), mPaint, s * 0.185, y, 0, { rx: Math.PI / 2 })));
    g.add(M(new THREE.BoxGeometry(0.02, 0.05, 0.34), mPaint, s * 0.19, 0.40, 0));
  });
  g.add(M(new THREE.CylinderGeometry(0.013, 0.013, 0.37, 8), mPaint, 0, 0.2, 0.17, { rz: Math.PI / 2 }));
  g.add(M(new THREE.CylinderGeometry(0.013, 0.013, 0.37, 8), mPaint, 0, 0.2, -0.175, { rz: Math.PI / 2 }));
  g.add(M(new THREE.BoxGeometry(0.37, 0.05, 0.02), mPaint, 0, 0.40, 0.185));
  // encosto inclinado com três ripas
  const bk = new THREE.Group(); bk.position.set(0, 0, -0.175); bk.rotation.x = -0.05; g.add(bk);
  [-1, 1].forEach(s => bk.add(M(new THREE.BoxGeometry(0.036, 0.95, 0.036), mPaint, s * 0.185, 0.475, 0)));
  [[0.61, 0.07], [0.76, 0.075], [0.9, 0.09]].forEach(a => bk.add(M(new THREE.BoxGeometry(0.34, a[1], 0.02), mPaint, 0, a[0], 0)));

  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}
