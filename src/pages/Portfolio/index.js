import { useContext } from 'react';
import Projetos from '../../components/Projetos';
import styles from './styles.module.css';

import { ProjetosContext } from '../../contexts/Projects'
import Footer from '../../components/Footer';

export default function Portifolio(){

    const { data } = useContext(ProjetosContext);
    const projetosDestaque = data.filter((projeto) => projeto.destaque);
    return(
        <main className={styles.main}>
            <section className={styles.PortfolioContainer}>
                <span className={styles.eyebrow}>PROJETOS PESSOAIS</span>
                <h1>Aplicações e interfaces que desenvolvi</h1>
                <p>Uma seleção de projetos independentes em Web e Flutter, com interfaces, integrações e experiências para diferentes plataformas.</p>
            </section>

            <div>
                <Projetos projetos={projetosDestaque} />
            </div>

            <Footer/>
        </main>
    )
}
