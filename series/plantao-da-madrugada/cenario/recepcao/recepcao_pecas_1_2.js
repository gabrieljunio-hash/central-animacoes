// Cenário da Recepção — peças 1 (paredes e piso) e 2 (teto). Prévia para o Three.js Viewer.
// Usa: THREE, OrbitControls, canvas, width, height (fornecidos pelo viewer).
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x05070a);
scene.fog = new THREE.FogExp2(0x05070a, 0.05);
const camera = new THREE.PerspectiveCamera(70, width / height, 0.05, 60);
camera.position.set(0, 1.6, 1.4);
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setSize(width, height);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 1.9, -5);
controls.enableDamping = true;

let s = 7; const rn = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
function cv(w, h, fn) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  fn(c.getContext('2d'));
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4;
  return t;
}

// ---------- PEÇA 1: PAREDE E PISO ----------
const wallBase = cv(512, 512, c => {
  c.fillStyle = '#6b6a5a'; c.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 70; i++) {
    const x = rn() * 512, y = rn() * 512, r = 30 + rn() * 70;
    const g = c.createRadialGradient(x, y, 2, x, y, r);
    g.addColorStop(0, 'rgba(35,40,28,' + (0.12 + rn() * 0.18) + ')'); g.addColorStop(1, 'rgba(35,40,28,0)');
    c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
  }
  for (let i = 0; i < 14; i++) {
    const x = rn() * 512, w = 18 + rn() * 40, h = 90 + rn() * 220;
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, 'rgba(40,32,18,.5)'); g.addColorStop(1, 'rgba(40,32,18,0)');
    c.fillStyle = g; c.fillRect(x, 0, w, h);
  }
  for (let i = 0; i < 160; i++) {
    const top = rn() < 0.5, x = rn() * 512, y = top ? rn() * 90 : 400 + rn() * 80, r = 2 + rn() * 7;
    c.fillStyle = 'rgba(18,38,24,' + (0.25 + rn() * 0.3) + ')';
    c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
  }
  c.strokeStyle = 'rgba(10,10,8,.85)'; c.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    let x = rn() * 512, y = rn() * 200; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x, y);
    for (let k = 0; k < 14; k++) { x += (rn() - 0.5) * 26; y += 10 + rn() * 18; c.lineTo(x, y); }
    c.stroke();
  }
  c.fillStyle = '#2a261d'; c.fillRect(0, 476, 512, 36);
  c.fillStyle = 'rgba(0,0,0,.45)'; c.fillRect(0, 474, 512, 3);
});
const floorBase = cv(512, 512, c => {
  c.fillStyle = '#15150f'; c.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
    const v = 52 + rn() * 22;
    c.fillStyle = 'rgb(' + v + ',' + (v + 2) + ',' + (v - 4) + ')';
    c.fillRect(i * 64 + 2, j * 64 + 2, 60, 60);
  }
  for (let i = 0; i < 60; i++) {
    const x = rn() * 512, y = rn() * 512, r = 20 + rn() * 60;
    const g = c.createRadialGradient(x, y, 2, x, y, r);
    g.addColorStop(0, 'rgba(18,14,8,' + (0.2 + rn() * 0.3) + ')'); g.addColorStop(1, 'rgba(18,14,8,0)');
    c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
  }
  c.strokeStyle = 'rgba(110,110,100,.18)'; c.lineWidth = 1;
  for (let i = 0; i < 40; i++) { const x = rn() * 512, y = rn() * 512; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (rn() - 0.5) * 90, y + (rn() - 0.5) * 90); c.stroke(); }
  c.strokeStyle = 'rgba(0,0,0,.8)'; c.lineWidth = 1.5;
  for (let i = 0; i < 7; i++) {
    let x = rn() * 512, y = rn() * 512; c.beginPath(); c.moveTo(x, y);
    for (let k = 0; k < 6; k++) { x += (rn() - 0.5) * 40; y += (rn() - 0.5) * 40; c.lineTo(x, y); }
    c.stroke();
  }
});
function wallMat(rx, ry) {
  const t = wallBase.clone(); t.needsUpdate = true; t.repeat.set(rx, ry);
  return new THREE.MeshStandardMaterial({ map: t, bumpMap: t, bumpScale: 1.2, roughness: 0.95 });
}
const floorT = floorBase.clone(); floorT.needsUpdate = true; floorT.repeat.set(4, 5);
const mFB = wallMat(2, 1), mS = wallMat(2.5, 1);
const mFloor = new THREE.MeshStandardMaterial({ map: floorT, bumpMap: floorT, bumpScale: 0.8, roughness: 0.75, metalness: 0.05 });
function plane(w, h, mat, x, y, z, rx, ry) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  m.position.set(x, y, z); m.rotation.set(rx, ry, 0); scene.add(m); return m;
}
plane(8, 2.7, mFB, 0, 1.35, -8, 0, 0);
plane(8, 2.7, mFB, 0, 1.35, 2, 0, Math.PI);
plane(10, 2.7, mS, -4, 1.35, -3, 0, Math.PI / 2);
plane(10, 2.7, mS, 4, 1.35, -3, 0, -Math.PI / 2);
plane(8, 10, mFloor, 0, 0, -3, -Math.PI / 2, 0);
[[-1.5, -2.5, 0.8, 0.5], [1.8, -4, 0.6, 0.9], [0.3, -0.5, 0.45, 0.3]].forEach(([x, z, a, b]) => {
  const p = new THREE.Mesh(new THREE.CircleGeometry(1, 28), new THREE.MeshStandardMaterial({ color: 0x0a1018, roughness: 0.04, metalness: 0.6, transparent: true, opacity: 0.88 }));
  p.rotation.x = -Math.PI / 2; p.position.set(x, 0.004, z); p.scale.set(a, b, 1); scene.add(p);
});
const desk = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.05, 0.6), new THREE.MeshStandardMaterial({ color: 0x3a2f24, roughness: 0.9 }));
desk.position.set(0, 0.525, -5.95); scene.add(desk); // marcador de escala

