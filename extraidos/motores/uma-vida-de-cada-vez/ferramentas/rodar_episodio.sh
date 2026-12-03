#!/bin/bash
# uso: setsid nohup ferramentas/rodar_episodio.sh ep02 > /dev/null 2>&1 &    (tudo em segundo plano; acompanhe saida/ep02/progresso.log)
R="$(cd "$(dirname "$0")/.." && pwd)"; E=$1; mkdir -p "$R/saida/$E"; L="$R/saida/$E/progresso.log"; cd "$R"
echo "[$(date +%T)] prep" >> $L;  python3 scripts/prep_$E.py >> $L 2>&1
echo "[$(date +%T)] render" >> $L; node ferramentas/render_seq.js $E >> $L 2>&1
echo "[$(date +%T)] audio" >> $L; python3 scripts/audio_$E.py >> $L 2>&1
echo "[$(date +%T)] encode" >> $L; bash ferramentas/encode.sh $E >> $L 2>&1
echo "[$(date +%T)] CONCLUIDO -> saida/$E/Uma_Vida_de_Cada_Vez_${E}.mp4" >> $L
