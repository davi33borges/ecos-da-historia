# Renderiza os 2 Shorts de 05/12 com narração e trilha, mostrando o progresso.
Set-Location (Split-Path $PSScriptRoot)
$props = '{\"hasAudio\":true}'
Write-Host "== 1/2  Operacao Fortitude ==" -ForegroundColor Yellow
npx remotion render src/index.ts ShortFortitude out/short-fortitude.mp4 --props=$props --concurrency=4
Write-Host "== 2/2  A chave do Titanic ==" -ForegroundColor Yellow
npx remotion render src/index.ts ShortChave out/short-chave.mp4 --props=$props --concurrency=4
Write-Host "== PRONTO: os dois Shorts estao em out\ ==" -ForegroundColor Green
