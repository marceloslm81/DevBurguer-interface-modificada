import { useNavigate } from 'react-router-dom'
import Logo from '../../assets/img/Logo 1.png'
import {
    Container,
    ActionLink,
    ActionText,
    BannerLogo,
    BannerSection,
    ContactContainer,
    InfoSection,
    InfoItem,
    IconContainer,
    InfoText,
    FormSection,
    InputGroup,
    SubmitButton,
    Footer,
    Header,
    HeaderTitle,
    MainContent,
    NavLink,
    NavLinks,
    PageTitle,
    TitleBar,
    UserActions,
} from './styles'

export function Contato() {
    const navigate = useNavigate()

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
                        <strong>Olá, Marcelo</strong>
                        <span onClick={handleLogout} style={{ cursor: 'pointer' }}>Sair</span>
                    </ActionText>
                    <ActionLink to='/checkout/pedidos'>🛒 Carrinho</ActionLink>
                </UserActions>
            </Header>

            <BannerSection>
                <BannerLogo src={Logo} alt='Dev Burguer' />
            </BannerSection>

            <MainContent>
                <PageTitle>Contato</PageTitle>
                <TitleBar />
                
                <ContactContainer>
                    <InfoSection>
                        <InfoItem>
                            <IconContainer>📞</IconContainer>
                            <InfoText>
                                <h3>Telefone / WhatsApp</h3>
                                <p>(11) 99999-0000</p>
                                <p>(11) 98888-7777</p>
                            </InfoText>
                        </InfoItem>

                        <InfoItem>
                            <IconContainer>✉️</IconContainer>
                            <InfoText>
                                <h3>E-mail</h3>
                                <p>contato@devburguer.com.br</p>
                            </InfoText>
                        </InfoItem>

                        <InfoItem>
                            <IconContainer>📍</IconContainer>
                            <InfoText>
                                <h3>Endereço</h3>
                                <p>Rua Dev Burguer, 123</p>
                                <p>São Paulo/SP</p>
                            </InfoText>
                        </InfoItem>

                        <InfoItem>
                            <IconContainer>🕒</IconContainer>
                            <InfoText>
                                <h3>Horário de Funcionamento</h3>
                                <p>Todos os dias</p>
                                <p>das 11h às 23h</p>
                            </InfoText>
                        </InfoItem>
                    </InfoSection>

                    <FormSection onSubmit={(e) => { e.preventDefault(); alert('Mensagem enviada com sucesso!') }}>
                        <h2>Envie uma mensagem</h2>
                        <InputGroup>
                            <label>Nome</label>
                            <input type="text" placeholder="Seu nome completo" required />
                        </InputGroup>
                        <InputGroup>
                            <label>E-mail</label>
                            <input type="email" placeholder="seu@email.com" required />
                        </InputGroup>
                        <InputGroup>
                            <label>Mensagem</label>
                            <textarea placeholder="Como podemos ajudar?" required></textarea>
                        </InputGroup>
                        <SubmitButton type="submit">Enviar Mensagem</SubmitButton>
                    </FormSection>
                </ContactContainer>
            </MainContent>

            <Footer>Desenvolvido por Dvelloper - 2026 - Todos os direitos reservados</Footer>
        </Container>
    )
}
