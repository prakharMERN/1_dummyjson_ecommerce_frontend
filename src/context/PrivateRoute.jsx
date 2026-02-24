import { useAuth } from '../hooks/useAuth'
import { Navigate, Outlet } from 'react-router-dom'

const PrivateRoute = () => {
    const { isAutherized } = useAuth()


    return isAutherized ? <Outlet /> : <Navigate to={'/login'} />
}

export default PrivateRoute