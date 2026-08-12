@echo off
REM Intelligence Scope Studio. Double-click this to open the editor.
title Intelligence Scope Studio
echo.
echo   Starting Studio. Your browser will open in a moment.
echo   Leave this window open while you work. Close it to stop.
echo.
start "" http://localhost:4400
node "%~dp0tools\studio.mjs"
pause
