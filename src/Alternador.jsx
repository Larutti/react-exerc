import { useState } from "react";

function Alternador() {
  const [ligado, setLigado] = useState(false);
  return (
      <button style={{background: ligado ? "green" : "yellow"}} onClick= { ()=> setLigado(!ligado) }>{ligado ? "Ligado" : "Desligado"}</button>
  );
}

export default Alternador;
