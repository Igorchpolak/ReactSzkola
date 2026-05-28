import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.css' ; 
const kursy=["Programowanie w C#", "Angular dla początkujących", "Kurs Django"]
const kursyList=kursy.map((kurs,index) => (    
  
        <li key={index}>{kurs}</li>

        ))

export default function App() {
 const handleSubmit = (e) => {
  e.preventDefault();
  console.log(e.target.elements.imieNazwisko.value);
  console.log(kursy[e.target.elements.numerKursu.value-1]);
};


  return (
    <div >
    <h2>Liczba kursów: {kursy.length}</h2>
    <ol>
    {kursyList}
    </ol>
    <form onSubmit={handleSubmit}>
      <label style={{ display: "block", fontSize: "0.75em"}}>Imię i nazwisko:</label>
      <input type="text" name="imieNazwisko"></input>
      <label style={{ display: "block" , fontSize: "0.75em" }}> Numer kursu:  </label>
      <input type="number" min="1" max={kursy.length} name="numerKursu"/>
      <button type="submit"style={{ display: "block"  }} className="btn btn-primary">Zapisz do kursu</button>
    </form>
    </div>
  );
} 

export default App
