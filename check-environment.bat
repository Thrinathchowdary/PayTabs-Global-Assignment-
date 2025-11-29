@echo off
setlocal enabledelayedexpansion

echo.
echo ===================================================
echo  PayTabs Banking System - Environment Check
echo ===================================================
echo.

REM Check Java
echo Checking Java...
java -version 2>&1 | findstr /R "version" >nul
if errorlevel 1 (
    echo [X] Java NOT FOUND
    echo Install from: https://www.oracle.com/java/technologies/downloads/#java21
) else (
    for /f "tokens=3" %%a in ('java -version 2^>^&1 ^| findstr /R "version"') do (
        echo [OK] Java: %%a
    )
)

REM Check Maven
echo.
echo Checking Maven...
where mvn >nul 2>nul
if errorlevel 1 (
    echo [X] Maven NOT FOUND
    echo.
    echo Install Maven using one of these methods:
    echo.
    echo Method 1 - Chocolatey (Recommended):
    echo   choco install maven
    echo.
    echo Method 2 - Manual:
    echo   1. Download from: https://maven.apache.org/download.cgi
    echo   2. Extract to C:\Program Files\Maven
    echo   3. Add to PATH: C:\Program Files\Maven\bin
    echo   4. Restart PowerShell/CMD
    echo.
) else (
    for /f "tokens=3" %%a in ('mvn -v 2^>^&1 ^| findstr "Apache Maven"') do (
        echo [OK] Maven: %%a
    )
)

REM Check Node.js
echo.
echo Checking Node.js...
where node >nul 2>nul
if errorlevel 1 (
    echo [X] Node.js NOT FOUND
    echo Install from: https://nodejs.org/
) else (
    for /f %%a in ('node -v') do (
        echo [OK] Node.js: %%a
    )
)

REM Check npm
echo.
echo Checking npm...
where npm >nul 2>nul
if errorlevel 1 (
    echo [X] npm NOT FOUND
) else (
    for /f %%a in ('npm -v') do (
        echo [OK] npm: %%a
    )
)

echo.
echo ===================================================
echo.
pause
