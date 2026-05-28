import { useState } from "react";

function TextInput({myValue,myOnChange}){
  return(
    <><input value={myValue} onChange={myOnChange}/></>
  )
}

function TextInfo({myText}){
  return(
    <p>Długość tekstu: {myText.length}</p>
  )
}

export default function App() {
  const [text, setText] = useState("");

  return (
    <div>
      <TextInput myValue={text} myOnChange={(e) => setText(e.target.value)}/>
      <TextInfo myText={text}/>
    </div>
  );
}
// App
//  ├── TextInput
//  └── TextInfo
// Wymagania
// App przechowuje stan text
// TextInput:
// wyświetla input
// dostaje value i onChange przez props
// TextInfo:
// wyświetla długość tekstu
// dostaje text przez props

// import { useState } from "react";

// export default function App() {
//   const [dark, setDark] = useState(false);

//   return (
//     <div style={{ background: dark ? "black" : "white", color: dark ? "white" : "black", padding: "20px" }}>
//       <h2>Tryb: {dark ? "Ciemny" : "Jasny"}</h2>
//       <button onClick={() => setDark(d => !d)}>
//         Przełącz tryb
//       </button>
//     </div>
//   );
// }

// // Podziel aplikację na dwa komponenty:

// // App
// //  └── ThemeButton
// // Wymagania
// // App przechowuje stan dark
// // ThemeButton zawiera przycisk
// // ThemeButton dostaje przez props:
// // aktualny tryb (dark)
// // funkcję do zmiany trybu