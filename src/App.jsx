import { BrowserRouter, Route, Routes } from "react-router-dom"

import { ProductProvider } from "./context/ProductContext"
import { AuthProvider } from "./context/AuthContext"

import Layout from "./Layout"

import Home from "./pages/Home"
import Product from "./pages/Product"
import Search from "./pages/Search"
import Category from "./pages/Category"
import LogIn from "./pages/LogIn"
import PrivateRoute from "./context/PrivateRoute"
import Cart from "./pages/Cart"
import { CartProvider } from "./context/CartContext"


const App = () => {



    return (
        <AuthProvider>
            <ProductProvider>
                <BrowserRouter>
                    <Routes>
                        <Route path="login" element={<LogIn />} />
                        <Route element={<PrivateRoute />}>
                            <Route path="/" element={<CartProvider><Layout /></CartProvider>}>
                                <Route index element={<Home />} />
                                <Route path="product/:id" element={<Product />} />
                                <Route path="category/:category" element={<Category />} />
                                <Route path="search" element={<Search />} />
                                <Route path="cart" element={<Cart />} />
                            </Route>
                        </Route>

                    </Routes>
                </BrowserRouter>
            </ProductProvider>
        </AuthProvider>
    )
}

export default App