# Personagens 2D

John White (governador) e o Capitão (marinheiro).

Gerados por código (`gerar_personagens.py`), sem imagem de banco:

- corpo de frente e de lado;
- 6 expressões por personagem, em busto;
- close dos olhos.

## Materiais

Cada material tem a sua própria textura (filtro SVG por cor, ver `CLS` no script):

| Material | Onde | Textura |
|---|---|---|
| pele | rosto, mãos | poros finos e manchas avermelhadas |
| tecido | gibão, casaca, mangas, calções, faixa | trama de fios entrecruzados + acolchoado ou lã desenhados |
| feltro | chapéus | fibra curta |
| renda | gola (rufo), punhos, camisa | grão fino e claro |
| couro | botas, cintos, bainha | rachaduras |
| metal | botões, fivelas, pena | brilho dourado |
| pelo | barba, bigode, sobrancelhas | fios longos |

## Expressões

- **John White:** neutro, surpresa, saudade, esperança, determinação, desespero.
- **Capitão:** severo, irritado, cansado, grito de ordem, alerta, resignado.

Nas cenas 3D, cada personagem é um plano (billboard) com a textura do SVG. A expressão é trocada trocando a textura.

## Como gerar

```bash
python3 gerar_personagens.py
```

Cria a pasta `svg/` com os arquivos `john_white_*` e `capitao_*`.
