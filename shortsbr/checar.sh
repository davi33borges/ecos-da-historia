# salva o último Generated Audio como bloco N, transcreve e confere só esse bloco
cd "$(dirname "${BASH_SOURCE[0]}")/.."
bash shortsbr/salvar.sh $1 | head -1
bash shortsbr/whisper1.sh $1 >/dev/null
python -X utf8 scripts/conferir-blocos.py shortsbr/blocos.json shortsbr/audio/whisper-$1.json 2>&1 | sed -n '1,/^Resumo/p' | grep -v "^Resumo" | grep -v "FALTOU: mil novecentos" 
