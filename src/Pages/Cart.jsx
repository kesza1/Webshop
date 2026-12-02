import React, { useContext } from 'react'
import { Link } from 'react-router'
import { CartContext } from '../../context/CartContext'
import { updateCart, removeFromCart, clearCart } from '../../utils'

export const Cart = () => {

    const { cartItems, refreshCart, showMessage } = useContext(CartContext)


    const handleQuantityChange = async (obj, quantity) => {

        if (quantity < 1) return

        try {
            const productId = obj.product_id ?? obj.id

            const data = await updateCart(productId, quantity)

            await refreshCart()

            showMessage(data?.msg || 'A darabszám módosítva!')

        } catch (error) {

            showMessage(
                error.response?.data?.msg || 'A darabszámot nem sikerült változtatni!',
                'error'
            )

        }
    }

    
    const handleRemove = async (obj) => {

        try {
            const productId = obj.product_id ?? obj.id

            const data = await removeFromCart(productId)

            const updatedItems = await refreshCart()

            showMessage(
                data?.msg ||
                (updatedItems.length === 0
                    ? 'A kosarad üres lett!'
                    : 'A termék kitörölve a kosárból!')
            )

        } catch (error) {

            showMessage(
                error.response?.data?.msg || 'Nem sikerült kitörlni a terméket!',
                'error'
            )

        }
    }

  
    const handleOrder = async () => {

        if (cartItems.length === 0) {
            showMessage('ÜRes a kosár!', 'error')
            return
        }

        try {
            const data = await clearCart()

            await refreshCart()

            showMessage(data?.msg || 'Köszönjük a megrendelést!')

        } catch (error) {

            showMessage(
                error.response?.data?.msg || 'Nem sikerült leadni a rendelést!',
                'error'
            )

        }
    }


    const itemTotal = (obj) => {
        return Number(
            obj.egysegar ?? Number(obj.price) * Number(obj.quantity)
        )
    }

    
    const totalPrice = cartItems.reduce(
        (sum, item) => sum + itemTotal(item),
        0
    )

    return (
        <section className="min-h-screen bg-gray-100 py-12 sm:py-16 lg:py-20">

            <div className="mx-auto px-4 sm:px-6 lg:px-8">

                <div className="flex items-center justify-center">
                    <h1 className="text-2xl font-semibold text-gray-900">
                        Kosár
                    </h1>
                </div>

                <div className="mx-auto mt-8 max-w-2xl">

                    <div className="bg-white shadow p-6">

                        {cartItems.length > 0 ? (

                            <ul className="-my-4">

                                {cartItems.map(obj => (

                                    <li
                                        key={obj.id}
                                        className="flex flex-col space-y-3 py-6 sm:flex-row sm:space-x-5 border-b"
                                    >


                                        <div className="w-20 h-20 shrink-0">
                                            <img
                                                className="w-full h-full object-contain"
                                                src={obj.thumbnail || '/noImage.jpg'}
                                                alt={obj.title}
                                                onError={(e) => e.target.src = '/noImage.jpg'}
                                            />
                                        </div>

                                        <div className="relative flex flex-1 flex-col justify-between">

                                            <div className="flex justify-between">

                                                <div>
                                                    <p className="text-base font-semibold text-gray-900">
                                                        {obj.title}
                                                    </p>

                                                   

                                                    <button
                                                        onClick={() => handleRemove(obj)}
                                                        className="text-red-500 font-bold"
                                                        title="törlés"
                                                    >
                                                        X
                                                    </button>
                                                </div>

                                                <p className="text-base font-semibold">
                                                    {obj.price}$
                                                </p>

                                            </div>

                                            <div className="mt-3 flex justify-between items-center">

                                            

                                                <div className="flex items-center gap-1">

                                                    <button
                                                        onClick={() => handleQuantityChange(obj, Number(obj.quantity) - 1)}
                                                        disabled={Number(obj.quantity) <= 1}
                                                        className="btn btn-xs"
                                                    >
                                                        -
                                                    </button>

                                                    <span className="px-2">
                                                        {obj.quantity}
                                                    </span>

                                                    <button
                                                        onClick={() => handleQuantityChange(obj, Number(obj.quantity) + 1)}
                                                        className="btn btn-xs"
                                                    >
                                                        +
                                                    </button>

                                                </div>

                                                <p className="font-semibold">
                                                    Összesen: {itemTotal(obj).toFixed(2)}$
                                                </p>

                                            </div>

                                        </div>

                                    </li>

                                ))}

                            </ul>

                        ) : (

                            <p className="text-center py-8">
                                Üres a kosár!
                            </p>

                        )}

                      

                        {cartItems.length > 0 && (

                            <>

                                <div className="mt-6 flex items-center justify-between border-t pt-6">

                                    <p className="text-sm font-medium text-gray-900">
                                        Végösszeg
                                    </p>

                                    <p className="text-2xl font-semibold">
                                        {totalPrice.toFixed(2)}$
                                    </p>

                                </div>

                                <div className="mt-6 flex gap-2">

                                    <Link
                                        to="/products"
                                        className="w-full rounded-md bg-gray-900 px-4 py-4 text-white hover:bg-gray-800 text-center"
                                    >
                                        ← Vásárlás folytatása
                                    </Link>

                                    <button
                                        type="button"
                                        onClick={handleOrder}
                                        className="w-full rounded-md bg-gray-900 px-4 py-4 text-white hover:bg-gray-800"
                                    >
                                        Megrendelés →
                                    </button>

                                </div>

                            </>

                        )}

                    </div>

                </div>

            </div>

        </section>
    )
}