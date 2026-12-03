# Auditoria de duplicatas e funções sobrepostas

## Resultado

A extração inicial foi concluída sem erro. Foram encontrados cinco pacotes ZIP. Os arquivos foram separados por projeto; nenhum repositório original foi alterado.

## Duplicatas exatas

- Seis arquivos repetidos foram identificados por SHA-256 e não foram copiados novamente.
- A maioria eram arquivos vazios `.gitkeep`, usados apenas para manter pastas vazias.
- Arquivos auxiliares de Python (`.pyc` e `__pycache__`) também são descartados na extração organizada.

## Funções parecidas, mas não equivalentes

| Arquivos/projetos | O que fazem | Decisão |
|---|---|---|
| `pasta-video-geracao/` e `motor-uma-vida-de-cada-vez/` | Ambos ajudam a produzir vídeos, mas o primeiro usa imagens/clipes gerados por IA e montagem com FFmpeg; o segundo desenha/compõe animações 2D por código e rig. | Manter separados. Não são substitutos. |
| `series/motor-aventura/` e os motores de Plantão / Uma Vida | Todos são motores visuais, mas Aventura é um jogo/animação 2D em Canvas; Plantão usa animação cinematográfica codificada e Uma Vida usa rig 2D e cenários próprios. | Manter separados por finalidade e série. |
| `PROMPT_UNICO.md` e `CLAUDE.md` da pasta de geração | O prompt único incorpora instruções do manual mestre e decisões para uso em uma conversa sem Claude Code. | Sobreposição intencional. `CLAUDE.md` deve ser a fonte principal; `PROMPT_UNICO.md` é uma cópia portátil que precisa ser sincronizada quando as regras mudarem. |
| `docs/CLAUDE_kit_original.md` e `CLAUDE.md` do motor Uma Vida | São manuais da mesma ferramenta, mas o arquivo em `docs/` é a versão original do kit. | Manter como histórico; usar o `CLAUDE.md` da raiz como versão ativa. |
| `motor-ep1.html`, `motor-ep2.html`, `motor-ep3.html`, `motor-ep4.html` e `motor-ep4_base.html` do Plantão | São versões/saídas por episódio da mesma família de motor, com cenas, áudio e recursos diferentes. | Não apagar. Tratar como versões de produção; a base do ep. 4 é referência de construção do próximo episódio. |
| `Editor de Curvas` e os motores de vídeo | O editor ajusta curvas/easing; os motores controlam montagem, cenas e animação. | Manter como ferramenta complementar, não duplicata. |

## Organização aplicada

- `ferramentas/geracao-de-video/`: motor genérico por clipes gerados, regras, modelos e prompts.
- `motores/uma-vida-de-cada-vez/`: código, cenas, roteiros, vozes e ferramentas da série.
- `series/motor-aventura/`: motor 2D Canvas e documentação.
- `series/plantao-da-madrugada/episodios/ep02/fontes/`: fontes específicas do episódio 2.
- `series/plantao-da-madrugada/pacote-pronto/`: pacote de produção do Plantão, incluindo motores e episódios.

## Regra para futuras atualizações

Não apagar arquivos só porque têm nomes ou funções parecidas. Primeiro identificar se são cópias idênticas, versões antigas, módulos complementares ou motores realmente substituíveis. Quando houver sobreposição, registrar qual arquivo é a fonte principal e manter o histórico necessário.
