import React, { useState, useEffect } from "react";

function App() {
  const [show, setShow] = useState(true);

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <button onClick={() => setShow(!show)}>
        {show ? "Ukryj komponent" : "Pokaż komponent"}
      </button>

      {show && <Demo />}
    </div>
  );
}

function Demo() {
  const [count, setCount] = useState(0);

  console.log("🔁 render");

  // MOUNT + UNMOUNT
  useEffect(() => {
    console.log("🟢 mount");

    return () => {
      console.log("🔴 unmount (cleanup)");
    };
  }, []);

  //UPDATE (count)
  useEffect(() => {
    console.log("🟡 count changed:", count);

    return () => {
      console.log("🧹 cleanup before next count change");
    };
  }, [count]);

  return (
    <div style={{ marginTop: "20px" }}>
      <p>Count: {count}</p>
      <button onClick={() => setCount(c => c + 1)}>
        Zwiększ
      </button>
    </div>
  );
}

export default App;

// import React, { useEffect, useState } from "react";

// export default function App() {
//   const [count, setCount] = useState(0);
//   const [currentTime, setCurrentTime] = useState(new Date());
//   const [isRed, setIsRed] = useState(false);
//   const [showSecondButton, setShowSecondButton] = useState(false);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCount(prevCount => {
//         const newCount = prevCount + 2;

// //         setCount(prevCount => {
// //   const newCount = prevCount + 2;
// //   // ... inne operacje
// //   return newCount;
// // });
// // setCount przyjmuje albo nową wartość, np. setCount(4)
// // albo funkcję, która dostaje aktualną wartość stanu (prevCount) i musi zwrócić nową wartość stanu.

// // Funkcja w setCount pozwala bezpiecznie pracować z aktualnym stanem, nawet jeśli React jeszcze nie zaktualizował poprzedniego stanu.

//         // ustawiamy kolor i drugi przycisk w 10 sekundzie
//         if (newCount >= 10) {
//           setIsRed(true);
//           setShowSecondButton(true);
//         }

//         return newCount;
//       });

//       // aktualny czas systemowy
//       setCurrentTime(new Date());
//     }, 2000);

//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div style={{ padding: 20 }}>
//       <h2>Czas od uruchomienia: {count} s</h2>
//       <h2>Czas systemowy: {currentTime.toLocaleTimeString()}</h2>

//       <button
//         style={{
//           backgroundColor: isRed ? "red" : "gray",
//           color: "white",
//           padding: 10,
//           marginRight: 10,
//         }}
//       >
//         Przycisk 1
//       </button>

//       {showSecondButton && (
//         <button style={{ padding: 10 }}>
//           Przycisk 2
//         </button>
//       )}
//     </div>
//   );
// }
// const t1 = setTimeout(() => console.log("Timeout 1"), 2000);
// const t2 = setTimeout(() => console.log("Timeout 2"), 4000);
// const id2 = setInterval(() => console.log("B"), 5000);
// const id1 = setInterval(() => console.log("A"), 1000);