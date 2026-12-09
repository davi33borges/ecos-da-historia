# Prepara o PC novo. Rode pelo INSTALAR.cmd, com a pasta ja em C:\Projetos Claude.
$ErrorActionPreference = 'Continue'
$projeto = Split-Path $PSScriptRoot
$kit = $PSScriptRoot
$claude = Join-Path $env:USERPROFILE '.claude'
$utf8 = New-Object System.Text.UTF8Encoding($false)
$avisos = @()

# 1. Programas
$faltam = @()
if (-not (Get-Command node -ErrorAction SilentlyContinue)) { $faltam += 'winget install OpenJS.NodeJS.LTS' }
if (-not (Get-Command git -ErrorAction SilentlyContinue)) { $faltam += 'winget install Git.Git' }
$py = $false
if (Get-Command python -ErrorAction SilentlyContinue) { & python -c "import sys" 2>$null; $py = ($LASTEXITCODE -eq 0) }
if (-not $py) { $faltam += 'winget install Python.Python.3.12' }
if ($faltam) {
  Write-Host 'Faltam programas. Rode estes comandos, feche a janela e abra o INSTALAR de novo:' -ForegroundColor Yellow
  $faltam | ForEach-Object { Write-Host "   $_" }
  exit 1
}

# 2. Skills pessoais (nao sobrescreve o que ja existir)
if (Test-Path "$kit\skills") {
  & robocopy "$kit\skills" "$claude\skills" /E /XC /XN /XO /NFL /NDL /NP /NJH /NJS
  if ($LASTEXITCODE -ge 8) { $avisos += 'skills' }
}

# 3. Memoria: o Claude guarda por pasta, trocando o que nao e letra ou numero por "-"
$chave = $projeto -replace '[^A-Za-z0-9]', '-'
$mem = Join-Path $claude "projects\$chave\memory"
if (Test-Path "$kit\memoria") {
  & robocopy "$kit\memoria" $mem /E /XC /XN /XO /NFL /NDL /NP /NJH /NJS
  if ($LASTEXITCODE -ge 8) { $avisos += 'memoria' }
}

# 4. Caminho antigo -> caminho novo nos textos
$textos = @(Get-ChildItem $mem -Filter *.md -ErrorAction SilentlyContinue)
$textos += @(Get-ChildItem "$claude\skills\ecos-shorts-2d" -Recurse -Filter *.md -ErrorAction SilentlyContinue)
foreach ($t in $textos) {
  $s = [IO.File]::ReadAllText($t.FullName, $utf8)
  $n = $s.Replace('C:\videos-3d', $projeto)
  if ($n -ne $s) { [IO.File]::WriteAllText($t.FullName, $n, $utf8) }
}

# 5. Esta propria skill, para o Claude reconhecer o projeto em qualquer chat
New-Item -ItemType Directory -Force "$claude\skills\ecos-da-historia" | Out-Null
Copy-Item "$projeto\SKILL.md" "$claude\skills\ecos-da-historia\SKILL.md" -Force

# 6. Bibliotecas
Set-Location $projeto
& cmd /c "npm ci"
if ($LASTEXITCODE -ne 0) { $avisos += 'npm ci (bibliotecas de video)' }
& python -m pip install faster-whisper numpy pillow shapely edge-tts
if ($LASTEXITCODE -ne 0) { $avisos += 'pip (bibliotecas de narracao)' }

# 7. Publicador do YouTube, na pasta ao lado
$yt = Join-Path (Split-Path $projeto) 'youtube-publisher'
if (-not (Test-Path $yt)) { & git clone https://github.com/davi33borges/youtube-publisher.git $yt }
if (Test-Path "$yt\instalar.py") { & python "$yt\instalar.py"; if ($LASTEXITCODE -ne 0) { $avisos += 'youtube-publisher' } }
else { $avisos += 'youtube-publisher nao foi baixado' }

# 8. Teste de verdade: renderiza um quadro
New-Item -ItemType Directory -Force "$projeto\out" | Out-Null
& cmd /c "npx remotion still src/index.ts ShortLuzia out\teste-pc-novo.png --frame=90"
if ($LASTEXITCODE -ne 0) { $avisos += 'teste de renderizacao' }

Write-Host ''
if ($avisos) { Write-Host 'Terminou, mas estes itens falharam:' -ForegroundColor Yellow; $avisos | ForEach-Object { Write-Host "  - $_" }; exit 1 }
Write-Host 'TUDO PRONTO. Abra o Claude nesta pasta e comece um chat novo:' -ForegroundColor Green
Write-Host "  $projeto"
exit 0
