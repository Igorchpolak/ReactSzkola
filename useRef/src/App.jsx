import { useState, useRef } from "react";

function App() {
  const [status, setStatus] = useState("idle");
  const timerRef = useRef(null);

  const start = () => {
    setStatus("loading");
    timerRef.current = setTimeout(() => {
      setStatus("done");
    }, 3000);
  };

  const cancel = () => {
    clearTimeout(timerRef.current);
    setStatus("idle");
  };

  return (
    <>
      <div>Status: {status}</div>
      <button onClick={start} disabled={status === "loading"}>
        Start
      </button>
      <button onClick={cancel}>Anuluj</button>
    </>
  );
}
export default App;