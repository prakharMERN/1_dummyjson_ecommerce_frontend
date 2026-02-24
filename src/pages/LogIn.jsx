import { useState } from 'react'
import { useAuth } from '../hooks/useAuth'
import Loading from '../components/Loading'
import { useNavigate } from 'react-router-dom'

const LogIn = () => {

    const [name, setNmae] = useState('')
    const [pass, setPass] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const navigate = useNavigate()


    const { authLogin, isAutherized } = useAuth()


    const handleName = (e) => {
        setNmae(e.target.value)
    }

    const handlePass = (e) => {
        setPass(e.target.value)
    }

    const handleLogin = async () => {
        try {
            setIsLoading(true)
            const res = await authLogin(name, pass)
            if(res){
                navigate('/')
            }
            console.log(name, pass)
            // setNmae('')
            // setPass('')
            setIsLoading(false)
        } catch (error) {
            console.log(error)
        }
    }

    if (isLoading)
        return <Loading />

    return (
        <div className='bg-gray-100 p-4 flex gap-10 flex-col items-center   h-screen w-full'>
            <div className='flex flex-col bg-gray-200 p-4 rounded-xl gap-4'>
                <h1 className='font-serif font-semibold text-xl'>For now you can use these credentials below : </h1>
                <div className='flex justify-between items-center gap-2'>
                    <span className='text-lg font-semibold'>Username : </span>
                    <input className='px-4 py-2 rounded-lg bg-gray-100 font-mono italic text-lg' type="text" disabled value='emilys' />
                </div>
                <div className='flex justify-between items-center gap-2'>
                    <span className='text-lg font-semibold'>Password : </span>
                    <input className='px-4 py-2 rounded-lg bg-gray-100 font-mono italic text-lg' disabled value={'emilyspass'} />
                </div>
            </div>
            <div className='flex flex-col bg-gray-200 p-4 rounded-xl gap-4'>
                <div className='flex justify-between items-center gap-2'>
                    <span className='text-lg font-semibold'>Name : </span>
                    <input className='px-4 py-2 rounded-lg bg-gray-100 font-mono italic text-lg' type="text" placeholder='name' value={name} onChange={handleName} />
                </div>
                <div className='flex justify-between items-center gap-2'>
                    <span className='text-lg font-semibold'>Password : </span>
                    <input className='px-4 py-2 rounded-lg bg-gray-100 font-mono italic text-lg' type="password" placeholder='password' value={pass} onChange={handlePass} />
                </div>
                <button className='bg-blue-600 rounded-lg px-4 py-2 text-lg font-serif text-white font-semibold italic hover:bg-blue-500 cursor-pointer' onClick={handleLogin}>Log In</button>
            </div>
        </div>
    )
}

export default LogIn