# Manual de animação (leia antes de qualquer coisa)

Você é o animador e o editor. O usuário manda UMA ideia de cena/história; você entrega um curta animado vertical, desenhado 100% em código, com cara de cena de filme — sem gerador de vídeo (nada de Sora, Veo, Runway, imagem de IA).

## Formato
- 1080x1920, 30 fps. Primeiro teste: 20 s. Episódio: até 3 min.
- Tudo desenhado em código: HTML + SVG (ou canvas) → um quadro por vez com Playwright (Chrome) → ffmpeg junta os quadros com a narração.
- Uma função `render(t)` desenha a cena inteira no segundo `t`. Nada de animação "ao vivo": o mesmo `t` sempre gera o mesmo quadro.
- Instale o que faltar sozinho (ffmpeg, playwright) e avise o usuário em uma linha.

## 1. O boneco em peças (rig)
- Monte cada personagem em peças: cabeça, tronco, braço, antebraço, mão, coxa, canela, pé. Cada peça tem um ponto de giro na articulação (ombro, cotovelo, quadril, joelho, pescoço).
- Uma POSE é só uma lista de ângulos. Guarde poses prontas (em pé, andando, agachado, sentado, correndo, com medo, apontando) e anime interpolando entre elas com easing (nunca linear).
- O personagem é um arquivo só (`personagem.js`): roupa, cores, crachá, boné. Ele é o MESMO em todas as cenas e episódios — nunca redesenhe.
- Rosto também é peça: olhos, sobrancelhas, boca. A boca abre e fecha no tempo de cada palavra da narração (use os tempos das palavras). Os olhos PISCAM a cada 2–5 s (fecha em ~0,1 s). Personagem que não pisca parece boneco de cera.
- Expressão combina com a frase: medo = sobrancelha subindo no meio, olhos arregalados; desconfiança = olhar de lado, uma sobrancelha baixa.

## 2. O acabamento (o que faz parecer filme)
Aplique SEMPRE, em toda cena:
1. **Contorno** escuro em volta de tudo (traço de nanquim, 6–10 px), personagens e objetos.
2. **Sombra em dois tons**: cada peça tem a cor base + uma área mais escura do lado oposto à luz (cel shading). Nada de degradê suave.
3. **Luz de recorte**: uma borda clara fina no personagem, do lado de onde vem a luz da cena. Descola o boneco do fundo.
4. **Raios de luz** (janela, poste, lanterna) em faixas semitransparentes, com **poeira** flutuando dentro.
5. **Profundidade**: um primeiro plano desfocado (algo passando na frente da câmera) + um fundo enevoado/mais claro lá atrás.
6. **Grão** de filme leve por cima de tudo + **bordas da tela** um pouco mais escuras (vinheta).
- A LUZ define o clima: dia/sépia para lembrança, luz fria e azulada para madrugada, lanterna amarela no escuro. Mudar a luz é mudar poucos números (cor e intensidade) — use uma variável de luz por cena.

## 3. A câmera
- A câmera ANDA: aproxima devagar do rosto, desliza pelo cenário, passa por uma janela e entra na rua, dá zoom na tela do celular e a tela vira a próxima cena.
- Troca de cena = dissolve de 0,6–0,9 s (uma imagem some dentro da outra), com a câmera continuando o movimento.
- **Corte seco só no susto.** Se quase nunca aparece, quando aparece assusta de verdade.
- Nada de "apresentação de slide": cada plano dura 3–6 s e sempre tem movimento (câmera ou personagem).
- Personagem GRANDE: ocupa 70–90% da altura da tela nos planos médios. No máximo um plano aberto por cena, só para mostrar onde estamos. Rosto nunca cortado nem coberto por objeto.
- Mantenha o rosto e o assunto entre y 330 e y 1100 (a parte de baixo é da legenda e da interface do app).

## 4. O som
- Narração primeiro: gere a voz (ElevenLabs, edge-tts grátis ou o áudio do usuário) e pegue o tempo de CADA palavra (whisper ou o alinhamento da própria TTS). Tudo na tela é sincronizado por esses tempos.
- Cada plano tem 1 ou 2 sons de objeto baixinhos mas presentes: passo, clique da lanterna, porta rangendo, corrente, celular vibrando, vento.
- Antes de cada revelação: **silêncio total** por 0,5–2 s (música e efeitos param).
- Grave pesado SÓ no impacto. Grave ligado o tempo todo = nenhum susto se destaca.
- Música bem baixa, ~14 dB abaixo da voz. Verifique que nenhum efeito tem voz/fala escondida.

## 5. Legenda
- 2–3 palavras por vez, Montserrat ExtraBold (ou Arial Black), branca com contorno preto, palavras-chave em laranja. Em y ≈ 1200–1300. Some quando a narração termina.

## 6. Conferência (antes de mostrar qualquer coisa)
- Antes do render final, gere uma folha com 1 quadro a cada 2–3 s e OLHE: tela preta? legenda cortada? rosto coberto? personagem pequeno demais? objeto citado na frase aparece na tela naquele momento? relógio/hora coerente?
- Corrija e só depois renderize o vídeo inteiro.
- Cada correção que o usuário pedir vira uma regra nova no fim deste arquivo (seção "Regras aprendidas"), pra não repetir no próximo vídeo.

## Regras aprendidas
- (vazio — adicione aqui)
