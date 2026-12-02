import axios from "axios";

const baseUrl = 'http://localhost:8000/'

export const getCategories = async () => {
    try {
        const resp = await axios.get(baseUrl + 'categories')
        return resp.data
    } catch (error) {
        console.log(error);
        throw error
    }
}

export const getSearchedProducts = async (searchedText) => {
    try {
        const resp = await axios.get(baseUrl + `search/${searchedText}`)
        return resp.data
    } catch (error) {
        console.log(error);
        throw error
    }
}

export const getProducts = async (categId) => {
    try {
        const url = categId
            ? baseUrl + `products/${categId}`
            : baseUrl + 'products'

        const resp = await axios.get(url)
        return resp.data
    } catch (error) {
        console.log(error);
        throw error
    }
}

export const getCart = async () => {
    try {
        const resp = await axios.get(baseUrl + 'cart')
        return resp.data
    } catch (error) {
        console.log(error);
        throw error
    }
}

export const addToCart = async (productId, qty) => {
    const newItem = {
        product_id: productId,
        quantity: qty
    }

    try {
        const resp = await axios.post(baseUrl + 'cart', newItem)
        return resp.data
    } catch (error) {
        console.log('Kosár hiba:', error.response?.data || error.message)
        throw error
    }
}

export const updateCart = async (productId, quantity) => {
    try {
        const resp = await axios.put(baseUrl + 'cart', {
            product_id: productId,
            quantity: quantity
        })

        return resp.data
    } catch (error) {
        console.log(error);
        throw error
    }
}

export const removeFromCart = async (productId) => {
    try {
        const resp = await axios.delete(baseUrl + `cart/${productId}`)
        return resp.data
    } catch (error) {
        console.log(error);
        throw error
    }
}


export const clearCart = async () => {
    try {
        const resp = await axios.delete(baseUrl + 'cart')
        return resp.data
    } catch (error) {
        console.log(error);
        throw error
    }
}