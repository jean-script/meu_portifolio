import { Link } from 'react-router-dom';
import { FiArrowUpRight, FiGithub } from 'react-icons/fi';
import styles from './styles.module.css';

export default function ProjetosTemplate({ nome, image, id, git, link, tecnologias, descricao }){
    return(
        <div className={styles.template}>
            <div className={styles.templateImg}>
                <img src={image} alt={`Prévia do projeto ${nome}`} loading="lazy" />
                <span className={styles.projectNumber}>PROJETO {String(id).padStart(2, '0')}</span>
            </div>

            <div className={styles.templateContext}>
                <div className={styles.titleRow}>
                    <h2>{nome}</h2>
                    <Link className={styles.detailsLink} to={`/projeto/${id}`} aria-label={`Ver detalhes de ${nome}`}><FiArrowUpRight /></Link>
                </div>
                <p>{descricao}</p>
                <ul className={styles.tags} aria-label="Tecnologias">
                    {tecnologias.slice(0, 4).map((tech) => <li key={tech}>{tech}</li>)}
                </ul>
            </div>

            <div className={styles.viewProject}>
                {link && <a href={link} target="_blank" rel="noreferrer">Ver aplicação <FiArrowUpRight /></a>}
                <a href={git} target="_blank" rel="noreferrer" className={styles.codeLink}><FiGithub /> Código</a>
            </div>
        </div>
    )
}
