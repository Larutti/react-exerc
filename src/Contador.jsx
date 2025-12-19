import { useState } from "react";
import "./App.css";

function Contador() {
  const [contador, setContador] = useState(0);
  return (
    <div>
      <p>Contador: {contador}</p>
      <button onClick={ ()=> setContador(contador + 1)  } > Somar +1 </button>
    </div>
  );
}

export default Contador;
