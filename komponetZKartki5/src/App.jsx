import { useState } from "react";

function MyButton({myOnClick}){
  return(
    <button onClick={myOnClick}>
    Przełącz tryb
  </button>
  )
}

function Container({myState, mySetState}){
  return(
    <div style={{ background: myState ? "black" : "white", color: myState ? "white" : "black", padding: "20px" }}>
      <h2>Tryb: {myState ? "Ciemny" : "Jasny"}</h2>
      <MyButton myOnClick={mySetState}/>
    </div>
  )
}

export default function App() {
  const [dark, setDark] = useState(false);

  return (
    <Container myState={dark} mySetState={() => setDark(d => !d)}/>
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