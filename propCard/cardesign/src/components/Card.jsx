import React from 'react'
import Button from 'react-bootstrap/Button';
const Card = (props) => {
    
  return (
 <> 
 <div className="card">
     <div className="top">
      <div><img src={props.logo} alt="" /></div>
      <div><Button>Save</Button></div>
     </div>
     <div className="center">
      
        <h3>{props.company} <span>{props.date}</span></h3>
        <h2>{props.post}</h2>
      
      <div>
       <h4>{props.timing}</h4>
       
       <h4>{props.level}</h4>
      </div>
     </div>
     <div className="bottom">
      <div>
        <h3>{props.sal}</h3>
        <p>{props.loc}</p>
      </div>
      <div>Apply now</div>
     </div>
    </div>
 </>
  )
}

export default Card