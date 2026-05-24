import React from 'react'
import { useState, useContext } from 'react'
import UseContext from '../Context/UserContext'
const Login1 = () => {
    // this is way of data sending with context
    const [usernm, setusernm] = useState('')
    const [pass, setpass] = useState('')

  const {setuser} = useContext(UseContext)

    const handleSubmit =(e)=>{
        e.preventDefault
       setuser({usernm, pass})
    }



  return (
    <>
    <div>
     <h2>login page </h2> 
        <div>
            <input type="text" placeholder='username' value={usernm}
            onChange={(e)=>{
               setusernm(e.target.value)
            }}
            />
            <input type="password" placeholder='passs' value={pass}
            onChange={(e)=>{
              setpass(e.target.value)
            }}
             />
            <button onClick={handleSubmit}   >Submit</button>
        </div>
    </div>
    </>
  )
}

export default Login1