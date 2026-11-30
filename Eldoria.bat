@echo off
rem Eldoria Efsanesi - oyunu bir uygulama penceresinde acar
cd /d "%~dp0"
start "" msedge --app="file:///%~dp0index.html" --start-maximized --autoplay-policy=no-user-gesture-required 2>nul
if errorlevel 1 start "" "%~dp0index.html"
