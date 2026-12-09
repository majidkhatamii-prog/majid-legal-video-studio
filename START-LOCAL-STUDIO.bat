@echo off
chcp 65001 >nul
title Majid Legal Video Studio - Local AI Bridge
cd /d "%~dp0"
where python >nul 2>nul
if errorlevel 1 (
  echo Python پيدا نشد. لطفاً Python 3 را نصب کن و هنگام نصب Add Python to PATH را فعال کن.
  pause
  exit /b 1
)
where ollama >nul 2>nul
if errorlevel 1 (
  echo Ollama پيدا نشد. آن را نصب کن و دوباره اجرا کن.
  pause
  exit /b 1
)
if not exist "studio_bridge.py" (
  echo studio_bridge.py کنار اين فايل پيدا نشد.
  pause
  exit /b 1
)
echo در حال بررسی Ollama...
curl -s http://127.0.0.1:11434/api/tags >nul
if errorlevel 1 (
  echo سرويس Ollama اجرا نيست؛ تلاش براي اجرا...
  start "Ollama Server" cmd /k ollama serve
  timeout /t 5 /nobreak >nul
)
echo.
echo پل محلي آماده مي‌شود. اين پنجره را باز نگه دار.
echo سپس استوديو را در مرورگر باز کن:
echo https://majidkhatamii-prog.github.io/majid-legal-video-studio/
echo.
python studio_bridge.py
pause
