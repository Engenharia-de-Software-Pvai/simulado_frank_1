import './Home.css'
import { useNavigate } from 'react-router-dom';
import Header from '../../components/Header/Header'



function Home() {
    const navigate = useNavigate(); 

    const handleLogin = () => {
        navigate('/calculo');
    };

    return (
        <div className="Home">
            <Header titulo= "Cálculo de Investimento"/>
            <div className='home-content'>
                <div className='home-card'>
                    <h2>Olá você acessou essa página em /data e hora/</h2>
                    <button onClick={handleLogin}>
                        Realizar o Cálculo de Investimento
                    </button>
                </div>
            </div>
        </div>
    );
}


export default Home;