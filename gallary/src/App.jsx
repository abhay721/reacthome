import React, { useEffect, useState } from 'react'
import axios  from "axios";

const App = () => {

 const [data, setData] = useState([]);
 const [index, setIndex] = useState(1);


  const getData = async()=>{
     const res = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=20`);
     setData(res.data)
     console.log(res.data);
     
    
  }
  useEffect (function(){
    getData()
  },[index])
  ;

  let  printData = <h3 className='text-7xl m-50'>Loading...</h3>
    if(data.length>0){
      printData = data.map((elem,idx)=>{
         return <div key = {idx}>
        <a href={elem.url} target="_blank">
            <div className='h-44 w-44 overflow-hidden outline-2  rounded-2xl'>
          <img className="h-full w-full object-cover" src={elem.download_url} alt="///" />
         </div>
           <h2 className='font-bold'>{elem.author}</h2>
        </a>
         </div>
      });
    }




  return (
    <div className='bg-black overflow-auto h-screen text-white p-5'>
      


      <div className='mt-6 flex flex-wrap gap-10 '>
        
        {printData}
      </div>


      <div className='flex justify-center items-center gap-3'>
        <button   className='bg-yellow-400 text-black text-sm w-9 h-6 active:scale-95 ' onClick={()=>{
          if(index>1){ 
            setData([])
          setIndex(index-1)
          }
        }}>
          PREV
          </button>

          
          <button   className='bg-yellow-400 text-black text-sm w-9 h-6 active:scale-95 ' onClick={()=>{
            setData([])
          setIndex(index+1)
        }}>
            NEXT
          </button>
      </div>
    </div>
  )
}

export default App