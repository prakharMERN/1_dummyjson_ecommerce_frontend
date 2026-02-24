import { createContext, useEffect, useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

export const CartContext = createContext()

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useLocalStorage('cart', [])
    // const cartCount = cart.length

    const addToCart = (product) => {
        setCart([...cart, product])
    }

    const removeFromCart = (product) => {
        setCart(cart.filter(item => item.id !== product.id))
    }

    const clearCart = () => {
        setCart([])
    }

    const getCartTotal = () => {
        return cart.reduce((total, item) => total + item.price, 0)
    }

    // const getCartItemCount = () => {
    //     return cart.length
    // }

    // useEffect(() => {
    //     setCartCount(cart.length)
    // }, [cart])

    const isProductAvailableInCart = (product) => {
        return cart.some(item => item.id === product.id)
    }

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, getCartTotal, isProductAvailableInCart }}>
            {children}
        </CartContext.Provider>
    )
}