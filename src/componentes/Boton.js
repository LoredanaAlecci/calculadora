import React from 'react';
import '../hojas-de-estilos/Boton.css'

function Boton (props) {

  const esOperador = valor => {
    return isNaN(valor) && (valor !== '.') && (valor !== '=');
  }

  return (
      <div className={`boton-contenedor ${esOperador(props.children) ? 'operador' : null}`.trimEnd()}
            onClick={() => props.manejarClic(props.children)}> 
        {props.children}
      </div>
  );
}


/* el onclick se escribe así porque vamos a llamar a un función anónima que no tome ningún parámetro
pero toma el valor de props.manejarClic */
export default Boton;