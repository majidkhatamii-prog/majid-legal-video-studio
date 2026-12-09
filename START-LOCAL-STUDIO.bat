@echo off
setlocal
title Majid Legal Video Studio
cd /d "%~dp0"

if not exist "studio_bridge.py" (
  echo ERROR: studio_bridge.py was not found in this folder.
  pause
  exit /b 1
)

where ollama >nul 2>nul
if errorlevel 1 (
  echo ERROR: Ollama was not found. Install or repair Ollama first.
  pause
  exit /b 1
)

where py >nul 2>nul
if errorlevel 1 (
  where python >nul 2>nul
  if errorlevel 1 (
    echo ERROR: Python 3 was not found.
    echo Install Python 3, then restart this file.
    pause
    exit /b 1
  )
)

curl -s http://127.0.0.1:11434/api/tags >nul
if errorlevel 1 (
  echo Starting Ollama service...
  start "Ollama Server" /min ollama serve
  timeout /t 5 /nobreak >nul
)

echo Starting local bridge. Keep this window open.
echo Open the studio in your browser:
echo https://majidkhatamii-prog.github.io/majid-legal-video-studio/
echo.

where py >nul 2>nul
if errorlevel 1 (
  python studio_bridge.py
) else (
  py -3 studio_bridge.py
)
pause
