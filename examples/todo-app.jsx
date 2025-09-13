function TodoApp() {
    const [todos, setTodos] = React.useState([
        { id: 1, text: '学习 React', completed: false },
        { id: 2, text: '使用 JSX Runner', completed: true },
        { id: 3, text: '构建应用', completed: false }
    ]);
    const [inputValue, setInputValue] = React.useState('');

    const addTodo = () => {
        if (inputValue.trim()) {
            setTodos([...todos, {
                id: Date.now(),
                text: inputValue,
                completed: false
            }]);
            setInputValue('');
        }
    };

    const toggleTodo = (id) => {
        setTodos(todos.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    };

    const deleteTodo = (id) => {
        setTodos(todos.filter(todo => todo.id !== id));
    };

    return (
        <div style={{
            maxWidth: '600px',
            margin: '0 auto',
            padding: '20px',
            fontFamily: 'Arial, sans-serif'
        }}>
            <h1 style={{
                textAlign: 'center',
                color: '#333',
                marginBottom: '30px'
            }}>
                📝 Todo 应用
            </h1>
            
            <div style={{
                display: 'flex',
                marginBottom: '20px',
                gap: '10px'
            }}>
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addTodo()}
                    placeholder="添加新任务..."
                    style={{
                        flex: 1,
                        padding: '12px',
                        border: '2px solid #ddd',
                        borderRadius: '8px',
                        fontSize: '16px'
                    }}
                />
                <button
                    onClick={addTodo}
                    style={{
                        padding: '12px 24px',
                        backgroundColor: '#007bff',
                        color: 'white',
                        border: 'none',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontSize: '16px'
                    }}
                >
                    添加
                </button>
            </div>

            <div>
                {todos.map(todo => (
                    <div
                        key={todo.id}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            padding: '15px',
                            margin: '10px 0',
                            backgroundColor: todo.completed ? '#f8f9fa' : 'white',
                            border: '1px solid #ddd',
                            borderRadius: '8px',
                            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                        }}
                    >
                        <input
                            type="checkbox"
                            checked={todo.completed}
                            onChange={() => toggleTodo(todo.id)}
                            style={{ marginRight: '15px' }}
                        />
                        <span
                            style={{
                                flex: 1,
                                textDecoration: todo.completed ? 'line-through' : 'none',
                                color: todo.completed ? '#666' : '#333',
                                fontSize: '16px'
                            }}
                        >
                            {todo.text}
                        </span>
                        <button
                            onClick={() => deleteTodo(todo.id)}
                            style={{
                                padding: '8px 12px',
                                backgroundColor: '#dc3545',
                                color: 'white',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                fontSize: '14px'
                            }}
                        >
                            删除
                        </button>
                    </div>
                ))}
            </div>

            <div style={{
                marginTop: '30px',
                textAlign: 'center',
                color: '#666'
            }}>
                总计: {todos.length} 项任务，
                已完成: {todos.filter(t => t.completed).length} 项
            </div>
        </div>
    );
}

export default TodoApp;