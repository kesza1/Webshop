import axios from "axios";

const baseUrl = 'http://localhost:8000/'

export const getCategories = async () => {
    try {
        const resp = await axios.get(baseUrl + 'categories')
        return resp.data
    } catch (error) {
        console.log(error);
    }
}
export const getSearchedProducts = async (searchedText) => {
    try {
        const resp = await axios.get(baseUrl + `search/${searchedText}`)
        return resp.data
    } catch (error) {
        console.log(error);
    }
}

export const getProducts = async (categId) => {
    console.log(categId);

    try {
        const url = categId
            ? baseUrl + `products/${categId}`
            : baseUrl + 'products'

        const resp = await axios.get(url)
        return resp.data
    } catch (error) {
        console.log(error);
    }
}

export const getCart = async () => {
    try {
        const resp = await axios.get(baseUrl + 'cart')
        return resp.data
    } catch (error) {
        console.log(error);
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
