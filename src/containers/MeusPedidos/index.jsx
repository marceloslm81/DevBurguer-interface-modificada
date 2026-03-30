import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api, getStoredUser } from '../../services/api'
import { mapApiOrderToUi } from '../../utils/devburguerApi'
import {
    ActionLink,
    ActionText,
    Container,
    Footer,
    Header,
    HeaderTitle,
    MainContent,
    NavLink,
    NavLinks,
    TrackCode,
    TrackHeader,
    TrackItem,
    TrackList,
    TrackMeta,
    TrackProduct,
    TrackProducts,
    TrackSection,
    TrackStatus,
    TrackTop,
    UserActions,
    EmptyTrackState,
} from './styles'

const ordersStorageKey = 'devburguer-admin-orders'
const maxTrackedOrders = 10
const orderStatusLabels = {
    em_preparacao: 'Em preparação',
    pronto: 'Pronto',
    a_caminho: 'A caminho',
    entregue: 'Entregue',
}

const formatCurrency = (value) => `R$ ${Number(value || 0).toFixed(2).replace('.', ',')}`

const formatOrderDate = (dateString) => {
    if (!dateString) return 'Data indisponível'
    try {
        const date = new Date(dateString)
        if (isNaN(date.getTime())) return 'Data indisponível'
        return new Intl.DateTimeFormat('pt-BR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        }).format(date)
    } catch {
        return 'Data indisponível'
    }
}

export function MeusPedidos() {
    const navigate = useNavigate()
    const user = getStoredUser()
    const [trackedOrders, setTrackedOrders] = useState([])

    const loadTrackedOrders = async () => {
        try {
            const { data } = await api.get('/orders')
            const list = Array.isArray(data) ? data.map(mapApiOrderToUi) : []
            list.sort(
                (a, b) =>
                    new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
            )
            setTrackedOrders(list.slice(0, maxTrackedOrders))
            return
        } catch {
            /* sem token ou API indisponível */
        }

        const cachedOrders = localStorage.getItem(ordersStorageKey)
        if (!cachedOrders) {
            setTrackedOrders([])
            return
        }

        try {
            const parsedOrders = JSON.parse(cachedOrders)
            if (!Array.isArray(parsedOrders)) {
                setTrackedOrders([])
                return
            }

            const normalizedOrders = parsedOrders
                .filter((order) => order && typeof order === 'object')
                .map((order) => ({
                    ...order,
                    source: order.source || 'local',
                    status: order.status || 'em_preparacao',
                    items: Array.isArray(order.items) ? order.items : [],
                    total: Number(order.total || 0),
                }))
                .sort(
                    (firstOrder, secondOrder) =>
                        new Date(secondOrder.createdAt || 0).getTime() -
                        new Date(firstOrder.createdAt || 0).getTime()
                )
                .slice(0, maxTrackedOrders)

            setTrackedOrders(normalizedOrders)
            if (normalizedOrders.length !== parsedOrders.length) {
                localStorage.setItem(ordersStorageKey, JSON.stringify(normalizedOrders))
            }
        } catch {
            setTrackedOrders([])
        }
    }

    useEffect(() => {
        loadTrackedOrders()

        const handleStorageChange = (event) => {
            if (event.key && event.key !== ordersStorageKey) {
                return
            }
            loadTrackedOrders()
        }

        window.addEventListener('storage', handleStorageChange)
        return () => {
            window.removeEventListener('storage', handleStorageChange)
        }
    }, [])

    const handleLogout = () => {
        localStorage.removeItem('devburguer:userData')
        navigate('/login')
    }

    return (
        <Container>
            <Header>
                <HeaderTitle></HeaderTitle>

                <NavLinks>
                    <NavLink to='/home'>Home</NavLink>
                    <NavLink to='/meus-pedidos'>Meus Pedidos</NavLink>
                </NavLinks>

                <UserActions>
                    <ActionText>
                        <strong>Olá, {user?.name || 'visitante'}</strong>
                        <span onClick={handleLogout} style={{ cursor: 'pointer' }}>sair</span>
                    </ActionText>
                    <ActionLink to='/checkout/pedidos'>🛒 Carrinho</ActionLink>
                </UserActions>
            </Header>

            <MainContent>
                <TrackSection>
                    <TrackHeader>
                        <strong>Meus pedidos</strong>
                        <span>Acompanhe o status atualizado pelo admin</span>
                    </TrackHeader>
                    <TrackList>
                        {trackedOrders.length ? (
                            trackedOrders.map((order) => (
                                <TrackItem key={order.id}>
                                    <TrackTop>
                                        <TrackCode>Pedido #{order.code || '--- ---'}</TrackCode>
                                        <TrackStatus $status={order.status}>
                                            {orderStatusLabels[order.status] || 'Em preparação'}
                                        </TrackStatus>
                                    </TrackTop>
                                    <TrackMeta>
                                        <span>{formatOrderDate(order.createdAt)}</span>
                                        <span>{order.customerName || 'Cliente'}</span>
                                        <strong>{formatCurrency(Number(order.total || 0))}</strong>
                                    </TrackMeta>
                                    <TrackProducts>
                                        {order.items.slice(0, 3).map((item, index) => (
                                            <TrackProduct key={`${order.id}-${item.id || index}`}>
                                                {item.quantity || 1}x {item.name || 'Produto'}
                                            </TrackProduct>
                                        ))}
                                        {order.items.length > 3 && <TrackProduct>+{order.items.length - 3} itens</TrackProduct>}
                                    </TrackProducts>
                                </TrackItem>
                            ))
                        ) : (
                            <EmptyTrackState>Nenhum pedido finalizado ainda.</EmptyTrackState>
                        )}
                    </TrackList>
                </TrackSection>
            </MainContent>

            <Footer>Desenvolvido por Dvelloper - 2026 - Todos os direitos reservados</Footer>
        </Container>
    )
}
