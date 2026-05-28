import { useState, useRef } from "react";
import 'bootstrap/dist/css/bootstrap.css';

export default function App() {
  const [tabela, setTabela] = useState(
    [    
    {id: 0, alt: "Mak", filename: "obraz1.jpg", category:1, downloads: 35},
    {id: 1, alt:"Bukiet", filename: "obraz2.jpg", category: 1, downloads: 43},
    {id: 2, alt:"Dalmatyńczyk", filename: "obraz3.jpg", category:2, downloads: 2},
    {id: 3, alt:"Świnka morska", filename: "obraz4.jpg", category:2, downloads: 53},
    {id: 4, alt:"Rotwailer", filename: "obraz5.jpg", category:2, downloads: 43},
    {id: 5, alt:"Audi", filename: "obraz6.jpg", category:3, downloads: 11},
    {id: 6, alt:"kotki", filename: "obraz7.jpg", category:2, downloads: 22},
    {id: 7, alt:"Róża", filename: "obraz8.jpg", category:1, downloads: 33},
    {id: 8, alt:"Świnka morska", filename: "obraz9.jpg", category:2, downloads: 123},
    {id: 9, alt:"Foksterier", filename: "obraz10.jpg", category:2, downloads: 22},
    {id: 10, alt:"Szczeniak", filename: "obraz11.jpg", category:2, downloads: 12},
    {id: 11, alt:"Garbus", filename: "obraz12.jpg", category:3, downloads: 321}
  ]
  )
 
  const [kwiatyCheck, setkwiatyCheck] = useState(true);
  const [zwierzetaCheck, setZwierzetaCheck] = useState(true);
  const [autaCheck, setAutaCheck] = useState(true);

  return (
    <>
      <h3>Kategorie zdjęć</h3>
      <div class="form-check form-switch d-flex flex-row" className="filters">
        <div class="form-check form-switch w-fit mx-2">
          <input
              class="form-check-input" role="switch"
              type="checkbox"
              checked={kwiatyCheck}
              onChange={() => setkwiatyCheck(!kwiatyCheck)}
            />
          <label class="form-check-label" for="switchCheckDefault" id="marg">Kwiaty</label>
        </div>
        <div class="form-check form-switch w-fit mx-2">
          <input
              class="form-check-input" role="switch"
              type="checkbox"
              checked={zwierzetaCheck}
              onChange={() => setZwierzetaCheck(!zwierzetaCheck)}
            />
          <label class="form-check-label" for="switchCheckDefault" id="marg">Zwierzęta</label>
        </div>
        <div class="form-check form-switch w-fit mx-2">
          <input
              class="form-check-input" role="switch"
              type="checkbox"
              checked={autaCheck}
              onChange={() => setAutaCheck(!autaCheck)}
            />
          <label class="form-check-label" for="switchCheckDefault" id="marg">Samochody</label>
        </div>
      </div>
      <div style={{display:"flex", flexWrap:"wrap", alignItems:"center", justifyContent:"space-between"}}>
        {kwiatyCheck?
        <>
        {tabela.map(e=>(
          <>
            {e.category == 1 ? <div class="m-2">
               <img class="rounded" src={`../src/assets/${e.filename}`} alt={`${e.alt}`}/>
               <h4>Liczba Pobrań: {e.downloads}</h4>
               <button class="btn btn-success" onClick={()=>(setTabela(prevTabela =>
                    prevTabela.map(item => 
                      item.id === e.id ? { ...item, downloads: item.downloads + 1 } : item
                    )
                  ))}>Pobierz</button>
            </div> : <></> }
          </>
        ))}
        </>
        :
        <></>}

        {zwierzetaCheck?
        <>
        {tabela.map(e=>(
          <>
            {e.category == 2 ? <div class="m-2">
               <img class="rounded" src={`../src/assets/${e.filename}`} alt={`${e.alt}`}/>
               <h4>Liczba Pobrań: {e.downloads}</h4>
               <button class="btn btn-success" onClick={()=>(setTabela(prevTabela =>
                    prevTabela.map(item => 
                      item.id === e.id ? { ...item, downloads: item.downloads + 1 } : item
                    )
                  ))}>Pobierz</button>
              </div> : <></> }
          </>
        ))}
        </>
        :
        <></>}

        {autaCheck?
        <>
        {tabela.map(e=>(
          <>
            {e.category == 3 ? <div class="m-2">
               <img class="rounded" src={`../src/assets/${e.filename}`} alt={`${e.alt}`}/>
               <h4>Liczba Pobrań: {e.downloads}</h4>
               <button class="btn btn-success" onClick={()=>(setTabela(prevTabela =>
                    prevTabela.map(item => 
                      item.id === e.id ? { ...item, downloads: item.downloads + 1 } : item
                    )
                  ))}>Pobierz</button>
            </div> : <></> }
          </>
        ))}
        </>
        :
        <></>}
      </div>
    </>
  )
}