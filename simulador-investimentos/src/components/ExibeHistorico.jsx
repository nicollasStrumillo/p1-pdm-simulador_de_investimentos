const ExibeHistorico = props => {
  return (
    <div className='container mt-4'>       
        <div className="row">
            <div className="col-8"> <h4>Histórico de Simulações</h4> </div>
            <div className="col-4 text-end">{props.historico.length} simulações</div>
        </div>
        <div className='row justify-content-center'>
            <div className='col-12'> 
                <div className='card'>
                    <div className="card-header">
                        <div className="row">
                            <div className="col-8">Data</div>
                            <div className="col-4 text-end">Valor Final</div>
                        </div>
                    </div>
                    <div className="card-body">
                        {props.historico.map((item, index) => (
                            <div className="row" key={index}>
                                <div className="col-8">{item.data.toLocaleString('pt-BR')}</div>
                                <div className="col-4 text-end" style={{ fontWeight: 'bold' }}>R$ {item.valorFinal}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>    
    </div>
  )
}

export default ExibeHistorico