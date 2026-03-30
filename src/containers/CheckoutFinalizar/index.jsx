import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import Logo from '../../assets/img/Logo 1.png'
import { api, getStoredUser } from '../../services/api'
import { reaisToApiPrice } from '../../utils/devburguerApi'
import PixQr from '../../assets/img/Group 195.png'
import {
    ActionLink,
    ActionText,
    AddressBody,
    AddressLine,
    BannerLogo,
    BannerSection,
    Card,
    CardHeader,
    ChangeAddressLink,
    CheckoutGrid,
    Container,
    FinalizeButton,
    Footer,
    Header,
    HeaderTitle,
    LeftColumn,
    MainContent,
    NavLink,
    NavLinks,
    PageTitle,
    PaymentBody,
    PaymentOption,
    PaymentOptions,
    PixQrCode,
    ReviewOrderLink,
    SummaryBody,
    SummaryCard,
    SummaryHeader,
    SummaryRow,
    SummaryTotal,
    TitleBar,
    UserActions,
} from './styles'

const formatCurrency = (value) => `R$ ${value.toFixed(2).replace('.', ',')}`
const cartStorageKey = 'devburguer-checkout-cart'
const draftStorageKey = 'devburguer-checkout-draft'
const ordersStorageKey = 'devburguer-admin-orders'
const maxTrackedOrders = 5

export function CheckoutFinalizar() {
    const navigate = useNavigate()
    const user = getStoredUser()
    const [paymentMethod, setPaymentMethod] = useState('pix')
    const [draftOrder, setDraftOrder] = useState(null)

    useEffect(() => {
        const cachedDraft = localStorage.getItem(draftStorageKey)
        if (!cachedDraft) {
            return
        }

        try {
            const parsedDraft = JSON.parse(cachedDraft)
            setDraftOrder(parsedDraft)
        } catch {
            setDraftOrder(null)
        }
    }, [])

    const itemsValue = draftOrder?.subtotal ?? 0
    const deliveryFee = draftOrder?.deliveryFee ?? 0
    const total = itemsValue + deliveryFee

    const handleFinalizeOrder = async () => {
        if (!paymentMethod || !draftOrder) {
            return
        }

        const items = Array.isArray(draftOrder.items) ? draftOrder.items : []
        const first = items[0]

        let apiOk = false
        try {
            await api.post('/orders', {
                name: first?.name || 'Pedido Dev Burguer',
                price: reaisToApiPrice(draftOrder.subtotal),
                category_id: Number(first?.categoryId) || 1,
                offer: false,
                products: items.map((i) => ({
                    id: Number(i.productId),
                    quantity: Number(i.quantity || 1),
                })),
            })
            apiOk = true
        } catch {
            apiOk = false
        }

        if (!apiOk) {
            const cachedOrders = localStorage.getItem(ordersStorageKey)
            let parsedOrders = []
            if (cachedOrders) {
                try {
                    const orders = JSON.parse(cachedOrders)
                    if (Array.isArray(orders)) {
                        parsedOrders = orders
                    }
                } catch {
                    parsedOrders = []
                }
            }

            localStorage.setItem(
                ordersStorageKey,
                JSON.stringify(
                    [
                        {
                            ...draftOrder,
                            paymentMethod,
                            status: draftOrder.status || 'em_preparacao',
                            source: 'local',
                        },
                        ...parsedOrders.filter((order) => order.id !== draftOrder.id),
                    ].slice(0, maxTrackedOrders)
                )
            )
        }

        localStorage.removeItem(draftStorageKey)
        localStorage.setItem(cartStorageKey, JSON.stringify([]))

        toast.success('Pedido finalizado com sucesso!')
        navigate('/checkout/confirmacao')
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
                <PageTitle>Checkout - Finalizar pedido</PageTitle>
                <TitleBar />
                <CheckoutGrid>
                    <LeftColumn>
                        <Card>
                            <CardHeader>Endereço entrega</CardHeader>
                            <AddressBody>
                                <AddressLine>Rua: Lorem Ipsum, 65</AddressLine>
                                <AddressLine>Bairro: Centro</AddressLine>
                                <AddressLine>Cep: 7777700</AddressLine>
                                <AddressLine>Cidade: São Paulo - SP</AddressLine>
                                <ChangeAddressLink to='/home'>Trocar endereço de entrega</ChangeAddressLink>
                            </AddressBody>
                        </Card>

                        <Card>
                            <CardHeader>Forma de pagamento</CardHeader>
                            <PaymentBody>
                                <PaymentOptions>
                                    <PaymentOption type='button' $active={paymentMethod === 'dinheiro'} onClick={() => setPaymentMethod('dinheiro')}>
                                        <span />
                                        <span>Dinheiro</span>
                                    </PaymentOption>
                                    <PaymentOption type='button' $active={paymentMethod === 'cartao'} onClick={() => setPaymentMethod('cartao')}>
                                        <span />
                                        <span>Cartão Crédito/Débito</span>
                                    </PaymentOption>
                                    <PaymentOption type='button' $active={paymentMethod === 'pix'} onClick={() => setPaymentMethod('pix')}>
                                        <span />
                                        <span>PIX</span>
                                    </PaymentOption>
                                </PaymentOptions>
                                <PixQrCode src={PixQr} alt='QR Code para pagamento pix' />
                            </PaymentBody>
                        </Card>
                    </LeftColumn>

                    <SummaryCard>
                        <SummaryHeader>Resumo do pedido</SummaryHeader>
                        <SummaryBody>
                            <SummaryRow>
                                <span>Itens</span>
                                <strong>{formatCurrency(itemsValue)}</strong>
                            </SummaryRow>
                            <SummaryRow>
                                <span>Taxa de entrega</span>
                                <strong>{formatCurrency(deliveryFee)}</strong>
                            </SummaryRow>
                            <SummaryTotal>
                                <strong>Total</strong>
                                <strong>{formatCurrency(total)}</strong>
                            </SummaryTotal>
                            <ReviewOrderLink to='/checkout/pedidos'>Rever meu pedido</ReviewOrderLink>
                            <FinalizeButton type='button' onClick={handleFinalizeOrder} disabled={!paymentMethod || !draftOrder}>
                                Finalizar pedido
                            </FinalizeButton>
                        </SummaryBody>
                    </SummaryCard>
                </CheckoutGrid>
            </MainContent>

            <Footer>Desenvolvido por Dvelloper - 2026 - Todos os direitos reservados</Footer>
        </Container>
    )
}
