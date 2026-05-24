import React from 'react'
import Card from './component/Card'

const App = () => {
  return (
    <>

      {/* /* so these are fragaments , everything done over this page must write inside fregments as react only promote singularity  to print something  SINGLE PARENT OF ALL
      */}
    <div className="card">
    <Card cardno="First Card"/>
    <Card cardno = 'Second Card'/>
   
   <Card cardno='Third card'/>
    </div>
      

    {/* soo app.jsx is important page,  its good to mentain structure calling of different pages
      */}
      

   
    </>
  )
}

export default App