@echo off
chcp 65001 >nul
cd /d "%~dp0"

set "NODE_EXE="
for %%P in (node.exe) do if not "%%~$PATH:P"=="" set "NODE_EXE=%%~$PATH:P"
if not defined NODE_EXE if exist "%LOCALAPPDATA%\Programs\nodejs\node.exe" set "NODE_EXE=%LOCALAPPDATA%\Programs\nodejs\node.exe"
if not defined NODE_EXE if exist "%ProgramFiles%\nodejs\node.exe" set "NODE_EXE=%ProgramFiles%\nodejs\node.exe"

if not defined NODE_EXE (
  echo.
  echo   Khong tim thay Node.js.
  echo   Tai ban LTS tai https://nodejs.org roi mo lai file nay.
  echo.
  pause
  exit /b 1
)

echo.
echo   Node: %NODE_EXE%
echo   Dang chay server...
echo   May tinh:   http://localhost:3000   (hoac cong trong dong ben duoi)
echo   Dien thoai: xem dia chi IP in ra ben duoi (cung WiFi)
echo   Dung: Ctrl + C
echo.

"%NODE_EXE%" server.js

echo.
echo   Server da dung.
pause
