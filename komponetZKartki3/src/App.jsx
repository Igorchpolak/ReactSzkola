import { useState } from 'react'


function MyInput({myText,mySetText}) {
      return (
        <>
        <h1>test</h1>
        <input value={myText} onChange={mySetText} />
        </>
      )
    }


function App() {
  const [text, setText] = useState(["test"]);

  const myMySetText = e => setText(e.target.value)
  
  return (
    <>
      <MyInput myText={text} mySetText={myMySetText}/>

      <p>Tekst: {text}</p>
    </>
  );
}

export default App