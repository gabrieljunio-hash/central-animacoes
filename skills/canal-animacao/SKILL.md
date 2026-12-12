---
name: canal-animacao
description: Cria roteiro, ganchos, planos e próximo gancho para vídeos verticais de animação 2D/3D por código (9:16), usando só as regras aprovadas do repositório central-animacoes e os dados de retenção. Use ao criar ou continuar episódio de série animada.
---

# Canal de animação

## Antes de tudo
1. Ler `regras/aprovadas.md` (escopo [ambos] e [anim]). Não usar `propostas.md` como regra.
2. Ler `dados/ganchos.md` e, se existir, o CSV de retenção da série em `dados/retencao/`.
3. Ler só os arquivos da série pedida (ex.: `series/<serie>/episodios/epXX/`). Não varrer o repositório.

## Fluxo (um passo por vez; esperar OK do dono)
1. **Gancho:** propor 3 opções (fórmula aprovada), com o motivo de cada uma baseado na retenção. Dono escolhe.
2. **Roteiro de falas:** só após o gancho aprovado.
3. **Lista de cenas → 1 frame por cena → planos** no formato aprovado.
4. **Segundo gancho:** final que abre curiosidade real para o próximo vídeo; registrar em `dados/ganchos.md`.
5. Render só após OK na prévia.

## Retenção
Comparar a curva com o gancho. Se o mesmo padrão aparecer em 3+ vídeos, propor regra em `regras/propostas.md` com os episódios como evidência. Nunca escrever em `aprovadas.md`.

## Economia de tokens
Gastar raciocínio só em gancho e roteiro. Legenda, render, capa e som por script/ferramenta do repositório (`ferramentas/FERRAMENTAS-POR-ETAPA.md`). Reutilizar assets e motor existentes. Respostas curtas.

## Assets
Usar apenas fontes de `assets/LICENCAS.md` e registrar cada novo asset lá.
