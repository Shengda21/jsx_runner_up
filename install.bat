@echo off
echo 安装 JSX Runner 依赖...
echo.
echo 设置国内镜像源...
npm config set registry https://registry.npmmirror.com
echo.
echo 安装依赖包...
npm install
echo.
echo 安装完成！现在可以运行 start.bat 启动应用
pause