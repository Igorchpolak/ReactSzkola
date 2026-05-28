import { useState } from "react";

function TextActions({myText,mySetText}){

  function stulejka() {
  const tempText = [...myText];
    const newText = tempText.filter(literka => {
    return literka < "0" || literka > "9"; 
  });
  mySetText(newText.join(""));
}

  return(<>
    <button onClick={stulejka}>usuń liczby</button>
  </>)
}

export default function App() {
  const [text, setText] = useState("");
  const [dark, setDark] = useState(false);
  const tempText=[...text]

  return (
    <div style={{ background: dark ? "black" : "white", color: dark ? "white" : "black", padding: "20px" }}>
      <h2>Edytor tekstu</h2>
        <input value={text} onChange={(e)=>setText(e.target.value)} placeholder="Wpisz tekst..."/>
        <button onClick={()=>setDark(d=>!d)}>
          Zmień motyw
        </button>
        <TextActions myText={text} mySetText={setText}/>
        <p>Tekst:{text}</p>
        <p>Liczba znaków:{text.length}</p>
        <p>Motyw:{dark ? "Ciemny" : "Jasny"}</p>
    </div>
  );
}