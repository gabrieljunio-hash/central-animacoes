# CLAUDE.md — Motor "Uma Vida de Cada Vez" (leia INTEIRO antes de mexer em qualquer coisa)

Série de vídeos 2D verticais (1080x1920, 30 fps) feitos 100% por código: personagens em peças (rig), cenários
desenhados em canvas, câmera, luz, legenda, som sintetizado + as vozes MP3 do usuário. Sem IA de imagem.
Tudo roda em Chromium headless (Playwright) + Python (numpy/scipy) + ffmpeg.

## REGRAS DO USUÁRIO (permanentes — vêm antes de qualquer outra coisa)
1. REUTILIZAR TUDO. Criar do zero só se extremamente necessário. Atualizar arquivos existentes, não recriá-los.
2. Respostas ao usuário: curtas, em português.
3. Roteiros: NÃO criar sozinho. 2 perguntas por episódio para aprovação, em lotes de 3 roteiros; próximo lote só depois dos episódios do lote prontos.
4. Falas do início ao fim, NUNCA mais de 1,5 s de silêncio entre falas (a linha do tempo em prep_epNN.py já impõe isso).
5. Braços: ordem INVERTIDA (o braço da frente vai atrás e o de trás vem à frente) — já é o padrão do rig (`SW=1` em chars.js). Não desligar.
6. Braços nunca atravessam o corpo; personagens olham para quem fala; cabeça gira junto com o rosto; objetos nunca de ponta-cabeça; anatomia natural.
7. Ambiente rico (nada flutuando sem função), personagens sempre em movimento (respiração, piscar, gesto ao falar), ritmo sem aceleração desnecessária.
8. Uma capa 1080x1920 por episódio (`ferramentas/cover_shot.js`). Foto de perfil da família: `node ferramentas/cover_shot.js perfil`.
9. Passos: usar SEMPRE o áudio do usuário (assets/passos/magiaz-passos-326331.mp3), um apoio de pé por evento, sincronizado com o ciclo de caminhada.
10. Betoneira visível no cenário → som baixo de betoneira (automático via `MIXFLAG`, ver abaixo).

## ESTRUTURA
```
web/        núcleo (engine.js chars.js common.js sala.js obra.js rua.js) + episódios (epNN_cenas.js, epNN_main.js, data_epNN.js, epNN.html, capa_epNN.html)
scripts/    prep_epNN.py (falas + linha do tempo + passos)  audio_epNN.py (mix)  audiolib.py (passos do usuário + betoneira)
ferramentas/ shot.js (quadros de teste)  render_seq.js (render)  encode.sh  rodar_episodio.sh  cover_shot.js  novo_episodio.sh
assets/     vozes/epNN/*.mp3   passos/   roteiros/
saida/      tudo que é gerado (teste/, seq/, audio.wav, mp4, capas/)
```
Dependências do ambiente: node + `playwright` (Chromium em /opt/pw-browsers ou instalado), python3 (numpy, scipy), ffmpeg/ffprobe.
Sem rede: não instalar nada. Fonte da legenda: Liberation Sans (já no sistema).

## NÚCLEO (web/)
- engine.js: utilitários, `shape()` (contorno + base + sombra 2 tons + luz de recorte), câmera (`setCam`, `camAt`), luz/raios/poeira, `fgBlur` (primeiro plano desfocado), `ambient`, `finish` (vinheta+grão leve).
- chars.js: rig `drawChar(nome,pose,rosto,{x,y,dir,scale,t,seed,back,swapArms,deferArms,shadow})`. Personagens: pai, mae, filho, carlos, lucia, op1-3.
  * Pose (graus): bx,by,lean,head,side,aL1,aL2,aR1,aR2,lL1,lL2,lR1,lR2,fL,fR,holdL,holdR,itemFront,noLegs,sack. Rosto: look,turn,tilt,browL/R,open,mo,mc,blush,tear,sweat,dirt.
  * `turn`/`look[0]` são em coordenadas de TELA (+ = direita), o rig converte por `dir`.
  * CONTATO COM O CHÃO AUTOMÁTICO: o quadril acompanha a perna mais baixa; NUNCA use `by` grande para agachar/sentar (só `noLegs` com `by` fixo para quem está atrás de mesa).
  * Sombra de contato sob os pés é automática (some a sensação de flutuar). Personagens em cena de obra ficam em y=1700 (não 1650, que é a base do tapume).
  * Ombros giram com `lean` (bug antigo: ombros soltos). Cabeça vista de costas: `back:true`.
  * itens nas mãos (`holdL/holdR`): pasta, aviso, desenho, celular, garrafa, travessa, concha, caixa, giz. SEMPRE em pé (a transformação desfaz rotação/espelho). `itemFront:1` desenha o item e a mão depois da cabeça (celular no rosto).
  * `deferArms:true` → `drawChar` devolve uma função; chame-a DEPOIS de desenhar a mesa para o antebraço+mão aparecerem sobre o tampo (a ordem invertida dos braços é preservada).
  * `HANDS['paiL']` guarda a posição da mão em coordenadas de mundo (útil para posicionar câmera/objetos).
- common.js: `cueAt/mouthOpen` (sincronia labial pelo envelope da voz), `F_()` (rosto + piscar + boca), `gest()` (gestos ao falar), `lin()`, `wk()/strideFor()` (caminhada SEM escorregar: fase = distância/passada), legendas 2–3 palavras (palavras-chave em laranja: lista KEYW).
- sala.js / obra.js / rua.js: cenários e props. `salaWorld(t)` (porta controlável por `DOOR_OVR`), `obraSky/Structure/Ground/Props` (`SUNP` 0=manhã 1=entardecer, `OB_M0` início da montagem), `ruaWorld`, `ruaFX`, lâmpada piscando (`FLK0`).
- epNN_cenas.js: cenas do episódio, TUDO ancorado em `TLA` (nunca escreva segundos soltos).
- epNN_main.js: lista de planos (`SHOTS` com dissolves), cartelas, cartão final CONTINUA..., `window.TOTAL`.

