# PowerShell script to push project to GitHub
Write-Host "======================================================================" -ForegroundColor Cyan
Write-Host "  LEGAL LANDING PAGE - PUSH TO GITHUB REPOSITORY" -ForegroundColor Cyan
Write-Host "  Target: https://github.com/Tharun1208/Legal-landing-page-.git" -ForegroundColor Cyan
Write-Host "======================================================================" -ForegroundColor Cyan

Set-Location -Path $PSScriptRoot

if (-not (Test-Path ".git")) {
    git init
    git branch -M main
    git remote add origin https://github.com/Tharun1208/Legal-landing-page-.git
} else {
    git remote set-url origin https://github.com/Tharun1208/Legal-landing-page-.git
}

Write-Host "`nStaging files..." -ForegroundColor Yellow
git add -A
git status -s

Write-Host "`nCommitting changes..." -ForegroundColor Yellow
git commit -m "feat: complete legal platform landing page"

Write-Host "`nPushing to GitHub..." -ForegroundColor Green
git push -u origin main

Write-Host "`nDone! Repository is up to date." -ForegroundColor Cyan
