import axios from "axios"

const baseUrl = 'http://localhost:8000/'

export const getCategories = async () => {
    try {
        const resp = await axios.get(baseUrl + 'categories')
        return resp.data
    } catch (error) {
        console.log(error)
    }
}

export const getProducts = async (categId = null) => {
    try {
        const url = categId ? baseUrl + `products/${categId}` : baseUrl + 'products'
        const resp = await axios.get(url)
        return resp.data
    } catch (error) {
        console.log(error)
        return []
    }
}


export const getSearchedProducts = async (searchedText) => {
    try {
        const resp = await axios.get(baseUrl + `search/${searchedText}`)
        return resp.data
    } catch (error) {
        console.log(error)

    }
}

export const getCart = async () => {
    try {
        const resp = await axios.get(baseUrl + `cart`)
        return resp.data
    } catch (error) {
        console.log(error)
        return []
    }
}

export const addToCart= async(product_id, quantity)=>{
    const newItem={prodid: product_id, quantity}
    const resp = await axios.post(baseUrl+'cart',newItem)
    return resp.data
}

export const updateCartItem = async (productId, diff) => {
    const resp = await axios.patch(baseUrl + `cart/${productId}`, { quantity: diff })
    return resp.data
}

export const deleteCartItem = async (productId) => {
    const resp = await axios.delete(baseUrl + `cart/${productId}`)
    return resp.data
}