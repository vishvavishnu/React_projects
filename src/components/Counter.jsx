import { useState, useEffect } from 'react';

export const Counter = () => {
  const [count, setCount] = useState(0);
  const [autoCount, setAutoCount] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        setAutoCount((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  return (
    <div className="example-card">
      <h3>Counter Examples</h3>
      
      <div className="counter-section">
        <h4>Manual Counter</h4>
        <div className="counter-controls">
          <button onClick={() => setCount(prev => prev - 1)}>-</button>
          <span>{count}</span>
          <button onClick={() => setCount(prev => prev + 1)}>+</button>
        </div>
      </div>

      <div className="counter-section">
        <h4>Auto Counter</h4>
        <div className="counter-controls">
          <button onClick={() => setIsRunning(!isRunning)}>
            {isRunning ? 'Stop' : 'Start'}
          </button>
          <span>{autoCount}</span>
          <button onClick={() => setAutoCount(0)}>Reset</button>
        </div>
      </div>
    </div>
  );
};