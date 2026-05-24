import React from 'react'
import { useState } from 'react'
import UserContext from './UserContext'

const UseContexProvider = ({children}) => {
    const  [user, setuser] = useState([])
  return (
   
    <UserContext.Provider value = {{user,setuser}}>

         {children}
    </UserContext.Provider>
  )
}

export default UseContexProvider