# Motor 2D — visão geral

- Canvas 720×440, chão em `GY=380`, personagem em `CX=250`.
- **Cenários em camadas:** cada cenário (`SC`) é uma lista de camadas com parallax, pintura cacheada e animação opcional.
- **Personagens:** esqueleto simples (`calc`) com poses por keyframes (`M`): Parado, Correr, Combo ×3, Giro, Estocada, Espada presa, Sentar c/ amuleto.
- **Objetos (`PD`/`PR`):** posições fixas no mundo, acompanham a câmera.
- **Efeitos (`FXD`):** um efeito por vez, desenhado à frente do personagem.
