import { useState } from "react";


export default function App() {
  const [time, setTime] = useState(0);
  const [myText, setMyText] = useState('');

  

  return (
    <>  

      <button>Kliknij mnie</button>
    
    </>
  );
}

// Podziel aplikację na dwa komponenty:

// App
//  └── ThemeButton
// Wymagania
// App przechowuje stan dark
// ThemeButton zawiera przycisk
// ThemeButton dostaje przez props:
// aktualny tryb (dark)
// funkcję do zmiany trybu