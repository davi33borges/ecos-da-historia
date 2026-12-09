cd "$(dirname "${BASH_SOURCE[0]}")/.."
i=$1
python -X utf8 scripts/legendas-whisper.py shortsbr/audio/bloco-$i.wav shortsbr/audio/whisper-$i.json small "Museu Nacional, Lapa Vermelha, Luzia, Ipiranga, Leopoldina, José Bonifácio, Pedro Américo, Pedro de Alcântara, Cabanagem, Sabinada, Balaiada, Farroupilha, Deodoro, Ouro Preto, Silveira Martins, Petrópolis, Riocentro, Puma, Guilherme do Rosário, Wilson Machado, Golbery, Dante de Oliveira, Candelária, Anhangabaú" > shortsbr/audio/log-$i.txt 2>&1
echo "whisper $i ok"
