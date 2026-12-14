# Alejandro Montejo de Luna · Gráfico reproducible en Windows con System.Drawing
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$data = Get-Content -LiteralPath (Join-Path $PSScriptRoot 'resultados.json') -Raw -Encoding utf8 | ConvertFrom-Json
$train = @(Import-Csv -LiteralPath (Join-Path $PSScriptRoot 'data/envios.csv') | Where-Object { $_.lote -eq 'ajuste' })
if (($train.id -join '') -ne $data.raw.train.ids) {throw 'Datos sin regenerar'}
$font = 'Segoe UI'
$ink = '#102F3D'
$quiet = '#395765'
$teal = '#007463'
$orange = '#C94B1C'
$bmp = [System.Drawing.Bitmap]::new(1560,1170)
$surface = [System.Drawing.Graphics]::FromImage($bmp)
$surface.SmoothingMode = 'AntiAlias'
$surface.TextRenderingHint = 'AntiAliasGridFit'
function New-PlotBrush($hex) {return [System.Drawing.SolidBrush]::new([System.Drawing.ColorTranslator]::FromHtml($hex))}
function Write-PlotText($s,$x,$y,$size,$color,$weight='Regular') {
    $brush=New-PlotBrush $color
    $face=[System.Drawing.Font]::new($font,[float]$size,[System.Drawing.FontStyle]$weight,[System.Drawing.GraphicsUnit]::Pixel)
    $surface.DrawString([string]$s,$face,$brush,[float]$x,[float]$y)
    $face.Dispose()
    $brush.Dispose()
}
function Paint-Block($x,$y,$w,$h,$hex) {
    $brush=New-PlotBrush $hex
    $surface.FillRectangle($brush,[float]$x,[float]$y,[float]$w,[float]$h)
    $brush.Dispose()
}
function Paint-Symbol($x,$y,$group) {
    if($group -eq '0') {
        $brush=New-PlotBrush $teal
        $surface.FillEllipse($brush,[float]($x-12),[float]($y-12),24,24)
        $brush.Dispose()
    } else {
        $surface.TranslateTransform([float]$x,[float]$y)
        $surface.RotateTransform(45)
        Paint-Block -11 -11 22 22 $orange
        $surface.ResetTransform()
    }
}
function Paint-Model($left,$heading,$labels) {
    Paint-Block $left 278 690 510 '#FFFFFF'
    Write-PlotText $heading ($left+28) 295 33 $ink Bold
    Write-PlotText 'Peso (kg)' ($left+29) 351 22 $quiet
    foreach($v in @(0,6,12,18,24)) {
        $y=711-$v*13.1
        Paint-Block ($left+78) $y 573 2 '#DCE5E4'
        Write-PlotText $v ($left+34) ($y-16) 22 $quiet
    }
    foreach($v in @(0,50,100,150,200)) {
        $x=$left+78+$v*2.7
        Paint-Block $x 396 2 316 '#DCE5E4'
        Write-PlotText $v ($x-13) 718 22 $quiet
    }
    Write-PlotText 'Distancia (km)' ($left+268) 749 22 $quiet
    for ($i=0;$i -lt $train.Count;$i++){
        $p=$train[$i]
        $x=$left+78+(([int]$p.km)*2.7)
        $y=711-(([int]$p.kg)*13.1)
        Paint-Symbol $x $y $labels.Substring($i,1)
        $dx=15
        if($p.id -eq 'A'){$dx=-36}
        Write-PlotText $p.id ($x+$dx) ($y-18) 24 $ink Bold
    }
}
$surface.Clear([System.Drawing.ColorTranslator]::FromHtml('#F6F5EE'))
Paint-Block 65 54 12 35 $teal
Write-PlotText 'FP  5072     /     APRENDIZAJE NO SUPERVISADO' 95 50 26 $teal Bold
Write-PlotText '¿Kilos o gramos?' 55 91 82 $ink Bold
Write-PlotText 'Mismos envíos, dos formas de agruparlos con k-medias.' 65 199 39 $quiet
Paint-Model 65 'Peso introducido en kilos' $data.raw.train.kg
Paint-Model 805 'Peso introducido en gramos' $data.raw.train.converted
Paint-Symbol 85 833 '0'
Write-PlotText 'Grupo 1' 107 814 25 $ink Bold
Paint-Symbol 285 833 '1'
Write-PlotText 'Grupo 2' 309 814 25 $ink Bold
Write-PlotText 'Ambos gráficos muestran los mismos ejes en km y kg.' 541 814 26 $quiet
Paint-Block 65 883 1430 168 $ink
$raw=$data.raw.train
$std=$data.z.train
Write-PlotText "$($raw.changed.Count) de $($raw.pairs)" 89 911 66 '#C5F589' Bold
Write-PlotText 'parejas pasan de estar juntas a separadas o al revés.' 455 906 34 '#FFFFFF' Bold
Write-PlotText "Al estandarizar ambas variables, cambian $($std.changed.Count) de $($std.pairs)." 455 964 32 '#FFFFFF'
Write-PlotText 'Alejandro Montejo de Luna' 61 1080 29 $ink Bold
Write-PlotText "Datos sintéticos   /   $($train.Count) envíos de ajuste   /   2 grupos" 780 1084 26 $quiet
$bmp.Save((Join-Path $PSScriptRoot 'grupos.png'),[System.Drawing.Imaging.ImageFormat]::Png)
$surface.Dispose()
$bmp.Dispose()
