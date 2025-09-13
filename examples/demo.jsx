// JSX Runner 完整演示
console.log('=== JSX Runner 功能演示 ===');

// 1. 基本JSX元素
const title = <h1>JSX Runner 演示</h1>;
render(title);

// 2. 带属性的元素
const styledDiv = (
    <div className="container" style={{color: 'blue', padding: '10px'}}>
        <p>这是一个带样式的段落</p>
    </div>
);
render(styledDiv);

// 3. React组件
const Button = ({ text, color = 'gray' }) => {
    return (
        <button 
            style={{backgroundColor: color, padding: '8px 16px'}}
            onClick={() => console.log(`${text} 被点击了!`)}
        >
            {text}
        </button>
    );
};

// 4. 复杂组件
const App = () => {
    const items = ['苹果', '香蕉', '橙子'];
    
    return (
        <div>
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

// 5. 条件渲染
const ConditionalComponent = ({ showMessage }) => {
    return (
        <div>
            {showMessage ? <p>消息显示中...</p> : <p>消息已隐藏</p>}
        </div>
    );
};

// 渲染所有组件
render(<Button text="独立按钮" color="red" />);
render(<App />);
render(<ConditionalComponent showMessage={true} />);
render(<ConditionalComponent showMessage={false} />);

console.log('演示完成!');