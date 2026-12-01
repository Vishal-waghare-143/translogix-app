@echo off
cd /d "%~dp0"
echo Installing dependencies...
call npm install
echo Building Windows .exe installer...
call npm run build:win
echo.
echo Done! Check the "desktop\dist" folder for your TransLogix Setup .exe file.
pause
