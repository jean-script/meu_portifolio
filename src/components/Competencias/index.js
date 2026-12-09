import { FaReact, FaJava } from 'react-icons/fa';
import { SiNextdotjs, SiJavascript, SiFirebase, SiDart, SiFlutter, SiSass, SiKotlin } from 'react-icons/si';
import { AiFillHtml5 } from 'react-icons/ai';
import { IoLogoCss3 } from 'react-icons/io';
import styles from './styles.module.css';

const tecnologias = [
    { nome:'React', Icon:FaReact }, { nome:'Next.js', Icon:SiNextdotjs },
    { nome:'JavaScript', Icon:SiJavascript }, { nome:'Firebase', Icon:SiFirebase },
    { nome:'Dart', Icon:SiDart }, { nome:'Flutter', Icon:SiFlutter },
    { nome:'Kotlin', Icon:SiKotlin }, { nome:'Java', Icon:FaJava },
    { nome:'HTML5', Icon:AiFillHtml5 }, { nome:'CSS3', Icon:IoLogoCss3 },
    { nome:'Sass', Icon:SiSass }, { nome:'GetX' }, { nome:'BLoC' },
    { nome:'Platform Channels' }, { nome:'Clean Architecture' },
];

export default function Competencia() {
    return (
        <ul className={styles.container}>
            {tecnologias.map(({ nome, Icon }) => (
                <li className={styles.tecnologia} key={nome}>{Icon ? <Icon aria-hidden="true" /> : <span className={styles.initials} aria-hidden="true">{nome.slice(0, 2)}</span>}<span>{nome}</span></li>
            ))}
        </ul>
    );
}
