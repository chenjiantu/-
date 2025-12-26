@echo off
echo 正在启动本地服务器...
echo.
echo 请在浏览器中访问: http://localhost:8000/index.html
echo 或者访问: http://localhost:8000/index.html#/pages/rending/rending?companyid=92440106MAG0BNR6X0
echo.
echo 按 Ctrl+C 停止服务器
echo.
python -m http.server 8000
pause

