import { FiMonitor, FiShoppingCart, FiSmartphone, FiPrinter, FiPackage } from 'react-icons/fi';
import styles from './styles.module.css';

const frentes = [
    {
        titulo: 'PDV Mobile · Gertec G720',
        categoria: 'PONTO DE VENDA · ANDROID',
        descricao: 'PDV móvel para Gertec G720, com impressão térmica integrada e pagamentos via TEF/Fiserv.',
        marcadores: ['Gertec G720', 'Fiserv'],
        rotuloMarcadores: 'TERMINAL E PAGAMENTO',
        atuacao: 'PDV mobile · integração Android nativa',
        Icon: FiSmartphone,
        destaque: true,
    },
    {
        titulo: 'Totem Restaurante',
        categoria: 'AUTOATENDIMENTO · FOOD SERVICE',
        descricao: 'Interface de autoatendimento para restaurantes, desenvolvida para uso em totens.',
        marcadores: ['Santa Luzia', 'Nordestão'],
        rotuloMarcadores: 'CLIENTES',
        atuacao: 'Desenvolvimento front-end',
        Icon: FiMonitor,
    },
    {
        titulo: 'Self-checkout',
        categoria: 'AUTOATENDIMENTO · VAREJO',
        descricao: 'Experiência de compra em terminais de autoatendimento para lojas.',
        marcadores: ['Swift'],
        rotuloMarcadores: 'CLIENTE',
        atuacao: 'Desenvolvimento front-end',
        Icon: FiShoppingCart,
    },
    {
        titulo: 'VM Easy Stock · coletores',
        categoria: 'INVENTÁRIO · AVARIAS',
        descricao: 'Aplicativo Flutter para inventário e registro de avarias, com consulta de itens por código de barras ou digitação.',
        marcadores: [],
        rotuloMarcadores: '',
        atuacao: 'Aplicação para operação de loja',
        Icon: FiPackage,
    },
    {
        titulo: 'Integrações com dispositivos',
        categoria: 'FLUTTER · ANDROID NATIVO',
        descricao: 'Plugins Flutter para conectar aplicações a recursos Android e periféricos de impressão e leitura.',
        marcadores: [],
        rotuloMarcadores: '',
        atuacao: 'Platform channels · Kotlin · Java',
        Icon: FiPrinter,
    },
];

export default function Experiencia() {
    return (
        <section className={styles.section} aria-labelledby="experiencia-title">
            <div className={styles.inner}>
                <header className={styles.header}>
                    <div>
                    <span className={styles.kicker}>EXPERIÊNCIA PROFISSIONAL · VISUAL MIX</span>
                        <h2 id="experiencia-title">Produtos e projetos em que atuei</h2>
                        <p>Desenvolvimento de interfaces e aplicações para autoatendimento, operação de lojas e dispositivos conectados.</p>
                    </div>
                    <div className={styles.company}><span>MINHA ATUAÇÃO</span><strong>Front-end & Flutter</strong><small>Web · Mobile · Desktop</small></div>
                </header>
                <ul className={styles.cards}>
                    {frentes.map(({ titulo, categoria, descricao, marcadores, rotuloMarcadores, atuacao, Icon, destaque }) => (
                        <li key={titulo} className={destaque ? styles.featured : undefined}>
                            <div className={styles.cardTop}><span>{categoria}</span><Icon aria-hidden="true" /></div>
                            {destaque && <span className={styles.featuredLabel}>PROJETO EM DESTAQUE</span>}
                            <h3>{titulo}</h3>
                            <p>{descricao}</p>
                            <div className={styles.cardFooter}>
                                <span className={styles.atuacao}>{atuacao}</span>
                                {marcadores.length > 0 && <div className={styles.clientes}><span>{rotuloMarcadores}</span>{marcadores.map((marcador) => <b key={marcador}>{marcador}</b>)}</div>}
                            </div>
                        </li>
                    ))}
                </ul>
                <div className={styles.stack}><span>FRENTES TÉCNICAS</span><p>Flutter · Dart · Kotlin · Java · Platform Channels</p></div>
            </div>
        </section>
    );
}
