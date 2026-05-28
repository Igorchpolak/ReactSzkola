import { useState } from "react";

function ThemeButton({mySetDark}){
  return(
    <button onClick={mySetDark}>
      Zmień motyw
    </button>
  );
}

function TextInput({myText,mySetText}){
  return(
    <>
      <input value={myText} onChange={mySetText} placeholder="Wpisz tekst..."/>
    </>
  );
}

function TextInfo({myText,myDark}){
  return(
    <>
      <p>Tekst:{myText}</p>
      <p>Liczba znaków:{myText.length}</p>
      <p>Motyw:{myDark ? "Ciemny" : "Jasny"}</p>
    </>
  );
}

export default function App() {
  const [text, setText] = useState("");
  const [dark, setDark] = useState(false);

  return (
    <div style={{ background: dark ? "black" : "white", color: dark ? "white" : "black", padding: "20px" }}>
      <h2>Edytor tekstu</h2>
      <TextInput myText={text} mySetText={(e)=>setText(e.target.value)}/>
      <ThemeButton mySetDark={()=>setDark(d=>!d)}/>
      <TextInfo myText={text} myDark={dark}/>
    </div>
  );
}