import React from 'react'
import Section1 from './components/section1/Section1'
import Section2 from './components/section2/Section2'

const users = [
  {
    img:'https://images.unsplash.com/photo-1544655152-4dc3bc4df059?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGFnZW5kYXxlbnwwfHwwfHx8MA%3D%3D',
    intro:'',
    tag:'Satisfied'
  },
  {
    img:'https://images.unsplash.com/photo-1543485444-c14b70570358?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    intro:'',
    tag:'Holiday'
  },
  {
    img:'https://images.unsplash.com/photo-1759271351800-5015bf37ae29?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    intro:'',
    tag:'Inspection'
  }
  ,
  {
    img:'https://images.unsplash.com/photo-1759271351800-5015bf37ae29?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    intro:'',
    tag:'Inspection'
  }
  ,
  {
    img:'https://images.unsplash.com/photo-1759271351800-5015bf37ae29?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    intro:'',
    tag:'Inspection'
  }
]

const App = () => {
  return (
    <>  
    
  <Section1 users = {users}/>
  <Section2/>
    </>
  )
}

export default App