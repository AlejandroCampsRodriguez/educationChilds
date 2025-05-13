

 
import  { useState } from 'react';


import Caja_B_V from  '../Components/Caja_B_V';
import {ButtonReload }from '../Components/ButtonReload';


function Colores() {  
const [verde, setVerde]= useState<string>('')
const [roja, setRojo]= useState<string> ('')
const [azul, setAzul]= useState <string> ('')


const handleClick = (color:string) => {
if (color === 'azul') {
  setAzul('Correct answer'); 
  if (verde === 'Incorrect answer' ) {  
    setVerde('');  
    setAzul('Correct answer');   
  }   if (roja === 'Incorrect answer' ){
    setRojo('')
    setAzul('Correct answer');  
  }  
} 

if (color === 'verde') {
  setVerde('Incorrect answer');  
  if (azul === 'Correct answer' ) {  
    setAzul(''); 
    setVerde('Incorrect answer');   
  }   if (roja === 'Incorrect answer' ){
    setRojo('')
    setVerde('Incorrect answer');  
  }  
}
if (color === 'roja') {
  setRojo('Incorrect answer'); 
  if (azul ===  'Correct answer' ) {  
    setAzul(''); 
    setRojo('Incorrect answer');   
  }   if (verde === 'Incorrect answer' ){
    setVerde('')
    setRojo('Incorrect answer');  
  }  
}
console.log(color)
  }

  return (  
    <>  
    <div className="container-fluid colores"> 
<div className="row ">
  <div className="col-12">   
  <h1 className='h1Colores text-center mb-0'> 
  Say which shape is blue
    </h1>
      </div>
     </div>

  
<div className="row mt-4 d-flex">
<div className="col-md d-flex justify-content-around  align-content-center flex-wrap">
         {/* Cajas */}
        <Caja_B_V
        className='azul'
        onClick={() => handleClick('azul')}
        />

        <Caja_B_V
        className='verde'
        onClick={() => handleClick('verde')}
        />

        <Caja_B_V
        className='roja'
        onClick={() => handleClick('roja')}
        />       
       </div>
     </div>  
 
<div className="row">
<div className="col-12">
  <div className="d-flex justify-content-center align-items-center align-content-center
  answersBox">
  {azul ||verde || roja }
</div>
</div>

</div>
<div className="row">
  <div className="col-12">
    <div className="botonReinicio d-flex justify-content-center mb-5">
      <ButtonReload/> 
    </div>
  </div>
</div>
</div>

    </>  
  );  
}  

export default Colores;