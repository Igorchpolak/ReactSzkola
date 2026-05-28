import { useState, useRef } from "react";
// import myimage from '../src/images/obraz1'


export default function App() {
  const kwiaty = ["obraz1.jpg","obraz2.jpg","obraz8.jpg"]
  const zwierzeta = ["obraz3.jpg","obraz4.jpg","obraz5.jpg","obraz7.jpg","obraz9.jpg","obraz10.jpg","obraz11.jpg"]
  const auta = ["obraz6.jpg","obraz12.jpg"]

  const [kwiatyCheck, setkwiatyCheck] = useState(true);
  const [zwierzetaCheck, setZwierzetaCheck] = useState(true);
  const [autaCheck, setAutaCheck] = useState(true);

  return (
    <>
      <div style={{display:"flex",}}>
        <input type="checkbox" checked={kwiatyCheck} name="kwiaty" onChange={()=>(setkwiatyCheck(!kwiatyCheck))}/> <label htmlFor="kwiaty">Kwiaty</label>
        <input type="checkbox" checked={zwierzetaCheck} name="zwierzęta" onChange={()=>(setZwierzetaCheck(!zwierzetaCheck))}/> <label htmlFor="kwiaty">Zwierzeta</label>
        <input type="checkbox" checked={autaCheck} name="auta" onChange={()=>(setAutaCheck(!autaCheck))}/> <label htmlFor="kwiaty">Auta</label>
      </div>
      <div>
        {kwiatyCheck?
        <>
        {kwiaty.map(e=>(
          <>
            <img src={`../src/images/${e}`} />
          </>
        ))}
        </>
        :
        <></>}

        {zwierzetaCheck?
        <>{zwierzeta.map(e=>(
          <>
            <img src={`../src/images/${e}`} />
          </>
        ))}
        </>
        :
        <></>}

        {autaCheck?
        <>{auta.map(e=>(
          <>
            <img src={`../src/images/${e}`} />
          </>
        ))}
        </>
        :
        <></>}
      </div>
    </>
  );
}