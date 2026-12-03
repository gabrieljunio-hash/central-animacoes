# Projetos de vídeo (coded animation, 1080x1920, 30 fps)

## Estrutura
- videos/ – episódios finais em mp4 (O Plantão da Madrugada, ep. 1 a 6 do seu roteiro; ep7 = "Quem está ligando?", arquivo plantao_ep7_*; a numeração das pastas de código é ep1..ep7)
- capas/ – capas (ep5 e ep6 do roteiro) e imagem de referência de poses
- roteiros_e_vozes_originais/ – roteiros .txt e áudios ElevenLabs enviados por você
- codigo/plantao/ – motor (engine.js, frames.js, cenas.js, personagem.js) e uma pasta por episódio (ep1..ep7): build.py (alinha a voz), audio.py (efeitos + música + mix), cenas_*.js / helpers.js / main.js (cenas HTML+SVG), index.html, capa.js
- codigo/uma_vida_de_cada_vez/ – série nova: motor + personagem2.js (rig com braços melhorados) + ep2 (EM ANDAMENTO: cenas e voz alinhada, falta áudio, render, capa e imagem de perfil)

## Como renderizar um episódio
1. cd codigo/plantao/epN
2. python3 build.py  (alinha vozes; precisa do audio/voz.wav = mp3 convertido) e python3 audio.py (gera audio/mix.wav)
3. node ../frames.js quadros range 0 3600 1  (Playwright/Chromium; pode dividir em dois processos)
4. ffmpeg -framerate 30 -i quadros/f%05d.png -i audio/mix.wav -c:v libx264 -preset veryfast -crf 27 -pix_fmt yuv420p -c:a aac -b:a 160k -shortest saida.mp4
Obs.: arquivos .wav e quadros foram omitidos por tamanho (são regenerados pelos scripts). Os caminhos dos mp3 dentro dos scripts apontam para a pasta de anexos original; ajuste se necessário.
Ep. 7 (roteiro ep. 6): cut.py remove pausas (lista DEL) após audio.py.

## Novo motor (série 3D POV, ep. 1 em diante) — motor/motor-ep1.html
- Abrir no navegador: ▶ toca; barra de tempo (arrastar para ir a qualquer segundo) e pausa.
- Exportar vídeo: botão "Exportar vídeo" grava a tela em tempo real (1080x1920, voz + efeitos); não trocar de aba durante a gravação. Ao terminar: Salvar vídeo, Compartilhar (celular) ou segurar o dedo no vídeo de prévia.
- Converter depois (ffmpeg, corrige fps variável e garante mp4 1080x1920): ffmpeg -i plantao-da-madrugada-ep1.webm -r 30 -vf scale=1080:1920 -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k ep1.mp4
- Para o próximo ep.: trocar o áudio (A.V1), as falas/tempos (LN) e as cenas (EP) dentro do mesmo arquivo.


## Ep. 2 — motor/motor-ep2.html (mesmo motor do ep. 1, só trocados áudio A.V1, LN e EP)
- Cenários novos: recep2 (recepção às escuras: pichações, gavetas, lanterna, mural, cadeira de rodas) e corr2 (corredor com portas abertas). Ficam antes de "luzes, mãos".
- Lanterna da mão só aparece acesa após evento 'lant'; começa apagada (celular morto).
- Para o ep. 3: copiar motor-ep2.html, trocar A.V1 (base64 do mp3), LN (falas/tempos) e EP (cenas). Build do ep. 2: motor/build_ep2.py + cenas_ep2.js.

