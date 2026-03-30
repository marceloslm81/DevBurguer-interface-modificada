
import { Login } from '../containers/Login'
import { Register } from '../containers/Register'
import { Navigate, createBrowserRouter } from 'react-router-dom'
import { Cardapio } from '../containers/Cardapio'
import { CheckoutConfirmacao } from '../containers/CheckoutConfirmacao'
import { CheckoutFinalizar } from '../containers/CheckoutFinalizar'
import { CheckoutPedidos } from '../containers/CheckoutPedidos'
import { Home } from '../containers/Home'
import { AdminListarProdutos } from '../containers/AdminListarProdutos'
import { Contato } from '../containers/Contato'
import { MeusPedidos } from '../containers/MeusPedidos'

export const router = createBrowserRouter([
    {
        path: '/',
        element: <Navigate to='/login' replace />,
    },
    {
        path: '/home',
        element: <Home />,
    },
    {
        path: '/contato',
        element: <Contato />,
    },
    {
        path: '/meus-pedidos',
        element: <MeusPedidos />,
    },
    {
        path: '/cardapio',
        element: <Cardapio />,
    },
    {
        path: '/checkout/pedidos',
        element: <CheckoutPedidos />,
    },
    {
        path: '/checkout/finalizar',
        element: <CheckoutFinalizar />,
    },
    {
        path: '/checkout/confirmacao',
        element: <CheckoutConfirmacao />,
    },
    {
        path: '/admin/produtos',
        element: <AdminListarProdutos />,
    },
    {
        path: '/admin/pedidos',
        element: <AdminListarProdutos />,
    },
    {
        path: '/login',
        element: <Login />,
    },
    {
        path: '/cadastro',
        element: <Register />,
    },
    {
        path: '*',
        element: <Navigate to='/login' replace />,
    },
])
