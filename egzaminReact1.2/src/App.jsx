import { useState, useRef } from "react";
import 'bootstrap/dist/css/bootstrap.css';

export default function App() {
  const [tytul, setTytul] = useState("");
  
  return (
    <>
      <div>
        <form>
          <div class="form-group m-5">
          <label for="exampleInputEmail1">Tytuł</label>
            <input type="email" class="form-control my-2" placeholder="tytuł"/>
            <select class="form-control">
              <option> - </option>
              <option> Komedia</option>
              <option> Obyczajowy</option>
              <option> Sensacyjny</option>
              <option> Horror</option>
            </select>
          <button type="submit" class="btn btn-primary my-2" onClick={()=>(console.log("stu"))}>Dodaj</button>
          </div>
        </form>
      </div>
    </>
  )
}