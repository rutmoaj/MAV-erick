@echo off
setlocal

REM Create required directories
if not exist "datagatherer\music" mkdir "datagatherer\music"
if not exist "datagatherer\data" mkdir "datagatherer\data"
if not exist "datagatherer\thumbnails" mkdir "datagatherer\thumbnails"

echo Building Docker image...
docker compose build
if errorlevel 1 exit /b 1

echo Starting...
docker compose up -d
if errorlevel 1 exit /b 1

echo Setup complete!

endlocal
