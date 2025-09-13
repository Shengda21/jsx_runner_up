# JSX Runner - 绿色版JSX执行器

一个绿色版的JSX文件运行器，无需安装Node.js或其他依赖，可以直接在Windows 10/11上运行JSX文件。

## 特性

- ✅ 绿色版，单个exe文件
- ✅ 内置所有依赖，无需额外安装
- ✅ 支持完整的JSX语法
- ✅ 支持React组件
- ✅ 跨平台支持（主要针对Windows）

## 使用方法

### 1. 直接使用编译好的exe文件

```bash
jsx-runner.exe your-file.jsx
```

### 2. 查看帮助

```bash
jsx-runner.exe --help
```

## 示例

### 基本JSX
```jsx
// hello.jsx
const greeting = <h1>Hello World!</h1>;
render(greeting);
```

运行：
```bash
jsx-runner.exe hello.jsx
```

### React组件
```jsx
// component.jsx
const Button = ({ text, onClick }) => {
    return <button onClick={onClick}>{text}</button>;
};

const App = () => {
    return (
        <div>
            <h1>我的应用</h1>
            <Button text="点击我" onClick={() => console.log('clicked!')} />
        </div>
    );
};

render(<App />);
```

## 构建说明

如果你想自己构建exe文件：

### 1. 安装依赖
```bash
npm install
```

### 2. 构建exe文件
```bash
npm run build
```

这将生成 `jsx-runner.exe` 文件。

### 3. 测试
```bash
npm test
```

## 支持的JSX语法

- React元素: `<div>`, `<span>`, `<h1>` 等
- React组件: 函数组件和类组件
- JSX属性: `className`, `style`, `onClick` 等
- JSX表达式: `{variable}`, `{function()}` 等
- Fragment: `<>` 和 `<React.Fragment>`

## 文件结构

```
jsx-runner/
├── jsx-runner.js      # 主程序
├── jsx-runner.exe     # 编译后的可执行文件
├── package.json       # 项目配置
├── README.md         # 说明文档
└── examples/         # 示例文件
    ├── test.jsx
    └── simple.jsx
```

## 注意事项

1. 这是一个简化的JSX运行器，主要用于学习和测试
2. 不支持完整的React生态系统（如DOM操作、生命周期等）
3. 输出结果会显示在控制台中
4. 适合用于JSX语法学习和简单组件测试

## 许可证

MIT License