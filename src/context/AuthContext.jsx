import { createContext, useEffect, useState } from "react";
import { api } from "../api/api"


const AuthContext = createContext();

const AuthProvider = ({ children }) => {

    const [authToken, setAuthToken] = useState('')
    const [isAutherized, setIsAutherized] = useState(false)


    const authLogin = async (username, password) => {
        try {
            const data = await api.post('/auth/login', { username, password, expiresInMins: 30 })
            // console.log(data.data.accessToken)
            if (data.data.accessToken) {
                setAuthToken(data.data.accessToken)
                setIsAutherized(true)
                return true
            }
        } catch (error) {
            console.log(error)
            throw error.response?.data || error.message
        }
    }


    const authMe = async () => {
        try {
            const data = await api.get('/auth/me', { headers: { Authorization: `Bearer ${authToken}` } })

            return data.data
        } catch (error) {
            if (error.response?.status === 401) {
                console.log("Token expired. Logging out...");
                setAuthToken('');
                setIsAutherized(false);
            }
        }
    }


    useEffect(() => {

        if (!isAutherized) return

        const interval = setInterval(() => {
            const fetch = async () => {
                // console.log('authme', authToken, isAutherized)
                if (authToken) {
                    // console.log('authMe')
                    const data = await authMe()
                    console.log(data)
                }
            }
            fetch()
        }, 100000)
        return () => clearInterval(interval)
    }, [authToken])

    return (
        <AuthContext.Provider value={{ authLogin, isAutherized }}>
            {children}
        </AuthContext.Provider>
    )
}


export { AuthContext, AuthProvider }