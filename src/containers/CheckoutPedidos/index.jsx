import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import Logo from '../../assets/img/Logo 1.png'
import { getStoredUser } from '../../services/api'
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
    TitleBar,
    UserActions,
    ValueText,
} from './styles'

const initialOrderItems = []

const formatCurrency = (value) => `R$ ${value.toFixed(2).replace('.', ',')}`
const cartStorageKey = 'devburguer-checkout-cart'
const draftStorageKey = 'devburguer-checkout-draft'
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
    const [hasLoadedCart, setHasLoadedCart] = useState(false)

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
                            <AddMoreLink to='/cardapio' state={{ category: 'todos' }}>‹ Adicionar mais produtos</AddMoreLink>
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
            </MainContent>

            <Footer>Desenvolvido por Dvelloper - 2026 - Todos os direitos reservados</Footer>
        </Container>
    )
}
