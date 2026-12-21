@echo off
rem Regenerates images.js from the images\ folder (titles come from file names).
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0tools\generate-manifest.ps1" %*
pause
