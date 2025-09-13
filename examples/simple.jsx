// 简单的JSX示例
const greeting = <h1>Hello World from JSX!</h1>;

console.log('简单JSX示例:');
render(greeting);

// 带属性的元素
const styledDiv = (
    <div className="container" id="main">
        <p style={{color: 'blue', fontSize: '16px'}}>
            这是一个带样式的段落
        </p>
    </div>
);

render(styledDiv);