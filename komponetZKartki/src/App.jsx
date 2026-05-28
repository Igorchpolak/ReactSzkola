import { useState } from 'react'

function Counter({count,onIncrement,onDecrement}) {
  
      return (
        <>
          <h1>{count}</h1>
          <button onClick={onIncrement}>Increment</button>
          <button onClick={onDecrement}>Decrement</button>
        </>
      )
    }

function App() {
  const [count, setCount] = useState(0);

  

  return (
    <Counter
      count={count}
      onIncrement={() => setCount(c => c + 1)}
      onDecrement={() => setCount(c => c - 1)}
    />
  );
}

export default App