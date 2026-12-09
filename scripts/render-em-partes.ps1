# Renderiza uma composição longa em pedaços que ficam salvos (retoma de onde parou se cair).
# Uso: powershell -File scripts\render-em-partes.ps1 URSS out\urss.mp4 62953
param([string]$Comp, [string]$Saida, [int]$Total, [int]$Tam = 2500)
Set-Location (Split-Path $PSScriptRoot)
$pasta = "out\partes-$Comp"; New-Item -ItemType Directory -Force $pasta | Out-Null
$log = "out\render-$Comp.log"
"== inicio $(Get-Date) ==" | Out-File $log -Append -Encoding utf8
$n = [math]::Ceiling($Total / $Tam)
for ($i = 0; $i -lt $n; $i++) {
  $arq = "$pasta\parte-{0:D2}.mp4" -f $i
  if (Test-Path "$arq.ok") { continue }
  $a = $i * $Tam; $b = [math]::Min($Total, ($i + 1) * $Tam) - 1
  "== parte $($i+1)/$n (quadros $a-$b) $(Get-Date -Format HH:mm) ==" | Out-File $log -Append -Encoding utf8
  $ok = $false
  for ($t = 1; $t -le 4 -and -not $ok; $t++) {
    cmd /c "npx remotion render src/index.ts $Comp $arq --gl=angle --concurrency=2 --muted --frames=$a-$b >> $log 2>&1"
    if ($LASTEXITCODE -eq 0) { $ok = $true } else { "== parte $($i+1) caiu (tentativa $t), tentando de novo ==" | Out-File $log -Append -Encoding utf8; Remove-Item -Recurse -Force "$env:TEMP\remotion-*" -ErrorAction SilentlyContinue; Start-Sleep 20 }
  }
  if (-not $ok) { "== ERRO na parte $($i+1) ==" | Out-File $log -Append -Encoding utf8; exit 1 }
  New-Item "$arq.ok" -ItemType File -Force | Out-Null
  Remove-Item -Recurse -Force "$env:TEMP\remotion-*" -ErrorAction SilentlyContinue
}
"== audio $(Get-Date -Format HH:mm) ==" | Out-File $log -Append -Encoding utf8
if (-not (Test-Path "$pasta\audio.wav.ok")) {
  cmd /c "npx remotion render src/index.ts $Comp $pasta\audio.wav --codec=wav >> $log 2>&1"
  if ($LASTEXITCODE -ne 0) { "== ERRO no audio ==" | Out-File $log -Append -Encoding utf8; exit 1 }
  New-Item "$pasta\audio.wav.ok" -ItemType File -Force | Out-Null
}
$lista = Get-ChildItem "$pasta\parte-*.mp4" | Sort-Object Name | ForEach-Object { "file '$($_.FullName -replace '\\','/')'" }
$lista | Out-File "$pasta\lista.txt" -Encoding ascii
cmd /c "npx remotion ffmpeg -y -f concat -safe 0 -i $pasta\lista.txt -i $pasta\audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -shortest $Saida >> $log 2>&1"
if ($LASTEXITCODE -eq 0) { "== PRONTO $Saida $(Get-Date) ==" | Out-File $log -Append -Encoding utf8 } else { "== ERRO ao juntar ==" | Out-File $log -Append -Encoding utf8 }
