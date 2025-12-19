import { useState } from "react";


function InputControlado({textoInicial, segundoTexto}){

  const[texto, setTexto] = useState("");

  function mostrarTexto(event){
    setTexto(event.target.value);

  }

  return(
    <div>
      <h2>Input controlado</h2>
      <input 
      type="text" 
      placeholder="Digite algo..." 
      value={texto}
      onChange={mostrarTexto} 
      />
      <p>Você digitou: {texto} </p>
    </div>

  ) ;
}

export default InputControlado;