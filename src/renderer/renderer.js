const { ipcRenderer } = require('electron');
const fs = require('fs');
const path = require('path');

class JSXRunner {
    constructor() {
        this.tabs = new Map();
        this.activeTabId = null;
        this.tabCounter = 0;
        
        this.initializeUI();
        this.setupEventListeners();
        this.createWelcomeTab();
    }

    initializeUI() {
        this.tabsContainer = document.getElementById('tabsContainer');
        this.tabContent = document.getElementById('tabContent');
        this.newTabBtn = document.getElementById('newTabBtn');
        this.dragOverlay = document.getElementById('dragOverlay');
    }

    setupEventListeners() {
        // 新建标签页按钮
        this.newTabBtn.addEventListener('click', () => {
            this.createWelcomeTab();
        });

        // 文件拖拽
        document.addEventListener('dragover', (e) => {
            e.preventDefault();
            this.dragOverlay.classList.add('active');
        });

        document.addEventListener('dragleave', (e) => {
            if (e.clientX === 0 && e.clientY === 0) {
                this.dragOverlay.classList.remove('active');
            }
        });

        document.addEventListener('drop', (e) => {
            e.preventDefault();
            this.dragOverlay.classList.remove('active');
            
            const files = Array.from(e.dataTransfer.files);
            files.forEach(file => {
                if (file.name.endsWith('.jsx') || file.name.endsWith('.js')) {
                    this.openJSXFile(file.path, file.name);
                }
            });
        });

        // IPC 事件监听
        ipcRenderer.on('new-tab', () => {
            this.createWelcomeTab();
        });

        ipcRenderer.on('open-jsx-file', (event, data) => {
            this.openJSXFile(data.filePath, data.fileName, data.content);
        });
    }

    createWelcomeTab() {
        const tabId = `tab-${++this.tabCounter}`;
        const tab = this.createTab(tabId, '欢迎', false);
        const content = this.createWelcomeContent(tabId);
        
        this.tabs.set(tabId, {
            element: tab,
            content: content,
            title: '欢迎',
            isWelcome: true
        });

        this.switchToTab(tabId);
    }

    createJSXTab(fileName, filePath, jsxContent) {
        const tabId = `tab-${++this.tabCounter}`;
        const tab = this.createTab(tabId, fileName, true);
        const content = this.createJSXEditorContent(tabId, fileName, jsxContent);
        
        this.tabs.set(tabId, {
            element: tab,
            content: content,
            title: fileName,
            filePath: filePath,
            isWelcome: false
        });

        this.switchToTab(tabId);
        return tabId;
    }

