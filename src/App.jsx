
import { createBrowserRouter, RouterProvider } from 'react-router'
import './App.css'
import { Layout } from '../Components/Layout'
import { Home } from './Pages/Home'
import { Products } from './Pages/Products'
import { Cart } from './Pages/Cart'

const myRouter = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: 'products',
        element: <Products />
      },
      {
        path: 'products/:categId',
        element: <Products />
      },
      {
        path: 'cart',
        element: <Cart />
      }
    ]
  }
])

function App() {
  return <RouterProvider router={myRouter} />
}

export default App
