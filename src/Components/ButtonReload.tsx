

import {Button} from './Button'



export const ButtonReload = () => {
  return (
 <Button 
 title='Reload'
 onClick={() => window.location.reload()}
 />
  )
}
