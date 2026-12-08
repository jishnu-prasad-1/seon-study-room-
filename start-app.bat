@echo off
title Seon Study Room
cd /d "%~dp0"

:: Launch local sync server in background for web and mobile sync
where node >nul 2>&1
if %errorlevel% equ 0 (
    start "SeonStudySyncServer" /min node server.js
) else (
    if exist "C:\Users\LENOVO\AppData\Local\OpenAI\Codex\runtimes\cua_node\cd454f7c85348168\bin\node.exe" (
        start "SeonStudySyncServer" /min "C:\Users\LENOVO\AppData\Local\OpenAI\Codex\runtimes\cua_node\cd454f7c85348168\bin\node.exe" server.js
    )
)

if exist "SeonStudyRoom.exe" (
    start "" "SeonStudyRoom.exe"
) else (
    echo Starting in Firefox...
    start firefox "http://127.0.0.1:3000/" || start http://127.0.0.1:3000/
)
exit
