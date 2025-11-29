@echo off
REM Start System 2 - Core Bank on Port 8082
echo.
echo ===================================================
echo Starting System 2 - Core Bank (Port 8082)
echo ===================================================
echo.
cd /d "%~dp0system2-corebank"
mvn clean spring-boot:run
pause
