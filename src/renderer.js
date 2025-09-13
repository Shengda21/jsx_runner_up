const { ipcRenderer } = require('electron');

let currentFilePath = null;

// DOM元素
const dropZone = document.getElementById('drop-zone');
const reactRoot = document.getElementById('react-root');
const fileInfo = document.getElementById('file-info');
const fileName = document.getElementById('file-name');
const filePath = document.getElementById('file-path');
const codePreview = document.getElementById('code-preview');

// 防止默认拖拽行为
document.addEventListener('dragover', (e) => {
    e.preventDefault();
    e.stopPropagation();
});

document.addEventListener('drop', (e) => {
    e.preventDefault();
    e.stopPropagation();
});

// 拖拽区域事件
dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('drag-over');
});

dropZone.addEventListener('dragleave', (e) => {
    e.preventDefault();
    dropZone.classList.remove('drag-over');
});

dropZone.addEventListener('drop', async (e) => {
    e.preventDefault();
    dropZone.classList.remove('drag-over');
    
    const files = Array.from(e.dataTransfer.files);
    const jsxFile = files.find(file => 
        file.name.endsWith('.jsx') || file.name.endsWith('.js')
    );
    
    if (jsxFile) {
        await loadAndRenderFile(jsxFile.path);
    } else {
        showError('请拖拽JSX或JS文件！');
    }
});

// 选择文件
async function selectFile() {
    const result = await ipcRenderer.invoke('select-file');
    if (result.success) {
        await loadAndRenderFile(result.filePath);
    }
}

// 加载并渲染文件
async function loadAndRenderFile(filePath) {
    try {
        showMessage('正在加载文件...', 'info');
        
        const result = await ipcRenderer.invoke('read-file', filePath);
        if (!result.success) {
            throw new Error(result.error);
        }
        
        currentFilePath = filePath;
        const content = result.content;
        
        // 更新文件信息
        updateFileInfo(filePath, content);
        
        // 渲染JSX
        await renderJSX(content);
        
        showMessage('文件加载成功！', 'success');
        
    } catch (error) {
        console.error('加载文件失败:', error);
        showError(`加载文件失败: ${error.message}`);
    }
}

// 渲染JSX内容
async function renderJSX(jsxContent) {
    try {
        // 清空之前的渲染
        reactRoot.innerHTML = '';
        
        // 预处理JSX代码
        let processedCode = preprocessJSX(jsxContent);
        
        // 使用Babel转译JSX
        const transformedCode = Babel.transform(processedCode, {
            presets: ['react'],
            plugins: []
        }).code;
        
        // 创建安全的执行环境
        const executeCode = new Function(
            'React', 
            'ReactDOM', 
            'document', 
            'console',
            'setTimeout',
            'setInterval',
            'clearTimeout',
            'clearInterval',
            `
            try {
                ${transformedCode}
                
                // 如果代码中定义了默认导出的组件，尝试渲染它
                if (typeof exports !== 'undefined' && exports.default) {
                    ReactDOM.render(React.createElement(exports.default), document.getElementById('react-root'));
                }
                // 如果有App组件，渲染它
                else if (typeof App !== 'undefined') {
                    ReactDOM.render(React.createElement(App), document.getElementById('react-root'));
                }
                // 如果有其他组件，尝试渲染第一个React组件
                else {
                    const componentNames = Object.keys(this).filter(key => 
                        typeof this[key] === 'function' && 
                        key[0] === key[0].toUpperCase()
                    );
                    if (componentNames.length > 0) {
                        ReactDOM.render(React.createElement(this[componentNames[0]]), document.getElementById('react-root'));
                    }
                }
            } catch (error) {
                console.error('JSX执行错误:', error);
                document.getElementById('react-root').innerHTML = 
                    '<div class="error-message">JSX执行错误: ' + error.message + '</div>';
            }
            `
        );
        
        // 执行转译后的代码
        executeCode.call(
            window,
            React, 
            ReactDOM, 
            document, 
            console,
            setTimeout,
            setInterval,
            clearTimeout,
            clearInterval
        );
        
        // 显示渲染区域
        dropZone.classList.add('hidden');
        reactRoot.classList.remove('hidden');
        
    } catch (error) {
        console.error('JSX渲染错误:', error);
        showError(`JSX渲染错误: ${error.message}`);
    }
}

