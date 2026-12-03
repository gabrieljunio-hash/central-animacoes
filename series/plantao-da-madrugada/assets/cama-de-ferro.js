// Asset 3D (código): Cama de ferro velha — O Plantão da Madrugada
// Recriada em código a partir do modelo "Old Bed Frame" (Poly Haven) como referência visual.
// Uso: import { criarCamaDeFerro } from './cama-de-ferro.js';
//      scene.add(criarCamaDeFerro(THREE));
// Orientação: cabeceira (alta) em z = -1, peseira (baixa) em z = +1, comprimento ao longo de Z.
// Origem: centro da cama no chão (y = 0). Medidas estimadas: 1,0 (largura) x 2,0 (comprimento) x 1,3 (altura da cabeceira).

export function criarCamaDeFerro(THREE) {
  function rng(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const R = rng(11);
  function blobs(g, n, r0, r1, col, a0, a1) { for (let i = 0; i < n; i++) { const x = R() * 512, y = R() * 512, r = r0 + R() * (r1 - r0); g.fillStyle = 'rgba(' + col + ',' + (a0 + R() * (a1 - a0)) + ')'; g.beginPath(); for (let k = 0; k < 7; k++) { const a = k / 7 * 6.283, rr = r * (0.5 + R() * 0.7); const px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr; k ? g.lineTo(px, py) : g.moveTo(px, py); } g.closePath(); g.fill(); } }
  function lines(g, n, L, col, a0, a1) { for (let i = 0; i < n; i++) { const x = R() * 512, y = R() * 512; g.strokeStyle = 'rgba(' + col + ',' + (a0 + R() * (a1 - a0)) + ')'; g.lineWidth = 0.6 + R() * 1.2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (R() - .5) * L * 2, y + (R() - .5) * 8); g.stroke(); } }
  function tex(base, fn, rep) { const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'); g.fillStyle = base; g.fillRect(0, 0, 512, 512); fn(g); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; t.repeat.set(rep[0], rep[1]); return t; }
  function M(geo, m, x, y, z, p) { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); if (p) { if (p.rx) o.rotation.x = p.rx; if (p.rz) o.rotation.z = p.rz; } return o; }

  const ironT = tex('#cdc8b8', g => { blobs(g, 40, 20, 60, '80,70,50', .06, .14); blobs(g, 90, 3, 14, '120,62,36', .5, .9); blobs(g, 14, 18, 40, '110,58,34', .35, .6); lines(g, 200, 40, '255,255,255', .1, .3); }, [4, 1]);
  const mIron = new THREE.MeshStandardMaterial({ map: ironT, bumpMap: ironT, bumpScale: 1, roughness: 0.55 });
  const mRust = new THREE.MeshStandardMaterial({ color: 0x6e3b23, roughness: 0.85 });

  const g = new THREE.Group(); g.name = 'cama-de-ferro';
  function board(w, H, z, rails, y0, y1, n) {
    const r = 0.16, pts = [], V = (x, y) => pts.push(new THREE.Vector3(x, y, z));
    for (let y = 0; y < H - r; y += 0.12) V(-w / 2, y);
    for (let i = 0; i <= 8; i++) { const a = Math.PI - i / 8 * Math.PI / 2; V(-w / 2 + r + r * Math.cos(a), H - r + r * Math.sin(a)); }
    for (let x = -w / 2 + r + 0.1; x < w / 2 - r; x += 0.12) V(x, H);
    for (let i = 0; i <= 8; i++) { const a = Math.PI / 2 - i / 8 * Math.PI / 2; V(w / 2 - r + r * Math.cos(a), H - r + r * Math.sin(a)); }
    for (let y = H - r - 0.12; y >= 0; y -= 0.12) V(w / 2, y); V(w / 2, 0);
    g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'centripetal'), pts.length * 3, 0.03, 10), mIron));
    rails.forEach(y => { g.add(M(new THREE.CylinderGeometry(0.02, 0.02, w, 10), mIron, 0, y, z, { rz: Math.PI / 2 })); [-1, 1].forEach(s => g.add(M(new THREE.CylinderGeometry(0.036, 0.036, 0.07, 16), mRust, s * w / 2, y, z))); });
    for (let i = 0; i < n; i++) { const x = -w / 2 + (i + 1) * w / (n + 1); g.add(M(new THREE.CylinderGeometry(0.012, 0.012, y1 - y0, 8), mIron, x, (y0 + y1) / 2, z)); }
  }
  board(1.0, 1.3, -1, [0.95, 0.5], 0.5, 0.95, 7);
  board(1.0, 0.85, 1, [0.55, 0.3], 0.3, 0.55, 7);
  [-1, 1].forEach(s => g.add(M(new THREE.BoxGeometry(0.035, 0.05, 1.94), mIron, s * 0.5, 0.35, 0)));

  // tela de arame (colchão de molas) com leve vão no centro
  const pos = [], nx = 10, nz = 26, sag = (x, z) => 0.37 - 0.035 * (1 - (x / 0.47) ** 2) * (1 - (z / 0.97) ** 2);
  for (let i = 0; i <= nx; i++) { const x = -0.47 + i * 0.94 / nx; for (let k = 0; k < nz; k++) { const z0 = -0.97 + k * 1.94 / nz, z1 = z0 + 1.94 / nz; pos.push(x, sag(x, z0), z0, x, sag(x, z1), z1); } }
  for (let j = 0; j <= nz; j++) { const z = -0.97 + j * 1.94 / nz; for (let k = 0; k < nx; k++) { const x0 = -0.47 + k * 0.94 / nx, x1 = x0 + 0.94 / nx; pos.push(x0, sag(x0, z), z, x1, sag(x1, z), z); } }
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.add(new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0x2b2b2d })));

  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}
