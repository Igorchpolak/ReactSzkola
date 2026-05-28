import { useState } from 'react'


function Item({name,onRemove}) {
  
      return (
        <li>
          {name} <button onClick={onRemove}>Usuń </button>
        </li>
      )
    }

function App() {
  const [rowery, setRowery] = useState([
    "Górski",
    "Miejski",
    "Elektryczny",
    "Szosa",
  ]);

  return (
    <>
      <ol>
        {rowery.map((pole, index) => (
          // <Item name={pole}/>
          <Item name={pole} onRemove={() => setRowery(rowery.filter((_, i) => i !== index))}/>

        ))}
      </ol>
    </>
  );
}

export default App