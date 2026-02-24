import { useParams } from "react-router-dom"
import { useProduct } from "../hooks/useProduct"
import { useEffect, useState } from "react"
import ProductCard from "../components/ProductCard"
import Select from "../components/Select"
import Loading from "../components/Loading"
import ErrorComponent from "../components/ErrorComponent"

const Category = () => {

    const { category } = useParams()
    const { productsByCategory } = useProduct()

    const [limit, setLimit] = useState(20)
    const [skip, setSkip] = useState(0)
    const [sortBy, setSortBy] = useState('title')
    const [order, setOrder] = useState('asc')
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [total, setTotal] = useState(0)

    useEffect(() => {
        setLoading(true)
        const fetchProducts = async () => {
            try {
                const data = await productsByCategory(category, limit, skip, sortBy, order)
                // console.log(data)
                if (data.products) {
                    setProducts(data.products)
                    setTotal(data.total)
                } else
                    throw new Error('something went wrong')
            } catch (error) {
                setError(error.message)
            } finally {
                setLoading(false)
            }
        }
        fetchProducts()

    }, [sortBy, order, skip, category, limit])



    if (loading)
        return <Loading />
    if (error)
        return <ErrorComponent />

    return <div className='min-h-screen bg-gray-100 px-4 py-2' >
        <div className='flex justify-between items-center'>
            <Select options={['title', 'price', 'rating']} defaultValue={sortBy} selectChange={setSortBy} />
            <Select options={['asc', 'desc']} defaultValue={order} selectChange={setOrder} />
        </div>
        <div className='flex flex-wrap justify-around'>
            {loading === true ? 'loading' : products.map(product => <ProductCard key={product.id} product={product} />)}
        </div>
        <div className='flex justify-center items-center'>
            <div className='flex justify-around w-50'>
                <button onClick={() => {
                    // console.log('<')
                    if (skip <= 0)
                        return
                    setSkip(prev => prev - limit)
                }} className='bg-blue-600 text-2xl p-4 text-white font-bold rounded-lg cursor-pointer'>{'<'}</button>
                <button onClick={() => {
                    // console.log('>')
                    if (skip >= total - limit)
                        return
                    setSkip(prev => prev + limit)
                }} className='bg-blue-600 text-2xl p-4 text-white font-bold rounded-lg cursor-pointer'>{'>'}</button>
            </div>
        </div>
    </div>

}

export default Category