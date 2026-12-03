# Regras de produção (valem para todos os episódios)
- Reutilizar tudo que já existe; criar do zero só se extremamente necessário; atualizar arquivos em vez de recriá-los.
- Nova série em POV 3D, no motor (motor/motor-ep1.html, Three.js). Começa na contratação de Davi e no primeiro dia no hospital.
- Roteiros antigos (docs/base_historia_principal) = base da trama principal, NÃO a linha do tempo. Trama parcelada pelos episódios, com histórias paralelas (ex.: cachorra e dois filhotes).
- Cada episódio assistível sozinho, com parte da trama principal.
- Falas do início ao fim: no máximo 1,5 s de silêncio.
- Roteiro de falas: sem numeração, só o texto das falas.
- Animação: mais detalhes de ambiente; nenhum objeto flutuando sem função; personagens com movimento; ritmo sem aceleração desnecessária; braços não atravessam o corpo; personagens olham para quem fala; objetos nunca de ponta-cabeça; anatomia refinada; cabeça gira junto com o rosto.
- Ordem dos braços invertida (o da frente vai para trás e o de trás para a frente), permanente em todos os episódios.
- Uma capa 1080x1920 por episódio.
- Roteiros: 2 perguntas por episódio para aprovação, lotes de 3; próximo lote só com o anterior pronto.
- Respostas sempre resumidas.
- Não criar roteiro sozinho: sempre perguntar e esperar aprovação antes de escrever.
- Ao fim de cada episódio, devolver o pacote atualizado (motor, assets, roteiros, bíblia) para o próximo episódio ser feito em outra conversa sem criar nada do zero.
- Atualizar a bíblia (docs/biblia_serie.md) a cada episódio pronto, em vez de criar outra.
- Sem título no início do vídeo (título só na capa).
- Voz sempre acima dos efeitos sonoros (voz mais alta que chuva, passos e trilha).
- Câmera/personagem olha para cada item citado na fala; não olhar parede sem motivo; movimento contínuo, sem trancos.
- Legendas sem palavras sobrepostas.
- Motor com player: barra de tempo (segundos), pausa e exportação em vídeo.


- Entrega de todo episódio: motor-epN.html COM render quadro a quadro + áudio (instalar_render.py no fim do build) e motor-epN_base.html SEM render (base do próximo). Página publicada com capacidade 'downloads'.
