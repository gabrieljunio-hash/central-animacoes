#!/bin/bash
# uso: ferramentas/encode.sh ep02   (rode em segundo plano: setsid nohup ... &)
R="$(cd "$(dirname "$0")/.." && pwd)"; E=$1
ffmpeg -y -loglevel error -framerate 30 -i "$R/saida/$E/seq/f%05d.jpg" -i "$R/saida/$E/audio.wav" -c:v libx264 -preset fast -crf 21 -maxrate 9M -bufsize 18M -x264-params aq-mode=3:deblock=-1,-1 -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -shortest -movflags +faststart "$R/saida/$E/Uma_Vida_de_Cada_Vez_${E}.mp4" && echo ENC_OK > "$R/saida/$E/encode.log"
