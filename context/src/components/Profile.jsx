import React, { useContext } from 'react'
import UseContext from '../Context/UserContext'

const Profile = () => {
  const {user} = useContext(UseContext)

   if(!user) return <div>Login first</div>
      
   else{
    return <div>welcome{user.usernm}</div>
   }
}

export default Profile