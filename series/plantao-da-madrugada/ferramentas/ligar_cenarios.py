#!/usr/bin/env python3
"""Liga os cenários do estilo novo num motor do Plantão (r128 -> r160) e remove os cenários antigos.
uso: python3 ligar_cenarios.py motor.html [motor2.html ...]   (edita no próprio arquivo; rodar uma vez)
A fonte dos cenários é ../estilo, ../assets e ../cenario; o motor continua um único .html."""
import re, sys, pathlib

RAIZ = pathlib.Path(__file__).resolve().parent.parent
MODULOS = ['estilo/estilo.js'] + [f'assets/{n}.js' for n in ('cadeira-de-rodas', 'cadeira-pintada', 'caixa-papelao', 'boombox', 'lanterna', 'cama-de-ferro', 'mesa-de-metal')] + \
    ['cenario/recepcao/recepcao.js', 'cenario/corredor/corredor.js', 'cenario/elevador/elevador.js', 'cenario/sala-dos-cachorros/sala.js']

def pacote():
    out, todos = '', []
    for m in MODULOS:
        s = (RAIZ / m).read_text(encoding='utf-8')
        nomes = re.findall(r'^export function (\w+)', s, re.M)
        s = re.sub(r'^import .*\n', '', s, flags=re.M); s = re.sub(r'^export ', '', s, flags=re.M)
        out += 'const {%s}=(()=>{\n%s\nreturn {%s};\n})();\n' % (','.join(nomes), s, ','.join(nomes))
        todos += nomes
    return '// ===== CENÁRIOS NOVOS (gerado por ligar_cenarios.py) =====\n' + out

def troca(h, a, b, n=1):
    assert h.count(a) >= 1, 'não achei: ' + a[:70]
    return h.replace(a, b, n)

def corta(h, ini, fim):
    i = h.index(ini); j = h.index(fim, i)
    return h[:i], h[i:j], h[j:]

ADAPTADOR = r'''
// ---- adaptador: cenários novos com os mesmos nomes (n.*) que os episódios usam ----
function novoSet(fn){THREE.ColorManagement.enabled=true;try{const o=fn();o.novo=true;return o}finally{THREE.ColorManagement.enabled=false}}
function baseRecep(picho){const o=criarRecepcao(THREE,{pichacoes:picho,motor:true}),n=o.n;n.radio.visible=false;n.lt.scale.setScalar(.055);return o}
SET.recep=()=>novoSet(()=>baseRecep(false));
SET.recep2=()=>novoSet(()=>baseRecep(true));
function baseCorr(){const c=criarCorredor(THREE,{fundo:false}),e=criarElevador(THREE),g=c.g,n=c.n;g.add(e.g);n.eL=e.n.eL;n.eR=e.n.eR;
  const u0=n.upd;n.upd=(lt,now)=>{u0(now);e.n.upd(now)};return{g,n}}
SET.corr2=()=>novoSet(baseCorr);
SET.corr3=()=>novoSet(()=>{const o=baseCorr(),d=o.n.sl.find(([p,s,z])=>s>0&&z===.5);o.n.dr3=d[0];d[0].rotation.y=1.2;return o});
'''
ADAPTADOR4 = r'''
SET.recep4=()=>novoSet(()=>{const o=baseRecep(true),g=o.g,n=o.n;n.lt.visible=false;
  const c=criarCadeiraPintada(THREE);c.position.set(0,0,-4.55);c.rotation.y=Math.PI;g.add(c);
  const r=n.radio;r.scale.setScalar(.1);r.position.set(-.04,1.06,-5.95);
  const led=new THREE.Mesh(new THREE.SphereGeometry(.03,8,8),new THREE.MeshBasicMaterial({color:0x3a0a0a}));led.position.set(.52,.78,.35);r.add(led);
  n.rl=new THREE.PointLight(0xffb468,0,3.2,2);n.rl.position.set(-.04,1.32,-5.7);g.add(n.rl);
  n.fl=new THREE.Group();n.fl.visible=false;g.add(n.fl);
  const agua=new THREE.MeshStandardMaterial({color:0x8fc0e6,transparent:true,opacity:.6,roughness:.1}),tampa=new THREE.MeshStandardMaterial({color:0x2a5fa0,roughness:.5});
  [[.55,-4.8],[.72,-4.72]].forEach(([x,z])=>{const a=new THREE.Mesh(new THREE.CylinderGeometry(.075,.08,.34,20),agua);a.position.set(x,.17,z);const t=new THREE.Mesh(new THREE.CylinderGeometry(.035,.038,.05,12),tampa);t.position.set(x,.365,z);n.fl.add(a,t)});
  n.carry=setCarry;n.draw=lt=>drawPaper(lt);n.rv=0;const u0=n.upd;
  n.on=v=>{n.rv=v?1:0;led.material.color.setHex(v?0xff2a1a:0x3a0a0a);n.rl.intensity=v?2:0};
  n.upd=(lt,now)=>{u0(now);if(!n.rv)return;const m=MOM.some(([a,b])=>now>=a&&now<=b);n.rl.intensity=2*(1+(m?.55*Math.sin(now*37)+.35*Math.sin(now*23):.12*Math.sin(now*9)))};return o});
SET.corr4=()=>{const o=SET.corr3();o.n.carry=setCarry;return o};
'''

