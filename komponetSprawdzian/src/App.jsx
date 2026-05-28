import { useEffect, useState, useRef } from "react";

const App = () => {
  const [status, setStatus] = useState('nieaktywny');
  const [czas, setCzas] = useState(0);

  const poprzedniStatusRef = useRef('');
  const statusRef = useRef(status);
  const timeoutRef = useRef(null);

  useEffect(() => {
    statusRef.current = status;
  }, [status]);

  useEffect(() => {
    let interval;
    if (status === 'aktywny') {
      interval = setInterval(() => {
        setCzas(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [status]);

  const handleklikniecie = () => {
    poprzedniStatusRef.current = status;
    setCzas(0);
    setStatus('aktywny');

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      poprzedniStatusRef.current = statusRef.current;
      setStatus('nieaktywny');
    }, 3000);
  };

  return (
    <div style={{ marginTop: '20px' }}>
      <button onClick={handleklikniecie}>przycisk</button>
      <div>
        <p>status: {status}</p>
        <p>poprzedni status: {poprzedniStatusRef.current}</p>
        <p>czas: {czas}</p>
      </div>
    </div>
  );
};

export default App;