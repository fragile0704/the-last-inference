@echo off
cd /d "%~dp0"
powershell.exe -NoProfile -Command "try { $r=Invoke-WebRequest -Uri 'http://127.0.0.1:47821/' -Method Head -UseBasicParsing -TimeoutSec 2; if ($r.Headers['Server'] -match 'LastInference') { Start-Process 'http://127.0.0.1:47821/';exit 0 } } catch {} ; exit 1"
if not errorlevel 1 exit /b
where pythonw.exe >nul 2>nul
if errorlevel 1 goto offline
start "" pythonw.exe "%~dp0browser.py" --open
exit /b
:offline
start "" "%~dp0The Last Inference.html"
