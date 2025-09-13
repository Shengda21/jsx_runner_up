@echo off
echo 创建 JSX Runner 便携版...
echo.

REM 检查是否存在构建目录
if not exist "build\jsx-runner" (
    echo 错误: 构建目录不存在，请先运行 build-manual.bat
    pause
    exit /b 1
)

REM 创建便携版目录
if not exist "portable" mkdir portable
if exist "portable\JSX-Runner-Portable" rmdir /s /q "portable\JSX-Runner-Portable"
mkdir "portable\JSX-Runner-Portable"

echo 复制应用文件到便携版目录...
xcopy /E /I /Y "build\jsx-runner" "portable\JSX-Runner-Portable"

REM 创建便携版启动脚本
echo @echo off > "portable\JSX-Runner-Portable\JSX-Runner.bat"
echo echo 启动 JSX Runner 便携版... >> "portable\JSX-Runner-Portable\JSX-Runner.bat"
echo echo. >> "portable\JSX-Runner-Portable\JSX-Runner.bat"
echo npm start >> "portable\JSX-Runner-Portable\JSX-Runner.bat"

REM 创建便携版说明
echo JSX Runner 便携版 > "portable\JSX-Runner-Portable\便携版说明.txt"
echo ================== >> "portable\JSX-Runner-Portable\便携版说明.txt"
echo. >> "portable\JSX-Runner-Portable\便携版说明.txt"
echo 这是 JSX Runner 的便携版本，包含所有必要文件。 >> "portable\JSX-Runner-Portable\便携版说明.txt"
echo. >> "portable\JSX-Runner-Portable\便携版说明.txt"
echo 使用方法： >> "portable\JSX-Runner-Portable\便携版说明.txt"
echo 1. 确保系统已安装 Node.js >> "portable\JSX-Runner-Portable\便携版说明.txt"
echo 2. 双击 JSX-Runner.bat 启动应用 >> "portable\JSX-Runner-Portable\便携版说明.txt"
echo 3. 或双击 start.bat 启动应用 >> "portable\JSX-Runner-Portable\便携版说明.txt"
echo. >> "portable\JSX-Runner-Portable\便携版说明.txt"
echo 首次运行可能需要联网下载依赖。 >> "portable\JSX-Runner-Portable\便携版说明.txt"

echo.
echo 便携版创建完成！
echo 位置: portable\JSX-Runner-Portable\
echo.
echo 可以将整个 JSX-Runner-Portable 文件夹复制到任何Windows电脑上使用。
echo.
pause