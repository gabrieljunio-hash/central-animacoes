# 03 — Câmera e transições

## Câmera (descreva em cada prompt de clipe e reforce na montagem)
- Padrão: **push-in lento** (~55% dos planos). Depois pull-out (~20%) para abrir cenário. Quase fixa só em ~20%.
- Combine push/pull com pan (~35%) e tilt (~30%) no mesmo plano; no JSON: `"camera": "push-in+pan-dir"`. Combinações inválidas: dois zooms, dois pans, dois tilts, ou `fixa` com outro movimento.
- Ferramentas de vídeo seguem melhor um movimento só. Se o clipe gerado errar a câmera, gere com `fixa` ou um movimento e combine o resto na montagem (`camera_montagem: true`).
- Ângulo baixo em figura de poder; plongée ou vista aérea para mostrar mecanismo; POV para ação.
- Whip e tremida: só em impacto; limites em `regras/05`.
- Personagem no centro ou terço inferior, rosto acima da legenda, topo livre para cenário ou luz.
- **Rosto sempre inteiro (testa ao queixo) e descoberto, em qualquer enquadramento, inclusive no gancho.** Olho ou boca isolados não são usados. `detalhe` = objeto ou mão.
- Faixa segura do rosto e legenda: ver `CLAUDE.md` e `regras/06`.
- **Tamanho do personagem (% da altura do quadro):** plano aberto ~20%, médio ~45%, close 70–75%. Mantenha esses valores em toda a lista de cenas. Com 2–3 personagens, o principal segue a regra e os demais ficam menores. Rosto sempre na faixa segura.
- **Eixo de ação:** mantenha a direção da tela (quem anda para a direita segue para a direita) e a posição relativa entre personagens, salvo corte de impacto.

## Transições (sempre por movimento)
- Zoom atravessando objeto (porta → corredor, caixa de correio → escritório).
- Match move: a câmera segue algo (líquido, objeto girando) e revela o próximo cenário.
- Folha de calendário caindo vira a página.
- Scan line azul varrendo a tela para revelar algo.
- Transição por movimento é feita na GERAÇÃO, não no motor: termine um clipe e comece o próximo com o mesmo elemento (objeto que ocupa o quadro, porta). Se a ferramenta aceitar quadro inicial e final, use `ultimo_quadro` (ver `modelos/plano_modelo.md`).
- O motor só faz as trocas por fusão (`suave`, `dissolve`, `flash`, `whip`, `scan`, `preto`, `corte`).

## Duração das trocas
- ~75% das trocas: suaves, **0,1–0,3 s** (dissolve curto ou movimento).
- **Dissolve de 0,6 s** só em mudança de cenário ou ato.
- **Corte seco** só para impacto (e para o susto no modo Suspense).
- **`preto`** (fade por preto) só em mudança de ato.
