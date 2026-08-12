@echo off
setlocal
title Intelligence Scope check
cd /d "%~dp0"
set OUT=%USERPROFILE%\Desktop\studio-check.txt

echo.
echo   Checking your setup. This changes nothing, it only looks.
echo.

> "%OUT%" echo Intelligence Scope check
>> "%OUT%" echo ==================================================
>> "%OUT%" echo Run from: %cd%
>> "%OUT%" echo.

>> "%OUT%" echo --- Is this the site folder ---
if exist "package.json" (>> "%OUT%" echo package.json      YES) else (>> "%OUT%" echo package.json      MISSING)
if exist "tools\studio.mjs" (>> "%OUT%" echo tools\studio.mjs  YES) else (>> "%OUT%" echo tools\studio.mjs  MISSING)
if exist "tools\studio.html" (>> "%OUT%" echo tools\studio.html YES) else (>> "%OUT%" echo tools\studio.html MISSING)
if exist "src\pages" (>> "%OUT%" echo src\pages         YES) else (>> "%OUT%" echo src\pages         MISSING)
if exist "node_modules" (>> "%OUT%" echo node_modules      YES) else (>> "%OUT%" echo node_modules      MISSING)
>> "%OUT%" echo.

>> "%OUT%" echo --- Node ---
where node >> "%OUT%" 2>&1
node -v >> "%OUT%" 2>&1
>> "%OUT%" echo.

>> "%OUT%" echo --- Anything already using port 4400 ---
netstat -ano | findstr ":4400" >> "%OUT%" 2>&1
>> "%OUT%" echo.

>> "%OUT%" echo --- What is in this folder ---
dir /b >> "%OUT%" 2>&1
>> "%OUT%" echo.

>> "%OUT%" echo --- What is in tools ---
dir /b tools >> "%OUT%" 2>&1
>> "%OUT%" echo.

>> "%OUT%" echo --- Starting Studio for five seconds to see what it says ---
start "" /b cmd /c "node ""%~dp0tools\studio.mjs"" >> ""%OUT%"" 2>&1"
timeout /t 5 >nul
taskkill /f /im node.exe >nul 2>&1

echo   Done. A file called studio-check.txt is now on your Desktop.
echo   Open it, or send it over, and it says what is wrong.
echo.
start "" notepad "%OUT%"
pause
