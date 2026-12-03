# 04 — Personagens e consistência

## Design
- Cada personagem tem **design próprio**: proporções, silhueta, roupa, textura e acessório marcante. Nada de boneco reaproveitado com outra roupa.
- Figurino indica o papel (chef, terno e gravata, colete e bengala, pescador...).
- Rosto expressivo: expressão sempre marcada; olhar que muda; sobrancelhas legíveis.
- Mãos com dedos articulados e anatomia natural. Gere com a mão visível e confira; se falhar, regere ou reenquadre.
- 1–3 personagens por plano.

## Folha de personagem (obrigatória, antes de qualquer plano)
Use `modelos/folha_personagem_modelo.md`. Gere e salve em `personagens/NOME/`:
- Vistas: **frente, três quartos, perfil, costas.**
- Expressões: neutra, medo, surpresa, desconfiança, alegria, raiva (mínimo).
- Detalhe de mãos e do acessório marcante.
- Arquivo `NOME.md` com: descritor fixo (texto único copiado em todo prompt), cores em hex, proporções, roupa, materiais e texturas, idade, traços do rosto, o que NUNCA muda.
- Imagens de referência anexadas em toda geração do personagem (e seed/ID de estilo, se a ferramenta tiver).

## Consistência por plano
- Todo prompt começa com o **descritor fixo** + as imagens de referência.
- Peça o ângulo certo do que a folha cobre (frente, 3/4, perfil, costas). Ângulo fora da folha → gere primeiro uma vista nova, aprove e salve.
- Se o rosto, a roupa ou a proporção desviar do descritor, regere. Não "aceite quase".

## Biblioteca de poses e ações
Cada ação nova (andar, virar, pegar, apontar, correr, sentar...) fica registrada em `biblioteca/poses_acoes.md` com o trecho de prompt que funcionou e a ferramenta usada. Vale para os próximos episódios.

## Ação com peso
Escreva ações com antecipação e peso no prompt do clipe ("agacha antes de pegar, ombros caem ao levantar"), e não só "respira e pisca".
