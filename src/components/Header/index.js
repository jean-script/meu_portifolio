import { FaGithubAlt, FaLinkedin, FaUserAlt, FaTabletAlt } from 'react-icons/fa'
import MyPhoto from '../../asserts/myphoto.jpg'
import styles from './header.module.css';
import { Link, useLocation } from 'react-router-dom';


export default function Header() {

    const local = useLocation();
    const current = local.pathname === '/' ? '/' : '/portfolio';
    let tamanhoIcon = 35;

    return (

        <header className={styles.header}>
            <div className={styles.headerContext}>

                <div className={styles.headerInfo}>
                    <h2>
                        <Link to='/'>
                            Jean Carlos
                        </Link>
                    </h2>
                    <img src={MyPhoto} alt='Retrato de Jean Carlos Aires' />
                    <p>Desenvolvedor front-end para Web, Mobile e Desktop.</p>

                    <div className={styles.headerIcons}>
                        <a href='https://github.com/jean-script' aria-label="GitHub de Jean Carlos" target='_blank' rel="noreferrer">
                            <FaGithubAlt size={tamanhoIcon} color='#54B689' />
                        </a>
                        <a href='https://www.linkedin.com/in/jean-carlos-aires/' aria-label="LinkedIn de Jean Carlos" target='_blank' rel="noreferrer">
                            <FaLinkedin size={tamanhoIcon} color='#54B689' />
                        </a>
                    </div>
                </div>

                <nav className={styles.nav}>
                    <Link to='/' className={current === '/' ? styles.active : null}>
                        <FaUserAlt size={16} color={current === '/' ? '#1b4934' : '#fff'} />
                        <span>Sobre mim</span>
                    </Link>
                    <Link to='/portfolio' className={current !== '/' ? styles.active : null}>
                        <FaTabletAlt size={16} color={current !== '/' ? '#1b4934' : '#fff'} />
                        <span>Portfólio</span>
                    </Link>
                </nav>

            </div>
        </header>
    )
}
