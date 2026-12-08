@echo off
title Mo cong firewall cho khoa ESP32
chcp 65001 >nul

rem ---- Tu nang quyen (UAC) ----
net session >nul 2>&1
if %errorLevel% neq 0 (
  echo Dang xin quyen Administrator... bam YES o hop thoai.
  powershell -NoProfile -Command "Start-Process -FilePath '%~f0' -Verb RunAs"
  exit /b
)

echo.
echo === Mo cong 80 va 3000 cho MOI mang (Private + Public + Domain) ===
echo.

netsh advfirewall firewall delete rule name="ESP32 web 80 (TCP in)" >nul 2>&1
netsh advfirewall firewall delete rule name="ESP32 web 3000 (TCP in)" >nul 2>&1

netsh advfirewall firewall add rule name="ESP32 web 80 (TCP in)" dir=in action=allow protocol=TCP localport=80 profile=any
netsh advfirewall firewall add rule name="ESP32 web 3000 (TCP in)" dir=in action=allow protocol=TCP localport=3000 profile=any

echo.
echo === Ket qua ===
netsh advfirewall firewall show rule name="ESP32 web 80 (TCP in)" | findstr /C:"Enabled" /C:"Profiles" /C:"LocalPort"
netsh advfirewall firewall show rule name="ESP32 web 3000 (TCP in)" | findstr /C:"Enabled" /C:"Profiles" /C:"LocalPort"

echo.
echo XONG. Bay gio mo lai trang tren dien thoai.
echo.
pause
