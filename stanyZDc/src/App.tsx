import { useState } from "react";

const kursy = [
  "Programowanie w C#",
  "Angular dla początkujących",
  "Kurs Django",
];

export default function App() {
  const [imieNazwisko, setImieNazwisko] = useState("");
  const [numerKursu, setNumerKursu] = useState("");
  const [wynik, setWynik] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const kurs = kursy[numerKursu - 1];
    const nowyWpis = {
      imie: imieNazwisko,
      kurs: kurs,
    };
    nowyWpis.imie && nowyWpis.kurs ? setWynik([...wynik, nowyWpis]) : {};

    setNumerKursu("");
    setImieNazwisko("");
  };
  const handleDelete = (index) => setWynik(wynik.filter((_, i) => i !== index));

  return (
    <table border="1" cellPadding="10">
      <tbody>
        <tr>
          {/* LEWA KOLUMNA */}
          <td>
            <h2>Liczba kursów: {kursy.length}</h2>
            <ol>
              {kursy.map((kurs, index) => (
                <li key={index}>{kurs}</li>
              ))}
            </ol>

            <form onSubmit={handleSubmit}>
              <label>Imię i nazwisko:</label>
              <br />
              <input
                type="text"
                value={imieNazwisko}
                onChange={(e) => setImieNazwisko(e.target.value)}
              />
              <br />

              <label>Numer kursu:</label>
              <br />
              <input
                type="number"
                min="1"
                max={kursy.length}
                value={numerKursu}
                onChange={(e) => setNumerKursu(e.target.value)}
              />
              <br />

              <button type="submit">Zapisz do kursu</button>
            </form>
          </td>

          {/* PRAWA KOLUMNA */}
          <td>
            <h4>{wynik.length}</h4>
            <h3>Wysłane dane:</h3>

            <div>
              <ol>
                {wynik.map((person, index) => (
                  <li key={index}>
                    <p>
                      {person.imie+" "}
                      {person.kurs}
                      <span key={index}
                        onClick={() => handleDelete(index)}
                        style={{
                          cursor: "pointer",
                          color: "red",
                          marginLeft: "10px",
                        }}
                      >
                        X
                      </span>
                    </p>
                    <br />
                  </li>
                ))}
              </ol>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  )};