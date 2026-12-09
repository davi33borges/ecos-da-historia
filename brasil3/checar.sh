# salva o último Generated Audio como bloco N, transcreve e confere só esse bloco
cd "$(dirname "${BASH_SOURCE[0]}")/.."
bash brasil3/salvar.sh $1 | head -1
bash brasil3/whisper1.sh $1 >/dev/null
python -X utf8 scripts/conferir-blocos.py brasil3/blocos.json brasil3/audio/whisper-$1.json 2>&1 | sed -n '1,/^Resumo/p' | grep -v "^Resumo" | grep -v "FALTOU: mil novecentos" 
