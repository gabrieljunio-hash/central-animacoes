# Modelo de plano e da tabela de roteiro

## Tabela de aprovação (etapa 2) — gerada por `montar.py tabela`
Só estas colunas, uma linha por cena:
| Cena | Início | Dur. | Contexto | Câmera |
|---|---|---|---|---|
| C01 | 0.0s | 2.0s | Close do rosto inteiro, olhar fixo, gancho com a pergunta | close · push-in |

O usuário responde por número: "C07: câmera pan-esq", "C12: 3 s", "junta C04 e C05". Prompts detalhados só depois do "criar o vídeo".
Exemplo de pedido: "C07: close do velho olhando para baixo, luz vinda da garrafa, 2 s".

## Prompt de imagem-chave (trabalho/prompts_planos.md)
```
PLANO P__ | duração alvo __ s | ferramenta: ___
REFERÊNCIAS: personagens/NOME/frente.png (+ outras), cenarios/NOME.png
[DESCRITOR FIXO do personagem]
AÇÃO / POSE: ...
ENQUADRAMENTO: (close/médio/aberto, ângulo, lente)
CENÁRIO: fundo / meio / frente (desfocado)
LUZ: cor dominante, direção, luz de recorte, volumétrica?
ATMOSFERA: partículas, névoa, grão
COMPOSIÇÃO: personagem com ~20% (aberto) / ~45% (médio) / 70–75% (close) da altura; rosto entre 17% e 57% da altura; a legenda (y≈1300) pode cobrir corpo ou roupa, nunca o rosto
NEGATIVO: texto, letras, logotipo, marca d'água, mão deformada, dedos extras, rosto cortado
FORMATO: 9:16
```

## Prompt de clipe (imagem → vídeo)
```
CLIPE P__ | usar P__.png como primeiro quadro | duração __ s (gerar +1 s de folga)
MOVIMENTO DA CÂMERA: push-in lento / pan / tilt / whip ... (combinável, ex.: push-in + pan-dir; se a ferramenta errar, simplifique e combine na montagem)
MOVIMENTO DO PERSONAGEM: (UMA ação principal, com antecipação e peso)
MOVIMENTO DO AMBIENTE: partículas, luz mudando, objeto-chave com brilho
ÚLTIMO QUADRO (opcional, se a ferramenta aceitar): trabalho/planos/PNN_fim.png, para a transição por movimento
NÃO MUDAR: rosto, roupa, cenário, enquadramento
```

## Registro por plano (trabalho/registro.md)
`P07 | imagem ok | clipe ok | tentativas 2 | observação: mão corrigida na 2ª`
