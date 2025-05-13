


import Gmail from '../Picture/footer-gmail.png'
import Gith from '../Picture/footer-gith.png'
import Linke from '../Picture/footer-link.png'
function Footer() {
  return (
   <>
        <div className="row ">
          <div className="col-md">
            <div className="footer-top">
              <div className="d-flex  justify-content-center mt-1 footer-logo">
                <a href="mailto:alexcrw48@gmail.com" target="_blank" rel="noopener" >
                  <img src={Gmail} className='imageGmail'   alt="logo" />
                </a>
                <a href="https://github.com/AlejandroCampsRodriguez/AlejandroCampsRdriguez" target="_blank" rel="noopener" >
                  <img src={Gith} className='imageGmail'   alt="logo" />
                </a>

                <a href="https://www.linkedin.com/in/alejandro-camps-a26a32145/" target="_blank" rel="noopener">
                  <img src={Linke} className='imageGmail'   alt="logo"  />
                </a>
              </div>            

              <div className=" d-flex  justify-content-center w-100  ">
                <span>Copyright © 2025 Portafolio - Conociendo el Saber</span>                
              </div>
            </div>
          </div>
        </div>
   </>
  )
}

export default Footer