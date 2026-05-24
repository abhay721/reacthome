import React from 'react'
import { useParams } from 'react-router-dom'

const Location = () => {
    const pramps = useParams()
    console.log(pramps);
    
  return (
    <div>
      
         <h1>{pramps.loc}   ka  Location aa gyii</h1></div>
  )
}

export default Location