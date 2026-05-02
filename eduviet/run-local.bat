@echo off
cd /d "%~dp0"
echo EduViet local server
echo.
echo Open this URL in your browser:
echo http://127.0.0.1:8000/
echo.
"C:\msys64\mingw64\bin\python.exe" -m http.server 8000 --bind 127.0.0.1
pause
