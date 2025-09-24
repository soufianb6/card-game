import React from 'react'

function Card({name, image, onClick}) {
    
  return (
    <div>
      <div onClick={onClick} className="card">
      <img src={image} alt={name} />
      <p>{name}</p>
    </div>
    </div>
  )
}

export default Card;