@echo off
setlocal
title Intelligence Scope Studio
cd /d "%~dp0"

echo.
echo   Intelligence Scope Studio
echo   ---------------------------------------------
echo.

if not exist "package.json" (
  echo   This file is not in your site folder.
  echo.
  echo   It is currently sitting in:
  echo     %cd%
  echo.
  echo   It needs to be in the folder that has package.json in it,
  echo   normally C:\Users\parsa\Documents\my-site
  echo.
  echo   Move studio.bat there and double-click it again.
  echo.
  pause
  exit /b
)

if not exist "tools\studio.mjs" (
  echo   Studio's own file is missing.
  echo.
  echo   Looked for:
  echo     %cd%\tools\studio.mjs
  echo.
  echo   The update zip has not been extracted into this folder yet, or it
  echo   was extracted into a folder inside it. Open the zip, and copy what
  echo   is inside it into this folder, so that the tools folder sits next
  echo   to package.json. Then double-click this file again.
  echo.
  pause
  exit /b
)

where node >nul 2>nul
if errorlevel 1 (
  echo   Node is not installed, or Windows cannot find it.
  echo.
  echo   Go to nodejs.org, download the button marked LTS, install it with
  echo   all the default answers, then CLOSE this window and double-click
  echo   studio.bat again. It has to be a new window. An old one does not
  echo   know Node exists yet.
  echo.
  pause
  exit /b
)

echo   Starting. Your browser opens by itself in a moment.
echo   Leave this window open while you work. Closing it stops Studio.
echo.

node "%~dp0tools\studio.mjs"

echo.
echo   Studio has stopped.
echo   You can close this window.
echo.
pause
