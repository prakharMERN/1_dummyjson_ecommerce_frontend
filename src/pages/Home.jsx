import { useEffect, useState } from 'react'
import Select from '../components/Select'
import ProductCard from '../components/ProductCard'
import { useProduct } from '../hooks/useProduct'
import Loading from '../components/Loading'
import ErrorComponent from '../components/ErrorComponent'

const Home = () => {
	const { getProducts, productCategoryList } = useProduct()

	const [products, setProducts] = useState([])
	const [loading, setLoading] = useState(true)
	const [total, setTotal] = useState(0)
	const [error, setError] = useState(null)

	const [limit, setLimit] = useState(20)
	const [skip, setSkip] = useState(0)
	const [sortBy, setSortBy] = useState('title')
	const [order, setOrder] = useState('asc')

	//filter featire is not working as wished for now 
	const [filter, setFilter] = useState('')
	const [categories, setCategories] = useState([])


	useEffect(() => {
		setLoading(true)
		const fetchProducts = async () => {
			try {
				const data = await getProducts(limit, skip, sortBy, order)
				const data2 = await productCategoryList()
				// console.log(data)
				if (data.products) {
					setProducts(data.products)
					setTotal(data.total)
				} else
					throw new Error('something went wrong')

				if (data2) {
					// console.log(data2)
					setCategories(data2)
				}
			} catch (error) {
				setError(error.message)
			} finally {
				setLoading(false)
			}
		}
		fetchProducts()

	}, [sortBy, order, skip])




	if (loading)
		return <Loading />
	if (error)
		return <ErrorComponent />


	return <div className='min-h-screen bg-gray-100 px-4 py-2' >
		<div className='flex justify-between items-center'>
			<div className='flex gap-2'>
				<Select options={['title', 'price', 'rating']} defaultValue={sortBy} selectChange={setSortBy} />
				<Select options={['asc', 'desc']} defaultValue={order} selectChange={setOrder} />
			</div>
			<div className='flex gap-2'>
				<Select defaultValue={filter} options={categories} selectChange={setFilter} />
				<button className='bg-blue-600 text-lg px-4 py-2 text-white font-bold rounded-lg cursor-pointer' onClick={e => setFilter('')}>Reset Filter</button>
			</div>
		</div>
		<div className='flex flex-wrap justify-around'>
			{loading === true ? 'loading' : products.map(product => <ProductCard key={product.id} product={product} />)}
			{/* {loading === true ? 'loading' : products.filter(product => product.category === filter).map(product => <ProductCard key={product.id} product={product} />)} */}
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

export default Home