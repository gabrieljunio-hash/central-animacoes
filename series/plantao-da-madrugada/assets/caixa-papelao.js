// Asset 3D (código): Caixa de papelão — O Plantão da Madrugada
// Recriada em código a partir do modelo "Cardboard Box 01" (Poly Haven) como referência visual.
// Uso: import { criarCaixaPapelao } from './caixa-papelao.js'; scene.add(criarCaixaPapelao(THREE));
// Origem: centro da base (y = 0). Medidas estimadas: 1,3 (largura) x 1,0 (altura) x 0,95 (profundidade).

export function criarCaixaPapelao(THREE, opcoes = {}) {
  const W = opcoes.largura || 1.3, H = opcoes.altura || 1.0, D = opcoes.profundidade || 0.95;

  function rnd(seed) { let s = seed; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  function kraftTex(seed, escuro) {
    const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d');
    const r = rnd(seed);
    g.fillStyle = escuro ? '#a98550' : '#b8935a'; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 9000; i++) { const a = r() * 0.12; g.fillStyle = 'rgba(' + (r() > .5 ? '90,65,30' : '220,190,140') + ',' + a + ')'; g.fillRect(r() * 512, r() * 512, 1 + r() * 3, 1 + r() * 3); }
    g.lineCap = 'round';
    for (let i = 0; i < 40; i++) { g.strokeStyle = 'rgba(70,48,22,' + (0.08 + r() * 0.14) + ')'; g.lineWidth = 0.6 + r() * 1.4; g.beginPath(); let x = r() * 512, y = r() * 512; g.moveTo(x, y); for (let k = 0; k < 4; k++) { x += (r() - .5) * 140; y += (r() - .5) * 140; g.lineTo(x, y); } g.stroke(); }
    for (let i = 0; i < 14; i++) { g.strokeStyle = 'rgba(235,210,165,' + (0.15 + r() * 0.2) + ')'; g.lineWidth = 1 + r(); g.beginPath(); let x = r() * 512, y = r() * 512; g.moveTo(x, y); g.lineTo(x + (r() - .5) * 160, y + (r() - .5) * 160); g.stroke(); }
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return t;
  }
  const kraft = kraftTex(11, false), kraftD = kraftTex(23, true);
  const matBody = new THREE.MeshStandardMaterial({ map: kraft, bumpMap: kraft, bumpScale: 2.2, roughness: 0.95, metalness: 0 });
  const matTop = new THREE.MeshStandardMaterial({ map: kraftD, bumpMap: kraftD, bumpScale: 2.2, roughness: 0.95, side: THREE.DoubleSide });
  const matTape = new THREE.MeshStandardMaterial({ color: 0xa5804a, roughness: 0.6, transparent: true, opacity: 0.8, polygonOffset: true, polygonOffsetFactor: -2 });
  const matStrap = new THREE.MeshStandardMaterial({ color: 0xe9e6dd, roughness: 0.5 });

  const box = new THREE.Group(); box.name = 'caixa-papelao';

  // corpo levemente deformado (barriga nas laterais)
  const bodyGeo = new THREE.BoxGeometry(W, H, D, 10, 10, 10);
  const p = bodyGeo.attributes.position; const rr = rnd(5);
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const ny = (y / (H / 2));
    const bulge = (1 - ny * ny) * 0.02;
    x += Math.sign(x) * (bulge * (Math.abs(x) > W * 0.45 ? 1 : 0)) + ny * 0.015 * Math.sign(x) * (Math.abs(x) > W * 0.45 ? 1 : 0);
    z += Math.sign(z) * (bulge * (Math.abs(z) > D * 0.45 ? 1 : 0));
    x += (rr() - .5) * 0.006; y += (rr() - .5) * 0.006; z += (rr() - .5) * 0.006;
    p.setXYZ(i, x, y, z);
  }
  bodyGeo.computeVertexNormals();
  const body = new THREE.Mesh(bodyGeo, matBody); body.position.y = H / 2; body.castShadow = body.receiveShadow = true; box.add(body);

  // interior escuro sob a fresta
  const gap = new THREE.Mesh(new THREE.PlaneGeometry(0.05, D * 0.9), new THREE.MeshBasicMaterial({ color: 0x120c06 }));
  gap.rotation.x = -Math.PI / 2; gap.position.set(0, H + 0.003, 0); box.add(gap);

  // duas abas do topo, com fresta no meio
  function aba(sinal) {
    const g = new THREE.BoxGeometry(W / 2 - 0.03, 0.018, D * 0.96, 6, 1, 6);
    const q = g.attributes.position;
    for (let i = 0; i < q.count; i++) { q.setY(i, q.getY(i) + (Math.sin(q.getX(i) * 6) * 0.006) + (Math.abs(q.getZ(i)) > D * 0.4 ? 0.012 : 0)); }
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, matTop);
    m.position.set(sinal * (W / 4), H + 0.012, 0);
    m.rotation.z = sinal * -0.035;
    m.castShadow = true; return m;
  }
  box.add(aba(-1), aba(1));

  // fitas largas (topo e faces)
  function fita(w, h, pos, rot) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), matTape); m.position.set(...pos); m.rotation.set(...rot); box.add(m); return m; }
  fita(0.34, D * 0.98, [0.28, H + 0.033, 0], [-Math.PI / 2, 0, 0]);
  fita(0.34, H * 0.95, [0.26, H / 2, D / 2 + 0.021], [0, 0, 0]);
  fita(0.34, H * 0.95, [-0.25, H / 2, -D / 2 - 0.021], [0, Math.PI, 0]);

  // cinta branca no terço inferior
  const sy = H * 0.30, t = 0.012, bh = 0.05;
  function cinta(w, h, pos, rotY) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, t), matStrap); m.position.set(...pos); m.rotation.y = rotY; box.add(m); }
  cinta(W + 0.05, bh, [0, sy, D / 2 + 0.026], 0);
  cinta(W + 0.05, bh, [0, sy, -D / 2 - 0.026], 0);
  cinta(D + 0.05, bh, [W / 2 + 0.026, sy, 0], Math.PI / 2);
  cinta(D + 0.05, bh, [-W / 2 - 0.026, sy, 0], Math.PI / 2);
  const selo = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.06, 0.008), new THREE.MeshStandardMaterial({ color: 0x9a6b55, roughness: 0.7 }));
  selo.position.set(0.48, sy, D / 2 + 0.034); box.add(selo);

  // marcação impressa na lateral esquerda
  const marca = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 0.14), new THREE.MeshBasicMaterial({ color: 0x4a3a2e, transparent: true, opacity: 0.7 }));
  marca.position.set(-W / 2 - 0.03, H * 0.62, -0.15); marca.rotation.y = -Math.PI / 2; box.add(marca);

  return box;
}
