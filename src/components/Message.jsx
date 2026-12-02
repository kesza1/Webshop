import React from 'react'
import { useContext } from 'react'
import { CartContext } from '../../context/CartContext'

export const MyMessage = () => {

    const { message, messageType } = useContext(CartContext)

    if (!message) return null

    return (
        <div className={`alert ${messageType === 'error' ? 'alert-error' : 'alert-success'} my-3`}>
            {message}
        </div>
    )
}