
import { useNavigate } from "react-router-dom"
import { useCart } from "../hooks/useCart"

const ProductCard = ({ product }) => {
    const navigate = useNavigate()
    const { addToCart, isProductAvailableInCart, removeFromCart } = useCart()


    return (
        <div className='w-65 py-2 px-4 rounded-xl bg-gray-200 m-2'>
            <div onClick={() => navigate(`/product/${product.id}`)}>
                <img src={product.thumbnail} alt="photo" />
                <h1><span className='font-semibold text-md'>Title : </span>{product.title}</h1>
                <h2><span className='font-semibold text-md'>Price : </span>{product.price}</h2>
                <h2><span className='font-semibold text-md'>Rating : </span>{product.rating}⭐</h2>
                <h2 className='text-red-600'><span className='font-semibold text-black text-md'>Discount : </span>{product.discountPercentage}%</h2>
            </div>
            <div className="flex flex-col gap-2">
                <h2 onClick={() => navigate(`/category/${product.category}`)} className='text-blue-600 font-bold italic cursor-pointer'>{product.category}</h2>
                <button onClick={()=>{
                    if(isProductAvailableInCart(product)){
                        removeFromCart(product)
                    }else{
                        addToCart(product)
                    }
                }} className='bg-blue-600  px-4 py-2 text-white font-semibold rounded-lg cursor-pointer'>{isProductAvailableInCart(product)?"remove from cart":"add to cart"}</button>
            </div>
        </div>
    )
}

export default ProductCard