import React from 'react'
import LeftText from './LeftText'
import ImageConatiner from './ImageConatiner'

const Pagecontent = (props) => {
  return (
   <> 

 
    <div className=' flex justify-between h-[90vh] py-16 px-8 gap-6' >
     <LeftText/>
     <ImageConatiner  users={props.users}/>
     </div>
     
    
   </>
  )
}

export default Pagecontent