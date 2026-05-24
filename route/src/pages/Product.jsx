import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import ReturnBack from "../components/ReturnBack";
const Product = () => {
  return (
    <>
    <ReturnBack/>

    <div className='text-xl flex justify-center font-bold gap-10'>
        <Link to='/product/men'>Men</Link >
        <Link to='/product/women'>Women</Link >
    </div>
    <Outlet/>
    
    </>
  )
}

export default Product