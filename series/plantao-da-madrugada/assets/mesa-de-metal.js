// Asset 3D (código): Mesa de escritório de metal — O Plantão da Madrugada
// Recriada em código a partir do modelo "Metal Office Desk" (Poly Haven) como referência visual.
// Uso: import { criarMesaDeMetal, criarAmbienteMesa } from './mesa-de-metal.js';
//      scene.environment = criarAmbienteMesa(THREE, renderer);  // opcional: faz o cromado refletir
//      scene.add(criarMesaDeMetal(THREE));
// Orientação: frente (gavetas) voltada para +Z, base no chão (y = 0).
// Origem: centro da mesa no chão. Medidas: 2,0 (largura) x 0,95 (profundidade) x 0,79 (altura).

export function criarAmbienteMesa(THREE, renderer) {
  const pm = new THREE.PMREMGenerator(renderer);
  const es = new THREE.Scene(); es.background = new THREE.Color(0x202226);
  const sb = (w, h, d, x, y, z, col, i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(i) })); m.position.set(x, y, z); es.add(m); };
  sb(10, 0.5, 3, 0, 6, 2, 0xffffff, 6); sb(0.5, 5, 5, -6, 2, 0, 0xffffff, 2.5); sb(0.5, 4, 6, 6, 2, 1, 0xffffff, 2.5); sb(8, 0.4, 1, 0, 1, -6, 0xffffff, 2);
  return pm.fromScene(es, 0.04).texture;
}

export function criarMesaDeMetal(THREE) {
  function rng(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const R = rng(5);
  // manchas suaves e grandes (nuvens), bem sutis
  function clouds(g, n, r0, r1, col, a0, a1) { for (let i = 0; i < n; i++) { const x = R() * 512, y = R() * 512, r = r0 + R() * (r1 - r0); const gr = g.createRadialGradient(x, y, 0, x, y, r); const a = a0 + R() * (a1 - a0); gr.addColorStop(0, 'rgba(' + col + ',' + a + ')'); gr.addColorStop(1, 'rgba(' + col + ',0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); } }
  function scratches(g, n, col, a0, a1) { for (let i = 0; i < n; i++) { const x = R() * 512, y = R() * 512, l = 6 + R() * 40, a = R() * 6.283; g.strokeStyle = 'rgba(' + col + ',' + (a0 + R() * (a1 - a0)) + ')'; g.lineWidth = 0.5 + R() * 0.7; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); } }
  function grain(g, n, a) { for (let i = 0; i < n; i++) { g.fillStyle = 'rgba(' + (R() < .5 ? '255,255,255' : '0,0,0') + ',' + R() * a + ')'; g.fillRect(R() * 512, R() * 512, 1, 1); } }
  function tex(base, fn, rep) { const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'); g.fillStyle = base; g.fillRect(0, 0, 512, 512); fn(g); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; t.repeat.set(rep[0], rep[1]); return t; }

  // aço escuro, neutro, desgaste discreto
  const steelT = tex('#37383b', g => { clouds(g, 40, 60, 160, '0,0,0', .05, .14); clouds(g, 40, 50, 140, '120,122,126', .03, .08); scratches(g, 140, '170,172,176', .05, .14); scratches(g, 80, '0,0,0', .08, .2); grain(g, 50000, .05); }, [1, 1]);
  // tampo cinza médio, liso, nuvens bem suaves (efeito concreto/laminado)
  const topT = tex('#a2a2a3', g => { clouds(g, 60, 80, 200, '130,130,132', .06, .14); clouds(g, 60, 80, 200, '200,200,202', .05, .12); scratches(g, 60, '80,80,82', .04, .1); scratches(g, 40, '255,255,255', .05, .1); grain(g, 60000, .035); }, [0.5, 0.5]);
  const mSteel = new THREE.MeshStandardMaterial({ map: steelT, bumpMap: steelT, bumpScale: 0.15, roughness: 0.62, metalness: 0.35 });
  const mFrame = new THREE.MeshStandardMaterial({ map: steelT, color: 0xb4b4b8, bumpMap: steelT, bumpScale: 0.15, roughness: 0.55, metalness: 0.4 });
  const mPanel = new THREE.MeshStandardMaterial({ map: steelT, color: 0x8a8a8e, bumpMap: steelT, bumpScale: 0.15, roughness: 0.6, metalness: 0.35 });
  const mTop = new THREE.MeshStandardMaterial({ map: topT, bumpMap: topT, bumpScale: 0.12, roughness: 0.55, metalness: 0.2 });
  const mRim = new THREE.MeshStandardMaterial({ color: 0x2c2c2f, roughness: 0.55, metalness: 0.4 });
  const mDark = new THREE.MeshStandardMaterial({ color: 0x0f0f11, roughness: 0.8, metalness: 0.2 });
  const mChrome = new THREE.MeshStandardMaterial({ color: 0xdfe3e8, roughness: 0.15, metalness: 1 });
  function B(w, h, d, m, x, y, z) { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); return o; }

  const g = new THREE.Group(); g.name = 'mesa-de-metal';
  // tampo com bordas arredondadas e faixa escura
  const s = new THREE.Shape(), W = 1, D = 0.475, r = 0.03;
  s.moveTo(-W + r, -D); s.lineTo(W - r, -D); s.quadraticCurveTo(W, -D, W, -D + r); s.lineTo(W, D - r); s.quadraticCurveTo(W, D, W - r, D); s.lineTo(-W + r, D); s.quadraticCurveTo(-W, D, -W, D - r); s.lineTo(-W, -D + r); s.quadraticCurveTo(-W, -D, -W + r, -D);
  const tg = new THREE.ExtrudeGeometry(s, { depth: 0.035, bevelEnabled: true, bevelThickness: 0.005, bevelSize: 0.005, bevelSegments: 2, curveSegments: 10 }); tg.rotateX(-Math.PI / 2);
  const top = new THREE.Mesh(tg, [mTop, mRim]); top.position.y = 0.7425; g.add(top);
  // painel traseiro (recuado)
  g.add(B(0.88, 0.5, 0.015, mDark, 0, 0.495, -0.33));
  // gaveteiros com 3 gavetas, puxadores cromados e pernas cônicas
  [-1, 1].forEach(sd => {
    const cx = sd * 0.665, y0 = 0.11, y1 = 0.7475, H = y1 - y0;
    g.add(B(0.47, H, 0.85, mSteel, cx, y0 + H / 2, 0));
    g.add(B(0.47, H, 0.012, mFrame, cx, y0 + H / 2, 0.431));
    g.add(B(0.45, 0.014, 0.03, mFrame, cx, y1 - 0.02, 0.44));
    [0.217, 0.4195, 0.622].forEach(y => {
      g.add(B(0.395, 0.188, 0.018, mFrame, cx, y, 0.44));   // moldura
      g.add(B(0.37, 0.165, 0.006, mPanel, cx, y, 0.451));    // painel interno mais escuro
      const h = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.0085, 10, 24, Math.PI), mChrome);
      h.rotation.x = Math.PI / 2; h.scale.set(1, 1, 0.55); h.position.set(cx, y + 0.01, 0.454); g.add(h);
    });
    [-1, 1].forEach(a => [-1, 1].forEach(b => {
      const l = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.014, 0.115, 16), mChrome); l.position.set(cx + a * 0.185, 0.0575, b * 0.36); g.add(l);
      const f = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.008, 16), mRim); f.position.set(cx + a * 0.185, 0.004, b * 0.36); g.add(f);
    }));
  });
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}
