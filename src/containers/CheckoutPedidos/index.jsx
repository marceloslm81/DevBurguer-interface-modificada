import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import Logo from '../../assets/img/Logo 1.png'
import { api, getStoredUser } from '../../services/api'
import { mapApiOrderToUi } from '../../utils/devburguerApi'
import {
    ActionLink,
    ActionText,
    AddMoreLink,
    BannerLogo,
    BannerSection,
    CheckoutGrid,
    Container,
    ContinueButton,
    EmptyState,
    Footer,
    Header,
    HeaderTitle,
    ItemImage,
    ItemInfo,
    ItemName,
    MainContent,
    NavLink,
    NavLinks,
    OrderCard,
    OrderList,
    OrderRow,
    PageTitle,
    QuantityControl,
    QtyButton,
    QtyValue,
    SummaryBody,
    SummaryCard,
    SummaryHeader,
    SummaryRow,
    SummaryTotal,
    TableHeader,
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
    TitleBar,
    UserActions,
    ValueText,
    EmptyTrackState,
} from './styles'

const initialOrderItems = []

const formatCurrency = (value) => `R$ ${value.toFixed(2).replace('.', ',')}`
const cartStorageKey = 'devburguer-checkout-cart'
const draftStorageKey = 'devburguer-checkout-draft'
const ordersStorageKey = 'devburguer-admin-orders'
const maxTrackedOrders = 5
const orderStatusLabels = {
    em_preparacao: 'Em preparação',
    pronto: 'Pronto',
    a_caminho: 'A caminho',
    entregue: 'Entregue',
}
const parsePrice = (value) => {
    if (typeof value === 'number') {
        return value
    }

    return Number(String(value).replace(/\s/g, '').replace('R$', '').replace('.', '').replace(',', '.')) || 0
}

export function CheckoutPedidos() {
    const navigate = useNavigate()
    const user = getStoredUser()
    const [orderItems, setOrderItems] = useState(initialOrderItems)
    const [trackedOrders, setTrackedOrders] = useState([])
    const [hasLoadedCart, setHasLoadedCart] = useState(false)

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
        const cachedCart = localStorage.getItem(cartStorageKey)
        if (!cachedCart) {
            setHasLoadedCart(true)
            return
        }

        try {
            const parsedItems = JSON.parse(cachedCart)
            if (Array.isArray(parsedItems)) {
                setOrderItems(
                    parsedItems.map((item) => ({
                        ...item,
                        price: parsePrice(item.price),
                        quantity: Number(item.quantity || 1),
                    }))
                )
            }
        } catch {
            setOrderItems(initialOrderItems)
        }

        setHasLoadedCart(true)
    }, [])

    useEffect(() => {
        if (!hasLoadedCart) {
            return
        }
        localStorage.setItem(cartStorageKey, JSON.stringify(orderItems))
    }, [hasLoadedCart, orderItems])

    useEffect(() => {
        loadTrackedOrders()

        const handleStorageChange = (event) => {
            if (event.key && event.key !== ordersStorageKey) {
                return
            }

            loadTrackedOrders()
        }

        const intervalId = window.setInterval(loadTrackedOrders, 2500)
        window.addEventListener('storage', handleStorageChange)

        return () => {
            window.clearInterval(intervalId)
            window.removeEventListener('storage', handleStorageChange)
        }
    }, [])

    const updateQuantity = (itemId, delta) => {
        setOrderItems((previousItems) => (
            previousItems
                .map((item) => (item.id === itemId ? { ...item, quantity: item.quantity + delta } : item))
                .filter((item) => item.quantity > 0)
        ))
    }

    const handleContinue = () => {
        if (!orderItems.length) {
            return
        }

        const subtotal = orderItems.reduce((accumulator, item) => accumulator + item.price * item.quantity, 0)
        const deliveryFee = subtotal > 0 ? 5 : 0
        const orderCode = String(Date.now()).slice(-6).replace(/(\d{3})(\d{3})/, '$1 $2')

        localStorage.setItem(
            draftStorageKey,
            JSON.stringify({
                id: Date.now(),
                code: orderCode,
                customerName: user?.name || 'Cliente',
                status: 'em_preparacao',
                createdAt: new Date().toISOString(),
                items: orderItems,
                subtotal,
                deliveryFee,
                total: subtotal + deliveryFee,
            })
        )

        toast.success('Pedido confirmado com sucesso!')
        navigate('/checkout/finalizar')
    }

    const subtotal = orderItems.reduce((acc, item) => acc + item.price * item.quantity, 0)
    const deliveryFee = subtotal > 0 ? 5 : 0
    const total = subtotal + deliveryFee
    const formatOrderDate = (value) => {
        if (!value) {
            return 'Data indisponível'
        }

        const parsedDate = new Date(value)
        if (Number.isNaN(parsedDate.getTime())) {
            return 'Data indisponível'
        }

        return parsedDate.toLocaleString('pt-BR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        })
    }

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
                </NavLinks>

                <UserActions>
                    <ActionText>
                        <strong>Olá, {user?.name || 'visitante'}</strong>
                        <span onClick={handleLogout} style={{ cursor: 'pointer' }}>sair</span>
                    </ActionText>
                    <ActionLink to='/checkout/pedidos'>Pedidos</ActionLink>
                </UserActions>
            </Header>

            <BannerSection>
                <BannerLogo src={Logo} alt='Dev Burguer' />
            </BannerSection>

            <MainContent>
                <PageTitle>Checkout - Pedido</PageTitle>
                <TitleBar />
                <CheckoutGrid>
                    <OrderCard>
                        <TableHeader>
                            <span>Itens</span>
                            <span>Preço</span>
                            <span>Quantidade</span>
                            <span>Total</span>
                        </TableHeader>
                        <OrderList>
                            {orderItems.length ? (
                                orderItems.map((item) => (
                                    <OrderRow key={item.id}>
                                        <ItemInfo>
                                            <ItemImage src={item.image || Logo} alt={item.name} />
                                            <ItemName>{item.name}</ItemName>
                                        </ItemInfo>
                                        <ValueText>{formatCurrency(item.price)}</ValueText>
                                        <QuantityControl>
                                            <QtyButton type='button' onClick={() => updateQuantity(item.id, -1)}>-</QtyButton>
                                            <QtyValue>{item.quantity}</QtyValue>
                                            <QtyButton type='button' onClick={() => updateQuantity(item.id, 1)}>+</QtyButton>
                                        </QuantityControl>
                                        <ValueText>{formatCurrency(item.price * item.quantity)}</ValueText>
                                    </OrderRow>
                                ))
                            ) : (
                                <EmptyState>Seu carrinho está vazio</EmptyState>
                            )}
                            <AddMoreLink to='/cardapio'>‹ Adicionar mais produtos</AddMoreLink>
                        </OrderList>
                    </OrderCard>

                    <SummaryCard>
                        <SummaryHeader>Resumo do pedido</SummaryHeader>
                        <SummaryBody>
                            <SummaryRow>
                                <span>Itens</span>
                                <strong>{formatCurrency(subtotal)}</strong>
                            </SummaryRow>
                            <SummaryRow>
                                <span>Taxa de entrega</span>
                                <strong>{formatCurrency(deliveryFee)}</strong>
                            </SummaryRow>
                            <SummaryTotal>
                                <strong>Total</strong>
                                <strong>{formatCurrency(total)}</strong>
                            </SummaryTotal>
                            <ContinueButton type='button' onClick={handleContinue} disabled={!orderItems.length}>
                                Continuar
                            </ContinueButton>
                        </SummaryBody>
                    </SummaryCard>
                </CheckoutGrid>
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