## Ep. 4 — motor/motor-ep4.html (base: motor-ep3.html; só trocados A.V1, LN, EP + sets novos)
- Build: python3 motor/build_ep4.py (PKG=pasta do pacote). Lê episodios/ep04/audio/vozep43d.mp3, episodios/ep04/falas_ep04.txt, motor/alinhamento_ep4.json (pausas da voz agrupadas por fala) e motor/cenas_ep4.js.
- Sets novos: recep4 (recepção do ep2 + rádio na mesa + cadeira), corr4 (corr3), sala4 (sala3 fechada + mesa do canto + vasilhas). Props nas mãos (sacola, garrafões, rádio, papel dobrado, bilhete aberto): setCarry(bits 1 sacola, 2 garrafões, 4 rádio na sacola, 8 rádio na mão, 16 papel dobrado, 32 bilhete).
- Voz da mãe: MOM (tempos globais) em cenas_ep4.js; vozPlay() manda esses trechos por filtro de rádio e silencia a voz de Davi neles. Legenda vermelha (LN[i].m=1). Chiado do rádio: sfx 'chi'.
- Capa: motor/capa_ep4.py (PIL) -> capas/capa_plantao_ep4.png. Teste sem navegador: node motor/smoke_ep4.js (precisa de /home/claude/ep4_main.js = script inline do motor).
- Não foi possível renderizar o ep4 no ambiente de montagem (sem three.js offline): conferir câmeras/mãos ao tocar e ajustar em build_ep4.py (listas A/B/C/D4 e mEA/mDA...).

## Render quadro a quadro + áudio (instalado no Ep. 4) — vale para TODO episódio novo (ep5 em diante)
- O que faz: botão verde "🎞 Render quadro a quadro + áudio" na página do episódio. Simula a 60 Hz, grava 30 fps em 1080x1920 (WebCodecs), monta o áudio offline (voz, chiado, chuva, passos, tudo no mesmo tempo do vídeo) e salva um MP4 já com áudio. Botão extra: áudio só (WAV dentro de .zip). O "Exportar (tempo real)" continua existindo como plano B.
- Requisitos do aparelho: Chrome/Edge (desktop ou Android) ou Safari recente. Precisa de internet só p/ carregar o mp4-muxer (jsdelivr, versão fixa 5.2.2). Não sair da aba durante o render (~2 a 5 min).
- Instalador: motor/instalar_render.py (v2: ajustado ao motor do ep4; o original enviado não passava nas conferências do ep3/ep4). Uso: python3 motor/instalar_render.py motor-epN_base.html motor-epN.html. O build_ep4.py já chama o instalador no fim.
- PIPELINE DO EP5: 1) copie build_ep4.py -> build_ep5.py e cenas_ep4.js -> cenas_ep5.js; 2) rode com BASE=motor-ep4_base.html EPN=5 CENAS=cenas_ep5.js (a base já tem chiado, voz da mãe filtrada, props das mãos e sets do ep4; o build detecta e NÃO repete esses patches); 3) troque no build_ep5.py: MP3/falas/alinhamento, MOMI/MOM (se houver voz filtrada), ST/D (durações das cenas), listas de câmera/mãos/eventos e a tabela dos sets novos (M_/q9); 4) o build grava motor-ep5_base.html (SEM render, base do ep6) e motor-ep5.html (COM render). Nunca use o arquivo com render como base: o instalador reescreve o áudio.
- Efeitos novos com atraso: usar setTimeout dentro do bloco SFX (o instalador troca TODOS por later()). Nós de áudio globais novos (como chiado/vento): declarar com let no topo e acrescentar a AG/WG/CG/CF-style na lista do setupAudio e do 'live' do instalador.
- Testes sem three.js: motor/teste_render.py roda o render inteiro no Chromium com THREE e WebCodecs simulados (confere áudio, duração e erros): python3 motor/teste_render.py /caminho/motor-epN.html (usa motor/three_mock.js). motor/teste_voz.py mede o filtro de rádio. Não substituem assistir ao episódio.
- Na página publicada (claude.ai) o download usa a capacidade "downloads" (só salva mp4/zip, por isso o WAV vai em zip).
- Obs.: render.py (enviado junto) é de outro projeto (usa lib.py/projeto.py com PIL+ffmpeg) e não roda com este motor; não foi incluído.
