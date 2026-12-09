import { createContext } from 'react'

import { data } from './data';

export const ProjetosContext = createContext();

function ProjetosProvider({ children }){
    
    
    const userInfo ={
        nome:'Jean Carlos Aires',
        cargo: 'Desenvolvedor Front-end | Web, Mobile e Desktop',
        empresa: 'Visual Mix',
        faculdade: 'Análise e Desenvolvimento de Sistemas',
        universidade: 'UNINOVE',
        periodoFormacao: '2021–2023',
    }

    return(
        <ProjetosContext.Provider 
        value={{
            data,
            userInfo
        }}>
            {children}
        </ProjetosContext.Provider>
    )
}

export default ProjetosProvider;
