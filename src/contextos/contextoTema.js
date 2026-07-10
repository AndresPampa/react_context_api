import React from 'react';
import { useState } from 'react';

//Creamos el contexto = estado global
const ContextoTema = React.createContext();

//Creamos el proveedor = estado global
const ProveedorTema = ({children}) =>{

    const [tema, cambiarTema] = useState(
        {
            alineado: 'center',
            fuente: 20,
        }
    );

    const aumentarFuente = () =>{cambiarTema({...tema, fuente: tema.fuente + 1})}
    const disminuirFuente = () =>{cambiarTema({...tema, fuente: tema.fuente - 1})}

    const alineadoIzquierda = () =>{cambiarTema({...tema, alineado: 'left'})}
    const alineadoDerecha = () =>{cambiarTema({...tema, alineado: 'right'})}
    const alineadoCentro = () =>{cambiarTema({...tema, alineado: 'center'})}

    return (
        <ContextoTema.Provider value={{tema, aumentarFuente, disminuirFuente, alineadoIzquierda, alineadoDerecha, alineadoCentro}}>
            {children}
        </ContextoTema.Provider>
    )
}




//Exportamos el contexto y el proveedor
export { ContextoTema, ProveedorTema };