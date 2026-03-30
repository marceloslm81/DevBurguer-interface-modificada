import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Logo from '../../assets/img/Logo 1.png'
import Banner from '../../assets/img/pexels-kiro-wang-7133605 1.png'
import Category1 from '../../assets/img/cate4.jpg'
import Category2 from '../../assets/img/cate3.jpg'
import Category3 from '../../assets/img/cate2.jpg'
import Category4 from '../../assets/img/cate1.jpg'
import Offer1 from '../../assets/img/burguer combo.png'
import Offer2 from '../../assets/img/bebida1.png'
import Offer3 from '../../assets/img/sobremesa1.png'
import Offer4 from '../../assets/img/entrada1.png'
import { api, getStoredUser } from '../../services/api'
import { mapApiProduct, mapApiCategories } from '../../utils/devburguerApi'
import {
    Container,
    Header,
    Brand,
    NavLinks,
    NavLink,
    UserActions,
    ActionText,
    ActionLink,
    BannerSection,
    BannerImage,
    BannerTitle,
    MainContent,
    SectionTitle,
    CategoryGrid,
    CategoryLink,
    CategoryCard,
    CategoryName,
    CategoryDescription,
    OfferGrid,
    OfferViewport,
    OfferTrack,
    OfferSlide,
    OfferCard,
    OfferCardBody,
    OfferCardFooter,
    OfferCartButton,
    OfferImage,
    OfferName,
    OfferDescription,
    OfferPrice,
    OfferNavButton,
    OfferIndicators,
    OfferDot,
    Footer,
} from './styles'

const categoryPlaceholders = [
    { id: 1, image: Category1, description: 'Artesanais e suculentos' },
    { id: 2, image: Category2, description: 'Refrigerantes, sucos e vitaminas' },
    { id: 3, image: Category3, description: 'Doces para fechar bem' },
    { id: 4, image: Category4, description: 'Porções e aperitivos' },
]

const offers = [
    { id: 1, image: Offer1, name: 'X-Tudo especial da casa', description: 'combo completo', price: 35.9, cartId: 'oferta-1' },
    { id: 2, image: Offer2, name: 'Waffles', description: 'especial com cobertura', price: 20.9, cartId: 'oferta-2' },
    { id: 3, image: Offer3, name: 'Panquecas', description: 'fofinhas e quentinhas', price: 15.9, cartId: 'oferta-3' },
    { id: 4, image: Offer4, name: 'Misto-quente', description: 'crocante e saboroso', price: 12.9, cartId: 'oferta-4' },
    { id: 5, image: Offer1, name: 'Burger Bacon', description: 'suculento com queijo', price: 29.9, cartId: 'oferta-5' },
    { id: 6, image: Offer2, name: 'Milk Shake', description: 'cremoso e gelado', price: 18.9, cartId: 'oferta-6' },
    { id: 7, image: Offer3, name: 'Brownie', description: 'quentinho com calda', price: 16.9, cartId: 'oferta-7' },
]

const formatCurrency = (value) => `R$ ${Number(value || 0).toFixed(2).replace('.', ',')}`
const cartStorageKey = 'devburguer-checkout-cart'
const persistCart = (items) => {
    try {
        localStorage.setItem(cartStorageKey, JSON.stringify(items))
        return true
    } catch {
        const compactItems = items.map((cartItem) => ({
            ...cartItem,
            image: typeof cartItem.image === 'string' && cartItem.image.startsWith('data:') ? '' : cartItem.image,
        }))

        try {
            localStorage.setItem(cartStorageKey, JSON.stringify(compactItems))
            return true
        } catch {
            const minimalItems = compactItems.map(({ image, ...cartItem }) => cartItem)
            try {
                localStorage.setItem(cartStorageKey, JSON.stringify(minimalItems))
                return true
            } catch {
                return false
            }
        }
    }
}

