@echo off
REM Start System 1 - Gateway on Port 8081
echo.
echo ===================================================
echo Starting System 1 - Gateway (Port 8081)
echo ===================================================
echo.
cd /d "%~dp0system1-gateway"
mvn clean spring-boot:run
pause
