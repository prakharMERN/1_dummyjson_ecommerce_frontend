import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaShoppingCart } from "react-icons/fa";
import { useCart } from '../hooks/useCart';

const Header1 = () => {
    const [search, setSearch] = useState('')
    const navigate = useNavigate()

    // const { cart } = useCart()



    const handleSearch = () => {
        navigate(`/search?q=${search}`)
        setSearch('')
    }

    return (
        <div className='flex justify-between items-center px-6 py-4 bg-blue-200'>
            <h1 className='text-lg font-mono italic font-semibold'>Logo</h1>
            <div className='flex justify-between gap-4 items-center'>
                <div className='flex justify-between items-center border-2 border-black rounded-full '>
                    <input onKeyDown={e => e.key === 'Enter' && handleSearch()} className='px-2 py-2 rounded-full' type="text" placeholder='search here' value={search} onChange={e => setSearch(e.target.value)} />
                    <button className='cursor-pointer rounded-full hover:bg-black hover:text-white font-semibold px-4 py-2' onClick={handleSearch}>Search</button>
                </div>
                <nav className='flex items-center gap-3'>
                    {/* <Link className='flex items-center gap-1 px-2' to={'/cart'}>Cart  <FaShoppingCart className='z-10' size={20} color='black' /> <span className="absolute top-[20px] right-[185px] -z-0 bg-red-500 text-white text-xs font-bold rounded-full px-0.5 py-0.5 min-w-[20px] text-center">{cart.length}</span></Link> */}
                    <Link to={'/'}>Home</Link>
                    <Link to={'/'}>Home</Link>
                    <Link to={'/'}>Home</Link>
                </nav>
            </div>
        </div>
    )
}

export default Header1