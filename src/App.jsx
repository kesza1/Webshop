
import { createBrowserRouter, RouterProvider } from 'react-router'
import './App.css'

import { Layout } from './components/Layout'
import { Home } from './Pages/Home'
import { Products } from './Pages/Products'
import { Cart } from './Pages/Cart'
import { CartProvider } from '../context/CartContext'

const myRouter = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [
            { index: true, element: <Home /> },
            { path: 'products', element: <Products /> },
            { path: 'products/:categId', element: <Products /> },
            { path: 'cart', element: <Cart /> },
        ]
    }
])

function App() {
    return (
        <CartProvider>
            <RouterProvider router={myRouter} />
        </CartProvider>
    )
}

export default App