// 预处理JSX代码
function preprocessJSX(code) {
    // 移除import语句（因为我们已经加载了React）
    code = code.replace(/import\s+.*?from\s+['"][^'"]*['"];?\s*/g, '');
    
    // 处理export default
    code = code.replace(/export\s+default\s+/, 'window.DefaultComponent = ');
    
    // 处理export
    code = code.replace(/export\s+/, '');
    
    return code;
}

// 更新文件信息
function updateFileInfo(filePath, content) {
    fileName.textContent = filePath.split(/[/\\]/).pop();
    this.filePath.textContent = filePath;
    codePreview.textContent = content.length > 500 ? 
        content.substring(0, 500) + '...' : content;
    fileInfo.style.display = 'block';
}

// 清空渲染
function clearRender() {
    reactRoot.innerHTML = '';
    reactRoot.classList.add('hidden');
    dropZone.classList.remove('hidden');
    fileInfo.style.display = 'none';
    currentFilePath = null;
    clearMessages();
}

// 加载示例
function loadExample() {
    const exampleJSX = `
function App() {
    const [count, setCount] = React.useState(0);
    
    return React.createElement('div', {
        style: {
            padding: '20px',
            textAlign: 'center',
            fontFamily: 'Arial, sans-serif'
        }
    }, [
        React.createElement('h1', { key: 'title' }, 'Hello JSX Runner!'),
        React.createElement('p', { key: 'desc' }, '这是一个示例React组件'),
        React.createElement('div', {
            key: 'counter',
            style: { margin: '20px 0' }
        }, [
            React.createElement('p', { key: 'count' }, '计数: ' + count),
            React.createElement('button', {
                key: 'btn',
                onClick: () => setCount(count + 1),
                style: {
                    padding: '10px 20px',
                    fontSize: '16px',
                    backgroundColor: '#007bff',
                    color: 'white',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer'
                }
            }, '点击增加')
        ]),
        React.createElement('div', {
            key: 'features',
            style: { marginTop: '30px' }
        }, [
            React.createElement('h3', { key: 'features-title' }, '支持的特性:'),
            React.createElement('ul', {
                key: 'features-list',
                style: { textAlign: 'left', display: 'inline-block' }
            }, [
                React.createElement('li', { key: 'f1' }, 'React Hooks'),
                React.createElement('li', { key: 'f2' }, '事件处理'),
                React.createElement('li', { key: 'f3' }, '状态管理'),
                React.createElement('li', { key: 'f4' }, '样式支持')
            ])
        ])
    ]);
}

// 渲染组件
ReactDOM.render(React.createElement(App), document.getElementById('react-root'));
`;
    
    updateFileInfo('示例文件', exampleJSX);
    renderJSX(exampleJSX);
}

// 显示消息
function showMessage(message, type = 'info') {
    clearMessages();
    const messageDiv = document.createElement('div');
    messageDiv.className = type === 'success' ? 'success-message' : 
                          type === 'error' ? 'error-message' : 'info-message';
    messageDiv.textContent = message;
    document.querySelector('.render-area').appendChild(messageDiv);
    
    if (type !== 'error') {
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.parentNode.removeChild(messageDiv);
            }
        }, 3000);
    }
}

// 显示错误
function showError(message) {
    showMessage(message, 'error');
}

// 清空消息
function clearMessages() {
    const messages = document.querySelectorAll('.error-message, .success-message, .info-message');
    messages.forEach(msg => {
        if (msg.parentNode) {
            msg.parentNode.removeChild(msg);
        }
    });
}

// 应用就绪
ipcRenderer.on('app-ready', () => {
    console.log('JSX Runner 已就绪');
});

// 全局错误处理
window.addEventListener('error', (event) => {
    console.error('全局错误:', event.error);
    showError(`运行时错误: ${event.error.message}`);
});

// 导出函数到全局作用域
window.selectFile = selectFile;
window.clearRender = clearRender;
window.loadExample = loadExample;