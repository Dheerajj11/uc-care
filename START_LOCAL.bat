@echo off
cd /d "%~dp0"
start "" "http://localhost:8505"
python -m http.server 8505
pause
