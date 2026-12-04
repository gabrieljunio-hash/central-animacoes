# Estilo da série — O Plantão da Madrugada (REGRA)

Vale para todo cenário e objeto novo. Funções comuns em `estilo.js`; referência de acabamento: `../assets/`.

## Visual
- Tudo desenhado em código (Three.js), sem imagens ou modelos externos.
- Materiais `MeshStandardMaterial` (nada de toon/contorno).
- Textura em canvas: cor base + manchas suaves + manchas irregulares + riscos + grão. A mesma textura é o `bumpMap`.
- Madeira: veios longos e rugosidade ~0,45–0,75. Metal: riscos, ferrugem pontual, `metalness` alto + `scene.environment`.
- Aleatoriedade sempre com semente (o cenário sai igual em todo episódio).
- Quinas e formas com volume (molduras, puxadores, pés); evitar bloco liso.
- Água/umidade: mancha irregular de borda suave. Nunca disco ou elipse de borda dura.

## Luz
- ACES, exposição 1,15; fundo e névoa `#05070a`.
- Luar azul frio pelas janelas, preenchimento fraco, lanterna quente, sombras ligadas.

## Escala e orientação
- 1 unidade = 1 m. Origem do objeto no chão. Reaproveitar `../assets/` antes de criar objeto novo.
- Rádio da série: `../assets/boombox.js` (já criado).

## Produção
1. Um ambiente por vez: recepção → corredor → elevador → sala dos cachorros.
2. Prévia → aprovação.
3. Aprovado: substituir a versão antiga no repositório (sem duplicatas) e só então passar ao próximo.
4. Personagens e mãos: depois dos ambientes.

## Mãos (a partir do ep5)
- Usar `../personagens/maos.js` (`criarMao`, `mostrarMao`).
- A mão **não fica sempre à mostra**: só quando necessário (pegar algo, mexer em objeto, carregar).
- A iluminação do local é fraca: ao explorar, a mão aparece **levantando a lanterna**.
- Episódios 1–4 ficam como estão.
