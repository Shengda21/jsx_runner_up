const { app, BrowserWindow, ipcMain, dialog, Menu } = require('electron');
const path = require('path');
const fs = require('fs');

let mainWindow;

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 1200,
        height: 800,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false,
            enableRemoteModule: true
        },
        icon: path.join(__dirname, 'assets', 'icon.png'),
        title: 'JSX Runner - 绿色版JSX执行器'
    });

    mainWindow.loadFile(path.join(__dirname, 'renderer', 'index.html'));

    // 开发模式下打开开发者工具
    if (process.argv.includes('--dev')) {
        mainWindow.webContents.openDevTools();
    }

    // 设置菜单
    const template = [
        {
            label: '文件',
            submenu: [
                {
                    label: '打开JSX文件',
                    accelerator: 'CmdOrCtrl+O',
                    click: () => {
                        openJSXFile();
                    }
                },
                {
                    label: '新建标签页',
                    accelerator: 'CmdOrCtrl+T',
                    click: () => {
                        mainWindow.webContents.send('new-tab');
                    }
                },
                { type: 'separator' },
                {
                    label: '退出',
                    accelerator: process.platform === 'darwin' ? 'Cmd+Q' : 'Ctrl+Q',
                    click: () => {
                        app.quit();
                    }
                }
            ]
        },
        {
            label: '编辑',
            submenu: [
                { role: 'undo', label: '撤销' },
                { role: 'redo', label: '重做' },
                { type: 'separator' },
                { role: 'cut', label: '剪切' },
                { role: 'copy', label: '复制' },
                { role: 'paste', label: '粘贴' }
            ]
        },
        {
            label: '查看',
            submenu: [
                { role: 'reload', label: '刷新' },
                { role: 'forceReload', label: '强制刷新' },
                { role: 'toggleDevTools', label: '开发者工具' },
                { type: 'separator' },
                { role: 'resetZoom', label: '重置缩放' },
                { role: 'zoomIn', label: '放大' },
                { role: 'zoomOut', label: '缩小' },
                { type: 'separator' },
                { role: 'togglefullscreen', label: '全屏' }
            ]
        },
        {
            label: '帮助',
            submenu: [
                {
                    label: '关于',
                    click: () => {
                        dialog.showMessageBox(mainWindow, {
                            type: 'info',
                            title: '关于 JSX Runner',
                            message: 'JSX Runner v1.0.0',
                            detail: '绿色版JSX文件执行器\n支持拖拽运行、多标签页管理'
                        });
                    }
                }
            ]
        }
    ];

    const menu = Menu.buildFromTemplate(template);
    Menu.setApplicationMenu(menu);
}

async function openJSXFile() {
    const result = await dialog.showOpenDialog(mainWindow, {
        properties: ['openFile'],
        filters: [
            { name: 'JSX Files', extensions: ['jsx', 'js'] },
            { name: 'All Files', extensions: ['*'] }
        ]
    });

    if (!result.canceled && result.filePaths.length > 0) {
        const filePath = result.filePaths[0];
        const content = fs.readFileSync(filePath, 'utf8');
        const fileName = path.basename(filePath);
        
        mainWindow.webContents.send('open-jsx-file', {
            filePath,
            fileName,
            content
        });
    }
}

// IPC 事件处理
ipcMain.handle('read-jsx-file', async (event, filePath) => {
    try {
        const content = fs.readFileSync(filePath, 'utf8');
        return { success: true, content };
    } catch (error) {
        return { success: false, error: error.message };
    }
});

ipcMain.handle('execute-jsx', async (event, jsxCode, fileName) => {
    try {
        // 这里集成JSX执行逻辑
        const babel = require('@babel/core');
        const presetReact = require('@babel/preset-react');
        
        const result = babel.transformSync(jsxCode, {
            presets: [
                [presetReact, {
                    runtime: 'classic'
                }]
            ],
            filename: fileName
        });

        // 创建执行环境
        const jsCode = createExecutionEnvironment(result.code);
        
        // 捕获输出
        let output = [];
        let renderResults = [];
        
        const originalConsoleLog = console.log;
        console.log = (...args) => {
            output.push(args.join(' '));
            originalConsoleLog(...args);
        };

        // 模拟render函数
        global.render = (element) => {
            renderResults.push(element);
            return element;
        };

        // 执行代码
        eval(jsCode);
        
        // 恢复console.log
        console.log = originalConsoleLog;
        
        return {
            success: true,
            output: output.join('\n'),
            renderResults
        };
    } catch (error) {
        return {
            success: false,
            error: error.message
        };
    }
});

function createExecutionEnvironment(transformedCode) {
    return `
// 模拟React环境
const React = {
    createElement: function(type, props, ...children) {
        if (typeof type === 'string') {
            return {
                type: type,
                props: props || {},
                children: children.flat()
            };
        } else if (typeof type === 'function') {
            return type(props || {});
        }
        return null;
    },
    Fragment: function(props) {
        return props.children;
    }
};

const jsx = React.createElement;
const jsxs = React.createElement;

global.React = React;

// 执行转换后的代码
${transformedCode}
    `;
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});

app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
        createWindow();
    }
});

// 处理文件拖拽
app.on('open-file', (event, filePath) => {
    event.preventDefault();
    if (mainWindow) {
        const content = fs.readFileSync(filePath, 'utf8');
        const fileName = path.basename(filePath);
        mainWindow.webContents.send('open-jsx-file', {
            filePath,
            fileName,
            content
        });
    }
});