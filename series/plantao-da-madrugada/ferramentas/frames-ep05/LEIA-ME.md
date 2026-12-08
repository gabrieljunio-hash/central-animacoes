# EP5 — frames, vídeo e som (ferramentas/frames-ep05)
Retomar em outra conversa: ler este arquivo, `estilo/REGRAS-VIDEO.md`, `episodios/ep05/planos.md`, `episodios/ep05/cenas.md` (atualizada) e `estilo/ESTILO.md`. Reaproveitar tudo; atualizar arquivos em vez de recriar.

## Fonte da verdade
- `planos.md` = planos mesclados, tempos e transições (página 1 = cenas 1–15 e página 2 = 16–30, aprovadas). `cenas.md` já reflete as decisões (cenas 5, 23, 24 e 25 removidas; sem anéis nem goteiras; celular desligado; silhueta na janela só nas 54, 55, 59 e 60).
- `cenas.js` = poses de câmera dos 60 frames aprovados (referência para montar as páginas 3 e 4, cenas 31–60).
- `video-ep05.js` = planos, câmera, arrastos e zooms. `CURVAS` tem **todos** os presets do Editor de Curvas (Da casa, Clássicas e Várias chaves: `tres`, `p2`, `p3`, `segura`, `deriva`). Padrão dos arrastos e zooms: `pico_suave`. Página escolhida por `?p=` (hoje 1 e 2: para a 3 e a 4 criar `PLANOS3`/`PLANOS4` e ajustar a linha `export const PLANOS=PG===2?...`).
- `info.json` (página 1) e `info2.json` (página 2) = linha do tempo usada pelo som; refazer com `info.js` quando os planos mudarem.

## Ambiente (checar antes)
- Rede liberada, `node` com `playwright` (chromium), `python3` com `numpy` e `scipy`, `ffmpeg`. Se o `require('playwright')` falhar, rodar com `NODE_PATH=<pasta do node_modules>`.
- Three.js: o `frames.html` procura `/three-local`, depois `/node_modules/three` e por fim o CDN jsdelivr, que pode estar bloqueado. Se estiver: `npm pack three@0.160.0`, extrair e colocar a pasta `package` como `series/plantao-da-madrugada/three-local` (não commitar).

## Fluxo (na pasta `series/plantao-da-madrugada`) — resumo atual em `ENGINE.md`; renderizar com `render.sh` (prévia + motion blur); `lote.sh` é o antigo.

1. `PAG=n node ferramentas/frames-ep05/info.js` (com `python3 -m http.server 8765` rodando) gera `info.json` (pág. 1) ou `infoN.json`.
2. `PAG=n ferramentas/frames-ep05/lote.sh 432 0 <quadros> vid 40`: renderiza em lotes de 40 quadros (30 fps) e pula os prontos. Usar lotes porque o navegador trava por falta de memória; a renderização leva de 1 a 5 s por quadro (quarto e cachorros são os mais lentos).
3. Som: copiar `som_ep05_p2.py` como `som_ep05_pN.py`, trocar os eventos e tempos de acordo com `infoN.json` e rodar (gera `sfx_ep05_pN.wav`).
4. Juntar: `ffmpeg -framerate 30 -i vid/f%04d.jpg -i sfx.wav -c:v libx264 -pix_fmt yuv420p -c:a aac -shortest saida.mp4`.

## Não está no repositório
- Vídeos (mp4) e os PNGs dos 60 frames aprovados (`ep05_frames.zip`): são regerados pelas ferramentas (`run.js` gera os frames, um por cena; `rodar_video.js` gera o vídeo). Subir manualmente se quiser guardar.
- O arquivo HTML do Editor de Curvas (os valores de todos os presets estão em `CURVAS`).
