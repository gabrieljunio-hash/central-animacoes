#!/bin/bash
# Renderiza com 2 processos em paralelo (a máquina tem 2 núcleos) e motion blur seletivo. Substitui lote.sh.
# Na pasta series/plantao-da-madrugada:
#   PAG=5 ferramentas/frames-ep05/render.sh vid5 [largura=432]          -> vídeo completo (todos os quadros do motor)
#   PAG=5 ferramentas/frames-ep05/render.sh previa5 270 15              -> prévia: 1 quadro a cada 15 (0,5 s) + folha de contato previa5.jpg
# Variáveis: WORKERS=2, MB=0 (sem motion blur), MBN=4, MBVEL=0.6
D=${1:-vid}; W=${2:-432}; PASSO=${3:-1}; NW=${WORKERS:-2}
cd "$(dirname "$0")/../.." || exit 1
python3 -m http.server 8765 >/dev/null 2>&1 & SP=$!; sleep 1
TOTAL=$(PAG=${PAG:-1} node ferramentas/frames-ep05/info.js 2>/dev/null | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{try{console.log(Math.round(JSON.parse(s).total*30))}catch(e){console.log(990)}})")
TOTAL=${TOTAL:-990}
PIDS=""
for ((k=0;k<NW;k++)); do node ferramentas/frames-ep05/render.js $W 0 $TOTAL "$D" $PASSO $k $NW 2>&1 | grep -E "^E:|Error|worker" & PIDS="$PIDS $!"; done
wait $PIDS
kill $SP 2>/dev/null
if [ "$PASSO" -gt 1 ]; then
  N=$(ls "$D"/f*.jpg | wc -l); C=11; R=$(( (N+C-1)/C ))
  ffmpeg -loglevel error -y -pattern_type glob -i "$D/f*.jpg" -vf "scale=-2:${ESC:-200},tile=${C}x${R}" -frames:v 1 "$D.jpg" && echo "folha de contato: $D.jpg (ordem = tempo; cada quadro = $PASSO/30 s)"
fi
