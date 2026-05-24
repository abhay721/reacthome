import React from 'react'
import Rightcard from './Rightcard'

const ImageConatiner = (props) => {

  return (
   <>
   
    <div  className='w-8/12 h-full  p-4.5 flex flex-nowrap gap-10 overflow-x-auto'>
    
      {props.users.map(function(elem,idx){
        return <Rightcard key = {idx}
         Id ={idx}  img = {elem.img} tag = {elem.tag}/>
      })}
      

    </div>
   </>
  )
}

export default ImageConatiner