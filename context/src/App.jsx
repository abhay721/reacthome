import React from "react"
import UseContexProvider from "./Context/UseContexProvider"
import Login1 from "./components/Login1"
import Profile from "./components/Profile"
function App() {


  return (
    <UseContexProvider>
      <h2>by default text</h2>
        <Login1/>
        <Profile/>
    </UseContexProvider>
  )
}

export default App
