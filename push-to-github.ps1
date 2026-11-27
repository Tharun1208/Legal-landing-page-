# Script to push all latest changes to GitHub
Write-Host "======================================================================" -ForegroundColor Cyan
Write-Host "  STRATO TECHCORP - PUSH TO GITHUB REPOSITORY" -ForegroundColor Cyan
Write-Host "  Target: https://github.com/Strato-Techcorp/legal-website.git" -ForegroundColor Cyan
Write-Host "======================================================================" -ForegroundColor Cyan
Write-Host ""

Set-Location -Path $PSScriptRoot

if (-not (Test-Path ".git")) {
    Write-Host "[1/4] Initializing local repository..." -ForegroundColor Yellow
    git init
    git branch -M main
    git remote add origin https://github.com/Strato-Techcorp/legal-website.git
}

git remote set-url origin https://github.com/Strato-Techcorp/legal-website.git 2>$null

Write-Host "[2/4] Staging all modified and new files..." -ForegroundColor Yellow
git add -A
git status -s

Write-Host ""
Write-Host "[3/4] Committing updates..." -ForegroundColor Yellow
git commit -m "feat: update legal landing page with Wensity CTA, ScrollFill manifesto, and FeaturesTabs"

Write-Host ""
Write-Host "[4/4] Pushing to main branch..." -ForegroundColor Cyan
git push -u origin main

Write-Host ""
Write-Host "======================================================================" -ForegroundColor Green
Write-Host "  Done! Check your repository at:" -ForegroundColor Green
Write-Host "  https://github.com/Strato-Techcorp/legal-website" -ForegroundColor Green
Write-Host "======================================================================" -ForegroundColor Green
