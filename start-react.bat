@echo off
REM Start React Frontend on Port 5173
echo.
echo ===================================================
echo Starting React Frontend (Port 5173)
echo ===================================================
echo.
cd /d "%~dp0banking-ui"
echo Installing dependencies...
call npm install
echo.
echo Starting development server...
echo.
call npm run dev
pause
