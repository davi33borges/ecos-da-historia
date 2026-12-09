# Copia o último "Generated Audio*.wav" de Downloads como brasil2/audio/bloco-N.wav e mostra a duração.
cd "$(dirname "${BASH_SOURCE[0]}")/.."
f=$(ls -t "$HOME/Downloads/"Generated\ Audio*.wav | head -1)
cp "$f" brasil2/audio/bloco-$1.wav
python -c "import wave,sys;w=wave.open(sys.argv[1]);print(sys.argv[1], round(w.getnframes()/w.getframerate(),1),'s')" brasil2/audio/bloco-$1.wav
echo "origem: $f"
