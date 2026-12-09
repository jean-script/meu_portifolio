import { useContext } from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import Sobre from '../../components/Sobre';
import Projetos from '../../components/Projetos';
import { ProjetosContext } from '../../contexts/Projects';
import styles from './styles.module.css';
import OqueFaco from '../../components/OqueFaco';
import Experiencia from '../../components/Experiencia';
import Footer from '../../components/Footer';

function Home() {
    const { userInfo, data } = useContext(ProjetosContext);
    const projetosDestaque = data.filter((projeto) => projeto.destaque);

    return (
        <main className={styles.main}>
            <Sobre {...userInfo} />
            <OqueFaco />
            <Experiencia />
            <section className={styles.projectsSection}>
                <Projetos projetos={projetosDestaque} />
                <div className={styles.ViewProjects}><Link to="/portfolio">Explorar portfólio completo <FiArrowUpRight /></Link></div>
            </section>
            <Footer />
        </main>
    );
}

export default Home;
