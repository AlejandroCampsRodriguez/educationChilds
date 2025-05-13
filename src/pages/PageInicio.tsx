

import background from '../assets/background.png';
import '../App.css'

const PageInicio = () => {
  return (
  <>

  <div className="container-fluid pageInicio">
    <div className="row">
      <div className="col-12">
      <h2 className='text-center mt-1'>Knowing the knowledge</h2>
      </div>
    </div>
    <div className="row">      
      <div className="col-12 d-flex justify-content-center  " >   
      <img
       src={background} 
       alt="background" 
       className="img-fluid" 
       title='background'       
       />
     
      </div>
    </div>
  </div>
      
      
      </>
  )
}

export default PageInicio