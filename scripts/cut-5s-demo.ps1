param(
  [Parameter(Mandatory=$true)][string]$InputVideo,
  [Parameter(Mandatory=$true)][string]$StyleId,
  [int]$StartSec = 0,
  [int]$Duration = 5
)

$ff = "D:\AI Agent\projects\01_video-affiliate-amazon\factory\tools\ffmpeg\ffmpeg-9.1-essentials_build\bin\ffmpeg.exe"
if (-not (Test-Path $ff)) {
  $cmd = Get-Command ffmpeg -ErrorAction SilentlyContinue
  if ($cmd) { $ff = $cmd.Source } else { Write-Error "Khong tim thay ffmpeg.exe"; exit 1 }
}

$outDir = Join-Path (Split-Path -Parent $PSScriptRoot) "public\demos"
New-Item -ItemType Directory -Force -Path $outDir | Out-Null
$outFile = Join-Path $outDir "$StyleId.mp4"

& $ff -y -ss $StartSec -i $InputVideo -t $Duration -vf "scale='min(540,iw)':-2" -c:v libx264 -crf 27 -preset veryfast -movflags +faststart -c:a aac -b:a 96k $outFile
Write-Host "DONE -> $outFile ($([math]::Round((Get-Item $outFile).Length / 1KB, 1)) KB)"
