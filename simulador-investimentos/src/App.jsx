import { useState } from 'react'
import CapturaDados from './components/CapturaDados'
import ExibeDados from './components/ExibeDados'

function App() {
  const [resultado, setResultado] = useState({
    valorFinal: 0,
    totalInvestido: 0,
    totalJuros: 0,
    numAportes: 0,
    rentabilidade: 0
  })

  return (
    <div className="container">
      <div className="row">
        <div className="col">
          <CapturaDados onCalcular={setResultado} />
        </div>
      </div>
      
      <div className="row">
        <div className="col">
          <ExibeDados resultado={resultado} />
        </div>
      </div>
      
    </div>
  );
}

export default App
