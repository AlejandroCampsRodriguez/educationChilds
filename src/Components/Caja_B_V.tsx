



interface Props {
  onClick:()=>void,
  className:string
}




const Caja_B_V = ({onClick, className}:Props) => {
  return (
  <>
  
  <div className= {className} onClick={onClick}>
   
   </div>
   
  
  </>
  )
}

export default Caja_B_V