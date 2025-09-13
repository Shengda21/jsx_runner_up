# JSX Runner

一个用于运行 JSX 文件的桌面应用程序。

## 功能特性

- 支持直接运行 JSX 文件
- 内置 React 支持
- 简洁的用户界面
- 跨平台支持

## 快速开始

### 方法1：下载可执行文件（推荐）

1. 访问 [Releases 页面](https://github.com/Shengda21/jsx_runner_up/releases)
2. 下载最新版本的 `JSX-Runner-Portable.zip`
3. 解压缩文件
4. 运行 `JSX Runner.exe`

### 方法2：从源码构建

1. 克隆仓库：
   ```bash
   git clone https://github.com/Shengda21/jsx_runner_up.git
   cd jsx_runner_up
   ```

2. 安装依赖：
   ```bash
   npm install
   ```

3. 构建应用：
   ```bash
   npm run build
   ```

4. 运行应用：
   ```bash
   npm start
   ```

## 使用说明

1. 启动 JSX Runner
2. 选择或创建 JSX 文件
3. 点击运行按钮
4. 查看结果

## 示例文件

项目包含了一些示例 JSX 文件，位于 `examples/` 目录：

- `hello-world.jsx` - 基础 Hello World 示例
- `counter.jsx` - 计数器组件示例
- `todo-app.jsx` - 待办事项应用示例

## 技术栈

- Electron
- React
- Babel
- Node.js

## 贡献

欢迎提交 Issue 和 Pull Request！

## 许可证

MIT License

## 更新日志

### v1.0.0
- 初始版本发布
- 支持基础 JSX 文件运行
- 包含示例文件