import React from 'react'
import Navbar from './Navbar'
import Pagecontent from './Pagecontent'

const Section1 = (props) => {
  return (
    <>  
    <div className="bg-cyan-950 w-full h-screen  text-amber-50">
       <Navbar/>
        <div className='bg-amber-100 h-11/12 w-full'>
       <Pagecontent users={props.users}/>
        </div>
       
    </div>
   
      
    </>
  )
}

export default Section1