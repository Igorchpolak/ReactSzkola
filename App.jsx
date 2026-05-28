import { useState, useEffect, useRef } from "react";

export default function App() {
  const [text, setText] = useState("");
  const [time, setTime] = useState(0);

  const prevTextRef = useRef("");
  const inputRef = useRef(null);
  const textRef = useRef(""); // aktualny tekst dla timera

  // focus na start
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  // synchronizacja text → ref
  useEffect(() => {
    textRef.current = text;

    if (!text) {
      setTime(0);
    }
  }, [text]);

  // timer działa cały czas (tylko raz)
  useEffect(() => {
    const id = setInterval(() => {
      if (textRef.current) {
        setTime(t => t + 1);
      }
    }, 1000);

    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const id1 = setTimeout(() => {
      setText("");
      prevTextRef.current = text;
    }, 4000);

    return () => clearTimeout(id1);
  }, [text]);

  const handleConfirm = () => {
    if (!text) return;
  };

  return (
    <div>
      <input
        ref={inputRef}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Wpisz tekst..."
      />

      <button onClick={handleConfirm}>
        Zatwierdź
      </button>

      <p>Aktualny tekst: {text}</p>
      <p>Poprzedni tekst: {prevTextRef.current}</p>
      <p>Czas pisania: {time}s</p>
    </div>
  );
}