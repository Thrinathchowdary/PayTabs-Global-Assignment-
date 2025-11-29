@echo off
REM Install Maven if not already installed
echo Checking for Maven...
where mvn >nul 2>nul
if errorlevel 1 (
    echo Maven not found. Attempting to download and setup Maven...
    echo Please install Maven 3.8.1+ from: https://maven.apache.org/download.cgi
    echo Or install it via Chocolatey: choco install maven
    pause
    exit /b 1
) else (
    echo Maven found!
)

REM Start System 2 - Core Bank
echo.
echo Starting System 2 - Core Bank (Port 8082)...
echo.
cd /d "%~dp0system2-corebank"
call mvn clean spring-boot:run

pause
