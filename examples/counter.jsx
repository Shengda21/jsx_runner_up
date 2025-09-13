function Counter() {
    const [count, setCount] = React.useState(0);
    const [step, setStep] = React.useState(1);

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '100vh',
            backgroundColor: '#f0f2f5',
            fontFamily: 'Arial, sans-serif'
        }}>
            <div style={{
                backgroundColor: 'white',
                padding: '40px',
                borderRadius: '20px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                textAlign: 'center',
                minWidth: '300px'
            }}>
                <h1 style={{
                    fontSize: '2.5em',
                    color: '#333',
                    marginBottom: '20px'
                }}>
                    🔢 计数器
                </h1>
                
                <div style={{
                    fontSize: '4em',
                    fontWeight: 'bold',
                    color: '#007bff',
                    margin: '30px 0',
                    padding: '20px',
                    backgroundColor: '#f8f9fa',
                    borderRadius: '15px'
                }}>
                    {count}
                </div>

                <div style={{
                    display: 'flex',
                    gap: '10px',
                    justifyContent: 'center',
                    marginBottom: '20px'
                }}>
                    <button
                        onClick={() => setCount(count - step)}
                        style={{
                            padding: '15px 25px',
                            fontSize: '18px',
                            backgroundColor: '#dc3545',
                            color: 'white',
                            border: 'none',
                            borderRadius: '10px',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease'
                        }}
                    >
                        - {step}
                    </button>
                    
                    <button
                        onClick={() => setCount(0)}
                        style={{
                            padding: '15px 25px',
                            fontSize: '18px',
                            backgroundColor: '#6c757d',
                            color: 'white',
                            border: 'none',
                            borderRadius: '10px',
                            cursor: 'pointer'
                        }}
                    >
                        重置
                    </button>
                    
                    <button
                        onClick={() => setCount(count + step)}
                        style={{
                            padding: '15px 25px',
                            fontSize: '18px',
                            backgroundColor: '#28a745',
                            color: 'white',
                            border: 'none',
                            borderRadius: '10px',
                            cursor: 'pointer'
                        }}
                    >
                        + {step}
                    </button>
                </div>

                <div style={{ marginTop: '30px' }}>
                    <label style={{
                        display: 'block',
                        marginBottom: '10px',
                        color: '#666',
                        fontSize: '16px'
                    }}>
                        步长设置:
                    </label>
                    <input
                        type="number"
                        value={step}
                        onChange={(e) => setStep(parseInt(e.target.value) || 1)}
                        min="1"
                        style={{
                            padding: '10px',
                            fontSize: '16px',
                            border: '2px solid #ddd',
                            borderRadius: '8px',
                            width: '100px',
                            textAlign: 'center'
                        }}
                    />
                </div>
            </div>
        </div>
    );
}

export default Counter;