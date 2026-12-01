@echo off
cd /d "%~dp0"
echo Installing dependencies (first run only)...
call npm install
echo Launching TransLogix Desktop App...
call npm start
pause
