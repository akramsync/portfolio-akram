@echo off
REM Script to install npm dependencies
echo Installing npm dependencies...
echo.
cd /d "%~dp0"
npm install
echo.
echo Installation complete! You can now run: npm run dev
pause
