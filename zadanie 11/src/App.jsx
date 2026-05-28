import { useState } from 'react';
const kursy = ["Programowanie w C#", "Angular dla początkujących", "Kurs Django"];

export default function App() {

  const [imieNazwisko, setImieNazwisko] = useState("");
  const [numerKursu, setNumerKursu] = useState("");
  const [wynik, setWynik] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const kurs = kursy[numerKursu - 1];

    const nowyWpis = {
      imie: imieNazwisko,
      kurs: kurs
    };

    setWynik([...wynik, nowyWpis])
    console.log(wynik)




    // setWynik({
    //   imie: imieNazwisko,
    //   kurs: kurs
    // });
  };

  return (
    <table border="1" cellPadding="10">
      <tbody>
        <tr>
          {/* LEWA KOLUMNA */}
          <td>
            <Kursy/>

            <Fomularz myHandleSubmit={handleSubmit} mySetImieNazwisko={setImieNazwisko} myImieNazwisko={imieNazwisko} mySetNumerKursu={setNumerKursu} myNumerKursu={numerKursu} />
          </td>

          {/* PRAWA KOLUMNA */}
          <td>
            <Wyswietlanie myWynik={wynik}/>
          </td>

        </tr>
      </tbody>
    </table>
  );
}



function Kursy(){
  return(
    <>
    <h2>Liczba kursów: {kursy.length}</h2>
    <ol>
      {kursy.map((kurs, index) => (
        <li key={index}>{kurs}</li>
      ))}
    </ol>
    </>
  )
}

function Fomularz({myHandleSubmit, mySetImieNazwisko, myImieNazwisko, myNumerKursu, mySetNumerKursu}){
  return(
    <>
    <form onSubmit={myHandleSubmit}>
      <label>Imię i nazwisko:</label><br />
        <input
          type="text"
          value={myImieNazwisko}
          onChange={(e) => mySetImieNazwisko(e.target.value)}
        />
        <br />

      <label>Numer kursu:</label><br />
        <input
          type="number"
          min="1"
          max={kursy.length}
          value={myNumerKursu}
          onChange={(e) => mySetNumerKursu(e.target.value)}
        />
        <br />

      <button type="submit">
        Zapisz do kursu
      </button>
    </form>
    </>
  )
}

function Wyswietlanie({myWynik}){
  return(
    <>
      <h3>Wysłane dane:</h3>
        {myWynik ? (
          myWynik.map((item) => (
            <div>
              <p><strong>Imię i nazwisko:</strong> {item.imie}</p>
              <p><strong>Kurs:</strong> {item.kurs}</p>
              <br />
            </div>
          ))
        ) : (
          <p>Brak danych</p>
        )}
    </>
  )
}