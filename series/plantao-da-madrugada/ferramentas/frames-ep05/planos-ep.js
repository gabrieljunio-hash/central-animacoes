// EP5 · episódio completo (planos v3, 118 s). Usado por video-ep05.js quando ?p=ep (PAG=ep).
// Fonte: episodios/ep05/planos-v3.md. Poses = frames aprovados (cenas.js, via PO(n)); Ato 6 e 7 reaproveitam planos-p5.js.
// Opções novas por plano: mao (handheld, m), flick, expF (lt,T)=>fator de exposição (lâmpada piscando), flash (lt)=>0..1 (branco).
export function criarPlanosEp(h) {
  const { K, A, push, ease, R, CUR, HD, HE, DOGS, DEF, criarPlanos5 } = h;
  const sin = Math.sin, PI = Math.PI;
  const base = criarPlanos5(h), B = Object.fromEntries(base.map(p => [p.id, p]));
  const { TERCO, CHAVE, FONE, silhueta } = base.helpers;
  const D = n => DEF.find(x => +x.n === n), PO = n => { const d = D(n); return A(d.p, d.l, d.fov); }, SU = n => D(n).setup || (() => {});
  const hit = (d, a, k) => d > 0 ? a * Math.exp(-d * 9) * sin(d * k) : 0;
  const pisca = (lt, ts, w = .07) => ts.some(t => lt >= t && lt < t + w);
  const roda = (M, a) => { if (M.n.wc) M.n.wc.children.filter(o => Math.abs(o.position.y - .30) < .002 && Math.abs(Math.abs(o.position.x) - .33) < .002).forEach(o => { o.rotation.x = a; }); };
  const P = [];
  const add = o => P.push({ exp: 1.15, ...o });
  const f54 = A([0, 1.65, -5.4], [0, 6.4, -25], 58);

  // ===== ATO 1 · cenas 1–9 (0–11 s)
  add({ id: 'isca-sorriso', cenas: '51', dur: 1.2, w: 'qua', lant: () => 38,
    keys: [K(0, PO(51)), K(1.2, push(PO(51), .05), { curva: 'easy' })],
    shake: lt => .01 * sin(lt * 90) * (lt < .1 ? 1 : .3), flash: lt => lt < .07 ? 1 : lt < .13 ? .5 : 0,
    setup: (M, H) => SU(51)(M, H) });
  add({ id: 'porta-bate-gancho', cenas: '2', dur: 1, w: 'cor', exp: .55, fadeIn: .25,
    keys: [K(0, PO(2)), K(1, A([0, 1.4, -5.8], [0, 1.4, -12], 40), { curva: 'easy' })],
    shake: lt => hit(lt - .45, .04, 55), setup: (M, H, lt) => M.n.bater(lt - .23) });
  add({ id: 'costas-janela', cenas: '1', dur: 3.8, w: 'qua', exp: 1.0,
    keys: [K(0, PO(1)), K(3.8, A([-.1, 1.25, .3], [0, 1.55, -3.2], 42), { curva: 'easy' })] });
  add({ id: 'fachada-olha', cenas: '3', dur: 3, w: 'fac', semPo: 1,
    keys: [K(0, PO(3)), K(3, f54, { curva: 'easy' })], setup: (M, H) => SU(3)(M, H) });
  add({ id: 'janela-azul', cenas: '4', dur: 2, w: 'fac', semPo: 1,
    keys: [K(0, f54), K(.7, PO(4), { curva: 'arranque' }), K(2, push(PO(4), .04), { curva: 'easy' })],
    setup: (M, H, lt) => { SU(4)(M, H); M.n.janela.visible = !(pisca(lt, [.9, 1.3], .12)); } });
  add({ id: 'porta-escuridao', cenas: '7+8+9', dur: 4, w: 'fac', semPo: 1, exp: 1.5,
    keys: [K(0, PO(7)), K(1.1, PO(8), { curva: CUR, ex: 1.5 }), K(2.2, push(PO(8), .04), { curva: 'easy' }),
      K(2.6, PO(9), { curva: CUR, ex: 1.3 }), K(4, A([0, 1.6, -24.4], [0, 1.5, -27.5], 52), { curva: 'easy' })],
    setup: (M, H, lt) => {
      M.car.g.visible = false; M.n.janela.visible = true; M.n.portao(1);
      M.n.portas(.04 + .71 * ease('easy', R(.5, 3.2, lt)));
      const y = lt < 1.5 ? -.2 - (1 - ease('out', R(.9, 1.4, lt))) * .5 : -.2 - ease('in', R(1.8, 2.4, lt)) * .5;
      if (y > -.68) HD(H, .05, y, -.5, .1);
    } });

  // ===== ATO 2 · cenas 10–17 (11–22 s)
  add({ id: 'gaveta-lanterna', cenas: '10+11', dur: 2.5, w: 'rec', exp: 1.3,
    keys: [K(0, PO(10), { ex: 1.3 }), K(1.0, push(PO(10), .05), { curva: 'easy' }), K(1.5, PO(11), { curva: CUR, ex: 1.15 }), K(2.5, push(PO(11), .04), { curva: 'easy' })],
    lant: lt => lt < 1.9 ? 0 : 38 * (lt < 1.95 ? 1 : lt < 2.0 ? .2 : lt < 2.1 ? 1 : lt < 2.15 ? .4 : 1),
    setup: (M, H, lt) => { M.n.d3.position.z = -5.4 - .3 * ease('out', R(.2, .9, lt)); if (lt < 1.3) HD(H, .1, -.28, -.5, .3); else HE(H, -.1, -.2, -.38, .15); } });
  add({ id: 'cachorros-feixe', cenas: '12', dur: 2.5, w: 'rec', lant: () => 14,
    keys: [K(0, A([-1.2, 1.5, .2], [-1.6, .5, -3.4], 72)), K(1.8, PO(12), { curva: CUR }), K(2.5, push(PO(12), .03), { curva: 'easy' })],
    setup: (M, H, lt, T) => DOGS(M, T) });
  add({ id: 'oi-mae', cenas: '14+15', dur: 4, w: 'rec', lant: () => 9,
    keys: [K(0, PO(14)), K(4, PO(15), { curva: 'easy' })], setup: (M, H, lt, T) => DOGS(M, T) });
  add({ id: 'filhote-come', cenas: '16', dur: 2, w: 'rec', lant: () => 7,
    keys: [K(0, PO(16)), K(2, push(PO(16), .03), { curva: 'easy' })], setup: (M, H, lt, T) => DOGS(M, T) });
  add({ id: 'mae-olha-corredor', cenas: '17', dur: 3, w: 'rec', lant: () => 9,
    keys: [K(0, PO(17)), K(3, push(PO(17), .04), { curva: 'easy' })],
    setup: (M, H, lt, T) => { DOGS(M, T, lt < 1.0 ? 'sentado' : 'pe'); if (lt > .5) M.f2.n.pose('sentado', T); } });

  // ===== ATO 3 · cenas 18–26 (22–28 s)
  add({ id: 'banco', cenas: '18+19', dur: 2.5, w: 'rec', exp: 1.3, mao: .01,
    keys: [K(0, PO(18)), K(1.2, push(PO(18), .02), { curva: 'easy' }), K(1.21, PO(19), { curva: 'linear' }), K(2.5, push(PO(19), .03), { curva: 'easy' })],
    expF: lt => pisca(lt, [.6], .08) ? .45 : 1,
    setup: (M, H, lt) => { M.n.puxar(ease('out', R(1.3, 2.0, lt))); if (lt > 1.25) HD(H, .12, -.22, -.45, .2); } });
  add({ id: 'relogio-8h', cenas: '20', dur: 3, w: 'rec', exp: 1.5,
    keys: [K(0, A([.4, 1.3, -3.6], [0, 1.3, -7.9], 46)), K(3, PO(20), { curva: CUR })],
    setup: (M) => { M.n.hora(20); M.n.puxar(1); } });
  add({ id: 'meia-noite', cenas: '26', dur: 4.5, w: 'rec', exp: 1.5,
    keys: [K(0, PO(20)), K(4, PO(26), { curva: 'in', ex: 1.9 }), K(4.5, push(PO(26), .01), { curva: 'easy' })],
    expF: lt => sin(lt * lt * 18) > .75 ? .5 : 1,
    setup: (M, H, lt) => { M.n.hora(20 + 4 * ease('in', R(0, 3.8, lt))); M.n.puxar(1); } });

  // ===== ATO 4 · cenas 27–34 (28–49 s)
  add({ id: 'porta-entreaberta', cenas: '27', dur: 3.5, w: 'cor',
    keys: [K(0, PO(27)), K(3.5, push(PO(27), .03), { curva: 'easy' })], setup: (M) => M.n.bater(-1) });
  add({ id: 'porta-bate', cenas: '28', dur: 1.5, w: 'cor', mao: 0,
    keys: [K(0, PO(28)), K(1.5, PO(28), { curva: 'easy' })], shake: lt => hit(lt - .3, .05, 60),
    setup: (M, H, lt) => M.n.bater(lt - .08) });
  add({ id: 'vira-corredor', cenas: '29', dur: 2.5, w: 'rec', mao: .01,
    keys: [K(0, A([0, 1.6, -3], [0, 2.0, -7.9], 60)), K(.6, PO(29), { curva: 'arranque' }), K(2.5, push(PO(29), .03), { curva: 'easy' })],
    lant: lt => lt < .5 ? 0 : 38 * (lt < .55 ? 1 : lt < .62 ? .2 : lt < .7 ? 1 : lt < .76 ? .3 : 1),
    setup: (M, H, lt) => { M.n.puxar(1); if (lt > .45) HE(H, -.17, -.25, -.42, 0); } });
  add({ id: 'corredor-feixe', cenas: '30', dur: 2.5, w: 'cor', mao: .012, flick: .5, lant: () => 38,
    keys: [K(0, PO(30)), K(2.5, A([0, 1.5, 8.5], [0, 1.4, -8], 66), { curva: 'easy' })],
    setup: (M, H) => { M.n.bater(-1); HE(H, -.12, -.18, -.4, .35); } });
  add({ id: 'cadeira-porta-azul', cenas: '31+32', dur: 3.5, w: 'cor', lant: () => 30,
    keys: [K(0, PO(31)), K(1.8, push(PO(31), .05), { curva: 'easy' }), K(3.5, PO(32), { curva: CUR })],
    setup: (M, H, lt) => { M.n.bater(-1); roda(M, 2.4 * ease('out', R(0, 1.8, lt))); } });
  add({ id: 'macaneta', cenas: '33', dur: 3, w: 'cor', lant: () => 14,
    keys: [K(0, PO(33)), K(3, push(PO(33), .04), { curva: 'easy' })],
    setup: (M, H, lt, T) => { M.n.fim(0); const tr = .005 * sin(T * 45); HD(H, tr, -.13 + tr * .5, -.42 + .02 * sin(R(0, 3, lt) * PI), .08); } });
  add({ id: 'porta-abre', cenas: '34', dur: 4.5, w: 'cor', lant: () => 25,
    keys: [K(0, PO(34)), K(4.5, A([.2, 1.35, -11.2], [0, 1.2, -12.8], 50), { curva: 'easy' })],
    expF: lt => 1 + 1.2 * R(2.5, 4.5, lt) ** 2,
    setup: (M) => { M.n.fim(.25); } });
  // abertura gradual da porta (substitui o setup acima, depende do tempo)
  P[P.length - 1].setup = (M, H, lt) => M.n.fim(.25 + .75 * ease('easy', R(0, 4, lt)));

  // ===== ATO 5 · cenas 35–48 (49–87 s)
  add({ id: 'cama-vazia', cenas: '36', dur: 3.5, w: 'qua',
    keys: [K(0, PO(36)), K(3.5, push(PO(36), .03), { curva: 'easy' })], setup: (M) => { M.ap.g.visible = false; } });
  add({ id: 'pan-aparicao', cenas: '35', dur: 5, w: 'qua',
    keys: [K(0, PO(36)), K(3.5, A([0, 1.5, 2.4], [0, 1.9, -3.5], 62), { curva: 'easy' }), K(5, push(PO(35), .04), { curva: 'easy' })] });
  add({ id: 'feixe-costas', cenas: '37+38', dur: 4, w: 'qua', mao: .01,
    keys: [K(0, PO(37)), K(4, push(PO(38), .04), { curva: 'easy' })],
    lant: lt => lt < 1.2 ? 0 : 38 * (lt < 1.25 ? 1 : lt < 1.32 ? .25 : 1),
    setup: (M, H, lt, T) => { if (lt > 1.15) HE(H, -.1 + .004 * sin(T * 40), -.2, -.4, .2); } });
  add({ id: 'ela-vira', cenas: '39', dur: 3.5, w: 'qua', lant: () => 38,
    keys: [K(0, A([0, 1.55, .5], [0, 1.5, -2.7], 40)), K(3.5, A([0, 1.55, .5], [0, 1.5, -2.7], 34), { curva: 'easy' })],
    setup: (M) => { }, });
  P[P.length - 1].setup = (M, H, lt) => { M.ap.n.cabeca.rotation.y = -.9 * ease('easy', R(.5, 3, lt)); };
  add({ id: 'meio-rosto', cenas: '40', dur: 2.5, w: 'qua', mao: .006,
    keys: [K(0, PO(40)), K(2.5, push(PO(40), .04), { curva: 'easy' })],
    lant: lt => 38 * (lt > 1.0 && lt < 1.08 ? .1 : 1),
    setup: (M, H, lt) => { M.ap.n.cabeca.rotation.y = -.9 - 1.0 * ease('easy', R(0, .6, lt)); } });
  add({ id: 'pes-dela', cenas: '41+42', dur: 4, w: 'qua', lant: () => 38,
    keys: [K(0, A([0, 1.5, .3], [0, 1.6, -2.7], 50)), K(.5, PO(41), { curva: 'arranque' }), K(1.3, PO(42), { curva: CUR }), K(4, push(PO(42), .04), { curva: 'easy' })] });
  add({ id: 'olha-pra-mim-1', cenas: '43+44', dur: 4.5, w: 'qua', lant: () => 38, mao: .012,
    keys: [K(0, PO(43)), K(2.0, push(PO(43), .03), { curva: 'easy' }), K(2.01, PO(44), { curva: 'linear' }), K(4.5, push(PO(44), .04), { curva: 'easy' })],
    setup: (M, H, lt, T) => { if (lt < 2) HE(H, -.03 + .006 * sin(T * 50), -.12, -.32, .35); else M.ap.g.rotation.y = 0; } });
  add({ id: 'sombra-cresce', cenas: '45+46', dur: 4, w: 'qua', lant: () => 38,
    keys: [K(0, PO(45)), K(1.5, PO(46), { curva: 'easy' }), K(4, push(PO(46), .05), { curva: 'easy' })],
    setup: (M, H, lt) => { SU(46)(M, H); const e = ease('easy', R(0, 2.5, lt)); M.sombra.scale.set(1, .3 + .7 * e, 1); M.sombra.position.z = -1.9 + 1.2 * e; } });
  add({ id: 'vira-porta', cenas: '47', dur: 3.5, w: 'qua', lant: () => 38,
    keys: [K(0, A([-.4, 1.5, -.8], [0, 1.5, -2.7], 70)), K(.4, PO(47), { curva: 'arranque' }), K(3.5, push(PO(47), .02), { curva: 'easy' })],
    setup: (M, H, lt) => { M.n.porta(1); M.ap.g.visible = lt < .4; } });
  add({ id: 'porta-livre', cenas: '48', dur: 3.5, w: 'qua', exp: 1.4, lant: () => 60,
    keys: [K(0, PO(48)), K(3.5, push(PO(48), .05), { curva: 'easy' })],
    setup: (M) => { M.ap.g.visible = false; M.n.porta(1); } });

  // ===== ATO 6 · cenas 49–53 (87–104 s)
  const AP49 = B['aparicao-porta'].setup, G = B['grito'].setup, AG = B['apagao'];
  add({ id: 'aparicao-porta', cenas: '49', dur: 4, w: 'qua', lant: () => 38,
    keys: [K(0, PO(49)), K(4, push(PO(49), .03), { curva: 'easy' })], setup: AP49 });
  add({ id: 'feixe-rosto', cenas: '49→50', dur: 3, w: 'qua',
    keys: [K(0, A([0, 1.5, -.4], [0, .9, 1.9], 50)), K(1.5, A([0, 1.58, -.2], [0, 1.62, 1.9], 44), { curva: 'easy' }), K(3, A([0, 1.58, -.2], [0, 1.62, 1.9], 43), { curva: 'easy' })],
    lant: lt => 38 * (lt > 1.4 && lt < 1.5 ? .15 : 1), setup: AP49 });
  add({ id: 'grito', cenas: '50', dur: 1.5, w: 'qua', lant: () => 38, mao: 0,
    keys: [K(0, A([0, 1.6, .5], [0, 1.58, 1.9], 52)), K(.4, PO(50), { curva: 'arranque' }), K(1.5, push(PO(50), .05), { curva: 'easy' })],
    shake: lt => lt < .5 ? .02 * sin(lt * 80) : 0, setup: (M, H, lt, T) => G(M, H, 1.3 + lt * .5, T) });
  add({ id: 'sorriso', cenas: '51', dur: 3.5, w: 'qua', lant: () => 38,
    keys: [K(0, A([0, 1.5, 1.3, ], [0, 1.5, 1.9], 31)), K(3.5, push(PO(51), .05), { curva: 'easy' })],
    setup: (M, H, lt, T) => G(M, H, 2.7 + lt * .55, T) });
  add({ id: 'apagao', cenas: '52+53', dur: 5, w: 'qua', desde: false,
    keys: [K(0, PO(51)), K(.55, PO(52), { curva: 'linear', ex: .5 }), K(2.0, PO(52), { curva: 'easy', ex: .5 }),
      K(2.01, A([0, 1.5, 1.2], [.3, 1.0, -2.6], 62), { curva: 'linear', ex: 1.15 }), K(5, A([0, 1.5, 1.2], [.3, 1.0, -2.6], 61), { curva: 'easy' })],
    shake: AG.shake, lant: AG.lant, setup: AG.setup });

  // ===== ATO 7 · cenas 54–60 (104–118 s)
  add({ id: 'porta-quarto-empurra', cenas: '56a', dur: 1, w: 'qua', lant: () => 38,
    keys: [K(0, A([0, 1.35, .2], [.3, 1.2, 3.3], 62)), K(1, A([0, 1.35, .5], [.3, 1.2, 3.3], 56), { curva: 'easy' })],
    setup: (M, H, lt) => { M.ap.g.visible = false; M.n.apagao(false); M.n.porta(.25 + .75 * ease('in', R(0, 1, lt))); HD(H, .1 + .1 * lt, -.26, -.5 - .2 * lt, .2); } });
  add({ id: 'porta-carro-fecha', cenas: '56b', dur: 1, w: 'fac', exp: 1.6, cj: 1,
    keys: [K(0, A([0, 1.4, 0], [-.9, 1.0, -.35], 62)), K(1, A([0, 1.4, 0], [-1.0, 1.05, -.3], 58), { curva: 'easy' })],
    shake: lt => hit(lt - .7, .03, 55),
    setup: (M, H, lt) => { const c = ease('in', R(0, .7, lt)); M.car.g.visible = true; M.car.n.porta(.67 * (1 - c)); HD(H, -.3 + .25 * c, -.22, -.45, .1, 1.1); } });
  add({ id: 'carro-olha-janela', cenas: '54+55', dur: 4, w: 'fac', semPo: 1, sil: 1, cj: 1,
    keys: [K(0, A([0, 1.4, 0], [0, 2.2, -25], 54)), K(2, A([0, 1.4, 0], [0, 4.5, -25], 50), { curva: 'easy' }), K(4, A([-.1, 1.4, 0], [-2.6, 8.2, -25], 30), { curva: CUR })],
    setup: (M, H, lt, T) => { M.car.g.visible = true; silhueta(M, T); } });
  add({ id: 'terco-chave', cenas: '57+58', dur: 3.5, w: 'fac', exp: 1.5, cj: 1,
    keys: [K(0, A([.15, 1.45, -.1], [.3, 1.47, -.57], 30)), K(1.5, A([.17, 1.46, -.14], [.3, 1.47, -.57], 28), { curva: 'easy' }),
      K(2.0, A([.28, .98, -.18], [.07, .84, -.6], 38), { curva: CUR }), K(3.5, push(A([.28, .98, -.18], [.07, .84, -.6], 38), .06), { curva: 'easy' })],
    setup: (M, H, lt) => { M.car.g.visible = true; M.car.n.porta(0); TERCO(M, lt < 1.9 ? .8 : .45); if (lt > 1.9) CHAVE(M, H, lt - .6); if (lt > 1.8) HD(H, .04, -.06, -.4, .1, 1.1); } });
  add({ id: 'parabrisa', cenas: '59', dur: 3.5, w: 'fac', cj: 1, sil: 1,
    keys: [K(0, A([0, 1.4, 0], [-1.8, 2.6, -25], 54)), K(3.5, A([0, 1.42, -.05], [-2.4, 4.2, -25], 40), { curva: 'easy' })],
    setup: (M, H, lt, T) => { M.car.g.visible = true; silhueta(M, T); } });
  add({ id: 'celular', cenas: '60', dur: 3, w: 'fac', cj: 1, sil: 1, fadeOut: [2.9, 3.0],
    keys: [K(0, A([0, 1.4, 0], [0, 1.3, -3], 62)), K(3, push(A([0, 1.4, 0], [0, 1.3, -3], 62), .03), { curva: 'easy' })],
    setup: (M, H, lt, T) => { M.car.g.visible = true; silhueta(M, T); FONE(M, H); } });
  // ===== Roteiro 118 s (gancho novo): novas durações; o movimento de cada plano é comprimido ou esticado junto
  const DUR = { 'costas-janela': 2, 'janela-azul': 2.2, 'porta-escuridao': 1.8, 'cachorros-feixe': 2, 'oi-mae': 3.7,
    'mae-olha-corredor': 2.6, 'banco': 1.4, 'relogio-8h': 1.1, 'meia-noite': 3.5,
    'terco-chave': 4, 'parabrisa': 3, 'celular': 2, 'carro-olha-janela': 3 };
  const porId = id => P.find(p => p.id === id);
  P.splice(P.indexOf(porId('filhote-come')), 1);
  // a janela vazia fecha o episódio
  const fim = porId('carro-olha-janela'); P.splice(P.indexOf(fim), 1); P.push(fim);
  delete fim.sil; fim.setup = (M) => { M.car.g.visible = true; M.n.janela.visible = true; };
  fim.fadeOut = [3.9, 4.0]; delete porId('celular').fadeOut;
  for (const p of P) {
    const d = DUR[p.id]; if (!d) continue;
    const k = p.dur / d;
    p.keys = p.keys.map(x => ({ ...x, t: x.t / k }));
    for (const n of ['setup', 'lant', 'expF', 'shake', 'flash', 'chuva']) {
      const f = p[n]; if (!f) continue;
      p[n] = n === 'setup' ? (M, H, lt, T) => f(M, H, lt * k, T) : (lt, T) => f(lt * k, T);
    }
    if (p.fadeOut) p.fadeOut = p.fadeOut.map(t => t / k);
    p.dur = d;
  }
  return P;
}
