// EP5 · folha 5 (cenas 49–60): planos mesclados. Usado por video-ep05.js quando ?p=5 (PAG=5).
// Recebe os helpers do video-ep05.js para nao duplicar curvas/poses.
export function criarPlanos5(h) {
  const { K, A, push, ease, R, CUR, HD } = h;
  const sin = Math.sin, PI = Math.PI;
  // ---- poses (49–55 = frames aprovados; 56–59 ajustadas: mão adulta, terço, chave e limpador visíveis)
  const P = {
    q49: A([0, 1.58, -.4], [0, 1.6, 1.9], 50),
    q50: A([0, 1.6, 1.2], [0, 1.58, 1.9], 34), q50f: A([0, 1.6, 1.28], [0, 1.58, 1.9], 32),
    q51: A([0, 1.5, 1.35], [0, 1.5, 1.9], 30),
    q52: A([0, 1.5, -.2], [0, 1.5, 1.9], 50),
    q53a: A([0, 1.5, 1.2], [-1.6, .9, -2.4], 62), q53b: A([0, 1.5, 1.2], [.3, 1.0, -2.6], 62), q53: A([0, 1.5, 1.2], [1.0, .8, -2.4], 62),
    f54: A([0, 1.6, -16.5], [0, 5, -25], 62), f54d: A([0, 1.62, -15.5], [0, 5.4, -25], 58), f55: A([0, 1.7, -11], [-2.6, 9.2, -25], 26),
    c56: A([0, 1.4, 0], [-.9, 1.0, -.35], 62), c56d: A([0, 1.4, 0], [-1.0, 1.05, -.3], 58),
    c57: A([.15, 1.45, -.1], [.3, 1.47, -.57], 30), c57f: A([.17, 1.46, -.14], [.3, 1.47, -.57], 28),
    c58: A([.28, .98, -.18], [.07, .84, -.6], 38),
    p59a: A([0, 1.4, 0], [-1.8, 2.6, -25], 54), p59b: A([0, 1.42, -.05], [-2.4, 4.2, -25], 40),
    c60: A([0, 1.4, 0], [0, 1.3, -3], 62),
  };
  // ---- helpers de cena
  // aparição na direção da porta, balanço leve de vestido/cabeça (nada de cabelo animado: balança o conjunto)
  const AP = (M, T, rosto = {}) => {
    M.n.porta(1); M.ap.g.position.set(0, 0, 1.9); M.ap.g.rotation.y = PI + .03 * sin(T * 1.1);
    M.ap.n.cabeca.rotation.z = .04 * sin(T * .9); M.ap.n.rosto(rosto);
  };
  // terço no retrovisor (grupo em 0.3, 1.56): maior para ler na tela
  const TERCO = (M, s) => {
    const g = M.car.g.children.find(o => o.isGroup && Math.abs(o.position.x - .3) < .002 && Math.abs(o.position.y - 1.56) < .002);
    if (g) g.scale.setScalar(s);
  };
  // chave na ignição com chaveiro balançando (balanço some quando o personagem lembra dos cachorros)
  const CHAVE = (M, H, lt) => {
    const TH = H.THREE;
    if (!M.chaveV) {
      const g = new TH.Group(), m = new TH.MeshStandardMaterial({ color: 0xb7b9bd, metalness: .9, roughness: .3 }), v = new TH.MeshStandardMaterial({ color: 0x8a1c16, roughness: .5 });
      const lam = new TH.Mesh(new TH.BoxGeometry(.008, .0025, .04), m); lam.position.z = -.02; g.add(lam);
      const cab = new TH.Mesh(new TH.BoxGeometry(.03, .004, .024), m); cab.position.z = .012; g.add(cab);
      const pivo = new TH.Group(); pivo.position.set(0, -.002, .022);
      const anel = new TH.Mesh(new TH.TorusGeometry(.011, .0015, 8, 16), m); anel.position.y = -.011; pivo.add(anel);
      const fob = new TH.Mesh(new TH.BoxGeometry(.02, .04, .006), v); fob.position.y = -.034; pivo.add(fob);
      g.add(pivo); g.position.set(.05, .84, -.6); M.s.add(g); M.chaveV = g; M.chaveP = pivo;
    }
    M.chaveV.visible = true;
    M.chaveP.rotation.x = .38 * (1 - R(1.3, 2.2, lt)) * sin(lt * 9);
  };
  // celular desligado: apaga o brilho da tela uma vez
  const FONE = (M, H) => {
    if (!H.mTel.userData.off) {
      H.mTel.traverse(o => { if (o.isMesh && o.material && o.material.emissive && o.material.emissive.getHex() === 0x1b2a4a) { o.material = o.material.clone(); o.material.emissive.setHex(0); o.material.color.setHex(0x05060a); } });
      H.mTel.userData.off = true;
    }
    H.mTel.visible = true; H.mTel.position.set(.12, -.2, -.38); H.mTel.rotation.set(1.2, 0, 0);
  };
  const silhueta = (M, T) => { M.n.janela.visible = true; if (M.sil) M.sil.rotation.y = .12 + .04 * sin(T * 1.3); };
  const tremor = (d, a, k) => d > 0 ? a * Math.exp(-d * 9) * sin(d * k) : 0;

  const arr = [
    // 49 · corte seco: a aparição na porta (3 s)
    { id: 'aparicao-porta', cenas: '49', dur: 3, w: 'qua', exp: 1.15, lant: () => 38,
      keys: [K(0, P.q49), K(3, push(P.q49, .07), { curva: 'easy' })],
      setup: (M, H, lt, T) => AP(M, T) },
    // 50+51 · "OLHA PRA MIM": zoom rápido com tremor, depois zoom lento na boca sorrindo (5 s)
    { id: 'grito', cenas: '50+51', dur: 5, w: 'qua', exp: 1.15, desde: true, lant: () => 38,
      keys: [K(.6, push(P.q49, .07), { curva: 'easy' }), K(1.2, P.q50, { curva: 'arranque' }), K(2.6, P.q50f, { curva: 'easy' }), K(5, P.q51, { curva: CUR })],
      shake: lt => (lt > 1.2 && lt < 2.6) ? .012 * sin(lt * 70) : 0,
      setup: (M, H, lt, T) => {
        const boca = lt < 1.2 ? 0 : lt < 2.6 ? .85 + .15 * sin(lt * 40) : .3 * (1 - R(2.6, 3.0, lt));
        AP(M, T, { boca, sorriso: R(2.8, 4.6, lt) });
      } },
    // 52+53 · estrondo, apagão, a aparição some; a lanterna volta e o olhar vai até a cadeira de rodas (5 s)
    { id: 'apagao', cenas: '52+53', dur: 5, w: 'qua', exp: 1.15, desde: true,
      keys: [K(.5, P.q51, { curva: 'easy' }), K(.56, P.q52, { curva: 'linear', ex: .5 }), K(2.0, P.q52, { curva: 'easy', ex: .5 }),
        K(2.5, P.q53a, { curva: CUR, ex: 1.15 }), K(3.4, P.q53b, { curva: CUR }), K(5, P.q53, { curva: CUR })],
      shake: lt => tremor(lt - .55, .035, 55),
      lant: lt => lt < .55 ? 38 : lt < 2.0 ? 6 * (.5 + .5 * ((Math.floor(lt * 20) % 3) === 0 ? 0 : 1)) : 38 * (lt < 2.05 ? 0 : lt < 2.1 ? 1 : lt < 2.2 ? .2 : 1),
      setup: (M, H, lt, T) => {
        M.n.porta(1);
        if (lt < .55) AP(M, T, { boca: .3, sorriso: 1 });
        else { M.ap.g.visible = false; M.n.apagao(lt < 2.0); }
      } },
    // 54+55 · fachada na chuva; o olhar sobe até a janela e fecha na silhueta (5 s)
    { id: 'fachada-silhueta', cenas: '54+55', dur: 5, w: 'fac', exp: 1.15, semPo: 1, sil: 1, fadeIn: .3,
      keys: [K(0, P.f54), K(1.5, P.f54d, { curva: 'easy' }), K(5, P.f55, { curva: CUR })],
      setup: (M, H, lt, T) => { M.car.g.visible = false; silhueta(M, T); } },
    // 56+57 · mão abre a porta do carro; arrasto até o terço balançando (4 s)
    { id: 'carro-porta-terco', cenas: '56+57', dur: 4, w: 'fac', exp: 1.5, cj: 1, fadeIn: .3,
      keys: [K(0, P.c56), K(1.7, P.c56d, { curva: 'easy' }), K(2.6, P.c57, { curva: CUR }), K(4, P.c57f, { curva: 'easy' })],
      setup: (M, H, lt) => {
        M.car.g.visible = true; M.car.n.porta(.12 + .55 * ease('easy', R(.5, 1.6, lt))); TERCO(M, .8);
        if (lt < 2.3) HD(H, -.05, -.2 - .5 * ease('in', R(1.6, 2.2, lt)), -.45, .2, 1.1);
      } },
    // 58 · chave na ignição; o chaveiro para ao lembrar dos cachorros (3 s)
    { id: 'chave', cenas: '58', dur: 3, w: 'fac', exp: 1.5, cj: 1, desde: true,
      keys: [K(1.2, P.c58, { curva: CUR }), K(3, push(P.c58, .06), { curva: 'easy' })],
      setup: (M, H, lt) => {
        M.car.g.visible = true; TERCO(M, .45); CHAVE(M, H, lt);
        if (lt > 1.0) HD(H, .04, -.06, -.4, .1, 1.1);
      } },
    // 59 · pelo para-brisa: limpador, chuva e zoom lento no hospital e na silhueta (4 s)
    { id: 'parabrisa', cenas: '59', dur: 4, w: 'fac', exp: 1.15, cj: 1, sil: 1, desde: true,
      keys: [K(1.2, P.p59a, { curva: CUR }), K(4, P.p59b, { curva: 'easy' })],
      setup: (M, H, lt, T) => { M.car.g.visible = true; silhueta(M, T); } },
    // 60 · celular desligado na mão, hospital ao fundo; corte para preto (4 s)
    { id: 'celular', cenas: '60', dur: 4, w: 'fac', exp: 1.15, cj: 1, sil: 1, desde: true, fadeOut: [3.5, 4.0],
      keys: [K(1.0, P.c60, { curva: CUR }), K(4, push(P.c60, .05), { curva: 'easy' })],
      setup: (M, H, lt, T) => { M.car.g.visible = true; silhueta(M, T); FONE(M, H); } },
  ];
  arr.helpers = { AP, TERCO, CHAVE, FONE, silhueta, tremor };
  return arr;
}
