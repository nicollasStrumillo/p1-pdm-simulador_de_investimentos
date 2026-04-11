
const ExibeDados = props  => {

    return (
        <div className='container mt-4'>       
            <div className='row justify-content-center'>
                <div className='col-12'> 
                    <div className='card'>
                        <div className="card-header">
                            <h5><b>Valor final acumulado:</b> <span style={{ color: 'green' }}> R$ {props.resultado.valorFinal} </span></h5>
                        </div>
                        <div className="card-body">
                            <div className='row'>
                                <div className='col-12 col-md-6'>
                                    <p><b>Valor total investido:</b> R$ {props.resultado.totalInvestido}</p>
                                </div>
                                <div className='col-12 col-md-6'>
                                    <p><b>Valor total de juros:</b> R$ {props.resultado.totalJuros}</p>
                                </div>
                            </div>
                            <div className='row'>
                                <div className='col-12 col-md-6'>
                                    <p><b>N° de aportes:</b> {props.resultado.numAportes}</p>
                                </div>
                                <div className='col-12 col-md-6'>
                                    <p><b>Rentabilidade:</b> {props.resultado.rentabilidade}%</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>    
        </div>
    )
}

export default ExibeDados