import React from 'react'
import { useParams } from 'react-router-dom'

const Details = () => {
    const {carItems}=useParams()
  return (
    <div>
      <h1>DETAILS PAGE </h1>
      <p> Lorem ipsum dolor sit amet consectetur, adipisicing elit. 
        Corporis eius nobis laboriosam! Facilis dicta illum, deserunt amet quidem enim. 
        Dolore animi sequi quod hic nostrum modi, obcaecati eum! Nostrum, consectetur? </p>
        {carItems}
    </div>
  )
}

export default Details
