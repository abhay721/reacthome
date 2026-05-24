import React from 'react'
import { useNavigate } from 'react-router-dom'

const ReturnBack = () => {
    let navigate =useNavigate();

  return (
   <><div className='flex gap-3 p-5'>
    <button onClick={()=>{
        navigate('/')
    }
    } className='bg-green-500 active:scale-95 text-white '>Home page</button>
    
    
    <button onClick={
        ()=>{
            navigate(-1)
        }
    }className='bg-green-500 text-white active:scale-95'>Back</button> 
    </div>
   </>
  )
}

export default ReturnBack