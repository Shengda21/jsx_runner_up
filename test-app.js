// 简单的测试脚本，验证应用是否能正常启动
const { spawn } = require('child_process');
const path = require('path');

console.log('测试 JSX Runner 应用...');
console.log('启动应用...');

const electronPath = path.join(__dirname, 'node_modules', '.bin', 'electron.cmd');
const mainPath = path.join(__dirname, 'src', 'main.js');

const child = spawn(electronPath, [mainPath], {
    stdio: 'inherit',
    cwd: __dirname
});

child.on('close', (code) => {
    console.log(`应用退出，退出码: ${code}`);
});

child.on('error', (err) => {
    console.error('启动应用时出错:', err);
});

// 10秒后自动关闭
setTimeout(() => {
    console.log('测试完成，关闭应用...');
    child.kill();
}, 10000);