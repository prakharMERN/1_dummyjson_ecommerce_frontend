import React from 'react'
import { Outlet } from 'react-router-dom'
import Header1 from './components/Header1'
import Footer from './components/Footer'

const LayoutWithoutLogin = () => {
    return (
        <div>
            <Header1 />
            <Outlet />
            <Footer />
        </div>
    )
}

export default LayoutWithoutLogin