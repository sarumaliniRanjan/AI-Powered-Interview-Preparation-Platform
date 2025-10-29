@echo off
echo Starting AI Interview Platform...

REM Kill any existing Node processes
taskkill /F /IM node.exe 2>nul

REM Wait a moment
timeout /t 2 /nobreak >nul

REM Check if MongoDB is running
echo Checking MongoDB...
tasklist /FI "IMAGENAME eq mongod.exe" | find "mongod.exe" >nul
if errorlevel 1 (
    echo MongoDB not running. Starting MongoDB...
    net start MongoDB 2>nul
    if errorlevel 1 (
        echo Warning: Could not start MongoDB service. App will run with fallback storage.
    )
) else (
    echo MongoDB is running.
)

REM Start the application
echo Starting application...
npm run dev