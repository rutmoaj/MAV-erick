@echo off
setlocal

REM Make sure that datagatherer\music has music files or it won't do anything :(
if not exist "datagatherer\music" mkdir "datagatherer\music"
if not exist "datagatherer\data" mkdir "datagatherer\data"
if not exist "datagatherer\thumbnails" mkdir "datagatherer\thumbnails"
if not exist "userservice\data" mkdir "userservice\data"
if not exist "metadataprovider\data" mkdir "metadataprovider\data"

docker compose down
if errorlevel 1 exit /b 1

echo Building Docker image...
docker compose up --build
if errorlevel 1 exit /b 1

echo Setup complete!
endlocal
