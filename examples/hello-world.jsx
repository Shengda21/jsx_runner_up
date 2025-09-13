function HelloWorld() {
    const [message, setMessage] = React.useState('Hello, JSX Runner!');
    const [count, setCount] = React.useState(0);
    
    const handleClick = () => {
        setCount(count + 1);
        setMessage(`你已经点击了 ${count + 1} 次！`);
    };
    
    return (
        <div style={{
            padding: '40px',
            textAlign: 'center',
            fontFamily: 'Arial, sans-serif',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            minHeight: '100vh',
            color: 'white'
        }}>
            <h1 style={{ fontSize: '3em', marginBottom: '20px' }}>
                🚀 JSX Runner
            </h1>
            <p style={{ fontSize: '1.5em', marginBottom: '30px' }}>
                {message}
            </p>
            <button 
                onClick={handleClick}
                style={{
                    padding: '15px 30px',
                    fontSize: '18px',
                    backgroundColor: '#ff6b6b',
                    color: 'white',
                    border: 'none',
                    borderRadius: '25px',
                    cursor: 'pointer',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                    transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
                onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
            >
                点击我 ({count})
            </button>
            <div style={{ marginTop: '40px' }}>
                <h3>✨ 特性展示</h3>
                <ul style={{ 
                    listStyle: 'none', 
                    padding: 0,
                    marginTop: '20px'
                }}>
                    <li style={{ margin: '10px 0' }}>✅ React Hooks 支持</li>
                    <li style={{ margin: '10px 0' }}>✅ 事件处理</li>
                    <li style={{ margin: '10px 0' }}>✅ 状态管理</li>
                    <li style={{ margin: '10px 0' }}>✅ JSX 语法</li>
                    <li style={{ margin: '10px 0' }}>✅ 样式支持</li>
                </ul>
            </div>
        </div>
    );
}

// 导出组件
export default HelloWorld;