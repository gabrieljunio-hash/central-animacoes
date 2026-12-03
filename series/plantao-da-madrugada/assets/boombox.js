// Asset 3D (código): Boombox — O Plantão da Madrugada
// Recriado em código a partir do modelo "Boombox" (Poly Haven) como referência visual.
// Uso: import { criarBoombox, criarAmbienteMetal } from './boombox.js';
//      scene.environment = criarAmbienteMetal(THREE, renderer);  // necessário para o ferro refletir
//      scene.add(criarBoombox(THREE));
// Origem: centro da base (y = 0). Medidas estimadas: 2,8 (largura) x 1,0 (altura) x 0,62 (profundidade).

export function criarAmbienteMetal(THREE, renderer) {
  const pm = new THREE.PMREMGenerator(renderer);
  const es = new THREE.Scene();
  es.background = new THREE.Color(0x1c1e24);
  const sb = (w, h, d, x, y, z, col, int) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(int) })); m.position.set(x, y, z); es.add(m); };
  sb(10, 0.5, 3, 0, 6, 2, 0xffffff, 6);
  sb(0.5, 5, 5, -6, 2, 0, 0xaab8ff, 3);
  sb(0.5, 4, 6, 6, 2, 1, 0xffe0c0, 2.5);
  sb(8, 0.4, 1, 0, 1, -6, 0xffffff, 2);
  return pm.fromScene(es, 0.04).texture;
}

