import { useState } from "react";

function Message ({textoIncial}){

const [texto, setTexto] = useState(textoIncial)
function alternarMensagem(){
  setTexto("Mensagem alterada com sucesso")
}
  return(
    <div>
      <p>{texto}</p>
      <button onClick={alternarMensagem} >Alterar mensagem</button>

    </div>
  );

}

export default Message;