# Pasta de Vídeo — geração cena a cena (1 página)

**Método:** cada plano (~2 s) é gerado como imagem-chave + clipe curto por uma ferramenta de geração (imagem e vídeo por IA). O Claude escreve o roteiro, cria os prompts de cada plano, mantém os personagens consistentes e monta tudo (cortes, legenda, áudio) com ffmpeg. Nada é desenhado em código.

**Você precisa de:** Claude Code (ou o chat do Claude, usando o `PROMPT_UNICO.md`), ffmpeg, e acesso a uma ferramenta de geração (anote qual em `modelos/config_ferramentas.md`).

## Passo a passo
1. Descompacte, abra o terminal na pasta e digite `claude`.
2. Preencha o `PROMPT.txt`: **5 campos obrigatórios** (ideia, modo, duração, voz, série). O resto é opcional. Cole no Claude.
3. **Aprove em etapas** (o Claude para e espera):
   1. Roteiro narrado
   2. **Plano de cenas:** tabela com cena, início, duração, contexto resumido e câmera. Responda por número ("C07: câmera pan-esq", "C12: 3 s") até aprovar tudo.
   3. Folha de personagem
   4. Cena-teste de ~5 s
4. Escreva **"criar o vídeo"**. Só então ele gera a narração, as cenas e monta.
5. Sem API de geração? Ele grava `trabalho/prompts_planos.md`. Você gera, salva em `trabalho/planos/` (`C01.png`, `C01.mp4`...) e avisa.
6. Resultado em `saida/` (vídeo, capa e frames-chave).

## Quando algo estiver errado
Mande a lista (ex.: "plano 7: mão com 6 dedos", "plano 12: rosto fora da faixa segura"). O Claude corrige e anota cada correção no fim de `CLAUDE.md`, em "Regras aprendidas".

## Estrutura
- `CLAUDE.md` — manual mestre (o Claude lê primeiro)
- `motor/` — motor de montagem genérico (`montar.py`, `MOTOR.md`, `episodio_modelo.json`); cresce a cada vídeo
- `episodios/` — um `episodio.json` por vídeo (plano de cenas e configuração)
- `regras/` — regras detalhadas por assunto
- `modelos/` — modelos de folha de personagem, plano, paleta e config
- `personagens/`, `series/`, `cenarios/`, `biblioteca/` — o que fica salvo e vale para todos os episódios
- `DECISOES.md` — conflitos entre regras e o que foi escolhido
