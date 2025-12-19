import Saudacao from "./Saudacao";
import Titulo from "./titulo";
import Contador from "./Contador";
import Alternador from "./Alternador";
import Message from "./Message";
import TrocaTexto from "./TrocaTexto";
import InputControlado from "./Inputcontrolado";
import './App.css';

function App() {
  return (
    <div>
      <h1>Exe 2 componentes</h1>
      <Titulo />
      <h1>Outro exemplo</h1>
      <Saudacao nome="José"/>

      <Contador />
      <Alternador />
      <Message textoIncial="Aula de quarta, React" />
      <TrocaTexto />
      <InputControlado />

    </div>
  );
}

export default App;
