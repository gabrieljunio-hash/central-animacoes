// Estilo comum do Plantão da Madrugada — ver ESTILO.md
export function criarEstilo(THREE, semente = 7) {
  let a = semente;
  const R = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const entre = (x, y) => x + R() * (y - x);

  function canvas(w, h, fn) {
    const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t;
  }
  function nuvens(g, n, r0, r1, cor, a0, a1) {
    const { width: w, height: h } = g.canvas;
    for (let i = 0; i < n; i++) { const x = R() * w, y = R() * h, r = entre(r0, r1), gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(${cor},${entre(a0, a1)})`); gr.addColorStop(1, `rgba(${cor},0)`); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  }
  function manchas(g, n, r0, r1, cor, a0, a1) {
    const { width: w, height: h } = g.canvas;
    for (let i = 0; i < n; i++) { const x = R() * w, y = R() * h, r = entre(r0, r1); g.fillStyle = `rgba(${cor},${entre(a0, a1)})`; g.beginPath(); for (let k = 0; k < 9; k++) { const an = k / 9 * 6.283, rr = r * entre(.5, 1.2); g.lineTo(x + Math.cos(an) * rr, y + Math.sin(an) * rr); } g.fill(); }
  }
  function riscos(g, n, len, cor, a0, a1, angulo) {
    const { width: w, height: h } = g.canvas;
    for (let i = 0; i < n; i++) { const x = R() * w, y = R() * h, l = entre(len * .2, len), an = angulo === undefined ? R() * 6.283 : angulo + (R() - .5) * .06; g.strokeStyle = `rgba(${cor},${entre(a0, a1)})`; g.lineWidth = entre(.5, 1.5); g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(an) * l, y + Math.sin(an) * l); g.stroke(); }
  }
  function grao(g, n, al) {
    const { width: w, height: h } = g.canvas;
    for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${R() < .5 ? '255,255,255' : '0,0,0'},${R() * al})`; g.fillRect(R() * w, R() * h, 1, 1); }
  }
  const mat = (map, o = {}) => new THREE.MeshStandardMaterial({ map, bumpMap: map, bumpScale: 1, roughness: .8, ...o });
  const liso = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: .6, ...o });

  const madeira = (base = '#4a3322') => canvas(512, 512, g => { g.fillStyle = base; g.fillRect(0, 0, 512, 512); riscos(g, 700, 90, '15,6,2', .15, .4, 0); riscos(g, 260, 90, '170,125,80', .05, .14, 0); manchas(g, 24, 8, 34, '20,10,4', .1, .25); riscos(g, 50, 40, '210,190,160', .1, .25); grao(g, 20000, .08); });
  const metal = (base = '#5a6066', ferrugem = 50) => canvas(512, 512, g => { g.fillStyle = base; g.fillRect(0, 0, 512, 512); nuvens(g, 40, 40, 140, '0,0,0', .08, .2); riscos(g, 500, 60, '210,215,225', .04, .14, 0); riscos(g, 60, 50, '200,205,215', .15, .35); manchas(g, ferrugem, 2, 12, '122,64,32', .35, .75); grao(g, 20000, .07); });
  const tecido = base => canvas(256, 256, g => { g.fillStyle = base; g.fillRect(0, 0, 256, 256); riscos(g, 900, 10, '255,255,255', .03, .09, 0); riscos(g, 900, 10, '0,0,0', .06, .16, 1.5708); nuvens(g, 16, 20, 70, '60,45,15', .12, .3); });
  const papel = () => canvas(256, 360, g => { g.fillStyle = '#c9c0a4'; g.fillRect(0, 0, 256, 360); nuvens(g, 18, 20, 70, '110,80,35', .1, .3); g.fillStyle = 'rgba(55,45,35,.6)'; for (let i = 0; i < 17; i++) g.fillRect(24, 34 + i * 18, entre(90, 205), 3); grao(g, 4000, .12); });

  function ambiente(renderer) {
    const pm = new THREE.PMREMGenerator(renderer), es = new THREE.Scene(); es.background = new THREE.Color(0x0b0d12);
    [[10, .5, 3, 0, 6, 2, 0xffffff, 1.6], [.5, 5, 5, -6, 2, 0, 0x6f8cdc, 2], [.5, 4, 6, 6, 2, 1, 0xffd9b0, .8]].forEach(([w, h, d, x, y, z, c, i]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i) })); m.position.set(x, y, z); es.add(m); });
    return pm.fromScene(es, .04).texture;
  }

  function caixa(pai, w, h, d, m, x = 0, y = 0, z = 0) { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); pai.add(o); return o; }
  function cil(pai, r0, r1, h, m, x = 0, y = 0, z = 0, seg = 16) { const o = new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, seg), m); o.position.set(x, y, z); pai.add(o); return o; }
  function plano(pai, w, h, m, x, y, z, ry = 0, rx = 0) { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); o.position.set(x, y, z); o.rotation.set(rx, ry, 0, 'YXZ'); pai.add(o); return o; }
  function grupo(pai, x = 0, y = 0, z = 0, ry = 0) { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; pai.add(g); return g; }

  return { R, entre, canvas, nuvens, manchas, riscos, grao, mat, liso, madeira, metal, tecido, papel, ambiente, caixa, cil, plano, grupo };
}
