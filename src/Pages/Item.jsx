import React from 'react'
import { Link } from 'react-router-dom'

const Item = () => {
    const cars = [
        {name: "Honda" , id: 1},
        {name: "Ford", id: 2},
        {name: "BMW", id: 3}]
  return (
    <div>
        <h1>LIST OF CARS</h1>
        {cars.map((car)=>{
            return(
                <Link key={car.id} to={`/Items/${car.id}`}><h1>{car.name}</h1></Link>
            )
        })}
    </div>
  )
}

export default Item