// ---------- PEÇA 2: TETO ----------
const beforeCeil = new THREE.Mesh(new THREE.PlaneGeometry(8, 10), new THREE.MeshStandardMaterial({ color: 0x23231d, roughness: 1 }));
beforeCeil.position.set(0, 2.7, -3); beforeCeil.rotation.x = Math.PI / 2; scene.add(beforeCeil);

const ceilTex = cv(512, 512, c => {
  c.fillStyle = '#57574d'; c.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    const v = 78 + rn() * 18;
    c.fillStyle = 'rgb(' + v + ',' + v + ',' + (v - 8) + ')'; c.fillRect(i * 128, j * 128, 128, 128);
  }
  for (let i = 0; i < 40; i++) { c.fillStyle = 'rgba(20,20,15,.35)'; c.fillRect(rn() * 512, rn() * 512, 2, 2); }
  for (let i = 0; i < 14; i++) {
    const x = rn() * 512, y = rn() * 512, r = 30 + rn() * 70;
    const g = c.createRadialGradient(x, y, 4, x, y, r);
    g.addColorStop(0, 'rgba(70,48,18,' + (0.35 + rn() * 0.25) + ')'); g.addColorStop(0.7, 'rgba(70,48,18,.15)'); g.addColorStop(1, 'rgba(70,48,18,0)');
    c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
  }
  for (let i = 0; i < 90; i++) {
    c.fillStyle = 'rgba(18,36,22,' + (0.25 + rn() * 0.3) + ')';
    c.beginPath(); c.arc(rn() * 512, rn() * 512, 2 + rn() * 6, 0, 7); c.fill();
  }
  c.fillStyle = '#1a1a14';
  for (let k = 0; k <= 4; k++) { c.fillRect(k * 128 - 3, 0, 6, 512); c.fillRect(0, k * 128 - 3, 512, 6); }
});
ceilTex.repeat.set(8 / 2.4, 10 / 2.4);
const afterCeil = new THREE.Group(); scene.add(afterCeil);
const cp = new THREE.Mesh(new THREE.PlaneGeometry(8, 10), new THREE.MeshStandardMaterial({ map: ceilTex, bumpMap: ceilTex, bumpScale: 0.8, roughness: 1 }));
cp.position.set(0, 2.7, -3); cp.rotation.x = Math.PI / 2; afterCeil.add(cp);

