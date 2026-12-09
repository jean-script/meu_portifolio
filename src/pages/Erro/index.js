import { Link } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import styles from './styles.module.css';
import Footer from '../../components/Footer';

export default function Erro(){
    return (
        <main className={styles.main}>
            <section className={styles.error}>
                <span>404 · PÁGINA NÃO ENCONTRADA</span>
                <h1>Este caminho não levou a lugar nenhum.</h1>
                <Link to="/"><FiArrowLeft /> Voltar ao início</Link>
            </section>
            <Footer />
        </main>
    );
}