## LINHA DO TEMPO POR ÂNCORAS (o que impede bugs de sincronia)
`scripts/prep_epNN.py` é a fonte única da verdade:
1. `SEG` = tabela das falas: (quem, texto, início, fim) no MP3 original (achar com `ffmpeg -af silencedetect=noise=-36dB:d=0.12`; separar pelas pausas maiores).
2. `process()` corta silêncio das pontas, encurta pausas internas > 0,22 s e calcula o envelope da boca (50 Hz).
3. `cue('P1',t)` coloca as falas em sequência (`g=.2` de respiração); âncoras nomeadas (`s2_0`, `S1`, `W1`...) definem cenas, silêncios, ações.
4. `WALKS` = caminhadas (x0,x1,t0,t1,amp,superfície) → o prep calcula cada APOIO de pé (fase .25+k/2) → `steps` → o áudio coloca um som por apoio.
5. Gera `web/data_epNN.js` (CUES + TLA), `saida/epNN/timeline.json`, `voice_cues.npz`.
No JS: `C_('P1').t0/.t1`, `W_.nome` (caminhadas), `wkX/wkPose` (posição e pose da caminhada), `seqKeys([...])` (câmera: um corte limpo no meio de cada pausa entre falas).
Mudar o texto/duração de uma fala reacomoda o resto sozinho. Para nova caminhada: adicione em WALKS E use `wkX/wkPose` na cena (mesmos números).

## COMO CRIAR UM EPISÓDIO NOVO (passo a passo)
1. `ferramentas/novo_episodio.sh 03` (copia o ep02 como modelo). Coloque as MP3 em assets/vozes/ep03 e o roteiro em assets/roteiros.
2. Edite `scripts/prep_ep03.py`: nomes dos arquivos, tabela SEG, linha do tempo, WALKS. Rode `python3 scripts/prep_ep03.py` (imprime duração e pausas — nenhuma pausa entre falas > 1,5 s).
3. Edite `web/ep03_cenas.js` (cenas/personagens/câmera) e `web/ep03_main.js` (planos, cartelas). Reaproveite cenários (sala/obra/rua); só crie cenário novo se o roteiro exigir (e então acrescente ao núcleo).
4. Teste: `node ferramentas/shot.js ep03 1 5 12 ...` e OLHE as imagens (saida/ep03/teste). Monte folha de contato com PIL. Confira: ombros, braços, sombra nos pés, olhar, itens em pé, legenda, nada cortado.
5. Rode tudo em segundo plano: `setsid nohup ferramentas/rodar_episodio.sh ep03 > /dev/null 2>&1 &` e acompanhe `saida/ep03/progresso.log` (render ~4–6 min, encode ~5 min).
6. Capa: acrescente o caso `ep03` em `web/cover.js` e rode `node ferramentas/cover_shot.js ep03`.
7. Entregue o mp4 + capa em /mnt/user-data/outputs e apresente os arquivos.

## ARMADILHAS JÁ ENCONTRADAS (não repetir)
- Nenhum comando pode passar de 300 s: render/encode SEMPRE em segundo plano com `setsid nohup ... &` e consulte o progresso. O ambiente pode pausar/reiniciar: o render retoma sozinho (pula quadros prontos).
- Não emende vídeos por blocos (gera travadas): render como sequência de JPEG e UM encode só.
- Grão pesado + bitrate baixo = blocos/glitch. Já está leve (finish) e o encode é crf 21.
- Câmera: duas chaves com o mesmo tempo davam NaN → `camAt` já protege. Use `seqKeys` para cortes.
- Gancho com texto na tela: ver `hookText` em ep01_main.js; cartelas de dia: `cartela` em ep02_main.js.
- Não coloque pausas > 1,5 s entre falas; silêncios do roteiro ficam em ≤ 1,5 s (fecho mudo final do roteiro é a única exceção, encurtado).
- Itens "colados na barriga": o item sempre vai na MÃO (holdL/holdR). Não existe mais `tuck`.
- Personagem sentado atrás de mesa: `noLegs:1,by:165` (pai) com `deferArms`; sentado de frente: pernas 90°/-90° (contato com o chão é automático).
- Caminhadas: nunca use easing na posição; sempre `lin` + `wk` (senão o pé escorrega).
- Áudio dos passos vem de `audiolib.step_bank()` (9 passos do arquivo do usuário, tom/volume variam por personagem); não volte para passos sintéticos.
- Betoneira: `obraProps` marca `MIXFLAG=1` quando ela aparece na tela; `render_seq.js` grava `mixflags.json`; o áudio liga o som baixo só nesses quadros. Rode o render ANTES do áudio.

## ESTADO ATUAL
Ep. 1 "Última Chance" e Ep. 2 "O Preço da Ajuda" prontos (arco 1 — O Recomeço). Personagens: pai, mãe, filho, Carlos (mestre de obras/capacete branco), Dona Lúcia (vizinha, só observa), operários.
Cenários prontos: sala (noite), obra (manhã/entardecer, guindaste, betoneira, escavadeira, tapume), rua (noite, poste, celular).
Continuidade: o pai mentiu à esposa; o aluguel vence na sexta; o homem que empresta dinheiro NUNCA aparece; pasta de currículos e desenho da casa são símbolos.
