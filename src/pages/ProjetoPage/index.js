import { useContext, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FiArrowLeft, FiArrowUpRight, FiGithub } from 'react-icons/fi';
import { ProjetosContext } from '../../contexts/Projects';
import styles from './styles.module.css';
import Footer from '../../components/Footer';

function ProjectGallery({ project }) {
    const images = project.screenshots?.length ? project.screenshots : project.image ? [project.image] : [];
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [isPortrait, setIsPortrait] = useState(false);

    if (!images.length) return null;

    const activeIndex = Math.min(selectedIndex, images.length - 1);
    const activeImage = images[activeIndex];
    const activeSrc = typeof activeImage === 'string' ? activeImage : activeImage.src;
    const activeAlt = typeof activeImage === 'string' ? `Captura ${activeIndex + 1} do projeto ${project.nome}` : activeImage.alt;

    return (
        <section className={styles.gallery} aria-labelledby="gallery-title">
            <header className={styles.galleryHeader}>
                <div><span className={styles.kicker}>GALERIA DO PROJETO</span><h2 id="gallery-title">Telas e detalhes</h2></div>
                <span className={styles.galleryCount}>{String(activeIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}</span>
            </header>
            <figure className={`${styles.mainPreview} ${isPortrait ? styles.portraitPreview : ''}`}>
                <img src={activeSrc} alt={activeAlt || `Captura ${activeIndex + 1} do projeto ${project.nome}`} onLoad={({ currentTarget }) => setIsPortrait(currentTarget.naturalHeight > currentTarget.naturalWidth)} />
            </figure>
            {images.length > 1 && (
                <div className={styles.thumbnails} role="group" aria-label="Selecionar captura do projeto">
                    {images.map((image, index) => {
                        const src = typeof image === 'string' ? image : image.src;
                        return <button key={`${src}-${index}`} type="button" className={index === activeIndex ? styles.activeThumbnail : undefined} aria-label={`Mostrar captura ${index + 1}`} aria-pressed={index === activeIndex} onClick={() => setSelectedIndex(index)}><img src={src} alt="" loading="lazy" /></button>;
                    })}
                </div>
            )}
        </section>
    );
}

export default function ProjetosPage() {
    const { data } = useContext(ProjetosContext);
    const { id } = useParams();
    const projeto = data.find((item) => item.id === Number(id));

    if (!projeto) {
        return <main className={styles.main}><section className={styles.notFound}><span>PROJETO NÃO ENCONTRADO</span><h1>Esse projeto não está disponível.</h1><Link to="/portfolio"><FiArrowLeft /> Voltar ao portfólio</Link></section><Footer /></main>;
    }

    return (
        <main className={styles.main}>
            <article className={styles.project}>
                <Link className={styles.backLink} to="/portfolio"><FiArrowLeft /> Voltar ao portfólio</Link>
                <header className={styles.projectHeader}>
                    <span className={styles.kicker}>PROJETO {String(projeto.id).padStart(2, '0')}</span>
                    <h1>{projeto.nome}</h1>
                    <p>{projeto.descricao}</p>
                    <div className={styles.actions}>
                        {projeto.link && <a href={projeto.link} target="_blank" rel="noreferrer">Ver aplicação <FiArrowUpRight /></a>}
                        <a className={styles.codeLink} href={projeto.git} target="_blank" rel="noreferrer"><FiGithub /> Ver código</a>
                    </div>
                </header>
                <ProjectGallery project={projeto} />
                <section className={styles.technologies}>
                    <div><span className={styles.kicker}>FERRAMENTAS</span><h2>Tecnologias utilizadas</h2></div>
                    <ul>{projeto.tecnologias.map((tecnologia) => <li key={tecnologia}>{tecnologia}</li>)}</ul>
                </section>
            </article>
            <Footer />
        </main>
    );
}
