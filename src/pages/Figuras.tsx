
import  { useState } from 'react';
import Caja_B_V from  '../Components/Caja_B_V';
import {ButtonReload }from '../Components/ButtonReload';
import '../App'

function Figuras() {
  const [green, setGreen]= useState<string>('')
  const [red, setRed]= useState<string> ('')
  const [blue, setBlue]= useState <string> ('')
  
  
  const handleClick = (color:string) => {
  if (color === 'blue') {
    setBlue('Correct answer'); 
    if (green === 'Incorrect answer' ) {  
      setGreen('');  
      setBlue('Correct answer');   
    }   if (red === 'Incorrect answer' ){
      setRed('')
      setBlue('Correct answer');  
    }  
  } 
  
  if (color === 'green') {
    setGreen('Incorrect answer');  
    if (blue === 'Correct answer' ) {  
      setBlue(''); 
      setGreen('Incorrect answer');   
    }   if (red === 'Incorrect answer' ){
      setRed('')
      setGreen('Incorrect answer');  
    }  
  }
  if (color === 'red') {
    setRed('Incorrect answer'); 
    if (blue ===  'Correct answer' ) {  
      setBlue(''); 
      setRed('Incorrect answer');   
    }   if (green === 'Incorrect answer' ){
      setGreen('')
      setRed('Incorrect answer');  
    }  
  }
  console.log(color)
    }
  
    return (  
      <>  
      <div className="container-fluid colores-figuras"> 
  <div className="row ">
    <div className="col-12">   
    <h1 className='h1Colores text-center mb-0'> 
    Say which shape is a circule
      </h1>
        </div>
       </div>
  
    
  <div className="row mt-4 d-flex">
  <div className="col-md d-flex justify-content-around  align-content-center flex-wrap">
           {/* Cajas */}
          <Caja_B_V
          className='blueShape'
          onClick={() => handleClick('blue')}
          />
  
          <Caja_B_V
          className='greenShape'
          onClick={() => handleClick('green')}
          />
  
          <Caja_B_V
          className='redShape'
          onClick={() => handleClick('red')}
          />       
         </div>
       </div>  
   
  <div className="row">
  <div className="col-12">
    <div className="d-flex justify-content-center align-items-center align-content-center
    answersBox">
    {blue ||green || red }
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

export default Figuras