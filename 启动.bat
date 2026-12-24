@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ============================================
echo   冰晶圣诞树 - 本地服务器
echo   地址: http://localhost:8849/
echo   关闭本窗口即停止服务
echo ============================================
start "圣诞树服务器" /min cmd /c "python -m http.server 8849"
timeout /t 2 >nul
start "" "http://localhost:8849/"
echo 已打开浏览器，按任意键关闭服务器...
pause >nul
taskkill /FI "WINDOWTITLE eq 圣诞树服务器*" /T /F >nul 2>nul