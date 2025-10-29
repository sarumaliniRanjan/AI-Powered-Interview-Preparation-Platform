@echo off
echo Killing existing Node processes...
taskkill /F /IM node.exe 2>nul
timeout /t 1 /nobreak >nul

echo Starting optimized servers...
npm run dev