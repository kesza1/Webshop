import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { useParams } from 'react-router'
import { getProducts } from '../../utils'

export const Products = () => {
  const [products, setProducts] = useState(null)
   const {categId} = useParams()
   console.log(categId);

useEffect(()=>{
 getProducts(categId).then(setProducts)
}, [])
   
    return (
    <div>
      {categId && products && 'Kategória:'+products[0].categ_name}
    </div>
  )
}


