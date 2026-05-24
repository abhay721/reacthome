import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
  <>
  
   <div className='flex justify-between p-6 bg-blue-500'>
     <h2 className='font-bold text-2xl'>Navbar</h2>
     <div className=' flex gap-12'>
      
        <Link to='/'> Home</Link>
        <Link to='/about'>About</Link>
        <Link to='/pata'>Pata</Link>
        <Link to='/product'>Product</Link>
     </div>

   </div>
  </>
  )
}

export default Navbar