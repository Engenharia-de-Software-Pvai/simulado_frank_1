import './Calculo.css';
import Header from '../../components/Header/Header';

function Calculo(){
    return(
        <div className='Calculo'>
            <Header titulo= "Cálculo de Investimento - Listagem"/>
            <div className='calculo-content'>
                <div className='calculo-card'>
                    <div className='form'>
                        <div className='campo-input'>
                            <label className='label'>Valor Inicial</label>
                            <input className='input' placeholder='100'></input>
                        </div>
                       
                        <div className='campo-input'>
                            <label className='label'>Prazo Em Meses</label>
                            <input className='input' placeholder="2"></input>
                        </div>

                        <div className='campo-input'>
                            <label className='label'>Juros Mensal</label>
                            <input className='input' placeholder="5"></input>
                        </div>
                        
                        <button>Calcular</button>
                        <p></p>
                        <button>Salvar</button>
                    </div>
                </div>

                <div className='tabela'>
                    <h1>Tabela de de Cálculos Realizados</h1>
                    <button>Limpar tabela</button>
                </div>
            </div>
        </div>
    );
}

export default Calculo;