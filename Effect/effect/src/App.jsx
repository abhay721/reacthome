import React, { useCallback, useEffect, useState,useRef } from 'react'

const App = () => {
  const [length, setlength] = useState(8);
  const  [orNum, setorNum] = useState(false);
  const [isChar, setisChar] = useState(false);
  const [pass, setPass] = useState("");

  const passref = useRef(null)


  // passworgen
   const passGen = useCallback(()=>{

    let passw = ""
    let str ="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if(orNum) str += "0123456789"
    if(isChar) str+= "!@#$%^&*(){}~`"
    for(let i = 1; i<=length; i++){
     let char = Math.floor(Math.random()* str.length+1)


     passw += str.charAt(char)
    }
       setPass(passw)
   
   } , [length,orNum,isChar,setPass])

   useEffect(()=>{
    passGen()
   },[length,orNum,isChar,passGen])



const copyPass = useCallback(()=>{
  window.navigator.clipboard.writeText(pass)
  // console.log("text copied");
  
},[pass])

  return (
    <> 
    
    
    
  
    
    
    
    
    
    <div className='h-screen bg-black text-white'>
    <div className='w-full flex justify-center text-4xl'>
    <div className='p-5 font-bold'>Password Genrator</div>
    </div>



      <div className='w-full h-50  flex justify-center p-6' >
       <div className='w-2/3 text-black outline-2 p-6 bg-pink-600 rounded-2xl'>
       <div className='w-full flex '>



        <input type="text" placeholder='password' value={pass} readOnly className='bg-yellow-400 text-sm w-full' ref={passref} />
        <button onClick={copyPass} className='bg-white p-1 text-sm text-black active:bg-blue-700 '>Copy</button>
        </div>
        <div className='mt-5 gap-8 font-bold flex items-center'>
        <input type="range" name="" id=""
        min={8}
        max={99}
        value={length}
        className='cursor-pointer' onChange={(e)=>{
          setlength(e.target.value)
        }} />
        <label>Length:{length}</label>

        
       </div>

       <div className=' flex justify-evenly mt-3'>
        <input type="checkbox" defaultChecked={orNum}
        id='numberInput' onChange={()=>{
          setorNum((prev)=> !prev)
        }} />
        <label htmlFor="numberInput">Number</label>
        

          <input type="checkbox" defaultChecked={isChar}
        id='charInput' onChange={()=>{
          setisChar((prev)=> !prev)
        }} />
        <label htmlFor="charInput">Character</label>
        
        </div>



       </div>

       
      </div>
    </div>
     </>
  )
}

export default App