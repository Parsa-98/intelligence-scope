@echo off
REM Intelligence Scope - double-click this to apply an update zip.
REM Keep it in the same folder as update-site.ps1, inside my-site.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0update-site.ps1"
echo.
pause
