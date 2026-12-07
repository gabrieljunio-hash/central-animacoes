# Prompt de planos de cena (usar em todo episódio)

Cole este arquivo no início da conversa ou peça: "leia `estilo/PROMPT-PLANOS.md` e `estilo/REGRAS-VIDEO.md` e crie os planos do episódio X". Ele manda sobre `planos.md`: os planos são escritos neste formato **antes** de qualquer código.

## Objetivo
Cada plano existe para provocar **uma emoção** (medo, expectativa, alívio falso, choque, solidão). Suspense vem de **segurar e esconder**, não de mostrar mais. Informação nova a cada plano é o erro mais comum: prefira um plano longo com uma única ação a três curtos com três informações.

## Formato obrigatório (um bloco por plano)
```
Plano N (início–fim) · cenas X+Y · emoção: [uma palavra]
Ação única: [o que acontece, em uma frase]
Câmera: [enquadramento + lente em mm + movimento + hold]
Atuação/física: [o que o corpo faz, com peso; o que NÃO se mexe]
VFX: [só o que o clímax pede]
Áudio: [som, fala ou silêncio, com tempo]
```
Regras do formato:
- **Ação única**: se a frase precisa de "e depois", são dois planos.
- **Câmera**: sempre dizer a lente (24 mm abre e dá medo de espaço, 35 mm é o olhar dele, 50 mm observa, 85–100 mm isola e aperta), o movimento e quanto dura o **hold** (câmera parada). Quem se move é a câmera, nunca o deslocamento do personagem.
- **Atuação/física**: dizer onde está o peso, o que balança e o que fica imóvel. Imobilidade assusta mais que movimento. Sempre pelo menos um item se mexendo (cortina, gota, poeira, ponteiro).
- **VFX**: no máximo um efeito de destaque por plano (flicker da lanterna, tremor, apagão). Base de imagem (névoa, poeira, chuva no vidro, grão) já vem do estilo e não precisa ser escrita.
- **Áudio**: escrever o silêncio como evento, com duração.

## Como construir a tensão (checklist)
1. **Antecipação**: antes de cada revelação, 0,5 a 2 s de silêncio total e câmera quase parada.
2. **Esconder**: mostre corpo antes do rosto, sombra antes do corpo, reação antes da causa. Revele pelo que a luz alcança (feixe, limpador, relâmpago).
3. **Hold**: o plano mais importante da sequência é o mais **longo e parado** (3 a 6 s), não o mais rápido.
4. **Escala de lente**: aperte a lente (50 → 85 → 100 mm) conforme a ameaça chega perto; abra (24–28 mm) no choque e na solidão.
5. **Um impacto por sequência**: grave pesado, tremor e corte seco só no clímax, e logo depois **silêncio ou zumbido agudo** (nunca mais barulho).
6. **Falso alívio**: depois do choque, um plano calmo e vazio (quarto vazio, cortina) antes do próximo golpe.
7. **Ausência**: mostrar onde o monstro *estava* funciona melhor que mostrar o monstro.
8. **Respiração do personagem** como metrônomo: ela acelera, falha ou para conforme a tensão.
9. **Transições**: corte no movimento (mesmo gesto nos dois lados, som no corte) e corte seco no choque. Preto só para troca de cenário sem gesto que ligue.
10. **Final**: terminar em plano parado e corte seco para o preto com o som cortando junto.

## Ritmo
- Ação rápida/choque: 1,5 a 3 s. Suspense/emoção: 4 a 8 s. Duração sempre justificada pela emoção, não por "uma cena a cada X s".
- Cenas parecidas viram um plano. Se o mesmo lugar volta, o personagem olha outro detalhe.

## Entrega
1. Escrever todos os planos da folha neste formato em `episodios/epXX/planos.md` e pedir aprovação (ver `REGRAS-VIDEO.md`, Processo).
2. Só depois de aprovado: implementar em `ferramentas/frames-ep05/` (`PLANOSn`), conferir 2–3 quadros com `PAG=n`, renderizar, gerar som com os mesmos tempos e montar.
3. Respostas curtas: diga o que fez, o que falta e a pergunta necessária.

## Exemplo (EP5, folha 5, planos 1 e 3)
```
Plano 1 (0–4 s) · cenas 49 · emoção: pavor contido
Ação única: ela está parada na frente da porta.
Câmera: altura dos olhos, 35 mm, push-in de 3% em 4 s, respiração leve.
Atuação/física: imóvel, peso nos dois pés; só o vestido pende; cabeça inclinada 4°; o feixe mostra o corpo e corta o rosto.
VFX: poeira no feixe.
Áudio: 0,8 s de silêncio total, depois chuva abafada e a respiração dele.

Plano 3 (7–8,5 s) · cenas 50 · emoção: choque
Ação única: ela grita "OLHA PRA MIM".
Câmera: corte seco, 24 mm, push-in de 0,4 s com tremor de 6 quadros, depois congela.
Atuação/física: a boca abre de uma vez; o resto do corpo não se mexe.
VFX: nenhum.
Áudio: 1 s de silêncio antes; grito e grave pesado só aqui; zumbido agudo de 2 s depois.
```
Planos completos da folha 5 em `episodios/ep05/planos-v2-folha5.md`.
