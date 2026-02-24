import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useProduct } from '../hooks/useProduct'
import Loading from "../components/Loading"
import ErrorComponent from '../components/ErrorComponent'


const Product = () => {
    const { id } = useParams()
    const { getProductById } = useProduct()

    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [product, setProduct] = useState(null)

    useEffect(() => {
        setLoading(true)
        const fetchProduct = async () => {
            try {
                const data = await getProductById(id)
                if (data === null) {
                    throw new Error('something went wrong')
                }
                console.log(data)
                setProduct(data)
            }
            catch (error) {
                console.log(error);
                setError(error)
            } finally {
                setLoading(false)
            }
        }
        fetchProduct()

    }, [id])





    if (loading)
        return <Loading />
    if (error)
        return <ErrorComponent />



    return <div className='flex flex-col min-h-screen px-2 py-4'>
        <div className='flex justify-between'>
            <div className='max-w-[700px] '>
                <h2 className='text-blue-600 font-bold italic cursor-pointer'>{product.category}</h2>
                <h1 className='font-semibold text-lg'>{product.title}</h1>
                <h2><span className='font-semibold text-md'>Description : </span>{product.description}</h2>
                <h2><span className='font-semibold text-md'>Price : </span>{product.price}</h2>
                <h2><span className='font-semibold text-md'>Rating : </span>{product.rating}⭐</h2>
                <h2 className='text-red-600'><span className='font-semibold text-black text-md'>Discount : </span>{product.discountPercentage}%</h2>
                {product.tags?.map(tag => <span className='text-blue-600 font-bold italic cursor-pointer' key={tag}>{'#'}{tag}{'  '}</span>)}
            </div>
            <img className='' src={product.thumbnail} alt="photo" />
        </div>
        <div>
            <h2 className='text-slate-950 text-xl font-semibold font-mono'>Images</h2>
            <div className='flex flex-wrap'>
                {product.images?.map(img => <img className='h-80' key={img} src={img} />)}
            </div>
        </div>
        <h2 className='text-2xl font-semibold'>More Details</h2>
    </div>
}

export default Product