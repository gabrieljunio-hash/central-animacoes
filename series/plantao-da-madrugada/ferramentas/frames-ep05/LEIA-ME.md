# EP5 — frames, vídeo e som (ferramentas/frames-ep05)
Retomar em outra conversa: ler este arquivo, `estilo/REGRAS-VIDEO.md`, `episodios/ep05/planos.md` e `estilo/ESTILO.md`. Reaproveitar tudo; atualizar arquivos em vez de recriar.

## Fonte da verdade
- `planos.md` manda sobre `cenas.md`. Foram tiradas as cenas 5 (poste), 23, 24 e 25; sem anéis/goteiras no chão; celular desligado na 60; silhueta na janela só nas 54, 55, 59 e 60. O `cenas.md` ainda traz o texto antigo dessas cenas.
- `cenas.js` = poses de câmera dos 60 frames aprovados (referência para montar as páginas 3 e 4, cenas 31–60).
- `video-ep05.js` = planos (página 1 = cenas 1–15, página 2 = 16–30), curvas do Editor de Curvas (`CURVAS`), arrastos e zooms. Página escolhida por `?p=` (hoje só 1 e 2: para a 3 e a 4 criar `PLANOS3`/`PLANOS4` e ajustar a linha `export const PLANOS=PG===2?...`).

## Ambiente (checar antes)
- Rede liberada, `node` com `playwright` (chromium), `python3` com `numpy` e `scipy`, `ffmpeg`.
- O `frames.html` importa o Three.js do CDN jsdelivr, que pode estar bloqueado. Se estiver: `npm pack three@0.160.0`, extrair, colocar a pasta `package` como `series/plantao-da-madrugada/three-local` (não commitar) e rodar `sed -i 's#https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js#/three-local/build/three.module.js#' ferramentas/frames-ep05/frames.html` só na cópia de trabalho.
- Se o `require('playwright')` falhar, rodar com `NODE_PATH=<pasta do node_modules>`.

## Fluxo (na pasta `series/plantao-da-madrugada`)
1. `PAG=n node ferramentas/frames-ep05/info.js` (com `python3 -m http.server 8765` rodando) gera `info.json` (pág. 1) ou `infoN.json`.
2. `PAG=n ferramentas/frames-ep05/lote.sh 432 0 <quadros> vid 40`: renderiza em lotes de 40 quadros (30 fps) e pula os prontos. Usar lotes porque o navegador trava por falta de memória; a renderização leva de 1 a 5 s por quadro (quarto e cachorros são os mais lentos).
3. Som: copiar `som_ep05_p2.py` como `som_ep05_pN.py`, trocar os eventos e tempos de acordo com `infoN.json` e rodar.
4. Juntar: `ffmpeg -framerate 30 -i vid/f%04d.jpg -i sfx.wav -c:v libx264 -pix_fmt yuv420p -c:a aac -shortest saida.mp4`.

## Não está no repositório
- Vídeos (mp4), os PNGs dos 60 frames aprovados (`ep05_frames.zip`) e o arquivo original do Editor de Curvas (só os valores estão em `CURVAS`). Subir manualmente se quiser guardar.
- `run.js` gera os frames (um por cena) e `rodar_video.js` gera o vídeo.
