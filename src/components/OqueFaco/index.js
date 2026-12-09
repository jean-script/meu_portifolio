import styles from './styles.module.css'

import Competencia from '../Competencias'

export default function OqueFaco() {
    return (
        <section className={styles.Oquefaco}>
            <div className={styles.sectionIntro} id="atuacao">
                <span className={styles.kicker}>COMO POSSO CONTRIBUIR</span>
                <h2>Interfaces para Web, Mobile e Desktop</h2>
                <p>Desenvolvo experiências multiplataforma com foco na camada de interface: aplicações web em React e Next.js, apps em Flutter e integrações com APIs e recursos nativos Android.</p>
            </div>
            <div className={styles.capabilities}>
                <article><span>01</span><h3>Front-end Web</h3><p>Interfaces responsivas e componentes reutilizáveis com React, Next.js, JavaScript e CSS.</p></article>
                <article><span>02</span><h3>Aplicações multiplataforma</h3><p>Experiências em Flutter e Dart para Android, iOS, Web e Desktop.</p></article>
                <article><span>03</span><h3>Integração nativa</h3><p>APIs, SDKs e plugins Flutter conectados ao Android com Kotlin, Java e platform channels.</p></article>
            </div>
            <div className={styles.skillsIntro}><h3>Stack e práticas</h3><span>Web, mobile e integrações</span></div>
            <div>
                <Competencia />
            </div>
            <div className={styles.learning}>
                <div><span className={styles.kicker}>FORMAÇÃO COMPLEMENTAR · ALURA · 2021–2023</span><h3>Estudo aplicado à prática</h3><p>Cursos listados no LinkedIn em desenvolvimento web, fundamentos da web e banco de dados.</p></div>
                <ul aria-label="Cursos complementares">
                    <li>HTML5 e CSS3</li><li>Flexbox e Grid</li><li>JavaScript</li><li>HTTP</li><li>SQL com MySQL</li>
                </ul>
            </div>

        </section>
    )
}
