// 测试JSX文件
const App = () => {
    return (
        <div>
            <h1>Hello JSX Runner!</h1>
            <p>这是一个测试组件</p>
            <button onClick={() => console.log('按钮被点击!')}>
                点击我
            </button>
        </div>
    );
};

const Welcome = ({ name }) => {
    return <h2>欢迎, {name}!</h2>;
};

// 渲染组件
console.log('=== JSX Runner 测试 ===');
render(<App />);
render(<Welcome name="用户" />);

console.log('JSX文件执行完成!');