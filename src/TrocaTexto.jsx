import { useState } from "react";

function TrocaTexto(){

const[mostrar, setMostrar] = useState(true)
function alternar(){
  setMostrar( (prev)=> !prev );
}

  return(
    <div>
      <button onClick={alternar}>{ mostrar ? "Esconder" : "Monstrar"} </button>
      {mostrar && <p>Texto visível</p>}
      
    </div>
  )

}

export default TrocaTexto;