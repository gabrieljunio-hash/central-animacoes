#!/bin/bash
# uso: ferramentas/novo_episodio.sh 03   -> cria os arquivos do ep03 a partir do ep02 (modelo mais recente)
R="$(cd "$(dirname "$0")/.." && pwd)"; N=$1; cd "$R"
mkdir -p assets/vozes/ep$N assets/roteiros
cp scripts/prep_ep02.py scripts/prep_ep$N.py; cp scripts/audio_ep02.py scripts/audio_ep$N.py
sed -i "s/ep02/ep$N/g" scripts/prep_ep$N.py scripts/audio_ep$N.py
cp web/ep02_cenas.js web/ep${N}_cenas.js; cp web/ep02_main.js web/ep${N}_main.js; touch web/data_ep$N.js
sed "s/ep02/ep$N/g" web/ep02.html > web/ep$N.html; sed "s/ep02/ep$N/g" web/capa_ep02.html > web/capa_ep$N.html
echo "Criado ep$N. Agora: 1) coloque as vozes em assets/vozes/ep$N  2) edite scripts/prep_ep$N.py (falas e linha do tempo)  3) edite web/ep${N}_cenas.js (cenas)  4) rode: python3 scripts/prep_ep$N.py"
