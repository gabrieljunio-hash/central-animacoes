# Personagens 2D

John White (governador) e o Capitão (marinheiro).

Gerados por código (`gerar_personagens.py`), sem imagem de banco:

- corpo de frente e de lado;
- 6 expressões por personagem, em busto;
- close dos olhos.

Textura aplicada por filtro SVG (relevo de grão) e padrões: acolchoado (gibão), lã (casaca), trama (mangas e calções), couro (botas), poros (pele) e barba por fazer.

## Expressões

- **John White:** neutro, surpresa, saudade, esperança, determinação, desespero.
- **Capitão:** severo, irritado, cansado, grito de ordem, alerta, resignado.

Nas cenas 3D, cada personagem é um plano (billboard) com a textura do SVG. A expressão é trocada trocando a textura.

## Como gerar

```bash
python3 gerar_personagens.py
```

Cria a pasta `svg/` com os arquivos `john_white_*` e `capitao_*`.
