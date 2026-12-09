cd "$(dirname "${BASH_SOURCE[0]}")/.."
for i in $(seq 1 14); do
  python -X utf8 scripts/legendas-whisper.py brasil2/audio/bloco-$i.wav brasil2/audio/whisper-$i.json small "Pedro Segundo, Teresa Cristina, Conde d'Eu, Ilha Fiscal, Frei Caneca, Cisplatina, Domitila, Cabanagem, Farroupilha, Sabinada, Balaiada, malês, Caxias, Garibaldi, Solano López, Riachuelo, Tuiuti, Humaitá, Cerro Corá, Luiz Gama, Rebouças, Patrocínio, Nabuco, Deodoro, Floriano, Conselheiro, Canudos, João Cândido, Kasato Maru, Contestado, Prestes, Getúlio Vargas, Olga Benário, Plano Cohen, Monte Castello" > brasil2/audio/log-$i.txt 2>&1
  echo "bloco $i ok"
done
python -X utf8 scripts/conferir-blocos.py brasil2/blocos.json brasil2/audio/whisper-*.json
