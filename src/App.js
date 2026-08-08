import './App.css';
import Boton from './componentes/Boton';
import Pantalla from './componentes/Pantalla';
import BotonClear from './componentes/BotonClear';
import BotonBorrar from './componentes/BotonBorrar';
import { useState } from 'react'; /* así se importa un hook */
import { evaluate } from 'mathjs';

function App() {

  const [input, setInput] = useState(''); /* estado de lo que el usuario ha ingresado en el momento */
  /* input es el valor ingresado por el usuario */
  /* el setInput es la función donde actualizamos el dato */
  
  const agregarInput = val => { /* esta función actualiza el valor de input */
    setInput(input + val); /* estas siguen siendo strings */
  };

  //function contieneOperadores(str) {
  //  const regex = /[+\-*/=./];
  //  return regex.test(str);
  //};

  const calcularResultado = () => {

    const regex = /[+\-*/=.]/;

    try {
      if (regex.test(input.slice(-1))) {
        setInput('Error');
      } 
      else if (input) {
        try {
          setInput(evaluate(input));
        }
        catch {
          setInput('Error');
        }
      }
    }
    catch {
      setInput(input);
    }
  };

  return (
    <div className="App">
      <div className='contenedor-calculadora'>
        <Pantalla input={input} />
        <div className='fila'>
          <Boton manejarClic={agregarInput}>(</Boton>
          <Boton manejarClic={agregarInput}>)</Boton>
          <BotonBorrar className='boton-borrar'  manejarClear={() => setInput(input.substring(0, input.length - 1))}>Borrar</BotonBorrar>
        </div>
        <div className='fila'>
          <Boton manejarClic={agregarInput}>1</Boton>
          <Boton manejarClic={agregarInput}>2</Boton>
          <Boton manejarClic={agregarInput}>3</Boton>
          <Boton manejarClic={agregarInput}>+</Boton>
        </div>
        <div className='fila'>
          <Boton manejarClic={agregarInput}>4</Boton>
          <Boton manejarClic={agregarInput}>5</Boton>
          <Boton manejarClic={agregarInput}>6</Boton>
          <Boton manejarClic={agregarInput}>-</Boton>
        </div>
        <div className='fila'>
          <Boton manejarClic={agregarInput}>7</Boton>
          <Boton manejarClic={agregarInput}>8</Boton>
          <Boton manejarClic={agregarInput}>9</Boton>
          <Boton manejarClic={agregarInput}>*</Boton>
        </div>
        <div className='fila'>
          <Boton manejarClic={agregarInput}>.</Boton>
          <Boton manejarClic={agregarInput}>0</Boton>
          <Boton manejarClic={calcularResultado}>=</Boton>
          <Boton manejarClic={agregarInput}>/</Boton>
        </div>
        <div className='fila'>
          <BotonClear manejarClear={() => setInput('')}>Clear</BotonClear>
        </div>
      </div>
    </div>
  );
}

export default App;
