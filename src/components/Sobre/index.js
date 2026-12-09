import { Link } from 'react-router-dom';
import { FiArrowDown, FiArrowUpRight, FiLinkedin, FiMapPin } from 'react-icons/fi';
import styles from './styles.module.css';

function Sobre({ name, faculdade, cargo, universidade, empresa, periodoFormacao }) {
    return (
        <section className={styles.sobreContainer} id="sobre">
            <article className={styles.hero}>
                <div className={styles.sobreInfos}>
                    <span className={styles.eyebrow}><span /> FRONT-END · WEB · MOBILE · DESKTOP</span>
                    <h1>Olá, eu sou <em>{name}</em></h1>
                    <h2>{cargo}</h2>
                    <p>Sou formado em Análise e Desenvolvimento de Sistemas pela UNINOVE e atuo na Visual Mix. Meu foco é criar interfaces e aplicações para Web, Mobile e Desktop com React, Next.js e Flutter. Também trabalho com APIs e integração Android nativa usando Java e Kotlin.</p>
                    <div className={styles.actions}>
                        <Link className={styles.primaryAction} to="/portfolio">Conheça meus projetos <FiArrowUpRight /></Link>
                        <a className={styles.secondaryAction} href="https://www.linkedin.com/in/jean-carlos-aires/" target="_blank" rel="noreferrer"><FiLinkedin /> Vamos conversar</a>
                    </div>
                    <a className={styles.scrollHint} href="#atuacao"><FiArrowDown /> Explore a página</a>
                </div>
                <div className={styles.profilePanel}>
                    <span className={styles.panelKicker}>RESUMO PROFISSIONAL</span>
                    <div className={styles.panelTitle}>Web<span>+</span><br />Mobile<span>+</span><br />Desktop</div>
                    <p>Interfaces e aplicações multiplataforma, da camada visual às integrações.</p>
                    <div className={styles.panelDivider} />
                    <div className={styles.panelExperience}><span>EXPERIÊNCIA</span><strong>{empresa}</strong><small>{cargo}</small></div>
                    <a href="https://www.linkedin.com/in/jean-carlos-aires/" target="_blank" rel="noreferrer"><FiMapPin /> São Paulo, SP <span>Ver LinkedIn <FiArrowUpRight /></span></a>
                </div>
            </article>
            <div className={styles.profileFacts}>
                <div><span>FORMAÇÃO · {periodoFormacao}</span><strong>{faculdade}</strong><small>{universidade}</small></div>
                <div><span>FOCO</span><strong>Web · Mobile · Desktop</strong><small>React · Next.js · Flutter</small></div>
                <div><span>NO DIA A DIA</span><strong>Construir e evoluir</strong><small>Produtos e experiências digitais</small></div>
            </div>
        </section>
    );
}

export default Sobre;
