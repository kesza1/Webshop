import React from 'react'
import { Link } from 'react-router'

export const CategorieCard = ({id, name, thumbnail}) => {
const handleImageError = (e) => (e).target.src='placeholder.jpeg'
    return (
    <Link to={`/products/${id}`}>
    <div>
     <div className="card bg-base-100 w-96 shadow-sm">
  <figure>
    <img className='w-full h-full object-cover'
      src={thumbnail}
      alt={name} onError={handleImageError} />
  </figure>
  <div className="card-body">
    <h2 className="card-title upper text-fuchsia-300 text-xl">{name}</h2>

    <div className="card-actions justify-end">
      <button className="btn btn-primary">Termékek megtekintése</button>
    </div>
  </div>
</div>
    </div>
  

</Link>
    )}