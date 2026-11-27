@echo off
echo ========================================================
echo Pushing Legal Landing Page to GitHub
echo ========================================================
cd /d "C:\Users\Hp\Downloads\legal landing page"
git remote set-url origin https://github.com/Tharun1208/Legal-landing-page-.git
git push -u origin main
echo ========================================================
pause