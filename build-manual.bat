@echo off
echo 手动构建 JSX Runner...
echo.

REM 创建构建目录
if not exist "build" mkdir build
if not exist "build\jsx-runner" mkdir build\jsx-runner

echo 复制应用文件...
xcopy /E /I /Y "src" "build\jsx-runner\src"
xcopy /E /I /Y "examples" "build\jsx-runner\examples"
xcopy /E /I /Y "node_modules" "build\jsx-runner\node_modules"
copy /Y "package.json" "build\jsx-runner\"
copy /Y "README.md" "build\jsx-runner\"
copy /Y "start.bat" "build\jsx-runner\"
copy /Y "install.bat" "build\jsx-runner\"

echo.
echo 构建完成！
echo 可执行文件位置: build\jsx-runner\
echo 运行方式: 进入 build\jsx-runner\ 目录，双击 start.bat
echo.
pause