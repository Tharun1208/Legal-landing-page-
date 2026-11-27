# Script to push legal landing page to GitHub
Write-Host "========================================================" -ForegroundColor Cyan
Write-Host "  Pushing Legal Website to GitHub" -ForegroundColor Cyan
Write-Host "  Target: https://github.com/Strato-Techcorp/legal-website.git" -ForegroundColor Cyan
Write-Host "========================================================" -ForegroundColor Cyan
Write-Host ""

Set-Location -Path $PSScriptRoot

if (-not (Test-Path ".git")) {
    Write-Host "[1/5] Initializing local Git repository..." -ForegroundColor Yellow
    git init
} else {
    Write-Host "[1/5] Git repository already initialized." -ForegroundColor Green
}

Write-Host "[2/5] Staging all files..." -ForegroundColor Yellow
git add .

Write-Host "[3/5] Creating commit..." -ForegroundColor Yellow
git commit -m "feat: complete legal platform landing page with Wensity CTA, ScrollFill, and FeaturesTabs"

Write-Host "[4/5] Setting branch to main..." -ForegroundColor Yellow
git branch -M main

Write-Host "[5/5] Configuring remote origin..." -ForegroundColor Yellow
git remote remove origin 2>$null
git remote add origin https://github.com/Strato-Techcorp/legal-website.git

Write-Host ""
Write-Host "Pushing code to GitHub..." -ForegroundColor Cyan
git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "========================================================" -ForegroundColor Green
    Write-Host "  SUCCESS! Code pushed successfully." -ForegroundColor Green
    Write-Host "========================================================" -ForegroundColor Green
} else {
    Write-Host ""
    Write-Host "[!] If authentication is required, sign in through your browser or Git credentials manager." -ForegroundColor Yellow
}
