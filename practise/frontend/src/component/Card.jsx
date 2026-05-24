import React from 'react'

const Card = (prop) => {
  return (
    <>  
    <div className="card">
       <h3>{prop.cardno}</h3>
       <p>
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Vitae veniam explicabo commodi corporis doloribus recusandae maiores eum assumenda rerum temporibus voluptas repellat molestiae, quaerat delectus mollitia, neque voluptatem impedit nostrum!
       </p>
    </div>
    </>
  )
}

export default Card