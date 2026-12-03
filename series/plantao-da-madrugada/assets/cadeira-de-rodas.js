// Asset 3D (código): Cadeira de rodas — O Plantão da Madrugada
// Recriada em código a partir do modelo "Wheelchair 01" (Poly Haven) como referência visual.
// Uso: import { criarCadeiraDeRodas } from './cadeira-de-rodas.js';
//      scene.environment = criarAmbienteMetal(THREE, renderer);  // de boombox.js — necessário para o metal refletir
//      scene.add(criarCadeiraDeRodas(THREE));
// Origem: chão, centro entre as rodas (y = 0). Frente da cadeira = +z. Medidas de cadeira padrão (estimadas), em metros.
// Sem apoio de pés e sem freio (não aparecem claramente nas referências).

export function criarCadeiraDeRodas(THREE) {
  function rnd(seed) { let s = seed; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }

  // tecido: trama tecida, nervuras acolchoadas, manchas, fiapos
  function fabricTex(seed, ribs) {
    const S = 1024, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'); const r = rnd(seed);
    g.fillStyle = '#1b5f61'; g.fillRect(0, 0, S, S);
    const T = 4;
    for (let j = 0; j < S / T; j++) {
      for (let i = 0; i < S / T; i++) {
        const x = i * T, y = j * T, v = 0.75 + r() * 0.5, hor = ((i + j) % 2 === 0);
        if (hor) {
          g.fillStyle = 'rgba(120,200,200,' + (0.10 * v) + ')'; g.fillRect(x, y, T, T - 1);
          g.fillStyle = 'rgba(0,0,0,' + (0.30 * v) + ')'; g.fillRect(x, y + T - 1, T, 1);
        } else {
          g.fillStyle = 'rgba(90,170,170,' + (0.07 * v) + ')'; g.fillRect(x, y, T - 1, T);
          g.fillStyle = 'rgba(0,0,0,' + (0.34 * v) + ')'; g.fillRect(x + T - 1, y, 1, T);
        }
      }
    }
    for (let i = 0; i < 70; i++) { const y = Math.floor(r() * S / T) * T; g.fillStyle = r() > .5 ? 'rgba(150,220,215,0.08)' : 'rgba(0,0,0,0.12)'; g.fillRect(0, y, S, T); }
    for (let i = 0; i < 70; i++) { const x = Math.floor(r() * S / T) * T; g.fillStyle = r() > .5 ? 'rgba(150,220,215,0.06)' : 'rgba(0,0,0,0.1)'; g.fillRect(x, 0, T, S); }
    if (ribs) {
      const n = 8, w = S / n;
      for (let i = 0; i < n; i++) { const gr = g.createLinearGradient(i * w, 0, (i + 1) * w, 0); gr.addColorStop(0, 'rgba(0,0,0,0.5)'); gr.addColorStop(0.2, 'rgba(255,255,255,0.05)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.20)'); gr.addColorStop(0.8, 'rgba(0,0,0,0.04)'); gr.addColorStop(1, 'rgba(0,0,0,0.5)'); g.fillStyle = gr; g.fillRect(i * w, 0, w, S); }
    }
    for (let i = 0; i < 26; i++) { const x = r() * S, y = r() * S, rad = 40 + r() * 140; const gr = g.createRadialGradient(x, y, 0, x, y, rad); const fade = r() > .5; gr.addColorStop(0, fade ? 'rgba(150,185,175,0.16)' : 'rgba(10,25,25,0.22)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - rad, y - rad, rad * 2, rad * 2); }
    for (let i = 0; i < 500; i++) { const x = r() * S, y = r() * S, a = r() * 6.283, l = 3 + r() * 9; g.strokeStyle = 'rgba(200,230,225,' + (0.08 + r() * 0.15) + ')'; g.lineWidth = 0.6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
    for (let i = 0; i < 40000; i++) { g.fillStyle = r() > .5 ? 'rgba(255,255,255,' + r() * 0.05 + ')' : 'rgba(0,0,0,' + r() * 0.08 + ')'; g.fillRect(r() * S, r() * S, 1, 1); }
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  }
  function fabricMat(t) { return new THREE.MeshPhysicalMaterial({ map: t, bumpMap: t, bumpScale: 3.2, roughness: 0.92, metalness: 0, sheen: 1, sheenRoughness: 0.55, sheenColor: new THREE.Color(0x6fb8b4) }); }
  const tRibs = fabricTex(3, true);
  const tPad = fabricTex(9, false); tPad.repeat.set(1, 7);
  const mFabric = fabricMat(tRibs), mPad = fabricMat(tPad);

  const mFrame = new THREE.MeshStandardMaterial({ color: 0x16181c, roughness: 0.28, metalness: 0.95 });
  const mRim = new THREE.MeshStandardMaterial({ color: 0x6a707a, roughness: 0.25, metalness: 1 });
  const mSpoke = new THREE.MeshStandardMaterial({ color: 0x8a9099, roughness: 0.3, metalness: 1 });
  const mRubber = new THREE.MeshStandardMaterial({ color: 0x0b0c0d, roughness: 0.85, metalness: 0 });
  const mGuard = new THREE.MeshStandardMaterial({ color: 0x2a2e33, roughness: 0.4, metalness: 0.85 });
  const mGuardRib = new THREE.MeshStandardMaterial({ color: 0x555b63, roughness: 0.35, metalness: 0.9 });

  const chair = new THREE.Group(); chair.name = 'cadeira-de-rodas';
  function tube(a, b, r, mat = mFrame) {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), L = d.length();
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, 12), mat);
    m.position.copy(A).addScaledVector(d, 0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    chair.add(m); return m;
  }
  const R = 0.0125, X = 0.25;

  for (const s of [-1, 1]) {
    const x = s * X;
    tube([x, 0.48, -0.22], [x, 0.48, 0.42], R);
    tube([x, 0.22, -0.10], [x, 0.22, 0.40], R);
    tube([x, 0.22, -0.10], [x, 0.48, -0.10], R);
    tube([x, 0.22, 0.40], [x, 0.48, 0.42], R);
    tube([x, 0.48, -0.22], [x, 0.93, -0.31], R);
    tube([x, 0.93, -0.31], [x, 0.93, -0.43], 0.0175, mRubber);
    tube([x, 0.70, -0.265], [x, 0.70, 0.20], R);
    tube([x, 0.70, 0.20], [x, 0.48, 0.20], R);
    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.03, 0.36), mPad); pad.position.set(x, 0.73, -0.04); chair.add(pad);
    const gd = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.17, 0.40), mGuard); gd.position.set(s * (X + 0.014), 0.60, -0.03); chair.add(gd);
    for (let i = 0; i < 4; i++) { const rib = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.008, 0.40), mGuardRib); rib.position.set(s * (X + 0.017), 0.545 + i * 0.04, -0.03); chair.add(rib); }
    tube([x, 0.48, 0.42], [x, 0.21, 0.42], 0.011);
    for (const k of [-1, 1]) { const pl = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.12, 0.03), mFrame); pl.position.set(x + k * 0.02, 0.15, 0.41); chair.add(pl); }
    const cw = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.035, 28), mRubber); cw.rotation.z = Math.PI / 2; cw.position.set(x, 0.10, 0.40); chair.add(cw);
    const ch = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.04, 20), mRim); ch.rotation.z = Math.PI / 2; ch.position.set(x, 0.10, 0.40); chair.add(ch);
    const ap = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.14, 0.10), mGuard); ap.position.set(x + s * 0.012, 0.34, -0.10); chair.add(ap);
  }
  tube([-0.34, 0.30, -0.10], [0.34, 0.30, -0.10], 0.012);
  tube([-X, 0.48, 0.0], [X, 0.22, 0.0], 0.011);
  tube([X, 0.48, 0.0], [-X, 0.22, 0.0], 0.011);
  tube([-X, 0.48, 0.42], [X, 0.48, 0.42], 0.01);
  tube([-X, 0.48, -0.22], [X, 0.48, -0.22], 0.01);

  // assento de tecido (levemente afundado)
  const sg = new THREE.BoxGeometry(0.50, 0.02, 0.64, 12, 1, 10);
  const sp = sg.attributes.position;
  for (let i = 0; i < sp.count; i++) { const x = sp.getX(i); sp.setY(i, sp.getY(i) - 0.022 * (1 - (x / 0.25) * (x / 0.25))); }
  sg.computeVertexNormals();
  const seat = new THREE.Mesh(sg, mFabric); seat.position.set(0, 0.495, 0.10); chair.add(seat);

  // encosto de tecido com nervuras
  const bw = 0.46, bh = 0.40, rr = 0.04, sh = new THREE.Shape();
  sh.moveTo(-bw / 2 + rr, -bh / 2); sh.lineTo(bw / 2 - rr, -bh / 2); sh.quadraticCurveTo(bw / 2, -bh / 2, bw / 2, -bh / 2 + rr); sh.lineTo(bw / 2, bh / 2 - rr); sh.quadraticCurveTo(bw / 2, bh / 2, bw / 2 - rr, bh / 2); sh.lineTo(-bw / 2 + rr, bh / 2); sh.quadraticCurveTo(-bw / 2, bh / 2, -bw / 2, bh / 2 - rr); sh.lineTo(-bw / 2, -bh / 2 + rr); sh.quadraticCurveTo(-bw / 2, -bh / 2, -bw / 2 + rr, -bh / 2);
  const bg = new THREE.ExtrudeGeometry(sh, { depth: 0.03, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.01, bevelSegments: 3 });
  bg.center();
  const bp = bg.attributes.position, uv = bg.attributes.uv;
  for (let i = 0; i < bp.count; i++) uv.setXY(i, bp.getX(i) / bw + 0.5, bp.getY(i) / bh + 0.5);
  const back = new THREE.Mesh(bg, mFabric); back.position.set(0, 0.76, -0.245); back.rotation.x = -0.2; chair.add(back);
  const strap = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.025, 0.05), mRubber); strap.position.set(0, 0.56, -0.20); strap.rotation.x = -0.2; chair.add(strap);

  // rodas traseiras
  function roda(s) {
    const w = new THREE.Group(); const out = s;
    w.add(new THREE.Mesh(new THREE.TorusGeometry(0.30, 0.017, 16, 64), mRubber));
    w.add(new THREE.Mesh(new THREE.TorusGeometry(0.283, 0.007, 10, 64), mRim));
    const pr = new THREE.Mesh(new THREE.TorusGeometry(0.255, 0.0055, 8, 64), mRim); pr.position.z = out * 0.045; w.add(pr);
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2 + 0.4; const p0 = new THREE.Vector3(Math.cos(a) * 0.283, Math.sin(a) * 0.283, 0), p1 = new THREE.Vector3(Math.cos(a) * 0.255, Math.sin(a) * 0.255, out * 0.045);
      const d = p1.clone().sub(p0); const c = new THREE.Mesh(new THREE.CylinderGeometry(0.0035, 0.0035, d.length(), 6), mRim); c.position.copy(p0).addScaledVector(d, 0.5); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()); w.add(c);
    }
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.07, 20), mRim); hub.rotation.x = Math.PI / 2; w.add(hub);
    for (let i = 0; i < 24; i++) {
      const a = i / 24 * Math.PI * 2; const off = (i % 2 ? 0.014 : -0.014);
      const p0 = new THREE.Vector3(Math.cos(a) * 0.03, Math.sin(a) * 0.03, off), p1 = new THREE.Vector3(Math.cos(a + 0.12) * 0.283, Math.sin(a + 0.12) * 0.283, 0);
      const d = p1.clone().sub(p0); const sp2 = new THREE.Mesh(new THREE.CylinderGeometry(0.0018, 0.0018, d.length(), 4), mSpoke); sp2.position.copy(p0).addScaledVector(d, 0.5); sp2.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()); w.add(sp2);
    }
    w.rotation.y = Math.PI / 2; return w;
  }
  const wr = roda(1); wr.position.set(0.33, 0.30, -0.10); chair.add(wr);
  const wl = roda(-1); wl.position.set(-0.33, 0.30, -0.10); chair.add(wl);

  chair.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return chair;
}
