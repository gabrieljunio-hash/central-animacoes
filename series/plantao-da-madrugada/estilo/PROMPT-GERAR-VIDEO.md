# Prompt para gerar um episódio do Plantão da Madrugada em outra conversa
Cole o bloco abaixo (trocando `epXX`/`PAG`) numa conversa nova do Claude Code com acesso ao repositório `gabrieljunio-hash/central-animacoes`. Exemplo pronto para o EP5 em `episodios/ep05/PROMPT-GERAR-EP05.md`.

```
Clone gabrieljunio-hash/central-animacoes (série plantao-da-madrugada) e gere o vídeo do epXX.
Leia, nesta ordem, SEM reler o código do motor: estilo/PROMPT-PLANOS.md, estilo/REGRAS-VIDEO.md, ferramentas/frames-ep05/ENGINE.md, episodios/epXX/planos-v3.md (planos aprovados, são a fonte) e episodios/epXX/falas.md.
1) Prepare o ambiente: o render precisa do Three.js em series/plantao-da-madrugada/three-local (npm pack three@0.160.0 e copie `package/` para lá; não vai para o commit). Máquina de 2 núcleos, ~1 s por quadro.
2) NÃO mude planos nem falas sem eu aprovar. Se um plano pedir algo que o motor não faz, diga em 1 linha e proponha a alternativa mais próxima.
3) Rode a prévia: `ESC=170 PAG=ep ferramentas/frames-ep05/render.sh previa 270 30` e me mostre a folha de contato (1 quadro por segundo). Corrija o que quebrou e só renderize o vídeo final depois do meu OK.
4) Render final: `PAG=ep ferramentas/frames-ep05/render.sh vid_ep 432` (retomável: pula quadros prontos; rodar em segundo plano e acompanhar).
5) Som: gere os efeitos a partir dos campos "Áudio:" de cada plano (modelo: som_ep05_p5.py; crie som_ep05_ep.py com os tempos de `PAG=ep node ferramentas/frames-ep05/info.js`). Regras: silêncio total 0,5–2 s antes de cada susto, grave pesado só nos impactos (porta bate no Ato 4 e grito), nunca mais de 2 s sem som, nada de fala escondida em efeitos.
6) Voz: eu mando o mp3 do Davi (um só) e o da aparição (4 takes). Alinhe cada fala ao tempo da tabela de falas.md detectando os trechos de fala (silencedetect) e esticando/encurtando só os silêncios entre falas; a voz da aparição vai grave e abafada. Mixe voz à frente, efeitos baixos, música (se houver) ~14 dB abaixo da voz.
7) Monte o mp4 (ffmpeg, 30 fps, 9:16, h264 crf 20, aac). Entregue o vídeo; legenda e capa eu faço depois (se eu pedir capa, uma por episódio). Commit/push do que for código ou documentação (nunca mp4 nem three-local).
Respostas curtas. Gancho: a 1ª fala e o flash entram no quadro 1 (retenção média do canal ≈ 2 s).
```
