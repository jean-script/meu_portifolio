
import tarefa from '../asserts/projetoTarefa.png'
import chamados from '../asserts/sistemaDeChamados.JPG';
import lanchonete from '../asserts/lanchoneteDaPraca.png';
import skate from '../asserts/redeSocialSkate.png';
import devBarber from '../asserts/devBarber.png'

export const data = 
    [   
        { 
            nome: 'Lista de Tarefas · Flutter',
            descricao: 'Aplicativo de tarefas desenvolvido em Flutter, com criação, exclusão e opção para desfazer a última exclusão.',
            git:'https://github.com/jean-script/to_do_list',
            image:'https://github.com/jean-script/to_do_list/blob/main/assets/images/appTodoList.PNG?raw=true',
            tecnologias: ['Dart', 'Flutter'],
            id: 11,
            destaque:true
        },
        { 
            nome: 'Aplicativo Buscador de Gifs',
            descricao: 'Aplicativo feito em flutter, busca os gifs do API GifsDeveloper',
            git:'https://github.com/jean-script/buscador_gif',
            image:'https://github.com/jean-script/buscador_gif/blob/main/assets/images/appGif.PNG?raw=true',
            tecnologias: ['Dart', 'Flutter'],
            id: 10,
            destaque:false
        },
        { 
            nome: 'Aplicativo Calculadora IMC',
            descricao: 'Aplicativo feito em flutter, para você saber seu IMC',
            git:'https://github.com/jean-script/calcular_imc',
            image:'https://github.com/jean-script/calcular_imc/blob/main/assets/images/AppIMC.PNG?raw=true',
            tecnologias: ['Dart', 'Flutter'],
            id: 9,
            destaque:false
        },
        { 
            nome: 'Conversor de Moedas',
            descricao: 'Aplicativo Flutter que consulta cotações pela API HG Brasil e converte valores informados pelo usuário.',
            git:'https://github.com/jean-script/conversor_moeda',
            image:'https://github.com/jean-script/conversor_moeda/blob/main/assets/images/appDolar.PNG?raw=true',
            tecnologias: ['Dart', 'Flutter'],
            id: 8,
            destaque:true
        },
        { 
            nome: 'Sistema de Pedidos',
            descricao: 'Aplicação para pedidos de uma lanchonete, com autenticação, carrinho de compras, envio de pedidos e painel administrativo com visão analítica.',
            git:'https://github.com/jean-script/lanchonete_praca',
            image:lanchonete,
            link: 'https://lanchonete-praca.vercel.app/dashboard',
            tecnologias: ['NextJS','ReactJS', 'Firebase', 'html5', 'Sass'],
            id: 5,
            destaque:true
        },
        {
            nome: 'Comunidade do Skate',
            descricao: 'Experiência web para a comunidade do skate, reunindo referências de picos e produtos em uma interface dedicada ao tema.',
            git:'https://github.com/jean-script/RedeSocialskate',
            image:skate,
            link: 'https://jean-script.github.io/RedeSocialskate/',
            tecnologias: ['HTML5', 'CSS', 'JavaScript', 'Grid'],
            id: 6,
            destaque:false
        },
        {
            nome: 'Sistema de Chamados',
            descricao: 'Plataforma de suporte com autenticação, perfis de usuário, cadastro de empresas e abertura e acompanhamento de chamados.',
            git:'https://github.com/jean-script/sistema_chamada',
            image:chamados,
            link: 'https://chamadosuni.netlify.app/',
            tecnologias: ['ReactJS', 'JavaScript', 'Firebase', 'HTML5', 'CSS'],
            id: 1,
            destaque:true
        },
        {
            nome: 'Loja com busca de produtos',
            descricao: 'Loja integrada à API do Mercado Livre, com busca de produtos e carrinho para adicionar ou remover itens.',
            git:'https://github.com/jean-script/shopping_card',
            image:'https://github.com/jean-script/shopping_card/raw/main/src/assets/imgGit.JPG?raw=true',
            link: 'https://shopping-card-cyan.vercel.app/',
            tecnologias: ['ReactJS', 'JavaScript', 'React hooks', 'context Api'],
            id: 2,
            destaque:true
        },
        {
            nome: 'Gerenciador de Tarefas',
            descricao: 'Gerenciador de tarefas com contas de usuário e persistência no Firebase. As tarefas podem ser privadas ou públicas, com compartilhamento por link.',
            git:'https://github.com/jean-script/ListaDeTarefas',
            image:tarefa,
            tecnologias: ['ReactJS', 'JavaScript', 'Firebase', 'HTML5', 'CSS'],
            id: 3,
            destaque:false
        },
        {
            nome: 'Dev Barbearia',
            descricao: 'Página de apresentação para uma barbearia, com identidade visual temática e animações de interface.',
            git:'https://github.com/jean-script/lage-page-barber-dev',
            image:devBarber,
            link: 'https://jean-script.github.io/lage-page-barber-dev/',
            tecnologias: ['html5', 'Sass', 'css', 'AOS animation'],
            id: 7,
            destaque:false
        },
        {
            nome: 'Ecommerce CasaVerde',
            descricao: 'Vitrine de produtos para casa e plantas, criada com React e componentes reutilizáveis, layout responsivo e formulário de contato por e-mail.',
            git:'https://github.com/jean-script/ecommerce',
            image:'https://github.com/jean-script/ecommerce/blob/main/src/img/localhost_3000_.png?raw=true/1200x500.png?text=#vitrinedev',
            link: 'https://ecommerce-flax-rho.vercel.app/',
            tecnologias: ['ReactJS', 'JavaScript', 'Firebase', 'HTML5', 'CSS','Styles-components', 'EmailJS'],
            id: 4,
            destaque:false
        },
        
    ]
