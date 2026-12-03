// Asset 3D (código): Lanterna de plástico amarela — O Plantão da Madrugada
// Recriada em código a partir do modelo "Small Plastic Torch" (Poly Haven) como referência visual.
// Uso: import { criarLanterna } from './lanterna.js';
//      const lanterna = criarLanterna(THREE);
//      scene.add(lanterna);
//      lanterna.userData.setLuz(true);   // liga/desliga o feixe (SpotLight + cone + brilho da lente)
// Orientação: deitada ao longo do eixo X, lente apontando para +X, interruptor para cima (+Y), cordão para baixo.
// Origem: centro do comprimento (x = 0), eixo central (y = 0). Medidas estimadas: 6,0 (comprimento) x 2,0 (diâmetro da cabeça).
// Luz: SpotLight com intensidade 250 (candela, decay 2) calibrada para paredes a ~7 unidades; ajuste userData.spot.intensity se precisar.

export function criarLanterna(THREE, opcoes = {}) {
  const luzInicial = opcoes.luz === true;

  function rng(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const R = rng(7);

  function wearTex(base, speck, n, scr, grime) {
    const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d');
    g.fillStyle = base; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < n; i++) { g.fillStyle = 'rgba(' + speck + ',' + (R() * 0.4) + ')'; const s = R() * 3 + 0.5; g.fillRect(R() * 512, R() * 512, s, s * (1 + R() * 2)); }
    for (let i = 0; i < grime; i++) { const x = R() * 512, y = R() * 512, r = 20 + R() * 60; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(40,30,10,' + (0.08 + R() * 0.12) + ')'); gr.addColorStop(1, 'rgba(40,30,10,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
    g.lineWidth = 1;
    for (let i = 0; i < scr; i++) { g.strokeStyle = R() < 0.5 ? 'rgba(255,255,255,.35)' : 'rgba(30,20,0,.4)'; g.beginPath(); const x = R() * 512, y = R() * 512; g.moveTo(x, y); g.lineTo(x + (R() - .5) * 60, y + (R() - .5) * 60); g.stroke(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return t;
  }

  // materiais
  const yTex = wearTex('#e6bb00', '70,45,0', 2200, 70, 26);
  const kTex = wearTex('#161616', '120,120,120', 1800, 60, 10);
  const yel = new THREE.MeshStandardMaterial({ color: 0xffffff, map: yTex, bumpMap: yTex, bumpScale: 1.2, roughness: 0.5 });
  const blk = new THREE.MeshStandardMaterial({ color: 0xffffff, map: kTex, bumpMap: kTex, bumpScale: 1, roughness: 0.6 });
  const blk2 = new THREE.MeshStandardMaterial({ color: 0x2a2a2a, roughness: 0.55 });
  const redM = new THREE.MeshStandardMaterial({ color: 0xd01010, roughness: 0.35, emissive: 0x220000 });
  const chromeM = new THREE.MeshStandardMaterial({ color: 0x888888, metalness: 0.6, roughness: 0.4 });
  const reflM = new THREE.MeshStandardMaterial({ color: 0x6a6a6a, metalness: 0.5, roughness: 0.5, side: THREE.DoubleSide });

  // lente suja
  const lc = document.createElement('canvas'); lc.width = lc.height = 256; const lg = lc.getContext('2d');
  lg.fillStyle = '#2b2b2e'; lg.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 160; i++) { const x = R() * 256, y = R() * 256, r = 4 + R() * 22; const gr = lg.createRadialGradient(x, y, 0, x, y, r); const l = R() < 0.5 ? '90,90,92' : '10,10,12'; gr.addColorStop(0, 'rgba(' + l + ',.45)'); gr.addColorStop(1, 'rgba(' + l + ',0)'); lg.fillStyle = gr; lg.fillRect(x - r, y - r, 2 * r, 2 * r); }
  const lensTex = new THREE.CanvasTexture(lc); lensTex.colorSpace = THREE.SRGBColorSpace;
  const lensM = new THREE.MeshStandardMaterial({ map: lensTex, roughness: 0.25, metalness: 0.2, emissive: 0xffeeaa, emissiveIntensity: 0 });

  // eixo da lanterna = +Y local (traseira y=0, frente y=6); depois deitada para +X e centralizada
  const fl = new THREE.Group(); fl.position.y = -3;
  const wrap = new THREE.Group(); wrap.add(fl); wrap.rotation.z = -Math.PI / 2;
  function lathe(pts, m) { const o = new THREE.Mesh(new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), 64), m); fl.add(o); return o; }

  // corpo amarelo com ombro alargado
  lathe([[0.46, 0.4], [0.5, 0.5], [0.5, 3.3], [0.52, 3.6], [0.62, 3.85], [0.72, 4.05], [0.78, 4.15], [0.78, 4.6], [0.74, 4.66]], yel);
  // tampa traseira preta com nervuras
  lathe([[0, 0], [0.4, 0], [0.52, 0.1], [0.55, 0.2], [0.55, 0.45], [0.5, 0.52], [0.46, 0.52]], blk);
  for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; const b = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.3, 0.07), blk2); b.position.set(Math.sin(a) * 0.55, 0.27, Math.cos(a) * 0.55); b.rotation.y = a; fl.add(b); }
  // cabeça preta com painéis
  lathe([[0.74, 4.55], [0.98, 4.62], [1.0, 4.72], [1.0, 5.85], [0.95, 5.95], [0.8, 5.97], [0.74, 5.9]], blk);
  for (let i = 0; i < 8; i++) { const a = (i + 0.5) / 8 * Math.PI * 2; const b = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.0, 0.09), blk2); b.position.set(Math.sin(a) * 1.0, 5.25, Math.cos(a) * 1.0); b.rotation.y = a; fl.add(b); }
  // refletor interno e lente
  lathe([[0.72, 5.9], [0.68, 5.65], [0.45, 5.3], [0.14, 5.12], [0, 5.1]], reflM);
  const lente = new THREE.Mesh(new THREE.CircleGeometry(0.72, 48), lensM); lente.rotation.x = -Math.PI / 2; lente.position.y = 5.84; fl.add(lente);

  // interruptor no topo (local -x = topo no mundo)
  const hump = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16), yel); hump.scale.set(0.34, 0.6, 0.5); hump.position.set(-0.46, 3.1, 0); fl.add(hump);
  const sld = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.95, 0.5), blk2); sld.position.set(-0.77, 3.1, 0); fl.add(sld);
  const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.07, 16), redM); btn.rotation.z = Math.PI / 2; btn.position.set(-0.88, 3.3, 0); fl.add(btn);

  // nervuras do pegador
  function rAt(y) { return y < 3.3 ? 0.5 : y < 3.6 ? 0.52 : 0.52 + (y - 3.6) * 0.4; }
  [3.42, 3.54, 3.66, 3.78].forEach(y => {
    const len = 2.6;
    const c = new THREE.Mesh(new THREE.CylinderGeometry(rAt(y) + 0.015, rAt(y) + 0.015, 0.06, 32, 1, true, -Math.PI / 2 - len / 2, len), yel.clone());
    c.material.side = THREE.DoubleSide; c.position.y = y; fl.add(c);
  });

  // logotipo "Lighthouse"
  const tc = document.createElement('canvas'); tc.width = 128; tc.height = 512; const tg = tc.getContext('2d');
  tg.translate(90, 500); tg.rotate(-Math.PI / 2); tg.fillStyle = '#2a2208'; tg.font = 'italic 60px serif'; tg.fillText('Lighthouse', 0, 0);
  const tt = new THREE.CanvasTexture(tc); tt.colorSpace = THREE.SRGBColorSpace;
  const logo = new THREE.Mesh(new THREE.CylinderGeometry(0.505, 0.505, 1.2, 32, 1, true, -Math.PI / 2 - 0.6, 1.2), new THREE.MeshBasicMaterial({ map: tt, transparent: true, side: THREE.DoubleSide }));
  logo.position.y = 1.7; fl.add(logo);

  // alça e cordão trançado
  const tab = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.3, 0.4), yel); tab.position.set(0.52, 1.0, 0); fl.add(tab);
  const anel = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.03, 10, 24), chromeM); anel.position.set(0.7, 1.0, 0); fl.add(anel);
  const sc = document.createElement('canvas'); sc.width = 16; sc.height = 4; const sg = sc.getContext('2d'); sg.fillStyle = '#ddd'; sg.fillRect(0, 0, 16, 4); sg.fillStyle = '#111'; sg.fillRect(0, 0, 8, 4);
  const st = new THREE.CanvasTexture(sc); st.wrapS = st.wrapT = THREE.RepeatWrapping; st.repeat.set(50, 1); st.colorSpace = THREE.SRGBColorSpace;
  const curva = new THREE.CatmullRomCurve3([[0.7, 1.14, 0], [0.95, 0.9, 0.15], [1.15, 0.5, 0.35], [1.2, 0.0, 0.3], [1.0, -0.3, 0.1], [0.75, -0.15, 0]].map(p => new THREE.Vector3(...p)));
  fl.add(new THREE.Mesh(new THREE.TubeGeometry(curva, 60, 0.035, 8, false), new THREE.MeshStandardMaterial({ map: st, roughness: 0.8 })));

  // luz: da lente para a FRENTE (+Y local = +X no mundo)
  const SPOT_INT = 250;
  const spot = new THREE.SpotLight(0xfff2cc, SPOT_INT, 0, 0.38, 0.6, 2); spot.position.set(0, 5.7, 0);
  const alvo = new THREE.Object3D(); alvo.position.set(0, 20, 0); fl.add(alvo); spot.target = alvo; fl.add(spot);
  const L = 7.2, cg = new THREE.ConeGeometry(Math.tan(0.38) * L, L, 40, 1, true); cg.rotateX(Math.PI); cg.translate(0, L / 2, 0);
  const col = []; const pos = cg.attributes.position; for (let i = 0; i < pos.count; i++) { const k = 0.55 * (1 - pos.getY(i) / L); col.push(k, k * 0.95, k * 0.7); }
  cg.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  const feixe = new THREE.Mesh(cg, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, opacity: 0.5 }));
  feixe.position.y = 5.95; fl.add(feixe);

  const grupo = new THREE.Group(); grupo.name = 'lanterna'; grupo.add(wrap);
  grupo.traverse(o => { if (o.isMesh && o !== feixe) { o.castShadow = true; o.receiveShadow = true; } });
  feixe.castShadow = false;

  grupo.userData.spot = spot;
  grupo.userData.feixe = feixe;
  grupo.userData.luzLigada = false;
  grupo.userData.setLuz = function (ligada) {
    grupo.userData.luzLigada = ligada;
    spot.intensity = ligada ? SPOT_INT : 0;
    feixe.visible = ligada;
    lensM.emissiveIntensity = ligada ? 1.3 : 0;
  };
  grupo.userData.setLuz(luzInicial);
  return grupo;
}
