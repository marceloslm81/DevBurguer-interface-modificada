import { useNavigate } from 'react-router-dom'
import Logo from '../../assets/img/Logo 1.png'
import { getStoredUser } from '../../services/api'
import {
    ActionLink,
    ActionText,
    BackHomeLink,
    BannerLogo,
    BannerSection,
    ConfirmationContent,
    Container,
    Footer,
    Header,
    HeaderTitle,
    MainContent,
    MessageText,
    NavLink,
    NavLinks,
    PageTitle,
    SuccessIcon,
    ThanksText,
    TitleBar,
    UserActions,
} from './styles'

export function CheckoutConfirmacao() {
    const navigate = useNavigate()
    const user = getStoredUser()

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
                <PageTitle>Checkout - Pedido concluido</PageTitle>
                <TitleBar />
                <ConfirmationContent>
                    <SuccessIcon />
                    <ThanksText>Obrigado!</ThanksText>
                    <MessageText>
                        Seu pedido já está em produção e logo sairá para entrega.
                        Agradecemos a preferência!
                    </MessageText>
                    <BackHomeLink to='/home'>‹ Voltar para o inicio</BackHomeLink>
                </ConfirmationContent>
            </MainContent>

            <Footer>Desenvolvido por Dvelloper - 2026 - Todos os direitos reservados</Footer>
        </Container>
    )
}
