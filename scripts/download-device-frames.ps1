$ErrorActionPreference = "SilentlyContinue"
$outDir = "public\devices"

if (-not (Test-Path $outDir)) { New-Item -ItemType Directory -Path $outDir -Force | Out-Null }

$urls = @{
  "iphone-16-pro.png" = "https://web-mobile-first.s3.eu-west-3.amazonaws.com/production/mockup_apple_iphone_16_2024_bf4cec18c7.png"
  "iphone-15-pro.png" = "https://web-mobile-first.s3.eu-west-3.amazonaws.com/production/mockup_apple_iphone_15_pro_2023_5b55e0d511.png"
  "iphone-14.png" = "https://web-mobile-first.s3.eu-west-3.amazonaws.com/production/mockup_apple_iphone_14_2022_04b16272dd.jpg"
  "samsung-s25-ultra.png" = "https://web-mobile-first.s3.eu-west-3.amazonaws.com/production/mockup_samsung_galaxy_s24_ultra_2024_039046ee62.png"
  "ipad-pro-13.png" = "https://web-mobile-first.s3.eu-west-3.amazonaws.com/production/mockup_apple_ipad_pro_11_2018_7c12c58742.png"
  "ipad-air.png" = "https://web-mobile-first.s3.eu-west-3.amazonaws.com/production/mockup_apple_ipad_air_4_1be2891561.png"
  "macbook-pro.png" = "https://web-mobile-first.s3.eu-west-3.amazonaws.com/production/mockup_apple_macbook_pro_16_2021_4e42d424b1.png"
  "macbook-air.png" = "https://web-mobile-first.s3.eu-west-3.amazonaws.com/production/mockup_macbook_air_385ca0baba.png"
  "imac.png" = "https://web-mobile-first.s3.eu-west-3.amazonaws.com/production/mockup_apple_imac_24_inch_2021_74d54825a6.png"
}

foreach ($name in $urls.Keys) {
  $url = $urls[$name]
  $out = Join-Path $outDir $name
  if (Test-Path $out) { Write-Host "Skipping $name"; continue }
  Write-Host "Downloading $name ..."
  try {
    Invoke-WebRequest -Uri $url -OutFile $out -UseBasicParsing
    Write-Host "Saved $name"
  } catch {
    Write-Host "Failed $name : $($_.Exception.Message)"
  }
}

Write-Host "`nDone."