const tc = (i, j) => [-4 + 0.6 * (i + 0.5), -8 + 0.6 * (j + 0.5)];
const holeMat = new THREE.MeshBasicMaterial({ color: 0x020305 });
const cableMat = new THREE.MeshStandardMaterial({ color: 0x0b0b0b, roughness: 0.6 });
const tileMat = new THREE.MeshStandardMaterial({ map: ceilTex.clone(), roughness: 1 });
[[5, 4, 0.75], [9, 9, 0.55], [2, 12, 0.9], [11, 6, 0]].forEach(([i, j, ang], n) => {
  const [x, z] = tc(i, j);
  const hole = new THREE.Mesh(new THREE.PlaneGeometry(0.58, 0.58), holeMat);
  hole.position.set(x, 2.695, z); hole.rotation.x = Math.PI / 2; afterCeil.add(hole);
  if (ang > 0) { // placa pendurada por uma ponta
    const piv = new THREE.Group(); piv.position.set(x, 2.69, z - 0.29); piv.rotation.x = ang;
    const t = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.025, 0.58), tileMat); t.position.set(0, 0, 0.29); piv.add(t);
    afterCeil.add(piv);
  }
  for (let k = 0; k < 3 + (n % 2); k++) { // fios pendurados
    const dx = (rn() - 0.5) * 0.4, dz = (rn() - 0.5) * 0.4, len = 0.5 + rn() * 0.9;
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(x + dx * 0.3, 2.69, z + dz * 0.3),
      new THREE.Vector3(x + dx, 2.69 - len * 0.4, z + dz),
      new THREE.Vector3(x + dx * 1.8, 2.69 - len * 0.8, z + dz * 1.6),
      new THREE.Vector3(x + dx * 1.5, 2.69 - len, z + dz * 1.8)]);
    afterCeil.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 16, 0.008, 5), cableMat));
  }
});

// lâmpadas fluorescentes: uma pisca, outra queimada
function tube(x, z, emissive) {
  const g = new THREE.Group(); g.position.set(x, 2.66, z);
  g.add(new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.06, 0.24), new THREE.MeshStandardMaterial({ color: 0x2c2c28, roughness: 0.8 })));
  const m = new THREE.MeshStandardMaterial({ color: 0xdfeeff, emissive: 0xcfe6ff, emissiveIntensity: emissive ? 1 : 0, roughness: 0.4 });
  const t = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.03, 0.14), m); t.position.y = -0.04; g.add(t);
  afterCeil.add(g); return m;
}
const tubeA = tube(-1.5, -3.2, true);
tube(1.6, -6, false);
const flickerLight = new THREE.PointLight(0xcfe6ff, 14, 0, 2); flickerLight.position.set(-1.5, 2.4, -3.2); afterCeil.add(flickerLight);

// luzes da cena
scene.add(new THREE.AmbientLight(0x2a3550, 0.6));
const moon = new THREE.PointLight(0x6f8cdc, 28, 0, 2); moon.position.set(-3.2, 2.1, -1.5); scene.add(moon);
const moon2 = new THREE.PointLight(0x6f8cdc, 20, 0, 2); moon2.position.set(-3.2, 2.1, -5.5); scene.add(moon2);
const lamp = new THREE.SpotLight(0xffe2a8, 90, 0, 0.38, 0.7, 2);
lamp.position.set(1.0, 1.4, 1.3); lamp.target.position.set(-1, 0.3, -6); scene.add(lamp, lamp.target);

let after = true;
function apply() { afterCeil.visible = after; beforeCeil.visible = !after; }
apply();
let dx0 = 0, dy0 = 0;
renderer.domElement.addEventListener('pointerdown', e => { dx0 = e.clientX; dy0 = e.clientY; });
renderer.domElement.addEventListener('pointerup', e => { if (Math.hypot(e.clientX - dx0, e.clientY - dy0) < 5) { after = !after; apply(); } });

(function animate() {
  requestAnimationFrame(animate);
  const t = performance.now() / 1000;
  const on = !(Math.sin(t * 37) * Math.sin(t * 5.3) > 0.5 || (Math.sin(t * 1.7) > 0.93 && Math.sin(t * 61) > 0));
  const f = on ? 1 : 0.08;
  tubeA.emissiveIntensity = f; flickerLight.intensity = 14 * f;
  controls.update();
  renderer.render(scene, camera);
})();
