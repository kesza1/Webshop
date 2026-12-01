
import { useParams } from 'react-router'
import { getProducts, getSearchedProducts } from '../utils'
import { useState, useEffect } from 'react'
import { ProductCard } from '../components/ProductCard'
import { SearchForm } from '../components/SearchForm'

export const Products = () => {
    const { categId } = useParams()

    const [products, setProducts] = useState(null)
    const [searchedText, setSearchedText] = useState('')
    const [message, setMessage] = useState('')

   const handleSearch = async () => {
    if (!searchedText.trim()) return

    try {
        const data = await getSearchedProducts(searchedText)
        setProducts(data)
    } catch (error) {
        console.log(error)
    }
}
const handleClearSearch =()=>{
    setSearchedText('')
    setMessage(' ')
    getProducts().then(setProducts)
}

    useEffect(() => {
        if (categId) {
            getProducts(categId).then(setProducts)
        } else {
            getProducts().then(setProducts)
        }
    }, [categId])

    return (
        <div>
            {products && products[0] && categId &&
                <h1 className="text-center mb-6">
                    <span className="text-xl uppercase font-bold">
                        {products[0].name}
                    </span>
                    <span> kategória termékei</span>
                </h1>
            }

            {!categId && (
                <>
                    <h1 className="text-center">Összes termék</h1>

                    <SearchForm
                        {... {searchedText, setSearchedText, handleSearch,  handleClearSearch}}
                    />
                </>
            )}

            {message && <p className="text-center">{message}</p>}

            <div className="flex flex-wrap gap-4 justify-center">
                {products && products.map(obj =>
                    <ProductCard
                        key={obj.id}
                        {...obj}
                        filtered={!!categId}
                    />
                )}
            </div>
        </div>
    )
}
