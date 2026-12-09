# Junta imagens de conferência (out/stills/<Id>-*.jpg) numa prancha para revisar de uma vez.
# Uso: powershell -File scripts/prancha.ps1 -Id CabralTeste [-Colunas 4]
param([Parameter(Mandatory = $true)][string]$Id, [int]$Colunas = 4)
Add-Type -AssemblyName System.Drawing
$files = @(Get-ChildItem "out/stills/$Id-*.jpg" | Sort-Object Name)
if (-not $files.Count) { Write-Error "Nenhuma imagem em out/stills/$Id-*.jpg"; exit 1 }
$w = 270; $h = 480; $linhas = [math]::Ceiling($files.Count / $Colunas)
$bmp = New-Object System.Drawing.Bitmap ($Colunas * $w), ($linhas * $h)
$g = [System.Drawing.Graphics]::FromImage($bmp); $g.InterpolationMode = 'HighQualityBicubic'
$font = New-Object System.Drawing.Font("Arial", 12, [System.Drawing.FontStyle]::Bold)
for ($i = 0; $i -lt $files.Count; $i++) {
  $img = [System.Drawing.Image]::FromFile($files[$i].FullName)
  $x = ($i % $Colunas) * $w; $y = [math]::Floor($i / $Colunas) * $h
  $g.DrawImage($img, $x, $y, $w, $h)
  $g.FillRectangle([System.Drawing.Brushes]::Black, $x, $y, 64, 20)
  $g.DrawString(($files[$i].BaseName -replace "$Id-0*", ''), $font, [System.Drawing.Brushes]::Yellow, $x + 2, $y + 2)
  $img.Dispose()
}
$saida = "out/stills/prancha-$Id.jpg"
$bmp.Save($saida, [System.Drawing.Imaging.ImageFormat]::Jpeg); $g.Dispose(); $bmp.Dispose()
Write-Output "ok: $saida"
