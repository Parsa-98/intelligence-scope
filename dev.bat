@echo off
setlocal
title Intelligence Scope preview
cd /d "%~dp0"

echo.
echo   Intelligence Scope preview
echo   ---------------------------------------------
echo.

if not exist "package.json" (
  echo   This file is not in your site folder. Move it to
  echo   C:\Users\parsa\Documents\my-site and try again.
  echo.
  pause
  exit /b
)

where node >nul 2>nul
if errorlevel 1 (
  echo   Node is not installed. Get it from nodejs.org, choose the button
  echo   marked LTS, then close this window and open it again.
  echo.
  pause
  exit /b
)

if not exist "node_modules" (
  echo   Installing what the site needs. This happens once and takes a
  echo   minute or two. Leave it alone until it finishes.
  echo.
  call npm install
  echo.
)

echo   Starting the preview at http://localhost:4321
echo   Leave this window open while you work. Ctrl + C stops it.
echo.

call npm run dev

echo.
echo   The preview has stopped. You can close this window.
echo.
pause
