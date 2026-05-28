import { useState, useEffect, useRef } from "react";

export default function App() {
  const [text, setText] = useState("");
  const [time, setTime] = useState(0);

  const prevTextRef = useRef("");
  const inputRef = useRef(null);
  const textRef = useRef("");

  //focus po starcie i po czyszczeniu
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  // synchronizacja tekstu
  useEffect(() => {
    textRef.current = text;

    // if (!text) {
    //   setTime(0);
    // }
  }, [text]);

  // timer (liczenie czasu)
  useEffect(() => {
    const id = setInterval(() => {
      if (textRef.current) {
        setTime(t => t + 1);
      }
    }, 1000);

    return () => clearInterval(id);
  }, []);

  // timeout (auto czyszczenie po 4s)
  useEffect(() => {
    if (!text) return;

    const timeoutId = setTimeout(() => {
      prevTextRef.current = textRef.current; // zapis poprzedniego tekstu
      setText("");                           // czyszczenie inputa
      setTime(0);                            // reset czasu

      // focus po wyczyszczeniu
      inputRef.current.focus();
    }, 4000);

    return () => clearTimeout(timeoutId);
  }, [text]);

  return (
    <div>
      <input
        ref={inputRef}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Wpisz tekst..."
      />

      <p>Aktualny tekst: {text}</p>
      <p>Poprzedni tekst: {prevTextRef.current}</p>
      <p>Czas: {time}s</p>
    </div>
  );
}

 //jezeli warunkujemy cos refem to mamy zawsze do dyspozycji aktualna wartosc refa
//chociaz effect odpala sie raz to timer co sekunde dostake aktualna wartosc refa
//dla text zegar nie bedzie starowal.
 