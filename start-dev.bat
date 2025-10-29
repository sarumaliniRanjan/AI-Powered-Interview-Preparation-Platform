@echo off
echo Starting AI Interview Platform...
echo.

echo Killing existing Node processes...
taskkill /F /IM node.exe >nul 2>&1

echo.
echo Starting Backend Server...
cd server
start "Backend Server" cmd /k "npm start"

echo.
echo Waiting 3 seconds for backend to start...
timeout /t 3 /nobreak >nul

echo.
echo Starting Frontend...
cd ..\client
start "Frontend Server" cmd /k "npm start"

echo.
echo Both servers are starting...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
pause