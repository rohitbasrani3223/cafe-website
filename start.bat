@echo off
title Shakti Fast Food - Launcher
color 0A

echo.
echo  ================================================
echo    SHAKTI FAST FOOD — STARTING SERVERS
echo  ================================================
echo.

REM === START BACKEND (Node/Express) ===
echo  [1/2] Starting Backend on port 5000...
start "SHAKTI BACKEND :5000" cmd /k "cd /d "%~dp0server" && echo Backend starting... && npm run dev"

REM === Wait 2 seconds before starting frontend ===
timeout /t 2 /nobreak >nul

REM === START FRONTEND (Next.js) ===
echo  [2/2] Starting Frontend on port 3000...
start "SHAKTI FRONTEND :3000" cmd /k "cd /d "%~dp0client" && echo Frontend starting... && npm run dev"

echo.
echo  ================================================
echo    Both servers started in separate windows!
echo    Frontend: http://localhost:3000
echo    Backend:  http://localhost:5000
echo  ================================================
echo.
pause
