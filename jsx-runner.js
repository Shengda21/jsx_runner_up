#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// 内置的Babel转换器
const babel = require('@babel/core');
const presetReact = require('@babel/preset-react');

class JSXRunner {
    constructor() {
        this.showHelp();
    }

    showHelp() {
        console.log(`
JSX Runner - 绿色版JSX文件执行器
使用方法:
  jsx-runner <文件名.jsx>
  jsx-runner --help

示例:
  jsx-runner app.jsx
  jsx-runner components/Button.jsx

支持的JSX语法:
  - React组件
  - JSX标签
  - 自动转换为JavaScript并执行
        `);
    }

    async runJSX(filePath) {
        try {
            // 检查文件是否存在
            if (!fs.existsSync(filePath)) {
                console.error(`错误: 文件 "${filePath}" 不存在`);
                process.exit(1);
            }

            // 读取JSX文件
            const jsxCode = fs.readFileSync(filePath, 'utf8');
            console.log(`正在运行: ${filePath}`);

            // 使用Babel转换JSX
            const result = babel.transformSync(jsxCode, {
                presets: [
                    [presetReact, {
                        runtime: 'classic'
                    }]
                ],
                filename: filePath
            });

            // 创建临时执行环境
            const jsCode = this.wrapCode(result.code);

            // 执行转换后的代码
            eval(jsCode);

        } catch (error) {
            console.error('执行错误:', error.message);
            process.exit(1);
        }
    }

    wrapCode(transformedCode) {
        return `
// 模拟React环境
const React = {
    createElement: function(type, props, ...children) {
        if (typeof type === 'string') {
            // HTML元素
            return {
                type: type,
                props: props || {},
                children: children.flat()
            };
        } else if (typeof type === 'function') {
            // React组件
            return type(props || {});
        }
        return null;
    },
    Fragment: function(props) {
        return props.children;
    }
};

// JSX运行时
const jsx = React.createElement;
const jsxs = React.createElement;

// 简单的渲染函数
function render(element, container = 'console') {
    if (container === 'console') {
        console.log('渲染结果:');
        console.log(JSON.stringify(element, null, 2));
    }
    return element;
}

// 导出常用函数供JSX文件使用
global.React = React;
global.render = render;
global.console = console;

// 执行转换后的代码
${transformedCode}
        `;
    }
}

// 主程序入口
function main() {
    const args = process.argv.slice(2);
    
    if (args.length === 0 || args[0] === '--help' || args[0] === '-h') {
        new JSXRunner();
        return;
    }

    const filePath = args[0];
    const runner = new JSXRunner();
    runner.runJSX(filePath);
}

// 如果直接运行此文件
if (require.main === module) {
    main();
}

module.exports = JSXRunner;