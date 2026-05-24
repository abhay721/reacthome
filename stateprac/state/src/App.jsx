
// counter

// import React, { useState } from 'react'

// const App = () => {


//   const  [num, setNum] = useState(0);
//   const numChangeplus =()=>{
//      setNum(num+1)
     
//   }
//   const numChangeminus =()=>{
//      setNum(num-1)
     
//   }
//   return (
//     <>
//     <div className='test'>Heloo this is cureent state <h1>{num}</h1>
//     <button onClick={numChangeplus}>++++</button>
//     <button onClick={numChangeminus}>---</button>
    

//     </div>
//     </>
//   )
// }

// export default App






// import React, { useState } from 'react'
// const App = () => {

//   const [num, setNUm] =useState({name: "abhay" , age:23})
//   const btmClick = ()=>{
//     const newNum = {...num};
//     newNum.name= "Akshu"
//     newNum.age = 23
//     setNUm(newNum)
//   }
//   return (
//     <>  
//     <h1>{num.name},{num.age}</h1>
//     <button onClick={btmClick}>click</button>
//     </>
//   )
// }

// export default App




// two way binding
import React, {useState} from 'react'



const App = () => {
  const [num, setNum] = useState('')

  const submitHandle=(e)=>{
   e.preventDefault()
   console.log("form submited by ",num);

//  state ko firse refresh krne koo
  setNum('')
  }
  return (
  <> 
    
    <form onSubmit={(e)=>{
      submitHandle(e)
      // 
     
    }}>

      <input type="text"  placeholder='Enter some text' value={num} onChange={(e)=>{
         setNum(e.target.value);
        
      }}/>
      <button>click</button>
    </form>
  
   </>
  )
}

export default App


















// const submitHandle =(e)=>{
//     e.preventDefault()
//     console.log("form submitted")
// }
// const App = () => {

//   return (
//     <>  
//     <form onSubmit={(e)=>{
//       submitHandle(e)
//     }}>
//       <input type="text" placeholder='Enter your name' />
//       <button>Submit</button>
//     </form>
//     </>
//   )
// }

// export default App