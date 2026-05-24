import {useState} from 'react'





const App = () => {






  
const [first, setfirst] = useState('');
 const [details, setdetails] = useState('');
 const [task, settask] = useState([]);


  const submitHandler = (e)=>{
    e.preventDefault()
      const duplicate = [...task];
    duplicate.push({first,details})
    settask(duplicate);
    
     setfirst('');
    setdetails('');

    
  }
  
 const del=(idx)=>{
   const duplicateee= [...task]
   duplicateee.splice(idx,1)
   settask(duplicateee);


  
 }
  
  return (
   <> <div className='h-screen bg-black text-white '>
     <form onSubmit={(e)=>{
      submitHandler(e)
     }}  className='flex  items-start justify-between gap-5  font-medium flex-col   p-10 '>
       
    
      <input type="text" placeholder='Enter Notes Topic'  className='px-5 py-2 border-2 rounded w-full' value={first} onChange={(e)=>{
        setfirst(e.target.value);
        
      }}/>
     
      <textarea type="text" placeholder='Type notes' className='px-5 py-2 h-30 border-2 rounded w-full' value={details} onChange={(e)=>{
        setdetails(e.target.value)
      }}/>
      <button className='bg-white px-5 py-2 text-black w-full
        

      
      
      '>Add Notes</button>

{/* 
     <img src="https://cdn-icons-png.flaticon.com/128/1830/1830794.png" alt="notesimg" className='h-51' /> */}
     </form>
    
    <div className='p-20 overflow-auto max-h-96'>
        <h1 className='text-xl font-bold w-full mb-10'>Saved notes</h1>
     <div className='text-black flex gap-5  flex-wrap  '> 
      
     {task.map(function(elem, idx){
      return <div key={idx} className='h-52 w-52 relative rounded-xl bg-white p-4 overflow-hidden'>
        <button onClick={()=>{
          del(idx)
        }} className='absolute cursor-pointer-scale-95 top-5 right-5 '>❌</button>
        <h3 className='font-bold overflow-hidden leading-tight w-25'>{elem.first}</h3>
        <p className='mt-3 leading-tight font-medium '>{elem.details}</p>
      </div>
     })}
       
     </div>
    </div>
     </div>



   </>
  )
}

export default App 