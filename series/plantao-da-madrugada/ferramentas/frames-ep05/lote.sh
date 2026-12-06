#!/bin/bash
# Renderiza em lotes pequenos (navegador novo a cada lote, evita falta de memoria), pulando quadros prontos.
# uso (na pasta series/plantao-da-madrugada): ferramentas/frames-ep05/lote.sh largura ini fim pasta passo
python3 -m http.server 8765 >/dev/null 2>&1 &
SP=$!; sleep 1
W=$1; A=$2; B=$3; D=$4; S=${5:-30}
for ((i=A;i<B;i+=S)); do j=$((i+S)); [ $j -gt $B ] && j=$B; timeout 200 node ferramentas/frames-ep05/rodar_video.js $W $i $j $D 2>&1 | grep -E "^E:|Error|quadros" | head -2; done
kill $SP 2>/dev/null
