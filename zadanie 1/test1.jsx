import { useState } from 'react';

const kursy = ["Programowanie w C#", "Angular dla początkujących", "Kurs Django"];

export default function App() {

  const [imieNazwisko, setImieNazwisko] = useState("");
  const [numerKursu, setNumerKursu] = useState("");
  const [wynik, setWynik] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const kurs = kursy[numerKursu - 1];

    setWynik({
      imie: imieNazwisko,
      kurs: kurs
    });
  };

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
              <label>Imię i nazwisko:</label><br />
              <input
                type="text"
                value={imieNazwisko}
                onChange={(e) => setImieNazwisko(e.target.value)}
              /><br />

              <label>Numer kursu:</label><br />
              <input
                type="number"
                min="1"
                max={kursy.length}
                value={numerKursu}
                onChange={(e) => setNumerKursu(e.target.value)}
              /><br />

              <button type="submit">
                Zapisz do kursu
              </button>
            </form>
          </td>

          {/* PRAWA KOLUMNA */}
          <td>
            <h3>Wysłane dane:</h3>

            {wynik ? (
              <div>
                <p><strong>Imię i nazwisko:</strong> {wynik.imie}</p>
                <p><strong>Kurs:</strong> {wynik.kurs}</p>
              </div>
            ) : (
              <p>Brak danych</p>
            )}

          </td>

        </tr>
      </tbody>
    </table>
  );
}