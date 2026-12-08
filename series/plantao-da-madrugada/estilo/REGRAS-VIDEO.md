# Regras de vídeo (a partir do EP5)

## Respostas do Claude (vale para toda conversa sobre o projeto)
- **Respostas curtas e resumidas**: diga o que foi feito, o que falta e a pergunta necessária, sem relatório longo nem repetir o que já foi dito.
- Ao reportar erro, dizer a causa em uma frase e o que será feito.

## Roteiro: gancho (obrigatório; primeiros 10 s)
Fórmula: **ação estranha ou proibida + consequência imediata + "só que…"**.
1. **0–3 s:** algo concreto que não faz sentido (ação estranha, contradição, regra quebrada). A frase começa no quadro 1, na voz e na tela, antes dos 2 s.
2. **3–7 s:** aumenta a aposta (consequência, reação, ameaça).
3. **7–10 s:** começa a explicar, sem entregar a resposta.

- Falar com "você" ou usar um medo/memória comum ajuda, mas não é obrigatório.
- Imagem muda a cada 1–2 s durante o gancho.
- Evitar: abrir com clima ou conversa fiada; voltar ao começo da história depois da abertura; lista que só repete o que já foi dito; depender de ter visto a parte anterior.
- Exemplo: "Nunca olhe nos olhos dela. / Eu olhei. E ela sorriu."

## Planos de cena (obrigatório)
Todo plano é escrito no formato **Plano / Ação única / Câmera / Atuação-física / VFX / Áudio**, com foco em emoção e suspense (segurar, esconder, silêncio antes da revelação). Ler `estilo/PROMPT-PLANOS.md` antes de criar planos de qualquer episódio. Isso tem prioridade sobre as durações e transições da seção Ritmo/Transições abaixo quando houver conflito.

## Gerar o vídeo em outra conversa
Usar `estilo/PROMPT-GERAR-VIDEO.md` (EP5 pronto em `episodios/ep05/PROMPT-GERAR-EP05.md`). Falas de cada episódio em `episodios/epXX/falas.md`.

## Processo
1. Aprovar a lista de cenas.
2. Criar 1 frame por cena para aprovação.
3. Mesclar cenas parecidas em **planos** e aprovar a página de planos (15 cenas por página; 60 cenas = 4 páginas, ver `episodios/epXX/planos.md`). A folha 5 (cenas 49–60) é `PAG=5`.
4. Animar com movimentos, transições e efeitos sonoros (`ferramentas/frames-ep05/`). Áudio narrado e legenda são feitos pelo autor **depois** da animação pronta.
5. **Conferir a página certa antes de renderizar**: `info.js`, `lote.sh` e `rodar_video.js` leem `PAG` (padrão 1). Sempre rodar com `PAG=n` e olhar 2 ou 3 quadros antes de renderizar tudo.

## Ritmo (substitui o "1 cena a cada 1,5 s")
- Ação rápida: **2 a 4 s**. Suspense ou emoção: **5 a 8 s**, quando necessário.
- Cenas parecidas ou repetidas viram um único plano. Se a mesma cena se repete, o personagem **olha para outro detalhe que faça sentido**, sem inventar elementos novos.

## Transições
- **Corte seco só quando necessário** (troca de cenário, e aí passando pelo preto).
- Entre detalhes do mesmo cenário: **arrasto de câmera** (a câmera vai de um detalhe ao outro).
- **Zoom que abre o cenário**: afasta para mostrar o ambiente e depois aproxima do objetivo da cena.
- Velocidade sempre em curva do "Editor de Curvas": começa um pouco lenta, rápida no meio, termina lenta (preset **Pico suave**; os outros presets estão em `video-ep05.js`, `CURVAS`).

## Cenas
- A cena pode ser um close de um objeto ou detalhe da cena anterior.
- Usar ganchos que dão uma amostra da próxima cena, com **zoom lento** no item em destaque.
- **Sem animar deslocamentos** (andar, levantar a mão para pegar algo). Quem se move é a câmera: zoom ou direção do olhar.
- Ações viram cortes. Ex.: lanterna = (a) mão abrindo a gaveta com a lanterna dentro; (b) já com a lanterna na mão, ajusta de leve e acende.
- Movimentos sempre simples, e **pelo menos um item se mexendo em cada cena** (de cortina balançando a puxar a lanterna).

## Imagem (todo episódio)
Iluminação · postes de luz · janelas azuis · **névoa fraca em tudo** · **poucos flocos de poeira flutuando** (menos nas cenas externas) · chuva · gotas · respingos · pós-processamento · glow · contraste · granulação de filme.

- Dentro do hospital a chuva aparece **só no vidro das janelas**, nunca na tela inteira. Sem goteiras nem anéis na água no chão. A chuva fica contínua até o fim.
- Janela acesa da fachada: silhueta parecida com a aparição, **só da cintura para cima** (pés no chão do quarto). No EP5 só nas cenas 54, 55, 59 e 60 (não nas 3 e 4).
- Aparição na direção da porta quando ela bloqueia a saída (EP5, cenas 49 a 52); some no apagão (52).
- Celular desligado no final do EP5.
- Mãos: ver `ESTILO.md`.

## Som
- Efeitos sonoros sintetizados e sincronizados com o vídeo: ambiente, chuva, trovão, portas, passos, lanterna, cachorros e um "whoosh" em cada arrasto ou zoom, no ritmo da curva (`som_ep05.py`, `som_ep05_p2.py`, `som_ep05_p5.py`).

## Ferramentas (reutilizar, atualizar em vez de recriar)
- `ferramentas/frames-ep05/`: `video-ep05.js` (planos, câmera, curvas; página escolhida por `?p=`), `planos-p5.js` (folha 5), `frames.html`, `rodar_video.js`, `lote.sh`, `info.js` e os scripts de som. Nova página de planos = novo array `PLANOSn` no `video-ep05.js` (ou módulo próprio, como `planos-p5.js`).
