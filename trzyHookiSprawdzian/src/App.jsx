import { useState, useRef } from "react";


export default function App() {
  const kwiaty = ["obraz1.jpg","obraz2.jpg","obraz8.jpg"]
  const zwierzeta = ["obraz3.jpg","obraz4.jpg","obraz5.jpg","obraz7.jpg","obraz9.jpg","obraz10.jpg","obraz11.jpg"]
  const auta = ["obraz6.jpg","obraz12.jpg"]


  const [kwiatyCheck, setkwiatyCheck] = useState(true);
  const [zwierzetaCheck, setZwierzetaCheck] = useState(true);
  const [autaCheck, setAutaCheck] = useState(true);


  return (
    <>
      <input type="checkbox" name="kwiaty" onChange={()=>(setkwiatyCheck(!kwiatyCheck))}/> <label htmlFor="kwiaty">Kwiaty</label>
    </>
  );
}