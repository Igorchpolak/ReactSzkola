import { useState } from "react";

export default function App() {
  // Podział po przecinku
"a,b,c".split(",");        // ["a", "b", "c"]

// Podział po każdym znaku
"abc".split("");            // ["a", "b", "c"]

// Podział po spacji
"ala ma kota".split(" ");  // ["ala", "ma", "kota"]

// Z limitem
"a,b,c,d".split(",", 2);  // ["a", "b"]

// Brak separatora
"abc".split();             // ["abc"]

// Pusty string jako separator z regex
"a1b2c".split(/\d/);      // ["a", "b", "c"]

["ala", "ma", "kota"].join(" ");  // "ala ma kota"
["a", "b", "c"].join("");         // "abc"

 function FilterControls({ text, setText }) {
   return (
     <button onClick={() => setText(text.replaceAll(" ", ""))}>
       Usuń spacje
     </button>
   );
 }

 function FilterControls({ text, setText }) {
  return (
    <button onClick={() => {
      const result = text.split("").filter(c => c !== " ").join("");
      setText(result);
    }}>
      Usuń spacje
    </button>
  );
}

function FilterControls({ text, setText }) {
  return (
    <button onClick={() => {
      let result = "";
      for (let i = 0; i < text.length; i++) {
        if (text[i] !== " ") {
          result += text[i];
        }
      }
      setText(result);
    }}>
      Usuń spacje
    </button>
  );
}

useEffect(() => {
  console.log(textRef.current); // ← problem jeśli sync-efekt jest niżej
}, [text]);

useEffect(() => {
  textRef.current = text; // ← to musi być WYŻEJ
}, [text]);

  return (
    <>
    </>
  );
}