def sala(h):
    """Reaproveita o código dos cães (personagens) do sala3 antigo."""
    _, velho, _ = corta(h, 'SET.sala3=function', 'SET.sala3b=function')
    i = velho.index('const mom=dog('); j = velho.index('return{g,n}};', i)
    caes = velho[i:j]
    a = caes.index('n.curt.visible=true;'); b = caes.index('DG.forEach((d,i)=>{d.pm+=', a)
    caes = caes[:a] + 'n.pano(now);\n   ' + caes[b:]
    return "SET.sala3=()=>novoSet(()=>{const o=criarSalaCachorros(THREE),g=o.g,n=o.n;n.pano=n.upd;n.mesa.visible=false;n.fold.visible=false;n.bw.visible=false;\n  " + caes + "return o});\n"

SALA4 = r'''SET.sala4=()=>{const o=SET.sala3(),n=o.n;n.win.rotation.y=0;n.win2.rotation.y=0;n.wind=0;n.ey.visible=false;const u0=n.upd;n.carry=setCarry;
  n.mesa.visible=true;n.mesa.position.set(1.72,0,1.8);n.fold.visible=true;n.fold.position.set(1.6,.76,1.82);
  n.encher(0);n.eat=0;n.eatf=v=>{n.eat=v};
  n.upd=(lt,now,dt)=>{u0(lt,now,dt);const f=Math.max(0,Math.min(1,(lt-5.0)/1.2));n.encher(lt>6.2?1:Math.min(.99,f));
    if(n.eat)n.DG.forEach((d,i)=>{d.H.rotation.x=.5+Math.sin(now*(5+i)+d.ph)*.09;d.H.position.y=.44})};return o};
'''

RENDER = r'''
// ---- render: cada cenário usa o seu tipo de luz (antigo = r128; novo = físico + ACES) ----
const SP2=new THREE.SpotLight(0xffe2a8,0,16,.46,.75,1.6);SP2.position.set(.2,-.2,0);SP2.target.position.set(0,-.1,-3);cam.add(SP2,SP2.target);
let ENV=null;
function modoCena(){const novo=!!cur.novo;R.useLegacyLights=!novo;RTN[ri]=novo?1:0;
  if(novo){if(!ENV){THREE.ColorManagement.enabled=true;ENV=criarEstilo(THREE).ambiente(R);THREE.ColorManagement.enabled=false}
    sc.background=new THREE.Color(0x05070a);sc.fog=new THREE.FogExp2(0x05070a,.045);HL.intensity=(cur.hemi==null?.3:cur.hemi)*1.7;AMB.intensity=0}
  HL.color.setHex(novo?0x8fa0d0:0xffffff);
  [hL,hR].forEach(m=>m.traverse(o=>{const t=o.material;if(!t||!t.color)return;if(!t.userData.cor)t.userData.cor=t.color.clone();t.color.copy(t.userData.cor).multiplyScalar(novo?.3:1)}))
  sc.environment=novo?ENV:null;if(DU.material){DU.material.transparent=true;if(DU.userData.o===undefined)DU.userData.o=DU.material.opacity;DU.material.opacity=DU.userData.o*(novo?.2:1)}SP.visible=!novo;SP2.visible=novo;cam.traverse(o=>{if(o.material)o.material.needsUpdate=true})}
'''

