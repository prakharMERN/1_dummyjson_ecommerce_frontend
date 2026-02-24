import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useProduct } from '../hooks/useProduct'
import Select from '../components/Select'
import ProductCard from '../components/ProductCard'
import Loading from "../components/Loading"
import ErrorComponent from '../components/ErrorComponent'


const Search = () => {
    const [searchParams] = useSearchParams()
    const query = searchParams.get('q')

    const { searchProducts } = useProduct()

    const [searchedProducts, setSearchedProducts] = useState([])
    const [limit, setLimit] = useState(20)
    const [skip, setSkip] = useState(0)
    const [sortBy, setSortBy] = useState('title')
    const [order, setOrder] = useState('asc')
    const [loading, setLoading] = useState(true)
    const [total, setTotal] = useState(0)
    const [error, setError] = useState(null)


    useEffect(() => {
        setLoading(true)
        const fetchSearch = async () => {
            try {
                const data = await searchProducts(query, limit, skip, sortBy, order)
                console.log(data)
                setSearchedProducts(data.products)
                setTotal(data.total)
            } catch (error) {
                console.log(error);
                setError(error)
            } finally {
                setLoading(false)
            }
        }
        fetchSearch()
    }, [query, skip, sortBy, order])




    if (loading)
        return <Loading />
    if (error)
        return <ErrorComponent />

    return total === 0 ? <div className='text-2xl w-full p-4 text-center font-semibold font-mono h-screen'>No results found</div> :
        <div className='min-h-screen bg-gray-100 px-4 py-2' >
            <div className='flex justify-between items-center'>
                <Select options={['title', 'price', 'rating']} defaultValue={sortBy} selectChange={setSortBy} />
                <Select options={['asc', 'desc']} defaultValue={order} selectChange={setOrder} />
            </div>
            <div className='flex flex-wrap justify-around'>
                {loading === true ? 'loading' : searchedProducts.map(product => <ProductCard key={product.id} product={product} />)}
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

export default Search