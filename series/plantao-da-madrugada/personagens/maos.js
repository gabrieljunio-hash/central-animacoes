// Mãos e braços em primeira pessoa — O Plantão da Madrugada
// Referencial igual ao do motor: palma na origem, dedos para -Z, braço para +Z. lado: -1 esquerda, 1 direita.
import { criarEstilo } from '../estilo/estilo.js';
import { criarLanterna } from '../assets/lanterna.js';

export function criarMao(THREE, lado, opcoes = {}) {
  const E = criarEstilo(THREE, 31 + lado), { R } = E;
  const V = (x, y, z) => new THREE.Vector3(x, y, z);

  const pele = E.canvas(512, 512, g => {
    g.fillStyle = '#b27a58'; g.fillRect(0, 0, 512, 512);
    E.nuvens(g, 90, 15, 80, '140,60,45', .06, .18); E.nuvens(g, 50, 15, 70, '225,175,135', .08, .2);
    E.nuvens(g, 20, 20, 60, '70,45,30', .05, .14); E.riscos(g, 500, 22, '95,50,35', .05, .16); E.grao(g, 24000, .07);
  });
  const mPele = new THREE.MeshStandardMaterial({ map: pele, bumpMap: pele, bumpScale: .6, roughness: .62 });
  const corManga = opcoes.manga === 'unif' ? '#4d7390' : '#4a4d50';
  const pano = E.tecido(corManga); pano.repeat.set(2, 5);
  const mManga = new THREE.MeshStandardMaterial({ map: pano, bumpMap: pano, bumpScale: 1.2, roughness: .95, side: THREE.DoubleSide });
  const panoUnif = E.tecido('#4d7390'), panoCasaco = E.tecido('#4a4d50'); panoUnif.repeat.set(2, 5); panoCasaco.repeat.set(2, 5);
  const mUnha = new THREE.MeshStandardMaterial({ color: 0xc08d7a, roughness: .35 });

  // tubo orgânico: curva + raio variável, seção elíptica, pontas arredondadas
  function tubo(pai, pts, raio, m, { achata = 1, seg = 40, lados = 24, p0 = true, p1 = true, ruga = null } = {}) {
    const c = new THREE.CatmullRomCurve3(pts.map(p => V(...p))), L = c.getLength();
    const pos = [], uv = [], idx = [], ref = V(0, 1, 0);
    for (let i = 0; i <= seg; i++) {
      const t = i / seg, P = c.getPointAt(t), T = c.getTangentAt(t);
      const A = new THREE.Vector3().crossVectors(Math.abs(T.y) > .95 ? V(0, 0, 1) : ref, T).normalize(), B = new THREE.Vector3().crossVectors(T, A);
      let r = raio(t);
      const borda = Math.min(p0 ? t * L : 1e9, p1 ? (1 - t) * L : 1e9);
      if (borda < r) r *= Math.sqrt(Math.max(.002, 1 - (1 - borda / r) ** 2));
      for (let k = 0; k <= lados; k++) {
        const a = k / lados * Math.PI * 2, rr = r * (ruga ? ruga(t, a) : 1);
        const q = P.clone().addScaledVector(A, Math.cos(a) * rr).addScaledVector(B, Math.sin(a) * rr * achata);
        pos.push(q.x, q.y, q.z); uv.push(k / lados, t * L * 5);
      }
    }
    for (let i = 0; i < seg; i++) for (let k = 0; k < lados; k++) { const a = i * (lados + 1) + k, b = a + lados + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    const o = new THREE.Mesh(g, m); o.castShadow = false; o.receiveShadow = true; pai.add(o); return o;
  }
  // dedo: leve engrossamento nas articulações + unha
  function dedo(pai, pts, r, unha) {
    tubo(pai, pts, t => r * (1.12 - .3 * t) * (1 + .09 * Math.exp(-(((t - .36) / .07) ** 2)) + .07 * Math.exp(-(((t - .68) / .06) ** 2))), mPele, { p0: false });
    if (!unha) return;
    const a = V(...pts[pts.length - 2]), b = V(...pts[pts.length - 1]), d = b.clone().sub(a).normalize(), n = V(...unha);
    n.addScaledVector(d, -n.dot(d)).normalize();
    const u = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 10), mUnha);
    u.scale.set(r * .6, r * .22, r * 1.05); u.position.copy(b).addScaledVector(d, -r * 1.25).addScaledVector(n, r * .74);
    u.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3().crossVectors(n, d), n, d)); pai.add(u);
  }

  const g = new THREE.Group(), s = lado;
  g.userData.manga = unif => { mManga.map = mManga.bumpMap = unif ? panoUnif : panoCasaco; };
  const segura = opcoes.segura !== undefined ? opcoes.segura : (s < 0 ? 'lanterna' : null);
  if (segura === 'telefone') {
    // celular deitado na palma, dedos abraçando as laterais
    const corpo = new THREE.MeshStandardMaterial({ color: 0x14161b, metalness: .5, roughness: .35 });
    E.caixa(g, .07, .012, .14, corpo, 0, .01, -.06);
    E.caixa(g, .06, .001, .122, new THREE.MeshStandardMaterial({ color: 0x0a1020, emissive: 0x1b2a4a, roughness: .15 }), 0, .0166, -.06);
    [[-.07, .009], [-.05, .0098], [-.029, .01], [-.008, .0092]].forEach(([z, r]) => dedo(g, [[-.036, -.016, z + .014], [-.008, -.022, z], [.03, -.016, z - .004], [.044, .002, z - .006], [.040, .016, z - .008]], r, [1, .3, 0]));
    tubo(g, [[-.008, -.026, .06], [-.022, -.022, .026], [-.026, -.018, -.012], [-.020, -.018, -.05]], t => .018 + .012 * Math.sin(Math.PI * Math.min(1, t * 1.15)), mPele, { achata: 1 });
    dedo(g, [[-.032, -.016, .034], [-.050, .000, .004], [-.044, .016, -.028], [-.030, .022, -.052]], .012, [0, 1, 0]);
    braco([-.012, -.026, .056]);
  } else if (segura === 'lanterna') {
    // mão esquerda fechada em volta da lanterna (eixo Z)
    const lan = criarLanterna(THREE, { luz: false }); const luzes = []; lan.traverse(o => o.isLight && luzes.push(o)); luzes.forEach(o => o.parent.remove(o)); lan.scale.setScalar(.033); lan.rotation.y = Math.PI / 2; lan.position.z = -.04; g.add(lan);
    const volta = (graus, z, raio) => { const a = graus * Math.PI / 180; return [Math.cos(a) * raio, Math.sin(a) * raio, z]; };
    [[-.034, .0096], [-.014, .0106], [.007, .0108], [.027, .0098]].forEach(([z, r], i) => {
      const d = .0175 + r * .75;
      dedo(g, [volta(165, z, d + .014), volta(215, z - .004, d + .006), volta(270, z - .006, d), volta(325, z - .006, d), volta(i === 3 ? 12 : 22, z - .005, d)], r, volta(i === 3 ? 12 : 22, 0, 1));
    });
    tubo(g, [[-.012, -.028, .072], [-.034, -.014, .034], [-.043, -.002, -.004], [-.036, -.008, -.036]], t => .020 + .014 * Math.sin(Math.PI * Math.min(1, t * 1.15)), mPele, { achata: 1.05 });
    dedo(g, [[-.038, -.004, .045], [-.028, .022, .018], [-.012, .030, -.010], [-.002, .027, -.036]], .0125, [0, 1, 0]);
    braco([-.016, -.026, .06]);
  } else {
    // mão aberta, relaxada
    tubo(g, [[0, -.002, .066], [0, .002, .03], [0, .001, -.012], [0, -.004, -.044]], t => .030 + .014 * Math.sin(Math.PI * Math.min(1, t * .8)), mPele, { achata: .45, p1: true });
    [[-.029, .066, .0098], [-.0095, .078, .0104], [.0105, .073, .0102], [.029, .056, .0090]].forEach(([x, c, r], i) => {
      const X = s * x * -1, z0 = -.024 + (i === 3 ? .006 : 0), ab = X * .3;
      dedo(g, [[X * .85, .001, z0], [X + ab * .4, .002, z0 - c * .42], [X + ab * .7, -.008, z0 - c * .76], [X + ab * .85, -.026 - i * .002, z0 - c * .98]], r, [0, 1, 0]);
    });
    dedo(g, [[-.022 * s, -.006, .036], [-.048 * s, -.009, .010], [-.060 * s, -.016, -.018], [-.062 * s, -.026, -.042]], .0128, [-.5 * s, 1, 0]);
    braco([0, -.002, .058]);
  }

  function braco([x, y, z]) {
    // punho e antebraço descem para fora do quadro, com cotovelo, para não virar uma "vara"
    tubo(g, [[x, y, z - .012], [x + .004 * s, y - .004, z + .04], [x + .012 * s, y - .014, z + .1]], t => .0285 + .004 * t, mPele, { achata: .74, p0: false, p1: false });
    const via = [[x + .008 * s, y - .01, z + .062], [x + .03 * s, y - .035, z + .19], [x + .07 * s, y - .09, z + .31], [x + .13 * s, y - .25, z + .39]];
    const dobra = (t, a) => 1 + .07 * Math.sin(t * 55 + 2.2 * Math.sin(a * 2)) * Math.exp(-(((t - .2) / .2) ** 2)) + .09 * Math.sin(t * 38 + a * 3) * Math.exp(-(((t - .72) / .14) ** 2)) + .02 * Math.sin(a * 5 + t * 17);
    tubo(g, via, t => .041 + .022 * Math.min(1, t * 1.5), mManga, { achata: .86, seg: 80, lados: 36, p0: false, ruga: dobra });
    // barra do punho da manga
    tubo(g, [via[0], [x + .0125 * s, y - .015, z + .09]], () => .0442, mManga, { achata: .86, seg: 6, lados: 36, p0: false, p1: false });
  }
  return g;
}

// Regra da série (a partir do ep5): a mão só aparece quando necessário.
// Chamar a cada quadro; `acao` = true ao pegar/mexer em algo ou levantar a lanterna para explorar.
// A mão entra e sai deslizando por baixo da tela. Usar num grupo próprio, filho do grupo que o motor posiciona.
export function mostrarMao(mao, acao, dt) {
  const u = mao.userData;
  u.k = (u.k || 0) + ((acao ? 1 : 0) - (u.k || 0)) * (1 - Math.exp(-dt * 10));
  if (u.base === undefined) u.base = mao.position.y;
  mao.position.y = u.base - (1 - u.k) * .3;
  mao.visible = u.k > .03;
}