def ligar(caminho):
    p = pathlib.Path(caminho); h = p.read_text(encoding='utf-8')
    assert 'CENÁRIOS NOVOS' not in h, 'já ligado: ' + caminho
    h = troca(h, 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js', 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js')
    h = troca(h, 'THREE.LuminanceFormat', 'THREE.RedFormat')
    h = troca(h, 'new THREE.WebGLRenderer(', 'new THREE.WebGLRenderer(', 1)
    h = re.sub(r'(const R=new THREE\.WebGLRenderer)', r'THREE.ColorManagement.enabled=false;\n\1', h, count=1) if 'const R=new THREE.WebGLRenderer' in h else \
        h.replace('<script>\n', '<script>\nTHREE.ColorManagement.enabled=false;\n', 1)
    h = troca(h, 'R.setSize(720,1280,false);', 'R.setSize(720,1280,false);R.outputColorSpace=THREE.LinearSRGBColorSpace;R.shadowMap.enabled=true;')
    h = troca(h, 'const RT=[new THREE.WebGLRenderTarget(720,1280),new THREE.WebGLRenderTarget(720,1280)]',
              'const RTO={type:THREE.HalfFloatType,samples:4},RTN=[0,0],RT=[new THREE.WebGLRenderTarget(720,1280,RTO),new THREE.WebGLRenderTarget(720,1280,RTO)]')
    # o pós-processamento aplica ACES + sRGB só nos quadros dos cenários novos
    h = troca(h, 'uniforms:{t:{value:rt.texture},', 'uniforms:{na:{value:0},nb:{value:0},t:{value:rt.texture},')
    fs = re.search(r"fragmentShader:'(uniform sampler2D t,tp;)(.*?)'\s*[,}]", h, re.S); assert fs, 'shader'
    corpo = fs.group(2)
    amostras = sorted(set(re.findall(r'texture2D\((tp?),', corpo)))
    for t in amostras:
        corpo = corpo.replace(f'texture2D({t},', f'S_{t}(')
    ajuda = ('uniform float na,nb;vec3 conv(vec3 c,float f){if(f<.5)return clamp(c,0.,1.);c*=1.15/.6;'
             'c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c;c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.4329510)+.238081);'
             'c=clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.);return pow(c,vec3(.4545));}')
    defs = ''.join(f'vec4 S_{t}(vec2 u){{vec4 c=texture2D({t},u);return vec4(conv(c.rgb,{"na" if t=="t" else "nb"}),c.a);}}' for t in amostras)
    h = h[:fs.start(1)] + fs.group(1) + ajuda + defs + corpo + h[fs.end(2):]
    h = troca(h, 'FQ.uniforms.t.value=RT[ri].texture;FQ.uniforms.m.value', 'FQ.uniforms.t.value=RT[ri].texture;FQ.uniforms.na.value=RTN[ri];FQ.uniforms.nb.value=RTN[ri^1];SP2.intensity=38*SP.intensity/3;FQ.uniforms.m.value')
    h = troca(h, 'BM.visible=cur.set!', 'modoCena();BM.visible=cur.set!')
    h = troca(h, 'function enter(i){', RENDER + 'function enter(i){')
    h = troca(h, 'BM.visible=cur.set!', 'BM.visible=!cur.novo&&cur.set!')

    # remove os cenários antigos
    ini = re.search(r'\ncorr\(\)\{', h).start() + 1; fim = h.index('\nnoite(){', ini) + 1
    h = h[:ini] + h[fim:]
    ini = h.index('\nrecep(){') + 1; fim = h.index('\nvest(){', ini) + 1
    h = h[:ini] + h[fim:]
    bloco_sala = sala(h) if 'SET.sala3=function' in h else ''
    novo = pacote() + ADAPTADOR
    if 'SET.recep4=function' in h:
        novo += ADAPTADOR4
    if bloco_sala:
        novo += bloco_sala
        if 'SET.sala3b=function' in h:
            _, b, _ = corta(h, 'SET.sala3b=function', 'SET.corr3=function'); novo += b
        if 'SET.sala4=function' in h:
            novo += SALA4

    def apaga(h, ini, fins):
        if ini not in h: return h
        i = h.index(ini); fins = fins + ['// ---- EP3', '// ---- EP4', '// ---- luzes, mãos ----']
        j = min(h.index(f, i + len(ini)) for f in fins if f in h[i + len(ini):])
        return h[:i] + h[j:]
    for nome, fins in [('SET.sala4=function', ['// ---- luzes, mãos ----']), ('SET.corr4=function', ['SET.sala4=function', '// ---- luzes, mãos ----']),
                       ('SET.recep4=function', ['SET.corr4=function']), ('SET.corr3=function', ['// ---- EP4', '// ---- luzes']),
                       ('SET.sala3b=function', ['SET.corr3=function']), ('SET.sala3=function', ['SET.sala3b=function', 'SET.corr3=function', '// ---- EP4', '// ---- luzes']),
                       ('SET.corr2=function', ['// ---- EP3', '// ---- luzes']), ('SET.recep2=function', ['SET.corr2=function'])]:
        h = apaga(h, nome, fins)
    h = troca(h, '// ---- luzes, mãos ----', novo + '\n// ---- luzes, mãos ----')
    p.write_text(h, encoding='utf-8'); print('ok', p.name)

for a in sys.argv[1:]:
    ligar(a)
