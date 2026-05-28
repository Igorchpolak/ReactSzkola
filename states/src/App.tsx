import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.css' ; 
const kursy=["Programowanie w C#", "Angular dla początkujących", "Kurs Django"]
const kursyList=kursy.map((kurs,index) => (
        <li key={index}>{kurs}</li>
        ))

 function App() {
  const [kursyZapisane, setkursyZapisane] = useState([{imie:"c1jelen", nrKursu:"2"}]);

 const handleSubmit = (e) => {
  e.preventDefault();
  console.log(e.target.elements.imieNazwisko.value);
  console.log(kursy[e.target.elements.numerKursu.value-1]);
    const temp = kursyZapisane;
    temp.push({imie:"c1jelen", nrKursu:"2"});
    setkursyZapisane([...kursyZapisane, {imie: e.target.elements.imieNazwisko.value, nrKursu: kursy[e.target.elements.numerKursu.value-1]}]);
};


  return (
    <div style={{display:"flex"}}>
    <div >
    <h2>Liczba kursów: {kursy.length}</h2>
    <ol>
    {kursyList}
    </ol>
    <form onSubmit={handleSubmit} style={{ display: "block", padding: "10px", width: "50vw", alignItems: "center" }}>
      <label style={{ display: "block", fontSize: "0.75em"}}>Imię i nazwisko:</label>
      <input type="text" name="imieNazwisko" className="form-control"></input>
      <label style={{ display: "block" , fontSize: "0.75em" }}> Numer kursu:  </label>
      <input type="number" min="1" max={kursy.length} name="numerKursu" className="form-control"/>
      <button type="submit"style={{ display: "block", border: "2px solid lightblue", marginTop: "10px" }} className="btn btn-primary">Zapisz do kursu</button>
    </form>

    </div>
    <div>

    </div>
      <ol>
        {kursyZapisane.map((kurs) => (
        <li>{kurs.imie},{kurs.nrKursu}</li>
        ))}
      </ol>
    </div>
  );
} 

export default App
