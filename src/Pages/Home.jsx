import React from 'react'
import { useEffect, useState } from 'react'
import { getCategories } from '../../utils'
import { CategorieCard } from '../../Components/CategorieCard'

export const Home = () => {
  
  const [categories, setCategories] = useState(null)

  useEffect(()=>{
    getCategories().then(setCategories)
  }, [])
categories && console.log(categories);


    return (
    <div className='p-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'>
      {categories && categories.map(obj=><CategorieCard key={obj.id} {...obj}/>)}
    </div>
  )
}


