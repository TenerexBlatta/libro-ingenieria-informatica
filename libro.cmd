@echo off
rem Doble clic: compila y abre el libro. Acepta las mismas opciones que libro.ps1 (p. ej. libro.cmd -Dev).
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0libro.ps1" %*
if errorlevel 1 pause
