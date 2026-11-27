@echo off
echo ========================================================
echo   Pushing Legal Website to GitHub
echo   Target: https://github.com/Strato-Techcorp/legal-website.git
echo ========================================================
echo.

cd /d "%~dp0"

if not exist ".git" (
    echo [1/5] Initializing local Git repository...
    git init
) else (
    echo [1/5] Git repository already initialized.
)

echo [2/5] Staging all files...
git add .

echo [3/5] Creating commit...
git commit -m "feat: complete legal platform landing page with Wensity CTA, ScrollFill, and FeaturesTabs"

echo [4/5] Setting default branch to main...
git branch -M main

echo [5/5] Configuring remote origin...
git remote remove origin 2>nul
git remote add origin https://github.com/Strato-Techcorp/legal-website.git

echo.
echo Pushing code to GitHub...
git push -u origin main

echo.
if %ERRORLEVEL% EQU 0 (
    echo ========================================================
    echo   SUCCESS! All code has been pushed to:
    echo   https://github.com/Strato-Techcorp/legal-website.git
    echo ========================================================
) else (
    echo.
    echo [!] If the push failed due to authentication, run:
    echo     git push -u origin main
    echo in your terminal and complete the GitHub sign-in prompt.
)

echo.
pause
