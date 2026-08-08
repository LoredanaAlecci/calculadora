import React from 'react'
import '../hojas-de-estilos/BotonBorrar.css';

const BotonBorrar = (props) => (
  <div className='boton-borrar' onClick={props.manejarClear}>
   {props.children}
  </div>
);

export default BotonBorrar;