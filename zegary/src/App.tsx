import { useState, useEffect } from 'react';

 function App() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());
  const [counter, setCounter] = useState(0);

   useEffect(() => {
    const timerId = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 2000);
    const counterEffect = setInterval(() => {
      setCounter(counter+2);
    }, 2000);
  }, [counter]);

  return (
    <>
     <h1>{time}</h1>
     <h1>{counter}</h1>
     <div>
      {counter >= 10 ? <button style={{width:"10em", height:"10em",backgroundColor:"red"}}></button>: <></>}
     </div>
    </>
  );
} 

export default App
