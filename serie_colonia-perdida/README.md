# Série Colônia Perdida

Série de desenhos animados verticais (1080x1920, ~62 s) sobre mistérios históricos.
Episódio 1: **A Colônia Perdida de Roanoke (1590)**.

Estilo: personagens em **2D** (SVG, com textura e expressões) dentro de **cenários 3D** (Three.js).
Sem imagem de banco e sem IA de imagem: tudo é desenhado por código.

## Estrutura desta pasta

| Pasta | O que tem |
|---|---|
| `roteiro/` | roteiro final, 3 títulos, fontes conferidas e plano de cortes para 62 s |
| `personagens/` | gerador em Python dos personagens 2D (corpo, lado, expressões, olhos) |
| `cenarios/` | descrição das 5 cenas 3D e parâmetros de câmera |
| `design/` | folha de design (paleta, elenco, expressões, cenários) |
| `referencias/` | notas sobre as imagens de referência de estilo |
| `audio/` | notas sobre a narração (arquivos de áudio ficam fora do git) |

## Pipeline (7 partes)

1. **Papel**: o Claude age como diretor de animação.
2. **Perguntas**: história, duração, legenda ou narração, nicho.
3. **Roteiro**: fechado e aprovado antes de qualquer desenho.
4. **Visual**: folha de design com elenco e paleta fixa.
5. **Cenas**: lista numerada com enquadramento e câmera.
6. **Vídeo**: página animada com palco 1080x1920, legendas amarelas e som por código.
7. **Gravação**: o gravador de tela transforma a página em vídeo.

## Estado do episódio 1

- [x] Roteiro e títulos
- [x] Paleta e folha de design
- [x] Personagens 2D com textura e 12 expressões
- [x] 5 cenários 3D (praia, vilarejo e poste, tempestade, barco partindo, final)
- [x] Plano de 41 cortes para 62 s
- [ ] Personagens com textura dentro das cenas 3D
- [ ] Áudio final de 62 s e sincronização
- [ ] Página final animada e gravação

## Paleta

| Cor | Hex |
|---|---|
| Tinta | `#0E1A1A` |
| Verde-noite | `#123C3A` |
| Mar | `#2A8C84` |
| Menta | `#A9D4BE` |
| Terra | `#8A4B2D` |
| Pele | `#F0A56B` |
| Âmbar (destaque) | `#F4A83D` |
| Legenda (destaque) | `#F4C543` |
