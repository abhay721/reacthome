import React from 'react'

const Rightcard = (props) => {
  return (
   <>
    <div className='overflow-hidden rounded-4xl relative w-1/3 h-full text-black shrink-0'>
      <img src={props.img} alt="imggg" className='h-full  object-cover'  />

      <div className='absolute top-0 left-0 h-full w-full  flex flex-col justify-between p-6.5'>

        <h2 className='bg-white text-2xl font-bold rounded-full h-10 w-10 flex justify-center items-center text-black'>{props.Id+1}</h2>


        <p className='text-white font-medium'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Porro officia dolores officiis totam, ut facilis voluptas laborum.</p>


        <div className='flex justify-between'>

          <button className='bg-blue-500 text-white font-medium rounded-full p-2'>{props.tag}</button>

          <button  className='bg-blue-500 text-white font-medium rounded-full p-2'>→</button>

        </div>
        </div>
        </div>
   </>
  )
}

export default Rightcard