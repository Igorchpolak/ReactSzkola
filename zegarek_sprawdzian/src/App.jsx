import { useState, useEffect } from 'react'
import './App.css'
//jak uruuchamiac useEffect przy pomocy stanu z innego komponentu. 
// function CzasOdZamiany({przekazanyStan}) {//komponnenty poza komponentami, renderuje sie app i resetuje (umount mount) stan count
//     const [time2, setTime2] = useState(0);

//     useEffect(() => {
//       setTime2(0);
//       const timerId2 = setInterval(() => {
//         setTime2(prevTime => { let newTime2 = prevTime +1; return newTime2 });
//       }, 1000);
//       return ()=>clearInterval(timerId2);
//       //setTime2(prevTime =>  prevTime + 1);to wystarczy jak nie ma nic wiecej do zrobienia w tym setterze
//     }, [przekazanyStan]);

//     return <div>Czas od ostatniej zamiany: {time2}s</div>
//   }

function App() {
  const [isVisible, setVisible] = useState(true);
  const [color1, setcolor1] = useState(true);
  const [clicked, setClicked] = useState(false);
  const [clicked2, setClicked2] = useState(false);


  const [Value1, setValue1] = useState('');
  const [Value2, setValue2] = useState('');
  const [amount, setAmount] = useState(0);
  const [time, setTime] = useState(0.0);
  


  function LicznikZmian() {
    return <div>Ilosc Zmian: {amount}</div>
  }
  

  function CustomInputs() {//robi sie ino roz chyba ze po renderze app powinien byc na zewnatrz i ewentualnie aktualizowac sie po zmianie stanu prauje na pierwotnych danych
    useEffect(() => {
      const timerId = setInterval(() => {
        setVisible(false);
        setcolor1(prev => !prev)

        const timer = setTimeout(() => {
          setVisible(true);
          setAmount(prev => prev + 1);
        }, 2000);
        return ()=>clearTimeout(timer);
      },3000);


      return () => clearInterval(timerId);
    }, []);



    return (
      <>
        {isVisible ? (<><h1 style={{ color: color1 ? 'blue' : 'red' }}>Wiatj w aplikacji</h1></>):(<> </>)}
      </>
    )
  }

  function CurrentTime() {//robi sie ino roz chyba ze po renderze app powinien byc na zewnatrz i ewentualnie aktualizowac sie po zmianie stanu prauje na pierwotnych danych
    useEffect(() => {
      const timerId = setInterval(() => {
        // setTime(time + 0.5)
      },500);
      return () => clearInterval(timerId);
    }, []);

    return (
      <>
        <div>{time}</div>
      </>
    )
  }

function Komonent() {
    // useEffect(() => {
    //   const timerId = setInterval(() => {
    //     // setTime(time + 0.5)
    //   },500);

    //   return () => clearInterval(timerId);
    // }, []);
    function poKliknieciu(){
      setClicked(true)
       setTimeout(() => {
          setClicked(false)
          setClicked2(true)
        }, 3000);
    }



    return (
      <>
        <div>gotowe</div>
        <button disabled={clicked} onClick={poKliknieciu}>Kliknij mnie</button>
      </>
    )
  }

  return (
    <>
      <CustomInputs />
      {/* <CzasOdZamiany przekazanyStan={amount}/> */}
      <LicznikZmian />
      <CurrentTime/>
      <Komonent/>
    </>
  )
}

export default App