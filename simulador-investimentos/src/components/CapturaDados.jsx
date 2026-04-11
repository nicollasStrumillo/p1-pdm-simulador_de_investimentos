import { useState } from 'react'

const CapturaDados =  props  => {
  const [valorInicial, setValorInicial] = useState(0)
  const [aporteMensal, setAporteMensal] = useState(0)
  const [taxaJuros, setTaxaJuros] = useState(0)
  const [periodo, setPeriodo] = useState(0)

  return (
    <div className="container mt-4">
        <h2 className="text-center mb-4">
            Simulador de Investimentos
        </h2>
        <p className="text-center mb-4">
            Descubra quanto seu dinheiro pode render com juros compostos.
        </p>
    
        <div className='row'>
            <div className="col-md-12 col-lg-6 mb-3">
                <label className="form-label">
                    Valor Inicial (R$)
                </label>
                <input
                    type="number"
                    className="form-control"
                    value={valorInicial}
                    onChange={(e) => setValorInicial(Number(e.target.value))}
                />
            </div>

            <div className="col-md-12 col-lg-6 mb-3">
                <label className="form-label">
                    Aporte Mensal (R$)
                </label>
                <input
                    type="number"
                    className="form-control"
                    value={aporteMensal}
                    onChange={(e) => setAporteMensal (Number(e.target.value))}
                />
            </div>
        </div>

        <div className='row'>
            <div className="col-md-12 col-lg-6 mb-3">
                <label className="form-label">
                    Taxa de Juros (% ao mês)
                </label>
                <input
                    type="number"
                    className="form-control"
                    value={taxaJuros}
                    onChange={(e) => setTaxaJuros(Number(e.target.value))}
                />
            </div>

            <div className="col-md-12 col-lg-6 mb-3">
                <label className="form-label">
                    Período (meses)
                </label>
                <input
                    type="number"
                    className="form-control"
                    value={periodo}
                    onChange={(e) => setPeriodo(Number(e.target.value))}
                />
            </div>
        </div>

        <div className='row'>
            <div className='col-md-12 col-lg-8'>
                <button className="btn btn-outline-primary w-100" style={{backgroundColor: '#007bff', color: '#fff'}}
                onClick={() => {
                    const taxa = taxaJuros / 100
                    let montante = valorInicial
                    for (let i = 0; i < periodo; i++) {
                        montante = montante * (1 + taxa) + aporteMensal
                    }
                    const totalInvestido = valorInicial + aporteMensal * periodo
                    const totalJuros = montante - totalInvestido
                    {props.onCalcular({
                        valorFinal: montante,
                        totalInvestido: totalInvestido,
                        totalJuros: totalJuros,
                        numAportes: periodo,
                        rentabilidade: ((montante / totalInvestido - 1) * 100)
                    })}
                }}
                >
                    Calcular
                </button>
            </div>

            <div className='col-md-12 col-lg-4'>
                <button className="btn btn-outline-primary w-100" style={{backgroundColor: '#fff' , color: '#007bff'}}
                onClick={() => { setValorInicial(0); setAporteMensal(0); setTaxaJuros(0); setPeriodo(0); }}
                >
                    Limpar
                </button>
            </div>
        </div>
        

    </div>
  )
}

export default CapturaDados