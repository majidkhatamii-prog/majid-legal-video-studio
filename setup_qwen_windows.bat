@echo off
chcp 65001 >nul
title راه‌اندازی Qwen برای استودیوی ویدئوی حقوقی
echo ==========================================
echo   راه‌اندازی رایگان Qwen برای استودیو
echo ==========================================
echo.
where winget >nul 2>nul
if errorlevel 1 (
  echo خطا: ابزار winget روی ویندوز پیدا نشد.
  echo لطفاً Ollama را از سایت رسمی نصب کنید:
  echo https://ollama.com/download/windows
  echo پس از نصب، این فایل را دوباره اجرا کنید.
  pause
  exit /b 1
)
where ollama >nul 2>nul
if errorlevel 1 (
  echo در حال نصب Ollama از منبع رسمی winget...
  winget install --id Ollama.Ollama -e --accept-package-agreements --accept-source-agreements
  if errorlevel 1 (
    echo نصب خودکار کامل نشد. Ollama را از سایت رسمی نصب و دوباره اجرا کنید.
    echo https://ollama.com/download/windows
    pause
    exit /b 1
  )
)
where ollama >nul 2>nul
if errorlevel 1 (
  echo.
  echo نصب انجام شد. يک بار ويندوز را ببنديد و دوباره وارد شويد،
  echo سپس همین فایل را دوباره اجرا کنید.
  pause
  exit /b 0
)
echo.
echo در حال بررسی سرویس Ollama...
curl -s http://127.0.0.1:11434/api/tags >nul
if errorlevel 1 (
  echo سرویس Ollama اجرا نیست؛ پنجره سرویس باز می‌شود.
  start "Ollama Server" cmd /k ollama serve
  timeout /t 8 /nobreak >nul
)
echo.
echo در حال دریافت مدل Qwen 2.5 با حجم تقریبی 1 تا 1.5 گیگابایت...
echo لطفاً تا پایان دانلود، این پنجره را نبندید.
ollama pull qwen2.5:1.5b
if errorlevel 1 (
  echo.
  echo دریافت مدل ناموفق بود. اتصال اینترنت و اجرای Ollama را بررسی کنید.
  pause
  exit /b 1
)
echo.
echo ==========================================
echo   Qwen با موفقیت آماده شد.
echo ==========================================
echo حالا پنجره start_studio_bridge.bat را اجرا کنید
echo و در استودیو گزینه Qwen محلی را انتخاب کنید.
echo.
pause
