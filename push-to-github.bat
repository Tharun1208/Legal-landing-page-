@echo off
setlocal enabledelayedexpansion

echo ======================================================================
echo   STRATO TECHCORP - PUSH TO GITHUB REPOSITORY
echo   Target: https://github.com/Strato-Techcorp/legal-website.git
echo ======================================================================
echo.

cd /d "%~dp0"

echo [1/4] Checking Git repository...
if not exist ".git" (
    git init
    git branch -M main
    git remote add origin https://github.com/Strato-Techcorp/legal-website.git
)

:: Ensure remote is set correctly
git remote set-url origin https://github.com/Strato-Techcorp/legal-website.git 2>nul || git remote add origin https://github.com/Strato-Techcorp/legal-website.git 2>nul

echo.
echo [2/4] Staging all latest changes...
git add -A

echo.
echo Current staged files:
git status -s

echo.
echo [3/4] Creating commit with latest features...
git commit -m "feat: update legal landing page with Wensity CTA, ScrollFill manifesto, and FeaturesTabs"

echo.
echo [4/4] Pushing to main branch...
git push -u origin main

echo.
echo ======================================================================
echo   Done! Check your repository at:
echo   https://github.com/Strato-Techcorp/legal-website
echo ======================================================================
echo.
pause
