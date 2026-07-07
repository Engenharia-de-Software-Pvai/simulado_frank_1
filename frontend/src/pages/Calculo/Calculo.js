import './Calculo.css';
import Header from '../../components/Header/Header';

function Calculo(){
    return(
        <div className='Calculo'>
            <Header titulo= "Cálculo de Investimento - Listagem"/>
            <div className='content'>
                <div className='card'>
                    <div className='form'>
                        <input></input>
                        <input></input>
                        <input></input>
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