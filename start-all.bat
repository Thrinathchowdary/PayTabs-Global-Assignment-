@echo off
REM ===================================================
REM PayTabs Banking System - Start All Services
REM ===================================================

echo.
echo Checking prerequisites...
echo.

REM Check Maven
where mvn >nul 2>nul
if errorlevel 1 (
    echo [ERROR] Maven not found in PATH
    echo.
    echo Please install Maven:
    echo   1. Download: https://maven.apache.org/download.cgi
    echo   2. Extract to: C:\Program Files\Maven
    echo   3. Add to PATH: C:\Program Files\Maven\bin
    echo   4. Restart this terminal
    echo.
    pause
    exit /b 1
)

REM Check Java
java -version >nul 2>nul
if errorlevel 1 (
    echo [ERROR] Java not found in PATH
    echo Please install JDK 17+
    pause
    exit /b 1
)

REM Check Node.js
where node >nul 2>nul
if errorlevel 1 (
    echo [ERROR] Node.js not found in PATH
    echo Please install Node.js from: https://nodejs.org/
    pause
    exit /b 1
)

echo [OK] All prerequisites found
echo.
echo This script will start 3 services:
echo   1. System 2 - Core Bank (Port 8082)
echo   2. System 1 - Gateway (Port 8081)
echo   3. React Frontend (Port 5173)
echo.
echo Please open 3 separate terminals and run:
echo.
echo Terminal 1: cd C:\banking-system-poc\system2-corebank ^&^& mvn clean spring-boot:run
echo.
echo Terminal 2: cd C:\banking-system-poc\system1-gateway ^&^& mvn clean spring-boot:run
echo.
echo Terminal 3: cd C:\banking-system-poc\banking-ui ^&^& npm install ^&^& npm run dev
echo.
pause