export function Home() {
    const navigate = useNavigate()
    const user = getStoredUser()
    const [currentSlide, setCurrentSlide] = useState(0)
    const [offerItems, setOfferItems] = useState(offers)
    const [categoryCards, setCategoryCards] = useState(() =>
        categoryPlaceholders.map((p, i) => ({
            ...p,
            name: ['Hambúrgueres', 'Bebidas', 'Sobremesas', 'Entradas'][i] || 'Categoria',
            path: '/cardapio',
            state: { category: ['hamburguer', 'bebidas', 'sobremesas', 'entradas'][i] || 'todos' },
        }))
    )
    const visibleCards = 3
    const cardWidth = 308
    const totalSlides = Math.max(offerItems.length - visibleCards + 1, 1)

    const handleLogout = () => {
        localStorage.removeItem('devburguer:userData')
        navigate('/login')
    }

    useEffect(() => {
        let cancelled = false
        ;(async () => {
            try {
                const { data } = await api.get('/categories')
                if (cancelled) return
                const mapped = mapApiCategories(data)
                setCategoryCards(
                    mapped.map((c, index) => {
                        const ph = categoryPlaceholders[index % categoryPlaceholders.length]
                        return {
                            id: c.id,
                            image: ph.image,
                            name: c.name,
                            description: ph.description,
                            path: '/cardapio',
                            state: { category: c.slug },
                        }
                    })
                )
            } catch {
                /* mantém categorias estáticas */
            }
        })()
        return () => {
            cancelled = true
        }
    }, [])

    useEffect(() => {
        let cancelled = false
        ;(async () => {
            try {
                const { data } = await api.get('/products')
                if (cancelled) return
                const mapped = (Array.isArray(data) ? data : []).map(mapApiProduct)
                const offerProducts = mapped
                    .filter((product) => product.offer)
                    .map((product) => ({
                        id: product.id,
                        cartId: `produto-${product.id}`,
                        image: product.image,
                        name: product.name,
                        description: product.description || 'Produto especial da casa',
                        price: Number(product.price || 0),
                        categoryId: product.categoryId,
                    }))
                if (offerProducts.length) {
                    setOfferItems(offerProducts)
                }
            } catch {
                if (!cancelled) setOfferItems(offers)
            }
        })()
        return () => {
            cancelled = true
        }
    }, [])

    const handleNext = () => {
        setCurrentSlide((prevSlide) => (prevSlide + 1) % totalSlides)
    }

    const handlePrev = () => {
        setCurrentSlide((prevSlide) => (prevSlide - 1 + totalSlides) % totalSlides)
    }

    const handleAddToCart = (product) => {
        const cachedCart = localStorage.getItem(cartStorageKey)
        let parsedCart = []

        if (cachedCart) {
            try {
                const cartItems = JSON.parse(cachedCart)
                if (Array.isArray(cartItems)) {
                    parsedCart = cartItems
                }
            } catch {
                parsedCart = []
            }
        }

        const existingItemIndex = parsedCart.findIndex((item) => item.id === product.cartId)

        if (existingItemIndex >= 0) {
            parsedCart[existingItemIndex] = {
                ...parsedCart[existingItemIndex],
                quantity: parsedCart[existingItemIndex].quantity + 1,
            }
        } else {
            parsedCart.unshift({
                id: product.cartId,
                productId: product.id,
                categoryId: product.categoryId,
                name: product.name,
                image: product.image,
                price: Number(product.price || 0),
                quantity: 1,
            })
        }

        if (persistCart(parsedCart)) {
            navigate('/checkout/pedidos')
        }
    }

    return (
        <Container>
            <Header>
                <Brand>
                    <img src={Logo} alt='Dev Burguer' />
                </Brand>

                <NavLinks>
                    <NavLink to='/home'>Home</NavLink>
                    <NavLink to='/meus-pedidos'>Meus Pedidos</NavLink>
                    <NavLink to='/contato'>Contato</NavLink>
                    <NavLink to='/admin/produtos'>Admin</NavLink>
                </NavLinks>

                <UserActions>
                    <ActionText>
                        <strong>Olá, {user?.name || 'visitante'}</strong>
                        <span onClick={handleLogout}>Sair</span>
                    </ActionText>
                    <ActionLink to='/checkout/pedidos'>🛒 Carrinho</ActionLink>
                </UserActions>
            </Header>

            <BannerSection>
                <BannerImage src={Banner} alt='Banner Dev Burguer' />
                <BannerTitle>Bem-vindo!</BannerTitle>
            </BannerSection>

            <MainContent>
                <SectionTitle>CATEGORIAS</SectionTitle>
                <CategoryGrid>
                    {categoryCards.map((category) => (
                        category.path ? (
                            <CategoryLink key={category.id} to={category.path} state={category.state}>
                                <CategoryCard image={category.image}>
                                    <CategoryName>{category.name}</CategoryName>
                                    <CategoryDescription>{category.description}</CategoryDescription>
                                </CategoryCard>
                            </CategoryLink>
                        ) : (
                            <CategoryCard key={category.id} image={category.image}>
                                <CategoryName>{category.name}</CategoryName>
                                <CategoryDescription>{category.description}</CategoryDescription>
                            </CategoryCard>
                        )
                    ))}
                </CategoryGrid>

                <SectionTitle color='#68bf2f'>OFERTAS DO DIA</SectionTitle>
                <OfferGrid>
                    {totalSlides > 1 && <OfferNavButton type='button' $direction='left' onClick={handlePrev}>‹</OfferNavButton>}
                    <OfferViewport>
                        <OfferTrack $offset={currentSlide * cardWidth}>
                            {offerItems.map((offer) => (
                                <OfferSlide key={offer.id}>
                                    <OfferCard>
                                        <OfferImage src={offer.image} alt={offer.name} />
                                        <OfferCardBody>
                                            <OfferName>{offer.name}</OfferName>
                                            <OfferDescription>{offer.description}</OfferDescription>
                                            <OfferPrice>{formatCurrency(offer.price)}</OfferPrice>
                                        </OfferCardBody>
                                        <OfferCardFooter>
                                            <OfferCartButton type='button' onClick={() => handleAddToCart(offer)}>🛒</OfferCartButton>
                                        </OfferCardFooter>
                                    </OfferCard>
                                </OfferSlide>
                            ))}
                        </OfferTrack>
                    </OfferViewport>
                    {totalSlides > 1 && <OfferNavButton type='button' $direction='right' onClick={handleNext}>›</OfferNavButton>}
                </OfferGrid>
                {totalSlides > 1 && (
                    <OfferIndicators>
                        {Array.from({ length: totalSlides }).map((_, index) => (
                            <OfferDot
                                key={index}
                                type='button'
                                $active={index === currentSlide}
                                onClick={() => setCurrentSlide(index)}
                            />
                        ))}
                    </OfferIndicators>
                )}
            </MainContent>

            <Footer>Desenvolvido por Dvelloper - 2026 - Todos os direitos reservados</Footer>
        </Container>
    )
}
