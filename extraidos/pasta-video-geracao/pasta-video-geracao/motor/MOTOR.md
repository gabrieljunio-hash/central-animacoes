# Motor genérico de montagem — `motor/montar.py`

Motor único para qualquer série ou episódio. Ele **não gera** imagens nem clipes: recebe as cenas já geradas e monta (câmera, transições, acabamento, legenda, áudio). Dependências: `ffmpeg`, `ffprobe`, Python 3 (e `pillow` só para a folha de contato).

## Comandos
```
python motor/montar.py novo NOME                       # cria episodios/NOME/episodio.json
python motor/montar.py tabela  episodios/NOME/episodio.json   # tabela de aprovação (também salva plano_cenas.md)
python motor/montar.py aprovar episodios/NOME/episodio.json todas      # ou C03 C04 ...
python motor/montar.py validar episodios/NOME/episodio.json
python motor/montar.py revisar episodios/NOME/episodio.json   # trabalho/folha_contato.png (linhas verdes = faixa segura)
python motor/montar.py teste   episodios/NOME/episodio.json C07  # saida/teste_C07.mp4
python motor/montar.py final   episodios/NOME/episodio.json   # exige todas aprovadas; saida/NOME.mp4
```

## `episodio.json` (o que muda a cada vídeo)
Campos de topo: `titulo, serie, episodio, modo (curiosidade|suspense), tipo (teste|episodio), formato, audio, legenda, acabamento, cenas`.

**Cena**
| Campo | Para quê |
|---|---|
| `id` | `C01`, `C02`... |
| `status` | `proposta` ou `aprovada` |
| `contexto` | resumo de 1 linha (aparece na tabela) |
| `frase` | trecho narrado (opcional) |
| `duracao` | segundos (faixa em `limites.json`; use `"longo": true` em pausa de explicação/clímax) |
| `enquadramento` | `aberto`, `medio`, `close`, `detalhe` (`detalhe` = objeto ou mão, nunca olho ou boca isolados) |
| `camera` | `push-in`, `pull-out`, `pan-dir`, `pan-esq`, `tilt-cima`, `tilt-baixo`, `fixa`; combine com `+` (ex.: `"push-in+pan-dir"`) ou lista: no máximo 1 zoom, 1 pan e 1 tilt; `fixa` não combina |
| `camera_intensidade` | opcional, padrão 0.12 (fração de zoom/deslocamento) |
| `camera_montagem` | só para vídeo: `true` aplica a câmera por cima do clipe (em imagem é sempre aplicada) |
| `transicao` | para a PRÓXIMA cena: `suave` 0,2 s, `dissolve` 0,6 s, `corte` seco, `flash`, `whip`, `scan`, `preto` |
| `transicao_dur` | opcional, sobrescreve a duração |
| `efeito` | lista; hoje: `["tremida"]` |
| `sobreposicoes` | lista de `{arquivo, x, y, inicio, fim}` (PNG com transparência: texto, placa, infográfico) |
| `arquivo` | imagem (png/jpg/webp) ou clipe (mp4) da cena |
| `inicio_corte` | segundos a pular no início do clipe |
| `camera_obs` | nota exibida na tabela (opcional) |

**Áudio:** `narracao`, `palavras` (JSON `[{"palavra":"Você","inicio":0.2,"fim":0.5}, ...]`), `musica`, `musica_db` (-14 em relação à voz), `sfx` (`[{arquivo, t, db}]`), `silencios` (`[{inicio, fim}]`: música e sfx mudos).

**Legenda:** `ligada, fonte, cor_destaque, y, tamanho, palavras_chave`. Grupos de até 3 palavras, branca com contorno preto; palavras-chave maiores e na cor de destaque.

## Como a duração funciona
`duracao` é o tempo em que a cena "pertence" à narração. A transição para a próxima sobrepõe o fim da cena, então a soma das durações é a duração do vídeo e cada cena começa no tempo certo para a voz.

## Regras de validação (`validar`)
Os números ficam em `motor/limites.json` (espelham `regras/01, 03, 05, 06`). Avisa: duração de cena fora da faixa, primeira cena que não é close/detalhe, excesso de cortes secos, flashes e tremidas fora do limite, push-in fora da proporção, total fora da faixa (tipo `episodio`), narração diferente da soma das cenas, silêncio acima do máximo. Erros (impedem a montagem): arquivo ausente em cena aprovada, câmera ou transição inexistente, transição maior que a cena.

## Como evoluir (a cada vídeo)
1. Faltou um recurso? Acrescente em `montar.py` de forma genérica (nova câmera em `CAMERAS`/`zoompan_expr`, nova transição em `TRANSICOES`, novo efeito em `render_cena`). Nunca coloque nada específico de um episódio no motor.
2. Não quebre episódios antigos: campo novo deve ter valor padrão.
3. Mudou o comportamento? Suba `MOTOR_VERSAO` (em `montar.py` e em `episodio_modelo.json`) e registre abaixo.
4. Rode um teste curto (`teste` ou `final` com 2–3 cenas) antes de entregar.

## Histórico
- **1.1** — câmera combinada (ex.: `push-in+pan-dir`, até 1 zoom + 1 pan + 1 tilt) com validação; aviso de versão só quando muda a versão principal. Testado: push-in+pan-dir, pull-out+tilt-baixo e combinação inválida.
- **1.0** (+ limites.json) — versão inicial: cenas de imagem ou clipe, 7 câmeras, 7 transições, tremida, sobreposições, grão e vinheta, legenda com palavras-chave, mixagem de voz/música/sfx com silêncios, validação, folha de contato, cache por cena. Testado com material sintético (imagens, clipe, áudio); ainda não testado com cenas geradas de verdade.

## Limitações conhecidas
- Câmera sobre imagem usa zoompan (ampliação 2x); movimentos muito lentos podem mostrar micro-tremor.
- Com `pull-out` combinado a pan ou tilt, o deslocamento é limitado ao que cabe no zoom atual (efeito mais curto que sem o pull-out).
- A sincronia labial depende da ferramenta de geração, não do motor.
- Whip é só um deslize rápido, sem motion blur.
