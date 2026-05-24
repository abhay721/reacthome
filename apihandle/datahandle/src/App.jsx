import React, { useState } from 'react';
import axios from 'Axios'





const App = () => {
  // const getdata = async ()=>{
  //  const response = await fetch("https://jsonplaceholder.typicode.com/todos/1")

  //     const data = await response.json();
  //     // convert an data into json

  //  console.log(data);
   

// const [data,setdata] = useState([]);

//   const getdata = async ()=>{
    // humesha api str check krke dekho ki array(set of objects) de rhi ya single object ya sirf string ho jaega
//     // | API      | Returns            |
// | -------- | ------------------ |
// | /users   | Array (many users) |
// | /users/1 | Object (one user)  |
// | /posts   | Array              |
// | /posts/5 | Object             |

  //   const resp =  await axios.get("https://jsonplaceholder.typicode.com/posts")
  //  console.log("data is loading");

  // console.log(typeof(resp.data));
  
   
  //     setdata(resp.data);
      
  // }

  // return (

  //   <>
  //   <button onClick={getdata}>getdata</button>

  //  <div>
  //     {data.map(function(elem, idx){
  //      return <h1 key = {idx}> the: {elem.title}   :is</h1>
  //     })}</div>
  
  //   </>



 
  
  // ////////////////////////////////////////////////////////////////////////
  // what if we are getting images in api
  const [data, setData] = useState("")

  const getData = async ()=>{
    const res= await axios.get("https://picsum.photos/seed/picsum/200/300",{responseType:"blob"})

    // console.log(res.data);
    let imgUrl = URL.createObjectURL(res.data)
    setData(imgUrl)
  }
  return(
    <>
    <button onClick={getData}>Images</button>
    <div>
      {/* conditional rendering */}
      {/* What It Means (Simple)

It means:

If data exists → show image
If data is empty → show nothing */}
{/* if (data) {
  show image
} */}
     {data && <img src={data} alt="noo" />}
    </div>
    </>
  )
 
}

export default App