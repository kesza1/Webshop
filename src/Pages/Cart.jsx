
import React, { useContext } from 'react'
import { CartContext } from '../../context/CartContext'

export const Cart = () => {
    const { cartItems, refreshCart } = useContext(CartContext)

    return (
        <section className="min-h-screen bg-gray-100 py-12 sm:py-16 lg:py-20">
            <div className="mx-auto px-4 sm:px-6 lg:px-8">

                <div className="flex items-center justify-center">
                    <h1 className="text-2xl font-semibold text-gray-900">
                        Kosaram
                    </h1>
                </div>

                <div className="mx-auto mt-8 max-w-2xl">
                    <div className="bg-white shadow p-6">

                        <ul className="-my-4">
                            {cartItems && cartItems.map(obj => (
                                <li key={obj.id} className="flex flex-col space-y-3 py-6 sm:flex-row sm:space-x-5">

                                    <div className="relative flex flex-1 flex-col justify-between">

                                        <div className="flex justify-between">
                                            <div>
                                                <p className="text-base font-semibold text-gray-900">
                                                    {obj.title}
                                                </p>
                                            </div>

                                            <p className="text-base font-semibold">
                                                {obj.price} Ft
                                            </p>
                                        </div>

                                        <div className="mt-3 flex justify-between">
                                            <p className="text-sm text-gray-500">
                                                Mennyiség: {obj.quantity} db
                                            </p>

                                            <p className="font-semibold">
                                                Összesen: {obj.egysegar} Ft
                                            </p>
                                        </div>

                                    </div>

                                </li>
                            ))}
                        </ul>

                        {cartItems.length === 0 && (
                            <p className="text-center py-8">
                                A kosarad üres!
                            </p>
                        )}

                        <div className="mt-6 flex items-center justify-between border-t pt-6">
                            <p className="text-sm font-medium text-gray-900">
                                Végösszeg
                            </p>

                            <p className="text-2xl font-semibold">
                                {cartItems.reduce(
                                    (sum, item) => sum + Number(item.egysegar),
                                    0
                                )} Ft
                            </p>
                        </div>

                        <div className="mt-6 flex gap-2">
                            <button
                                type="button"
                                className="w-full rounded-md bg-gray-900 px-4 py-4 text-white hover:bg-gray-800"
                            >
                                Vásárlás folytatása
                            </button>

                            <button
                                type="button"
                                className="w-full rounded-md bg-fuchsia-600 px-4 py-4 text-white hover:bg-fuchsia-700"
                            >
                                Megrendelés
                            </button>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    )
}
