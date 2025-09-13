@echo off
if "%1"=="" (
    echo 使用方法: run-jsx.bat your-file.jsx
    echo 示例: run-jsx.bat examples\hello.jsx
    pause
    exit /b
)

jsx-runner.exe "%1"
pause