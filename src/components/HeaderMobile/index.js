import { useState } from 'react'
import { IoMdMenu } from 'react-icons/io';
import { FaGithubAlt, FaLinkedin, FaUserAlt, FaTabletAlt } from 'react-icons/fa'
import MyPhoto from '../../asserts/myphoto.jpg'
import styles from './styles.module.css';
import { Link, useLocation } from 'react-router-dom';

export default function HeaderMobile(){
    const [openMenu, setOpenMenu] = useState(false)
    const location = useLocation();
    const current = location.pathname === '/' ? '/' : '/portfolio';

    let tamanhoIcon = 35;

    function handleMenu(){
        setOpenMenu((isOpen) => !isOpen);
    }

    return(
        <header className={openMenu ? styles.headerActive : styles.header}>
            <button onClick={handleMenu} aria-label={openMenu ? 'Fechar menu' : 'Abrir menu'} aria-expanded={openMenu}>
                <IoMdMenu size={35} color='#fff'/>
            </button>
            <div className={styles.headerContent}>
                <Link to='/'>
                    <h2>Jean Carlos</h2>
                </Link>
            </div>
            <div className={styles.headerInfos}>
                    <div className={styles.content}>
                        <img 
                            src={MyPhoto}
                            alt='Foto de perfil'
                        />
                    </div>
                    <div className={styles.headerIcons}>
                        <a href='https://github.com/jean-script' aria-label="GitHub de Jean Carlos" target='_blank' rel="noreferrer">
                            <FaGithubAlt size={tamanhoIcon} color='#54B689' />
                        </a>
                        <a href='https://www.linkedin.com/in/jean-carlos-aires/' aria-label="LinkedIn de Jean Carlos" target='_blank' rel="noreferrer">
                            <FaLinkedin size={tamanhoIcon} color='#54B689' />
                        </a>
                    </div>

                    <nav className={styles.nav}>
                        <Link to='/' onClick={() => setOpenMenu(false)} className={current === '/' ? styles.active : undefined}>
                            <FaUserAlt size={16} color={current === '/' ? '#1b4934' : '#fff'} />
                            <span>Sobre mim</span>
                        </Link>
                        <Link to='/portfolio' onClick={() => setOpenMenu(false)} className={current !== '/' ? styles.active : undefined}>
                            <FaTabletAlt size={16} color={current !== '/' ? '#1b4934' : '#fff'} />
                            <span>Portfólio</span>
                        </Link>
                    </nav>
                </div>
        </header>
    )
}
