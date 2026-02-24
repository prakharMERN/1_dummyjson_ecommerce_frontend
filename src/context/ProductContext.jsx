import { createContext } from "react";
import { api } from '../api/api'


const ProductContext = createContext();

const ProductProvider = ({ children }) => {

    const getProducts = async (limit = 20, skip = 0, sortBy = 'title', order = 'asc') => {
        try {
            const data = await api.get(`/products?limit=${limit}&skip=${skip}&sortBy=${sortBy}&order=${order}&select=title,price,rating,thumbnail,discountPercentage,category,brand`)

            // console.log(data)
            return data.data
        } catch (error) {
            console.log(error)
            throw error.response?.data || error.message
        }
    }

    const getProductById = async (id) => {
        try {
            const data = await api.get(`/products/${Number(id)}`)

            if (data.status !== 200)
                throw new Error(data.message)

            // console.log(data)
            return data.data

        } catch (error) {
            console.log(error)
            throw error.response?.data || error.message
        }
    }


    const searchProducts = async (query, limit = 20, skip = 0, sortBy = 'title', order = 'asc') => {
        try {
            const data = await api.get(`/products/search?q=${query}&limit=${limit}&skip=${skip}&sortBy=${sortBy}&order=${order}&select=title,price,rating,thumbnail,discountPercentage,category,brand`)

            if (data.status !== 200)
                throw new Error(data.message || 'product not found')

            // console.log(data)
            return data.data

        } catch (error) {
            console.log(error)
            throw error.response?.data || error.message
        }
    }

    const productCategoryList = async () => {
        try {
            const data = await api.get(`/products/category-list`)

            if (data.status !== 200)
                throw new Error(data.message || 'product not found')

            // console.log(data)
            return data.data

        } catch (error) {
            console.log(error)
            throw error.response?.data || error.message
        }
    }


    const productsByCategory = async (category, limit = 20, skip = 0, sortBy = 'title', order = 'asc') => {
        try {
            const data = await api.get(`/products/category/${category}?limit=${limit}&skip=${skip}&sortBy=${sortBy}&order=${order}&select=title,price,rating,thumbnail,discountPercentage,category,brand`)

            if (data.status !== 200)
                throw new Error(data.message || 'product not found')

            // console.log(data)
            return data.data

        } catch (error) {
            console.log(error)
            return null
        }
    }


    return <ProductContext.Provider value={{ getProducts, getProductById, searchProducts, productCategoryList, productsByCategory }}>{children}</ProductContext.Provider>;
};

export { ProductContext, ProductProvider };