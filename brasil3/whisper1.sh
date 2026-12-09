cd "$(dirname "${BASH_SOURCE[0]}")/.."
i=$1
python -X utf8 scripts/legendas-whisper.py brasil3/audio/bloco-$i.wav brasil3/audio/whisper-$i.json small "Getúlio Vargas, Catete, Dutra, Lacerda, Tonelero, Gregório Fortunato, Petrobras, Lott, Juscelino Kubitschek, Niemeyer, candangos, Jânio, Jango, Goulart, Brizola, Mourão, Castelo Branco, Costa e Silva, Médici, Geisel, Figueiredo, AI-5, Arena, MDB, Calabouço, DOI-Codi, Elbrick, Araguaia, Herzog, Riocentro, Dante de Oliveira, Candelária, Anhangabaú, Tancredo, Sarney, Ulysses Guimarães" > brasil3/audio/log-$i.txt 2>&1
echo "whisper $i ok"
