# sons do ep.2: (nome, tempo no vídeo, volume, *args). T() converte tempo do áudio.
def cues(T,DUR):
    c=[('fogo',0,.08,T(2.3)),('vento',0,.05,T(8.3)),('madeira',T(2.0)+.5,.14),('madeira',T(2.0)+.62,.07),('fogo',T(2.6),.05,2.5),
       ('sopro',T(3.1),.1,1.2),('sopro',T(4.0),.07,1.0),
       ('sinos',T(8.5),.05),('vento',T(8.4),.04,T(11.4)-T(8.4)),
       ('sinos',T(12.5),.04),('casco',T(14.0),.06),('casco',T(14.5),.05),('casco',T(18.0),.05),
       ('vento',T(11.6),.03,T(21.5)-T(11.6)),
       ('pano',T(21.8),.16),('sopro',T(22.2),.06,.7),('sopro',T(27.3),.07,.9),('pano',T(31.2),.05),('pano',T(33.0),.05),
       ('brilho',T(33.9),.08),('pano',T(36.8),.14),('pano',T(37.7),.08),
       ('sinos',T(40.9),.05),('vento',T(41.0),.04,T(44.6)-T(41.0)),
       ('porta',T(50.1),.1,1.0),('pano',T(53.7),.08),
       ('pano',T(56.8),.1),('sopro',T(59.0),.05,.6),
       ('brilho',T(64.15),.07),
       ('vento',T(74.5),.08,DUR-T(74.5)),('sopro',T(74.5),.1,1.2)]
    for i in range(10):c.append(('passo',.35+i*.45,.08*(1-i/12)))
    for i in range(22):c.append(('passo',T(11.7)+i*.34,.025))
    for i in range(6):c.append(('passo',T(41.1)+i*.62,.05))
    for i in range(6):c.append(('passo',T(56.2)+i*.24,.12))
    for i in range(5):c.append(('passo',T(50.3)+i*.5,.05))
    # silêncio total (música + efeitos) antes das revelações
    sil=[(T(38.9)-1.0,T(38.9)+.05),(T(44.64)-1.55,T(44.64)+.05),(T(63.8)-.65,T(63.8)+.03),(T(74.3)-.45,T(74.3)+.02)]
    mus=[(T(50.1)-.5,T(50.1)+.6,1.3)]
    return c,sil,mus
def depois(T):
    return [('grave',T(39.23),.4),('metal',T(39.23),.06),('sopro',T(38.9)-.7,.06,.6),('sopro',T(44.64)-1.3,.05,.8),('brilho',T(44.7)+.35,.05)]
