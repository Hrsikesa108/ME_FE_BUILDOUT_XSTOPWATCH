import { useState, useEffect } from 'react';

function App() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let intervalId;
    if (isRunning) {
      intervalId = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    }
    return () => clearInterval(intervalId);
  }, [isRunning]);

  const startStop = () => {
    setIsRunning(!isRunning);
  };

  const reset = () => {
    setTime(0);
    setIsRunning(false);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', maxWidth: '400px', margin: '0 auto', padding: '20px' }}>
      <h1>Stopwatch</h1>
      <p>Time: {formatTime(time)}</p>
      <div style={{ marginTop: '10px' }}>
        <button
          onClick={startStop}
          style={{ padding: '8px 16px', marginRight: '8px', backgroundColor: isRunning ? '#dc3545' : '#28a745', color: 'white', border: 'none', cursor: 'pointer' }}
        >
          {isRunning ? 'Stop' : 'Start'}
        </button>
        <button
          onClick={reset}
          style={{ padding: '8px 16px', backgroundColor: '#6c757d', color: 'white', border: 'none', cursor: 'pointer' }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default App;