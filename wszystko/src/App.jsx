import { useState } from "react";

function ThemeButton({myOnClick}){
  return(
  <>
    <input type="checkbox" onChange={myOnClick}/>
  </>
  )
}



export default function App() {
  const [dark, setDark] = useState(false);

  const ChangeMode = () => setDark(d => !d)

  return (
    <div style={{ background: dark ? "black" : "white", color: dark ? "white" : "black", padding: "20px" }}>
      <h2>Tryb: {dark ? "Ciemny" : "Jasny"}</h2>
      <ThemeButton myOnClick={ChangeMode}/>
    </div>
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