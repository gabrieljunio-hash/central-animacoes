// Cachorro vira-lata magro — estilo da série. Metros, patas no chão (y=0), olhando para +Z.
// criarCachorro(THREE,{cor,cor2,filhote,seed}) → {g, n:{cabeca, rabo, orelhas, pose(nome, t)}}; poses: 'pe', 'sentado', 'deitado', 'comendo'.
import { criarEstilo } from '../estilo/estilo.js';

export function criarCachorro(THREE, { cor = 0x9a7a52, cor2 = 0x5d4630, filhote = false, seed = 5 } = {}) {
  const E = criarEstilo(THREE, seed), { R, entre, canvas, grao, riscos, nuvens } = E;
  const g = new THREE.Group(), n = {}; g.name = 'cachorro';
  const C = new THREE.Color(cor), C2 = new THREE.Color(cor2), CL = C.clone().lerp(new THREE.Color(0xc8b896), .45), ESC = C2.clone().multiplyScalar(.45);
  // textura que imita pelo: mechas finas e afiladas correndo ao longo do corpo (eixo v), sem emendas
  const t = canvas(1024, 1024, c => {
    c.fillStyle = '#b9b4aa'; c.fillRect(0, 0, 1024, 1024); c.lineCap = 'round';
    const fio = (x, y, dx, len, w, estilo) => { c.fillStyle = estilo; for (const ox of [-1024, 0, 1024]) for (const oy of [-1024, 0, 1024]) { const X = x + ox, Y = y + oy; if (X < -40 || X > 1064 || Y < -100 || Y > 1124) continue; c.beginPath(); c.moveTo(X - w, Y); c.quadraticCurveTo(X - w * .6 + dx * .3, Y + len * .55, X + dx, Y + len); c.quadraticCurveTo(X + w * .6 + dx * .3, Y + len * .55, X + w, Y); c.fill(); } };
    for (let i = 0; i < 1100; i++) { const x = R() * 1024, y = R() * 1024, dx = entre(-14, 14), claro = R() < .5; for (let k = 0; k < 9; k++) fio(x + entre(-11, 11), y + entre(-14, 14), dx + entre(-4, 4), entre(34, 80), entre(1.2, 2.8), claro ? `rgba(255,250,236,${entre(.2, .55)})` : `rgba(58,44,30,${entre(.1, .38)})`); }
    for (let i = 0; i < 7000; i++) fio(R() * 1024, R() * 1024, entre(-10, 10), entre(18, 46), entre(.6, 1.4), R() < .55 ? `rgba(255,252,242,${entre(.25, .65)})` : `rgba(40,28,18,${entre(.15, .45)})`);
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
  const mPelo = new THREE.MeshStandardMaterial({ map: t, bumpMap: t, bumpScale: .4, vertexColors: true, roughness: .95 });

  // superfície contínua: seções [x,y,z,raioX,raioY]; corDe(x,y,z,seno) dá a cor
  function loft(pai, secs, corDe) {
    const N = 28, curva = new THREE.CatmullRomCurve3(secs.map(s => new THREE.Vector3(s[0], s[1], s[2]))), M = (secs.length - 1) * 8;
    const comprimento = curva.getLength(), volta = Math.max(1, Math.round(6.28 * Math.max(...secs.map(p => (p[3] + p[4]) / 2)) / .26));
    const pos = [], col = [], uv = [], idx = [], X = new THREE.Vector3(1, 0, 0);
    for (let i = 0; i <= M; i++) {
      const u = i / M, f = u * (secs.length - 1), k = Math.min(secs.length - 2, Math.floor(f)), w = f - k;
      const rx = secs[k][3] * (1 - w) + secs[k + 1][3] * w, ry = secs[k][4] * (1 - w) + secs[k + 1][4] * w;
      const c = curva.getPoint(u), T = curva.getTangent(u), Nv = T.clone().cross(X).normalize();
      for (let j = 0; j <= N; j++) {
        const a = j / N * 6.2832, p = c.clone().addScaledVector(X, Math.cos(a) * rx).addScaledVector(Nv, Math.sin(a) * ry);
        pos.push(p.x, p.y, p.z); const k2 = corDe(p, Nv.y * Math.sin(a), u); col.push(k2.r, k2.g, k2.b); uv.push(j / N * volta, u * comprimento / .26);
      }
    }
    for (let i = 0; i < M; i++) for (let j = 0; j < N; j++) { const a = i * (N + 1) + j, b = a + 1, c = a + N + 1; idx.push(a, b, c, b, c + 1, c); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals();
    const o = new THREE.Mesh(geo, mPelo); o.castShadow = true; pai.add(o);
    return o;
  }
  const mancha = p => Math.sin(p.x * 31 + p.z * 17) + Math.sin(p.y * 23 - p.z * 29);
  const corCorpo = (p, s) => { const c = C.clone(); if (s > .35) c.lerp(C2, Math.min(1, (s - .35) * 2)); if (s < -.4) c.lerp(CL, Math.min(1, (-s - .4) * 2.5)); if (mancha(p) > 1.35) c.lerp(C2, .6); return c; };
  const grupo = (p, x, y, z) => { const o = new THREE.Group(); o.position.set(x, y, z); p.add(o); return o; };
  const esfera = (p, r, m, x, y, z) => { const o = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), m); o.position.set(x, y, z); p.add(o); return o; };

  // corpo (origem no quadril): garupa, cintura fina, costelas e peito fundo
  const bd = grupo(g, 0, .36, -.2);
  loft(bd, [[0, .005, -.115, .012, .015], [0, .01, -.08, .07, .07], [0, .012, 0, .1, .098], [0, .018, .1, .074, .074], [0, .004, .2, .098, .108], [0, -.008, .3, .116, .13], [0, 0, .39, .1, .112], [0, .015, .45, .05, .07], [0, .02, .47, .008, .01]], corCorpo);
  // pescoço e cabeça
  const pesc = grupo(bd, 0, .03, .38);
  loft(pesc, [[0, -.04, -.04, .07, .08], [0, .03, .02, .062, .07], [0, .1, .07, .048, .052], [0, .15, .095, .04, .04]], corCorpo);
  const H = grupo(pesc, 0, .14, .09); n.cabeca = H; if (filhote) H.scale.setScalar(1.3);
  const fz = filhote ? .75 : 1;
  const corCab = p => { const c = C.clone(), q = (v, a, b) => THREE.MathUtils.smoothstep(v, a, b); c.lerp(CL, q(p.z, .07 * fz, .13 * fz) * .8); c.lerp(C2, q(Math.abs(p.x), .055, .075) * q(p.y, .01, .05) * .35); c.lerp(CL, q(-p.y, .01, .05)); if (p.y > 0) c.lerp(CL, (1 - q(Math.abs(p.x), .004, .018)) * q(p.z, .02, .07) * .6); return c; };
  loft(H, [[0, .01, -.07, .01, .01], [0, .015, -.045, .062, .062], [0, .018, .01, .078, .074], [0, .012, .055, .066, .058], [0, -.008, .09 * fz, .042, .04], [0, -.014, .14 * fz, .033, .03], [0, -.014, .18 * fz, .027, .024], [0, -.015, .192 * fz, .008, .008]], corCab);
  loft(H, [[0, -.04, .01, .03, .016], [0, -.052, .08 * fz, .028, .014], [0, -.047, .15 * fz, .019, .009], [0, -.045, .165 * fz, .004, .004]], () => CL.clone().multiplyScalar(.8));
  const mNar = new THREE.MeshStandardMaterial({ color: 0x14100e, roughness: .35 }), mOlho = new THREE.MeshStandardMaterial({ color: 0x5a3210, roughness: .08, emissive: 0x241405 }), mBri = new THREE.MeshBasicMaterial({ color: 0xfff6d8 });
  esfera(H, .016, mNar, 0, -.006, .184 * fz).scale.set(1.15, .85, .9); [-1, 1].forEach(s => esfera(H, .005, new THREE.MeshBasicMaterial({ color: 0 }), s * .007, -.005, .184 * fz + .014));
  const boca = new THREE.CatmullRomCurve3([[-.034, -.028, .1], [-.022, -.032, .15], [0, -.03, .18], [.022, -.032, .15], [.034, -.028, .1]].map(p => new THREE.Vector3(p[0], p[1], p[2] * fz))); H.add(new THREE.Mesh(new THREE.TubeGeometry(boca, 24, .0028, 5), mNar));
  [-1, 1].forEach(s => { const o = grupo(H, s * .043, .028, .068); o.rotation.y = s * .45; esfera(o, .0165, mNar, 0, 0, -.004).scale.set(1.2, 1, .6); esfera(o, .015, mOlho, 0, 0, .002); esfera(o, .0075, mNar, 0, 0, .012); esfera(o, .0032, mBri, .004, .005, .019);
    loft(o, [[-.019, .016, .002, .004, .004], [0, .021, .008, .008, .006], [.019, .015, .002, .004, .004]].map(a => a), () => C.clone()); });
  n.orelhas = [-1, 1].map(s => { const o = grupo(H, s * .055, .062, -.012); o.scale.setScalar(.82); loft(o, [[0, -.012, 0, .028, .018], [s * .018, .03, 0, .038, .012], [s * .038, .062, .008, .022, .008], [s * .062, filhote || s > 0 ? .045 : .088, .03, .004, .004]], (p, s2, u) => C.clone().lerp(C2, .4 + u * .6)); return o; });

  // rabo
  const rabo = grupo(bd, 0, .035, -.095); n.rabo = rabo;
  loft(rabo, [[0, 0, 0, .026, .026], [0, .005, -.08, .02, .02], [0, .035, -.15, .017, .017], [0, .09, -.2, .012, .012], [0, .125, -.21, .002, .002]], (p, s, u) => u > .82 ? CL.clone() : C.clone().lerp(C2, .35));

  // patas com dois ossos, resolvidas pelo ponto onde o pé deve ficar
  const corPata = (p, s, u) => C.clone();
  const patas = [[1, -1], [1, 1], [0, -1], [0, 1]].map(([frente, lado]) => {
    const L1 = frente ? .17 : .18, L2 = frente ? .17 : .19, a = grupo(g, 0, 0, 0), b = grupo(g, 0, 0, 0), pe = grupo(g, 0, 0, 0);
    loft(a, frente ? [[0, .035, 0, .018, .03], [0, 0, 0, .038, .052], [0, -L1 * .55, 0, .027, .034], [0, -L1, 0, .022, .024], [0, -L1 - .012, 0, .006, .006]] : [[0, .045, 0, .02, .04], [0, 0, 0, .045, .07], [0, -L1 * .5, 0, .034, .047], [0, -L1, 0, .022, .027], [0, -L1 - .014, 0, .006, .006]], corPata);
    loft(b, [[0, .012, 0, .008, .008], [0, 0, 0, .022, .024], [0, -L2 * .45, 0, .018, .019], [0, -L2 + .03, 0, .015, .016], [0, -L2, 0, .019, .019]], (p, s, u) => C.clone().lerp(CL, Math.max(0, u - .55) * 1.8));
    loft(pe, [[0, .022, -.032, .006, .006], [0, .024, -.012, .025, .024], [0, .022, .02, .031, .022], [0, .017, .045, .027, .016], [0, .013, .055, .006, .006]], () => CL.clone());
    for (let i = -1; i <= 1; i++) { esfera(pe, .0095, new THREE.MeshStandardMaterial({ color: CL.clone().multiplyScalar(.85), roughness: 1 }), i * .018, .01, .048); esfera(pe, .0032, mNar, i * .018, .008, .059); }
    return { frente, lado, L1, L2, a, b, pe };
  });
  function ik(p, H0, F, dica) {
    const d = new THREE.Vector2(F.z - H0.z, F.y - H0.y), L = Math.min(p.L1 + p.L2 - .001, Math.max(Math.abs(p.L1 - p.L2) + .001, d.length())), u = d.clone().normalize();
    const x = (p.L1 * p.L1 - p.L2 * p.L2 + L * L) / (2 * L), h = Math.sqrt(Math.max(0, p.L1 * p.L1 - x * x)), v = new THREE.Vector2(-u.y, u.x); if (v.x * dica[0] + v.y * dica[1] < 0) v.negate();
    const kz = H0.z + u.x * x + v.x * h, ky = H0.y + u.y * x + v.y * h, fz2 = H0.z + u.x * L, fy = H0.y + u.y * L;
    p.a.position.copy(H0); p.a.rotation.x = Math.atan2(-(kz - H0.z), -(ky - H0.y));
    p.b.position.set(F.x, ky, kz); p.b.rotation.x = Math.atan2(-(fz2 - kz), -(fy - ky)); p.pe.position.set(F.x, Math.max(0, fy - .022), fz2);
  }
  // pose: [yQuadril, inclinação, pescoço, cabeça, péFrenteZ, péTrásZ, dicaFrente, dicaTrás, abertura]
  const POSES = {
    pe: [.36, -.03, 0, .05, .19, -.22, [-1, 0], [1, 0], 1],
    sentado: [.14, -.72, .45, .35, .12, -.1, [-1, 0], [.4, 1], 1.15],
    deitado: [.11, -.07, -.05, .1, .39, -.07, [-.3, -1], [.3, 1], 1.6],
    comendo: [.35, .2, 1.25, -.35, .19, -.22, [-1, 0], [1, 0], 1.1],
  };
  n.pose = (nome = 'pe', tempo = 0) => {
    const [y, inc, pn, hx, zf, zt, df, dt, ab] = POSES[nome], resp = Math.sin(tempo * 3 + seed) * .004;
    bd.position.y = y + resp; bd.rotation.x = inc; pesc.rotation.x = pn; H.rotation.x = hx + (nome === 'comendo' ? Math.sin(tempo * 9 + seed) * .08 : 0); H.rotation.z = nome === 'comendo' ? 0 : Math.sin(tempo * .7 + seed) * .08;
    rabo.rotation.set(nome === 'pe' || nome === 'comendo' ? .15 : -.55, Math.sin(tempo * 7 + seed) * .45, 0); bd.updateMatrix();
    n.orelhas.forEach((o, i) => o.rotation.x = Math.sin(tempo * 2 + i * 3 + seed) > .96 ? .25 : 0);
    patas.forEach(p => { const H0 = new THREE.Vector3(p.lado * (p.frente ? .075 : .085), p.frente ? -.04 : -.01, p.frente ? .34 : 0).applyMatrix4(bd.matrix); const F = new THREE.Vector3(H0.x * (p.frente ? 1 : ab), .022, p.frente ? zf : zt); H0.x *= p.frente ? 1 : (ab + 1) / 2; ik(p, H0, F, p.frente ? df : dt); p.a.position.x = H0.x; p.b.position.x = (H0.x + F.x) / 2; });
  };
  n.pose('pe');
  if (filhote) g.scale.setScalar(.52);
  return { g, n };
}
