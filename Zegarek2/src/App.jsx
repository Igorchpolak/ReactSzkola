import React, { useEffect, useState } from "react";

export default function App() {
  const [whichVisable, setWhichVisable] = useState(true);
  const [isVisable, setIsVisable] = useState(true);
  // const [isRed, setIsRed] = useState(false);
  // const [showSecondButton, setShowSecondButton] = useState(false);
  const [counter, setCounter] = useState(true);

   useEffect(() => {
    setInterval(() => {
      setIsVisable(true)
      setCounter(!counter)
      console.log(counter)
      setTimeout(() => {setIsVisable(false)}, 5000);
      console.log("not visible")
      setWhichVisable(!whichVisable)
    }, 7000);
  }, [counter]);

  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setCount(prevCount => {
  //       const newCount = prevCount + 2;

//         setCount(prevCount => {
//   const newCount = prevCount + 2;
//   // ... inne operacje
//   return newCount;
// });
// setCount przyjmuje albo nową wartość, np. setCount(4)
// albo funkcję, która dostaje aktualną wartość stanu (prevCount) i musi zwrócić nową wartość stanu.

// Funkcja w setCount pozwala bezpiecznie pracować z aktualnym stanem, nawet jeśli React jeszcze nie zaktualizował poprzedniego stanu.

        // ustawiamy kolor i drugi przycisk w 10 sekundzie
      //   if (newCount >= 10) {
      //     setIsRed(true);
      //     setShowSecondButton(true);
      //   }

      //   return newCount;
      // });

  //     // aktualny czas systemowy
  //     setCurrentTime(new Date());
  //   }, 2000);

  //   return () => clearInterval(interval);
  // }, []);

  return (
    <div>

      {isVisable ? (<> {whichVisable ? (<p><input type="text" value={"adam"}/><br/><input type="text" value={"tomasz"}/></p>) :  (<p><input type="text" value={"tomasz"}/><br/><input type="text" value={"adam"}/></p>)} </>) : (<></>)}

    </div>
  );
}
// const t1 = setTimeout(() => console.log("Timeout 1"), 2000);
// const t2 = setTimeout(() => console.log("Timeout 2"), 4000);
// const id2 = setInterval(() => console.log("B"), 5000);
// const id1 = setInterval(() => console.log("A"), 1000);

//const timeRef = useRef(null)
//timeRef.current= setTimeout(() => console.log("Timeout 1"), 2000);
//clearTimeout(timeRef.current) // anulujemy timeout

//disabled - do button = {status === loading} (true/false)