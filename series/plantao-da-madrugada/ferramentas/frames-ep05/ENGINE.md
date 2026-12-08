# Motor EP5 — cola rápida (ler isto em vez do código)
Arquivos: `video-ep05.js` (planos, câmera, `quadro(T,f)`), `planos-p5.js` (folha 5), `frames.html` (cena 3D, `render(d)`), `render.js`/`render.sh` (quadros), `info.js` (linha do tempo p/ som), `som_ep05_p5.py` (modelo de som).

## Opções de plano (campos do objeto de cada plano)
- `id, cenas, dur, w` (cenário: `qua` quarto, `fac` fachada/carro…), `exp` exposição, `keys:[K(t,pose,{curva,ex,li})]`, `setup:(M,H,lt,T)=>{}` (objetos da cena), `shake:lt=>m` (tremor de impacto).
- **Novas:** `mao` = handheld por ruído em metros (padrão .004; `0` = tripé; ~.012 = tenso/nervoso), `roll` = inclinação máx. em rad (padrão .0025), `flick` = 0–1 flicker/queda da lanterna por ruído (use em planos com `lant`).
- Câmera usa `A(pos,alvo,fov)`; fov ↔ lente: 24 mm≈74°, 35 mm≈54°, 50 mm≈39°, 85 mm≈24°, 100 mm≈20° (vertical aprox.).
- Motion blur é automático: liga só nos quadros em que a câmera é rápida (`vel` > `MBVEL`), 4 subquadros, obturador 180°.

## Comandos (na pasta `series/plantao-da-madrugada`)
- Prévia (≈1 min, 1 imagem): `PAG=5 ferramentas/frames-ep05/render.sh previa5 270 15` → `previa5.jpg` (1 quadro a cada 0,5 s, em ordem). Olhar SEMPRE antes do render final.
- Final (≈1 s por quadro, ~17 min para 33 s): `PAG=5 ferramentas/frames-ep05/render.sh vid5 432` (pula quadros prontos; `MB=0` desliga o blur).
- Som: `PAG=5 node ferramentas/frames-ep05/info.js` → `python3 ferramentas/frames-ep05/som_ep05_p5.py`; juntar com ffmpeg (ver `LEIA-ME.md`).
- Máquina: 2 núcleos, GL por software. Paralelizar não acelera (medido); o ganho vem de usar a prévia.
