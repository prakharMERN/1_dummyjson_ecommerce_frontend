import { useContext } from "react"
import { CartContext } from "../context/CartContext"

export const useCart = () => {
    const context = useContext(CartContext)

    if (!context)
        throw new Error('useProduct is used outside ProductContext')

    return context
}
