import { useState } from "react";

const rowery = [
  "Górski",
  "Miejski",
  "Elektryczny",
  "Szosa",
];

export default function App() {
  const [imie, setImie] = useState("");
  const [numerRoweru, setNumerRoweru] = useState("");
  const [DataWyporzyczenia, setDataWyporzyczenia] = useState("");

  const [wynik, setWynik] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const nowyWpis = {
      imie: imie,
      rower: numerRoweru,
      data: DataWyporzyczenia
    };

  
    nowyWpis.imie == "" ? alert("Brak imienia") : {};
    // console.log(wynik.find(item => item.imie == nowyWpis.imie))  
    if(wynik.find(item => item.imie == nowyWpis.imie) == undefined){
      nowyWpis.imie && nowyWpis.rower && nowyWpis.data ? setWynik([...wynik, nowyWpis]) : {};
    }
    
    

    setNumerRoweru("");
    setImie("");
  };
  const handleDelete = (index) => setWynik(wynik.filter((_, i) => i !== index));
  const handleEdit = (indexx) => {
    const temp = [];
    const nowyWpis = {
      imie: imie,
      rower: numerRoweru,
      data: DataWyporzyczenia
    };
    wynik.map((pole, index) => (
      index == indexx ? temp.push(nowyWpis) : temp.push(wynik[index])
    ));
    setWynik(temp);
  }


  return (
    <table border="1" cellPadding="10">
      <tbody>
        <tr>
          {/* LEWA KOLUMNA */}
          <td>
            <h2>Liczba Rowerów: {rowery
          .length}</h2>
            <ol>
              {rowery
            .map((rower, index) => (
                <li key={index}>{rower}</li>
              ))}
            </ol>

            <form onSubmit={handleSubmit}>
              <label>Imię:</label>
              <br />
              <input
                type="text"
                value={imie}
                onChange={(e) => setImie(e.target.value)}
              />
              <br />

              <label>Numer roweru:</label>
              <br />
              <input
                type="number"
                min="1"
                max={rowery
                .length}
                value={numerRoweru}
                onChange={(e) => setNumerRoweru(e.target.value)}
              />
              <br />

              <label>Data wyporzyczenia:</label>
              <br />
              <input
                type="date"
                value={DataWyporzyczenia}
                onChange={(e) => setDataWyporzyczenia(e.target.value)}
              />
              <br />

              <button type="submit">Wyporzycz rower</button>
            </form>
          </td>

          {/* PRAWA KOLUMNA */}
          <td>
            <h4>{wynik.length}</h4>
            <div>
              {wynik.length == 0 ? (<h3>
              Brak aktywnych wyporzyczeń
              </h3>): (<ol>
                {wynik.map((person, index) => (
                  <li key={index}>
                    <p>
                      {person.imie+" "}
                      {rowery[person.rower-1]}
                      {person.data}
                      <span key={index}
                        onClick={() => handleDelete(index)}
                        style={{
                          cursor: "pointer",
                          color: "red",
                          marginLeft: "10px",
                        }}
                      >
                        Zwrócono
                      </span>
                      <span key={index}
                        onClick={() => handleEdit(index)}
                        style={{
                          cursor: "pointer",
                          color: "green",
                          marginLeft: "10px",
                        }}
                      >
                        Edytuj
                      </span>
                    </p>
                    <br />
                  </li>
                ))}
              </ol>)}
              
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  )};