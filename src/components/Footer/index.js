import { FiArrowUpRight, FiGithub, FiLinkedin } from 'react-icons/fi';
import styles from './styles.module.css';

export default function Footer(){
    return (
        <footer className={styles.container}>
            <span>Jean Carlos Aires · Portfólio</span>
            <nav aria-label="Redes sociais">
                <a href="https://github.com/jean-script" target="_blank" rel="noreferrer"><FiGithub /> GitHub <FiArrowUpRight /></a>
                <a href="https://www.linkedin.com/in/jean-carlos-aires/" target="_blank" rel="noreferrer"><FiLinkedin /> LinkedIn <FiArrowUpRight /></a>
            </nav>
        </footer>
    );
}