export function criarBoombox(THREE) {
  function rnd(seed) { let s = seed; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }

  // textura de ferro/aço escovado e desgastado
  function ironTex(seed, base, desgaste) {
    const c = document.createElement('canvas'); c.width = c.height = 1024; const g = c.getContext('2d'); const r = rnd(seed);
    g.fillStyle = base; g.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 60; i++) { const x = r() * 1024, y = r() * 1024, rad = 40 + r() * 160; const gr = g.createRadialGradient(x, y, 0, x, y, rad); const dark = r() > .45; gr.addColorStop(0, dark ? 'rgba(0,0,0,0.22)' : 'rgba(140,150,165,0.14)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - rad, y - rad, rad * 2, rad * 2); }
    for (let i = 0; i < 2600; i++) { const y = r() * 1024, x = r() * 1024, l = 40 + r() * 260; g.strokeStyle = r() > .5 ? 'rgba(200,208,220,' + (0.03 + r() * 0.07) + ')' : 'rgba(0,0,0,' + (0.05 + r() * 0.1) + ')'; g.lineWidth = 0.5 + r() * 0.9; g.beginPath(); g.moveTo(x, y); g.lineTo(x + l, y + (r() - .5) * 2); g.stroke(); }
    for (let i = 0; i < 70; i++) { const x = r() * 1024, y = r() * 1024, a = r() * 6.283, l = 30 + r() * 180; g.strokeStyle = 'rgba(190,198,210,' + (0.18 + r() * 0.3) + ')'; g.lineWidth = 0.6 + r() * 0.8; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
    for (let i = 0; i < desgaste; i++) { const x = r() * 1024, y = r() * 1024; g.fillStyle = 'rgba(' + (150 + r() * 40 | 0) + ',' + (155 + r() * 40 | 0) + ',' + (165 + r() * 40 | 0) + ',' + (0.35 + r() * 0.4) + ')'; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 6; k++) g.lineTo(x + (r() - .5) * (6 + r() * 18), y + (r() - .5) * (4 + r() * 12)); g.closePath(); g.fill(); }
    for (let i = 0; i < Math.floor(desgaste * 0.35); i++) { const x = r() * 1024, y = r() * 1024; g.fillStyle = 'rgba(' + (110 + r() * 40 | 0) + ',' + (60 + r() * 25 | 0) + ',30,' + (0.25 + r() * 0.3) + ')'; g.beginPath(); g.arc(x, y, 1 + r() * 4, 0, 6.283); g.fill(); }
    for (let i = 0; i < 30000; i++) { g.fillStyle = r() > .5 ? 'rgba(255,255,255,' + r() * 0.06 + ')' : 'rgba(0,0,0,' + r() * 0.1 + ')'; g.fillRect(r() * 1024, r() * 1024, 1, 1); }
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  }
  function grilleTex() {
    const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d');
    g.fillStyle = '#08090b'; g.fillRect(0, 0, 512, 512);
    for (let y = 4; y < 512; y += 10) for (let x = ((y / 10) % 2) * 5 + 4; x < 512; x += 10) { g.fillStyle = '#3a3e46'; g.beginPath(); g.arc(x, y, 2.4, 0, 6.283); g.fill(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }

  const tBody = ironTex(7, '#2c3036', 90), tPanel = ironTex(13, '#23262b', 50), tTrim = ironTex(21, '#5a626f', 40), tHandle = ironTex(31, '#7c8491', 55);
  const metal = (t, rough, met) => new THREE.MeshStandardMaterial({ map: t, bumpMap: t, bumpScale: 1.6, roughness: rough, metalness: met, envMapIntensity: 1.0 });
  const mBody = metal(tBody, 0.42, 0.85), mPanel = metal(tPanel, 0.38, 0.85), mTrim = metal(tTrim, 0.28, 0.95), mHandle = metal(tHandle, 0.25, 0.95);
  const mDark = new THREE.MeshStandardMaterial({ color: 0x08090b, roughness: 0.6, metalness: 0.2 });
  const mGray = metal(tTrim, 0.35, 0.9);
  const mKnob = new THREE.MeshStandardMaterial({ color: 0x17191d, roughness: 0.3, metalness: 0.8 });
  const mSilver = new THREE.MeshStandardMaterial({ color: 0xcfd3da, roughness: 0.18, metalness: 1 });
  const mWhite = new THREE.MeshStandardMaterial({ color: 0xe9e9e4, roughness: 0.5 });
  const mRed = new THREE.MeshBasicMaterial({ color: 0xff2a1a });

  const W = 2.8, H = 1.0, D = 0.62, F = D / 2;
  const rb = new THREE.Group();
  rb.add(new THREE.Mesh(new THREE.BoxGeometry(W, H, D), mBody));
  const trimT = new THREE.Mesh(new THREE.BoxGeometry(W + 0.01, 0.035, D + 0.01), mTrim); trimT.position.y = H / 2 - 0.015; rb.add(trimT);
  const trimB = new THREE.Mesh(new THREE.BoxGeometry(W + 0.01, 0.03, D + 0.01), mTrim); trimB.position.y = -H / 2 + 0.015; rb.add(trimB);

  function add(geo, mat, x, y, z, rx = 0, ry = 0) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, 0); rb.add(m); return m; }
  const mGrille = new THREE.MeshStandardMaterial({ map: grilleTex(), roughness: 0.6, metalness: 0.5 });

  // alto-falantes, tweeters e botões laterais
  for (const s of [-1, 1]) {
    const x = s * 0.95, y = -0.13, r = 0.34;
    add(new THREE.CylinderGeometry(r + 0.04, r + 0.04, 0.03, 48), mTrim, x, y, F + 0.012, Math.PI / 2);
    add(new THREE.CylinderGeometry(r, r, 0.04, 48), mGrille, x, y, F + 0.02, Math.PI / 2);
    add(new THREE.CylinderGeometry(0.06, 0.06, 0.05, 24), mDark, x, y, F + 0.035, Math.PI / 2);
    add(new THREE.BoxGeometry(0.17, 0.2, 0.02), mDark, x, 0.31, F + 0.01);
    for (let i = -1; i <= 1; i++) add(new THREE.BoxGeometry(0.03, 0.16, 0.01), mGray, x + i * 0.05, 0.31, F + 0.022);
    add(new THREE.CylinderGeometry(0.055, 0.055, 0.03, 24), mSilver, x + s * 0.32, 0.31, F + 0.015, Math.PI / 2);
    add(new THREE.CylinderGeometry(0.035, 0.035, 0.035, 24), mKnob, x + s * 0.32, 0.31, F + 0.02, Math.PI / 2);
  }

  // painel central
  add(new THREE.BoxGeometry(1.2, 0.9, 0.02), mPanel, 0, 0, F + 0.005);
  add(new THREE.BoxGeometry(1.0, 0.05, 0.015), mDark, 0, 0.38, F + 0.018);
  add(new THREE.BoxGeometry(0.9, 0.01, 0.01), mGray, -0.02, 0.38, F + 0.028);
  add(new THREE.CylinderGeometry(0.05, 0.05, 0.04, 24), mKnob, 0.52, 0.38, F + 0.025, Math.PI / 2);
  [-0.02, 0.12, 0.26, 0.58].forEach(x => add(new THREE.CylinderGeometry(0.04, 0.04, 0.035, 20), mKnob, x, 0.22, F + 0.022, Math.PI / 2));
  add(new THREE.CylinderGeometry(0.06, 0.06, 0.04, 24), mKnob, 0.42, 0.22, F + 0.025, Math.PI / 2);
  add(new THREE.BoxGeometry(0.12, 0.03, 0.01), mRed, 0.2, 0.1, F + 0.02);

  // decks de fita
  add(new THREE.BoxGeometry(0.5, 0.34, 0.02), mGray, -0.28, -0.02, F + 0.012);
  add(new THREE.BoxGeometry(0.42, 0.26, 0.025), mDark, -0.28, -0.02, F + 0.018);
  add(new THREE.BoxGeometry(0.5, 0.34, 0.02), mGray, 0.3, -0.02, F + 0.012);
  add(new THREE.BoxGeometry(0.42, 0.26, 0.025), mDark, 0.3, -0.02, F + 0.018);
  add(new THREE.BoxGeometry(0.34, 0.2, 0.02), mWhite, 0.3, -0.02, F + 0.03);
  add(new THREE.CylinderGeometry(0.045, 0.045, 0.02, 20), mDark, 0.23, -0.01, F + 0.042, Math.PI / 2);
  add(new THREE.CylinderGeometry(0.045, 0.045, 0.02, 20), mDark, 0.37, -0.01, F + 0.042, Math.PI / 2);

  // faixa inferior com teclas
  add(new THREE.BoxGeometry(1.1, 0.14, 0.03), mGray, 0, -0.36, F + 0.012);
  for (let i = 0; i < 6; i++) {
    add(new THREE.BoxGeometry(0.06, 0.09, 0.03), mDark, 0.17 + i * 0.075, -0.36, F + 0.03);
    add(new THREE.BoxGeometry(0.05, 0.025, 0.012), mWhite, 0.17 + i * 0.075, -0.33, F + 0.048);
  }
  add(new THREE.BoxGeometry(0.06, 0.06, 0.02), mWhite, -0.08, -0.36, F + 0.03);
  for (let i = 0; i < 3; i++) add(new THREE.BoxGeometry(0.01, 0.08, 0.01), mDark, -0.38 + i * 0.04, -0.36, F + 0.03);

  // alça de ferro
  const hy = H / 2 + 0.09;
  add(new THREE.BoxGeometry(1.2, 0.04, 0.09), mHandle, 0, H / 2 + 0.15, 0);
  add(new THREE.BoxGeometry(0.04, 0.15, 0.09), mHandle, -0.6, hy, 0);
  add(new THREE.BoxGeometry(0.04, 0.15, 0.09), mHandle, 0.6, hy, 0);
  add(new THREE.BoxGeometry(1.16, 0.012, 0.07), mGray, 0, H / 2 + 0.115, 0);

  // antena telescópica
  const base = new THREE.Vector3(-0.15, H / 2, -0.18), dir = new THREE.Vector3(0.86, 0.5, 0).normalize(), L = 1.5;
  const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.01, L, 8), mSilver);
  ant.position.copy(base).addScaledVector(dir, L / 2);
  ant.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir); rb.add(ant);
  const bead = new THREE.Mesh(new THREE.SphereGeometry(0.018, 12, 12), mSilver); bead.position.copy(base).addScaledVector(dir, L); rb.add(bead);

  // adesivo do topo
  add(new THREE.CylinderGeometry(0.13, 0.13, 0.004, 32), mWhite, 1.0, H / 2 + 0.003, 0.05);
  add(new THREE.CylinderGeometry(0.08, 0.08, 0.005, 32), new THREE.MeshStandardMaterial({ color: 0x3a2d5c, roughness: 0.6 }), 1.02, H / 2 + 0.005, 0.05);

  // adesivo da caveira (lateral esquerda)
  const skull = new THREE.Group(); skull.position.set(-W / 2 - 0.003, 0.02, 0); skull.rotation.y = -Math.PI / 2;
  const sk = new THREE.MeshStandardMaterial({ color: 0xcfcfca, roughness: 0.8 });
  const e1 = new THREE.Mesh(new THREE.CircleGeometry(0.17, 32), sk); e1.scale.set(0.9, 1, 1); skull.add(e1);
  const j = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.12), sk); j.position.y = -0.15; skull.add(j);
  [-0.07, 0.07].forEach(x => { const eye = new THREE.Mesh(new THREE.CircleGeometry(0.045, 20), mDark); eye.position.set(x, 0.0, 0.002); skull.add(eye); });
  const nose = new THREE.Mesh(new THREE.CircleGeometry(0.02, 3), mDark); nose.position.set(0, -0.07, 0.002); nose.rotation.z = Math.PI; skull.add(nose);
  rb.add(skull);

  rb.position.y = H / 2;
  rb.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  const grupo = new THREE.Group(); grupo.name = 'boombox'; grupo.add(rb);
  return grupo;
}