    createTab(tabId, title, closable) {
        const tab = document.createElement('div');
        tab.className = 'tab';
        tab.dataset.tabId = tabId;
        
        const titleSpan = document.createElement('span');
        titleSpan.className = 'tab-title';
        titleSpan.textContent = title;
        tab.appendChild(titleSpan);

        if (closable) {
            const closeBtn = document.createElement('button');
            closeBtn.className = 'tab-close';
            closeBtn.innerHTML = '×';
            closeBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.closeTab(tabId);
            });
            tab.appendChild(closeBtn);
        }

        tab.addEventListener('click', () => {
            this.switchToTab(tabId);
        });

        this.tabsContainer.appendChild(tab);
        return tab;
    }

    createWelcomeContent(tabId) {
        const content = document.createElement('div');
        content.className = 'tab-content';
        content.dataset.tabId = tabId;
        
        content.innerHTML = `
            <div class="welcome-page">
                <h1 class="welcome-title">JSX Runner</h1>
                <p class="welcome-subtitle">绿色版JSX文件执行器</p>
                <div class="welcome-actions">
                    <button class="btn btn-primary" id="openFileBtn-${tabId}">打开JSX文件</button>
                    <button class="btn btn-secondary" id="openExampleBtn-${tabId}">打开示例</button>
                </div>
            </div>
        `;

        // 添加事件监听
        content.querySelector(`#openFileBtn-${tabId}`).addEventListener('click', () => {
            this.openFileDialog();
        });

        content.querySelector(`#openExampleBtn-${tabId}`).addEventListener('click', () => {
            this.openExample();
        });

        this.tabContent.appendChild(content);
        return content;
    }

    createJSXEditorContent(tabId, fileName, jsxContent = '') {
        const content = document.createElement('div');
        content.className = 'tab-content';
        content.dataset.tabId = tabId;
        
        content.innerHTML = `
            <div class="jsx-editor-page">
                <div class="editor-toolbar">
                    <button class="btn btn-primary" id="runBtn-${tabId}">运行 JSX</button>
                    <button class="btn btn-secondary" id="clearBtn-${tabId}">清空输出</button>
                    <span style="margin-left: auto; font-size: 12px; color: #666;">${fileName}</span>
                </div>
                <div class="editor-container">
                    <div class="editor-panel">
                        <div class="editor-header">JSX 代码</div>
                        <textarea class="code-editor" id="editor-${tabId}" placeholder="在这里输入你的JSX代码...">${jsxContent}</textarea>
                    </div>
                    <div class="output-panel">
                        <div class="editor-header">运行结果</div>
                        <div class="output-content" id="output-${tabId}"></div>
                    </div>
                </div>
            </div>
        `;

        // 添加事件监听
        content.querySelector(`#runBtn-${tabId}`).addEventListener('click', () => {
            this.runJSX(tabId);
        });

        content.querySelector(`#clearBtn-${tabId}`).addEventListener('click', () => {
            this.clearOutput(tabId);
        });

        this.tabContent.appendChild(content);
        return content;
    }

    switchToTab(tabId) {
        // 移除所有活动状态
        document.querySelectorAll('.tab').forEach(tab => {
            tab.classList.remove('active');
        });
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });

        // 激活选中的标签页
        const tab = this.tabs.get(tabId);
        if (tab) {
            tab.element.classList.add('active');
            tab.content.classList.add('active');
            this.activeTabId = tabId;
        }
    }

    closeTab(tabId) {
        const tab = this.tabs.get(tabId);
        if (tab) {
            tab.element.remove();
            tab.content.remove();
            this.tabs.delete(tabId);

            // 如果关闭的是当前活动标签页，切换到其他标签页
            if (this.activeTabId === tabId) {
                const remainingTabs = Array.from(this.tabs.keys());
                if (remainingTabs.length > 0) {
                    this.switchToTab(remainingTabs[remainingTabs.length - 1]);
                } else {
                    this.createWelcomeTab();
                }
            }
        }
    }

    async openFileDialog() {
        // 通过主进程打开文件对话框
        const { ipcRenderer } = require('electron');
        // 这里可以发送消息给主进程来打开文件对话框
        // 暂时使用input元素作为替代
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.jsx,.js';
        input.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    this.openJSXFile(file.path || file.name, file.name, e.target.result);
                };
                reader.readAsText(file);
            }
        });
        input.click();
    }

    openExample() {
        const exampleCode = `// JSX Runner 示例
console.log('=== JSX Runner 示例 ===');

// 1. 基本JSX元素
const title = <h1>Hello JSX Runner!</h1>;
render(title);

// 2. React组件
const Button = ({ text, color = 'blue' }) => {
    return (
        <button 
            style={{backgroundColor: color, color: 'white', padding: '8px 16px', border: 'none', borderRadius: '4px'}}
            onClick={() => console.log(\`\${text} 被点击了!\`)}
        >
            {text}
        </button>
    );
};

// 3. 复杂组件
const App = () => {
    const items = ['苹果', '香蕉', '橙子'];
    
    return (
        <div style={{padding: '20px'}}>
            <h2>我的应用</h2>
            <Button text="主要按钮" color="blue" />
            <Button text="次要按钮" color="green" />
            
            <h3>水果列表:</h3>
            <ul>
                {items.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>
        </div>
    );
};

// 渲染组件
render(<App />);

console.log('示例运行完成!');`;

        this.createJSXTab('示例.jsx', null, exampleCode);
    }

    openJSXFile(filePath, fileName, content) {
        // 如果内容未提供，尝试读取文件
        if (!content && filePath) {
            try {
                content = require('fs').readFileSync(filePath, 'utf8');
            } catch (error) {
                console.error('读取文件失败:', error);
                return;
            }
        }

        this.createJSXTab(fileName, filePath, content);
    }

    async runJSX(tabId) {
        const editor = document.getElementById(`editor-${tabId}`);
        const output = document.getElementById(`output-${tabId}`);
        
        if (!editor || !output) return;

        const jsxCode = editor.value.trim();
        if (!jsxCode) {
            output.innerHTML = '<div class="error-message">请输入JSX代码</div>';
            return;
        }

        output.innerHTML = '<div style="color: #666;">正在执行...</div>';

        try {
            const result = await ipcRenderer.invoke('execute-jsx', jsxCode, `tab-${tabId}.jsx`);
            
            if (result.success) {
                let outputHTML = '';
                
                if (result.output) {
                    outputHTML += `<div class="render-result">
                        <strong>控制台输出:</strong>
                        <pre>${result.output}</pre>
                    </div>`;
                }

                if (result.renderResults && result.renderResults.length > 0) {
                    result.renderResults.forEach((renderResult, index) => {
                        outputHTML += `<div class="render-result">
                            <strong>渲染结果 ${index + 1}:</strong>
                            <pre>${JSON.stringify(renderResult, null, 2)}</pre>
                        </div>`;
                    });
                }

                if (!outputHTML) {
                    outputHTML = '<div style="color: #666;">代码执行完成，无输出</div>';
                }

                output.innerHTML = outputHTML;
            } else {
                output.innerHTML = `<div class="error-message">
                    <strong>执行错误:</strong><br>
                    ${result.error}
                </div>`;
            }
        } catch (error) {
            output.innerHTML = `<div class="error-message">
                <strong>执行失败:</strong><br>
                ${error.message}
            </div>`;
        }
    }

    clearOutput(tabId) {
        const output = document.getElementById(`output-${tabId}`);
        if (output) {
            output.innerHTML = '';
        }
    }
}

// 初始化应用
document.addEventListener('DOMContentLoaded', () => {
    new JSXRunner();
});