@echo off
setlocal

set "PROJECT_ROOT=%~dp0"
set "WEBSITE_DIR=%PROJECT_ROOT%club-website"

if not exist "%WEBSITE_DIR%\index.html" (
  echo Could not find the Eagle Rocketry website at:
  echo %WEBSITE_DIR%
  echo.
  pause
  exit /b 1
)

where py >nul 2>nul
if errorlevel 1 (
  echo Python could not be found. Install Python or use another local web server.
  echo.
  pause
  exit /b 1
)

echo Starting the Eagle Rocketry website preview...
start "Eagle Rocketry Preview Server" cmd /k py -3 -m http.server 8766 --bind 127.0.0.1 --directory "%WEBSITE_DIR%"
timeout /t 2 /nobreak >nul
start "" "http://127.0.0.1:8766/"

endlocal
