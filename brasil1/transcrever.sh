cd "$(dirname "${BASH_SOURCE[0]}")/.."
for i in $(seq 1 11); do
  python -X utf8 scripts/legendas-whisper.py brasil1/audio/bloco-$i.wav brasil1/audio/whisper-$i.json small "Luzia, Pedra Furada, sambaquis, Marajó, tupinambás, Cabral, Caminha, Tordesilhas, Caramuru, Nassau, Guararapes, Tiradentes, Leopoldina, Ipiranga, Cochrane, Maria Quitéria" > brasil1/audio/log-$i.txt 2>&1
  echo "bloco $i ok"
done
