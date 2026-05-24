
import React from 'react'
import {Routes, Route } from 'react-router-dom'
import About from './pages/About'
import Home from './pages/Home'
import Product from './pages/Product'
import Pata from './pages/Pata'
import Location from './pages/Location'


import Men from './pages/Men'
import Women from './pages/Women'



import Notfund from './pages/Notfund'



import Navbar from './components/Navbar'
import Foot from './components/Foot'

const App = () => {
  return (
    <>  
    <div className='bg-black h-screen
    text-white '>
      <Navbar/>

    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/pata' element={<Pata/>} />
      <Route path = '/pata/:loc' element ={<Location/>}/>


      <Route path='/product' element={<Product/>}>
        <Route path='men' element={<Men/>}/>
        <Route path='women' element={<Women/>}/>
      </Route>

      <Route path='*' element={<Notfund/>}/>
    </Routes>
    <Foot/>
    </div>
    
    </>
  )
}

export default App