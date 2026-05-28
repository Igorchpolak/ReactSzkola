import { useState, useEffect } from 'react'
import './App.css'
//jak uruuchamiac useEffect przy pomocy stanu z innego komponentu. 
function CzasOdZamiany({przekazanyStan}) {//komponnenty poza komponentami, renderuje sie app i resetuje (umount mount) stan count
    const [time2, setTime2] = useState(0);

    useEffect(() => {
      setTime2(0);
      const timerId2 = setInterval(() => {
        setTime2(prevTime => { let newTime2 = prevTime +1; return newTime2 });
      }, 1000);
      return ()=>clearInterval(timerId2);
      //setTime2(prevTime =>  prevTime + 1);to wystarczy jak nie ma nic wiecej do zrobienia w tym setterze
    }, [przekazanyStan]);

    return <div>Czas od ostatniej zamiany: {time2}s</div>
  }

function App() {
  const [isVisible, setVisible] = useState(true);
  const [Value1, setValue1] = useState('');
  const [Value2, setValue2] = useState('');
  const [amount, setAmount] = useState(0);
  let savedValue1 = '';//to są zwykłe zmienne → resetują się przy każdym renderze
  let savedValue2 = '';

  function LicznikZmian() {
    return <div style={{ color: isVisible ? 'blue' : 'red' }}>Ilosc Zmian: {amount}</div>
  }
  

  function CustomInputs() {//robi sie ino roz chyba ze po renderze app powinien byc na zewnatrz i ewentualnie aktualizowac sie po zmianie stanu prauje na pierwotnych danych
    useEffect(() => {
      const timerId = setInterval(() => {
        savedValue1 = Value1;
        savedValue2 = Value2;
        setValue1(savedValue2);
        setValue2(savedValue1);
        setVisible(false);

        const timer = setTimeout(() => {
          setVisible(true);
          setAmount(prev => prev + 1);
        }, 2000);
        return ()=>clearTimeout(timer);
      }, 5000);

      return () => clearInterval(timerId);
    }, []);



    return (
      <>
        {isVisible && (<><input type='text' value={Value1} onChange={(e) => setValue1(e.target.value)} /><input type='text' value={Value2} onChange={(e) => setValue2(e.target.value)} /></>)}
      </>
    )
  }



  return (
    <>
      <CustomInputs />
      <CzasOdZamiany przekazanyStan={amount}/>
      <LicznikZmian />
    </>
  )
}

export default App