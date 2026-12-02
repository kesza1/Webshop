import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { createContext } from 'react'
import { getCart } from '../utils'

export const CartContext = createContext()

export const CartProvider = ({children}) => {

    const [cartItems, setcartItems] = useState([])
    const [message, setMessage] = useState('')
    const [messageType, setMessageType] = useState('SikeR!')
    const showMessage = (msg, type = 'Siker!') => {
        setMessage(msg)
        setMessageType(type)
    }

    const refreshCart = async () => {
        try {
            const data = await getCart()

            const items = Array.isArray(data)
                ? data
                : data?.cart || []

            setcartItems(items)

            return items
        } catch (error) {
            showMessage(
                error.response?.data?.msg || 'A kosarad nem sikerült betölteni',
                'error'
            )

            return []
        }
    }

    useEffect(() => {
        refreshCart()
    }, [])

    const cartCount = cartItems.reduce(
        (acc, item) => acc + Number(item.quantity || 0),
        0
    )

    return (
        <CartContext.Provider value={{
            cartItems,
            setcartItems,
            cartCount,
            refreshCart,
            message,
            setMessage,
            messageType,
            showMessage
        }}>
            {children}
        </CartContext.Provider>
    )
}