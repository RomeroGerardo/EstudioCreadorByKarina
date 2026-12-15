import { createBrowserRouter } from 'react-router-dom'
import { RootLayout } from '@/components/common/RootLayout'
import HomePage from '@/pages/HomePage'
import ProductDetailPage from '@/pages/ProductDetail'
import CartPage from '@/pages/CartPage'
import CheckoutPage from '@/pages/CheckoutPage'
import SuccessPage from '@/pages/SuccessPage'
import FailurePage from '@/pages/FailurePage'
import NotFoundPage from '@/pages/NotFoundPage'

export const router = createBrowserRouter([
    {
        path: '/',
        element: <RootLayout />,
        children: [
            { index: true, element: <HomePage /> },
            { path: 'producto/:id', element: <ProductDetailPage /> },
            { path: 'carrito', element: <CartPage /> },
            { path: 'checkout', element: <CheckoutPage /> },
            { path: 'exito', element: <SuccessPage /> },
            { path: 'fallo', element: <FailurePage /> },
            { path: '*', element: <NotFoundPage /> },
        ],
    },
])
