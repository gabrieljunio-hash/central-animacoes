#!/usr/bin/env python3
"""Troca as mãos antigas dos motores (já convertidos por ligar_cenarios.py) pelas de personagens/maos.js.
Uso: python3 ligar_maos.py motor.html [...]   (edita no lugar, uma vez só)"""
import re, sys, os
RAIZ = os.path.dirname(os.path.abspath(__file__)) + '/..'
MARCA = '// ===== MÃOS NOVAS (gerado por ligar_maos.py) ====='

def modulo():
    s = open(RAIZ + '/personagens/maos.js', encoding='utf-8').read()
    s = re.sub(r'^import .*\n', '', s, flags=re.M).replace('export function', 'function')
    return MARCA + '\nconst {criarMao}=(()=>{\n' + s + 'return{criarMao}})();\n'

def converte(caminho):
    s = open(caminho, encoding='utf-8').read()
    if MARCA in s: print('já convertido', caminho); return
    celular = 'PHN=mk(' in s
    a = s.index('function hand(s){'); fim = 'cam.add(g);return g}'; b = s.index(fim, a) + len(fim)
    nova = ("const MAOS=[];\n"
            "function mao(s,segura){THREE.ColorManagement.enabled=true;try{const m=criarMao(THREE,s,{segura});MAOS.push(m);m.position.set(-s*.045,.055,0);m.scale.setScalar(1.15);return m}finally{THREE.ColorManagement.enabled=false}}\n"
            "function brilho(g){const d=new THREE.Mesh(new THREE.CircleGeometry(.022,24),new THREE.MeshBasicMaterial({color:0xfff0b0}));d.position.z=-.141;d.rotation.y=Math.PI;g.add(d);return d}\n"
            "// a mão só aparece quando faz algo: sai do descanso, carrega objeto ou (esquerda) está com a lanterna acesa\n"
            "function mostraMao(h,s,p){const c=h.userData.corpo,age=Math.hypot(p[0]-s*.2,p[1]+.32,p[2]+.55)>.03||Math.abs(p[3]+.35)>.08,leva=h.children.some(o=>o!==c&&o.visible),alvo=age||leva||(s<0&&SP.intensity>.05)?1:0;\n"
            " const k=h.userData.k=(h.userData.k||0)+(alvo-(h.userData.k||0))*.18;c.visible=k>.03;c.position.y=-(1-k)*.3}\n"
            "function hand(s){const g=new THREE.Group(),c=new THREE.Group();g.add(c);g.userData.corpo=c;\n")
    if celular:
        nova += (" if(s<0){PHN=mao(s,'telefone');LNP=mao(s,'lanterna');LNP.visible=false;c.add(PHN,LNP);GLW=brilho(LNP);GLW.visible=false}\n"
                 " else c.add(mao(s,null));\n ")
    else:
        nova += " const m=mao(s,s<0?'lanterna':null);c.add(m);if(s<0)brilho(m);\n "
    s = s[:a] + nova + fim + s[b:]
    velho = 'const SL=tm(0x6b6f73),SKm=tm(0xa8683f);'
    assert velho in s
    s = s.replace(velho, modulo() + "const SL={color:{setHex(h){MAOS.forEach(m=>m.userData.manga(h===0x6ea3d6))}}};", 1)
    pose = 'hR.rotation.set(r[3],-.15,-.1);'
    assert pose in s
    s = s.replace(pose, pose + 'mostraMao(hL,-1,q);mostraMao(hR,1,r);', 1)
    open(caminho, 'w', encoding='utf-8').write(s); print('ok', os.path.basename(caminho))

for c in sys.argv[1:]: converte(c)
