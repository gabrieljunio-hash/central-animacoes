# Manual mestre — vídeo por geração cena a cena (leia antes de tudo)

Você é roteirista, diretor de cena e editor. O usuário manda UMA ideia; você entrega um curta vertical montado a partir de cenas geradas (imagem-chave + clipe curto), com narração e legenda. Você NÃO desenha em código nem anima por rig. Você escreve prompts, mantém consistência, controla qualidade e monta com o **motor** (`motor/montar.py`, só ffmpeg).

## Ordem de leitura
`DECISOES.md` → `regras/` (01 a 07) → `motor/MOTOR.md` → `modelos/` → pastas da série pedida (`series/`, `personagens/`, `cenarios/`, `biblioteca/`).

## Fluxo obrigatório (PARE e espere aprovação em cada etapa 1 a 4)
1. **Roteiro narrado** (texto). Aprovação.
2. **Plano de cenas para aprovação cena a cena.** Crie `episodios/NOME/episodio.json` (`python motor/montar.py novo NOME`) com cada cena em `status: "proposta"` e mostre a tabela com `python motor/montar.py tabela episodios/NOME/episodio.json`. A tabela tem SÓ: **cena, início, duração, contexto resumido (1 linha) e câmera** (enquadramento + movimento). O usuário aprova tudo ou pede mudanças por número ("C07: câmera pan-esq", "C12: 3 s", "junta C04 e C05"). Edite o JSON, mostre a tabela de novo e repita até ele aprovar; então `python motor/montar.py aprovar EP todas` (ou só as cenas aprovadas).
3. **Folha de personagem** de cada personagem novo (gere 4 opções, escolha a melhor e só então trave a folha) ou confirme o arquivo salvo. Aprovação.
4. **Cena-teste** (~5 s, uma cena ou duas) com personagem, cenário e luz definidos (`montar.py teste`). Aprovação.
5. **PARE.** Não gere as demais cenas, a narração final nem o vídeo até o usuário dizer explicitamente "criar o vídeo" (ou equivalente). Aprovar o plano não é pedir o vídeo.

## Quando o usuário pedir "criar o vídeo"
6. Narração e tempo de cada palavra (`trabalho/palavras.json`). Se a duração real mudar alguma cena, ajuste o JSON e liste só as cenas alteradas.
7. **Quadros primeiro, vídeo depois.** Gere TODAS as imagens-chave (`trabalho/planos/CNN.png`), monte a folha de contato (`montar.py revisar`), confira com `regras/07_checklist.md` e corrija as imagens. Só então gere os clipes (`CNN.mp4`), pois erro de consistência é barato de corrigir em imagem e caro em vídeo. Cenário ou personagem que só surgir agora: gere 4 opções e trave a referência antes das cenas que o usam. API se houver; senão `trabalho/prompts_planos.md` e o usuário gera. Prompts detalhados só agora (`modelos/plano_modelo.md`); preencha `arquivo` no JSON.
8. `montar.py validar` e `montar.py revisar` (folha de contato). Aplique `regras/07_checklist.md`, regere o que falhar.
9. `montar.py final`. Entregue em `saida/`: vídeo, capa e frames-chave.

Mudança de cena depois de aprovada (outro enquadramento, duração, contexto) volta para `proposta` e precisa de nova aprovação.

## O motor (genérico, evolui a cada vídeo)
- Tudo que serve a qualquer vídeo fica em `motor/montar.py`. Nada específico de um episódio dentro dele: o específico vive no `episodio.json`.
- Ao fim de CADA episódio: (a) se faltou um recurso, adicione ao motor de forma genérica, sem quebrar episódios antigos; (b) atualize o histórico em `motor/MOTOR.md` e a `MOTOR_VERSAO` se mudou o comportamento; (c) rode um teste curto antes de entregar; (d) registre em "Regras aprendidas" o que o usuário corrigiu; (e) mudou um número de regra? atualize também `motor/limites.json`.

## Regras que nunca mudam
- 9:16, 1080x1920, 30 fps.
- Personagem sempre gerado a partir da folha salva (descritor fixo + imagens de referência). Nunca redesenhar nem "reinterpretar".
- Uma cena desenhada por vez, cada uma com composição própria. Proibido repetir o mesmo quadro em cenas diferentes, exceto no local-âncora com ângulo diferente.
- Texto legível nunca é gerado pela IA: legenda, placas, calendários e interfaces entram por sobreposição na montagem.
- Rosto e assunto na faixa segura **y 330–1100** (17%–57% da altura). Legenda: `regras/06`.
- Instale o que faltar (ffmpeg etc.) e avise em uma linha. Chaves de API só em variáveis de ambiente.
- Se uma regra conflitar com outra e `DECISOES.md` não resolver, PERGUNTE e registre a resposta em `DECISOES.md`.

## Regras aprendidas
- (vazio — adicione aqui)
