# Decisões sobre conflitos entre regras

## Escolhidas pelo usuário
| Conflito | Escolha |
|---|---|
| Estilo do personagem: plano e simples (viral) × cel shading com contorno (manual antigo) × design próprio rico | **Design próprio mais rico, com textura.** Proporções, roupa e textura próprias; várias poses e ângulos. Saem: corpo-tubo liso, contorno grosso obrigatório, cel shading obrigatório. |
| Ritmo: planos de 1,5–2,5 s × planos de 3–6 s | **1,5–2,5 s por cena** (~30–45 cenas em 60–90 s). Pausa longa de 5–7 s só em explicação ou clímax. |
| Gênero e voz: curiosidade × suspense em 2ª pessoa | **Os dois, escolhido por episódio** no campo "Modo" do PROMPT. Cada modo tem estrutura própria (`regras/02_roteiro.md`). |

## Adotadas por padrão (o usuário pode trocar)
| Conflito | Padrão |
|---|---|
| Dissolve de 0,6–0,9 s × troca suave de 0,1–0,3 s | Com planos de ~2 s, dissolve longo não cabe. **Troca de 0,1–0,3 s** na maioria; **dissolve de 0,6 s só na mudança de cenário ou ato.** |
| Silêncio de 0,5–2 s antes de revelação × narração contínua | **Narração contínua**; silêncio de no máximo 1 s, só antes da virada principal (e no modo Suspense antes de cada susto). |
| Legenda: laranja nas palavras-chave × palavra-chave que cresce | **Ambos:** branca com contorno preto; palavra-chave em laranja e maior. |
| Duração: 20 s / até 3 min × 40–65 s | **Escolhido pelo usuário: episódio de 60–90 s (~40 cenas).** Teste de 20 s. Acima de 90 s só se o usuário pedir. |
| Efeitos sempre ligados × efeitos com economia | **Partículas de ambiente sempre; grão e vinheta leves sempre.** Flash (2–6), tremida (0–5) e whip (3–6) só nos picos. |
| Personagem 70–90% da altura × 1–3 personagens por plano × alternar aberto/médio/close | **Escolhido pelo usuário: referência de mercado** (aberto ~20%, médio ~45%, close 70–75% da altura do quadro), regra em `regras/03`. Alterne aberto → médio → close → detalhe. |
| "Animar em 1" (30 quadros únicos) × clipes gerados | **Descartado.** O movimento vem do clipe gerado e da câmera na montagem. |
| Rig, `render(t)`, Playwright, `personagem.js` | **Descartados** (método agora é geração). Equivalente: folha de personagem + descritor fixo. |

## Fluxo de aprovação (pedido do usuário)
- Cada cena é aprovada com **contexto resumido, duração e câmera**, em tabela compacta, antes de qualquer geração.
- O vídeo só é criado quando o usuário escrever "criar o vídeo". Aprovar o plano não dispara a produção.
- Substitui a tabela longa de 10 colunas e a etapa "plano-teste → episódio completo automático" da versão anterior. A cena-teste continua, antes do gatilho.
- Motor genérico único em `motor/`, atualizado a cada vídeo (histórico em `motor/MOTOR.md`).

## Auditoria de regras repetidas (feita)
- Whip e tremida tinham números diferentes em `regras/03` e `regras/05` → agora só em 05.
- Faixa segura aparecia em 3 arquivos, legenda em 2, números do checklist em 07 → cada regra tem um lugar (`CLAUDE.md`, `regras/06`, `regras/01/03/05`); o resto aponta para ele.
- Contagem de cenas (~40) contradizia o episódio de 40–65 s → o usuário escolheu manter 60–90 s e ~40 cenas.
- Números do `validar` ficavam só no código → agora em `motor/limites.json`.

## Clipes
- **Um clipe por cena** (escolhido pelo usuário): mais controle, mais créditos. Blocos multi-cena de até 15 s ficam descartados por ora.

## Auditoria 2 (após as escolhas de 60–90 s, tamanho por enquadramento e um clipe por cena)
- "Cena" tinha dois sentidos (unidade de ~2 s × trecho narrativo) → definidos: cena = ~2 s; sequência = trecho no mesmo local.
- "Teste de 20 s" × "cena-teste de ~5 s" → renomeado para episódio-teste.
- "4 opções por personagem" estava depois do gatilho "criar o vídeo" → movido para a etapa 3.
- Tempos do roteiro (10–35 s etc.) eram de vídeos de 40–65 s → agora em % do vídeo.
- Close de 70–75% × "espaço livre para a legenda" → legenda pode cobrir corpo, nunca o rosto.

## Decisões da auditoria 2 (escolhidas pelo usuário)
- **Câmera:** movimento combinado permitido (ex.: push-in + pan; até 1 zoom + 1 pan + 1 tilt). A regra "um movimento por cena" foi descartada; "uma ação principal por cena" continua. Motor 1.1 suporta.
- **Rosto:** sempre inteiro (testa ao queixo) e descoberto, inclusive no gancho. Close extremo e `detalhe` só de objeto ou mão; olho e boca isolados não são usados.
