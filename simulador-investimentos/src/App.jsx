import { useState } from 'react'
import CapturaDados from './components/CapturaDados'
import ExibeDados from './components/ExibeDados'
import ExibeHistorico from './components/ExibeHistorico'

function App() {
  const [resultado, setResultado] = useState({
    valorFinal: 0,
    totalInvestido: 0,
    totalJuros: 0,
    numAportes: 0,
    rentabilidade: 0
  })

  const [historico, setHistorico] = useState([])

  const botaoCalcular = (novoResultado) => {
    setResultado(novoResultado)
    const novoItem = { valorFinal: novoResultado.valorFinal, data: new Date() }
    setHistorico(prev => prev.concat(novoItem))
  }

  return (
    <div className="container">
      <div className="row">
        <div className="col">
          <CapturaDados onCalcular={botaoCalcular} />
        </div>
      </div>
      
      <div className="row">
        <div className="col">
          <ExibeDados resultado={resultado} />
        </div>
      </div>
      
      <div className="row">
        <div className="col">
          <ExibeHistorico historico={historico} />
        </div>
      </div>
    </div>
  );
}

export default App
