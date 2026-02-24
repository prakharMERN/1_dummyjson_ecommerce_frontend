import { useContext } from "react"
import { ProductContext } from "../context/ProductContext"

export const useProduct = () => {
    const context = useContext(ProductContext)

    if (!context)
        throw new Error('useProduct is used outside ProductContext')

    return context
}