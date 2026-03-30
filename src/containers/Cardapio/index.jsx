import { useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import Banner from '../../assets/img/pexels-valeria-boltneva-1639562 1.png'
import Logo from '../../assets/img/Logo 1.png'

import BurgerCombo from '../../assets/img/burguer combo.png'
import Burger1 from '../../assets/img/burguer1.png'
import Burger2 from '../../assets/img/burguer2.png'
import Burger3 from '../../assets/img/burguer3.png'
import Burger4 from '../../assets/img/burguer4.png'
import Burger5 from '../../assets/img/burguer5.png'
import Burger6 from '../../assets/img/burguer6.png'
import Burger7 from '../../assets/img/burguer7.png'
import Burger8 from '../../assets/img/burguer8.png'
import Burger9 from '../../assets/img/burguer9.png'
import Burger10 from '../../assets/img/burguer10.png'
import Burger11 from '../../assets/img/burguer11.png'
import Burger12 from '../../assets/img/burguer12.png'
import Burger13 from '../../assets/img/burguer13.png'
import Burger14 from '../../assets/img/burguer14.png'
import Burger15 from '../../assets/img/burguer15.png'

import Coca from '../../assets/img/coca.png'
import Bebida1 from '../../assets/img/bebida1.png'
import Bebida2 from '../../assets/img/bebida2.png'
import Bebida3 from '../../assets/img/bebida3.png'
import Bebida4 from '../../assets/img/bebida4.png'
import Bebida5 from '../../assets/img/bebida5.png'
import Bebida6 from '../../assets/img/bebida6.png'
import Bebida7 from '../../assets/img/bebida7.png'
import Bebida8 from '../../assets/img/bebida8.png'
import Bebida9 from '../../assets/img/bebida9.png'

import Entrada1 from '../../assets/img/entrada1.png'
import Entrada2 from '../../assets/img/entrada2.png'
import Entrada3 from '../../assets/img/entrada3.png'
import Entrada4 from '../../assets/img/entrada4.png'
import Entrada5 from '../../assets/img/entrada5.png'
import Entrada6 from '../../assets/img/entrada6.png'
import Entrada7 from '../../assets/img/entrada7.png'
import Entrada8 from '../../assets/img/entrada8.png'
import Entrada9 from '../../assets/img/entrada9.png'
import Batata from '../../assets/img/batata.png'

import Sobremesa1 from '../../assets/img/sobremesa1.png'
import Sobremesa2 from '../../assets/img/sobremesa2.png'
import Sobremesa3 from '../../assets/img/sobremesa3.png'
import Sobremesa4 from '../../assets/img/sobremesa4.png'
import Sobremesa5 from '../../assets/img/sobremesa5.png'
import Sobremesa6 from '../../assets/img/sobremesa6.png'
import Sobremesa7 from '../../assets/img/sobremesa7.png'
import Sobremesa8 from '../../assets/img/sobremesa8.png'
import Sobremesa9 from '../../assets/img/sobremesa9.png'

import { api } from '../../services/api'
import { mapApiProduct } from '../../utils/devburguerApi'
import {
    BannerImage,
    BannerSection,
    BannerText,
    BottomBar,
    CardBody,
    CardDescription,
    CardFooter,
    CartButton,
    CategoryButton,
    CategoryMenu,
    FavoriteButton,
    CardName,
    CardPrice,
    CardsGrid,
    Container,
    Footer,
    ItemCard,
    ItemImage,
    MainContent,
    SectionTitle,
    Stars,
    VoltarLink,
} from './styles'

const defaultProducts = [
    { id: 1, name: 'Combo da Casa', price: 39.9, offer: true, image: BurgerCombo, category: 'hamburguer', description: 'Hambúrguer, batata e bebida em um combo completo.' },
    { id: 2, name: 'X-Salada', price: 24.9, offer: false, image: Burger1, category: 'hamburguer', description: 'Pão, carne, queijo, alface e tomate frescos.' },
    { id: 3, name: 'X-Bacon', price: 27.9, offer: false, image: Burger2, category: 'hamburguer', description: 'Hambúrguer artesanal com bacon crocante.' },
    { id: 4, name: 'X-Tudo', price: 29.9, offer: true, image: Burger3, category: 'hamburguer', description: 'Hambúrguer completo com adicionais da casa.' },
    { id: 5, name: 'X-Frango', price: 25.9, offer: false, image: Burger4, category: 'hamburguer', description: 'Filé de frango grelhado com queijo e salada.' },
    { id: 6, name: 'X-Egg Bacon', price: 28.9, offer: false, image: Burger5, category: 'hamburguer', description: 'Hambúrguer com ovo, bacon e molho especial.' },
    { id: 7, name: 'Smash Duplo', price: 31.9, offer: false, image: Burger6, category: 'hamburguer', description: 'Dois discos smash com cheddar derretido.' },
    { id: 8, name: 'Cheese Burger', price: 22.9, offer: false, image: Burger7, category: 'hamburguer', description: 'Clássico burger com muito queijo.' },
    { id: 9, name: 'Burger Barbecue', price: 30.9, offer: false, image: Burger8, category: 'hamburguer', description: 'Carne suculenta com molho barbecue da casa.' },
    { id: 10, name: 'Burger Onion', price: 28.9, offer: false, image: Burger9, category: 'hamburguer', description: 'Hambúrguer com onion rings crocantes.' },
    { id: 11, name: 'Burger Cheddar', price: 29.9, offer: true, image: Burger10, category: 'hamburguer', description: 'Queijo cheddar cremoso em dobro.' },
    { id: 12, name: 'Burger Costela', price: 34.9, offer: false, image: Burger11, category: 'hamburguer', description: 'Blend especial de costela com molho da casa.' },
    { id: 13, name: 'Burger Salada Especial', price: 27.9, offer: false, image: Burger12, category: 'hamburguer', description: 'Versão especial com ingredientes frescos.' },
    { id: 14, name: 'Burger Picante', price: 30.9, offer: false, image: Burger13, category: 'hamburguer', description: 'Toque levemente apimentado para quem gosta.' },
    { id: 15, name: 'Burger Artesanal', price: 33.9, offer: false, image: Burger14, category: 'hamburguer', description: 'Receita autoral com blend premium.' },
    { id: 16, name: 'Burger Supremo', price: 36.9, offer: true, image: Burger15, category: 'hamburguer', description: 'Nosso hambúrguer mais completo e suculento.' },
    { id: 17, name: 'Coca-Cola', price: 5.9, offer: false, image: Coca, category: 'bebidas', description: 'Sabor clássico e refrescante.' },
    { id: 18, name: 'Água com Gás', price: 4.9, offer: false, image: Bebida1, category: 'bebidas', description: 'Leve e borbulhante, perfeita para acompanhar.' },
    { id: 19, name: 'Suco Natural', price: 10.9, offer: false, image: Bebida2, category: 'bebidas', description: 'Feito com frutas frescas selecionadas.' },
    { id: 20, name: 'Café Expresso', price: 7.0, offer: false, image: Bebida3, category: 'bebidas', description: 'Intenso e encorpado para qualquer momento.' },
    { id: 21, name: 'Chás', price: 5.0, offer: false, image: Bebida4, category: 'bebidas', description: 'Opções quentes e geladas com aromas especiais.' },
    { id: 22, name: 'Bebidas Lácteas', price: 12.0, offer: false, image: Bebida5, category: 'bebidas', description: 'Cremosas e nutritivas com diversos sabores.' },
    { id: 23, name: 'Coquetéis', price: 15.0, offer: false, image: Bebida6, category: 'bebidas', description: 'Combinações especiais com frutas e muito sabor.' },
    { id: 24, name: 'Bebidas Alcoólicas', price: 50.0, offer: false, image: Bebida7, category: 'bebidas', description: 'Variedade para harmonizar com seu pedido.' },
    { id: 25, name: 'Energético', price: 9.0, offer: false, image: Bebida8, category: 'bebidas', description: 'Mais energia para o seu dia.' },
    { id: 26, name: 'Limonada Suíça', price: 11.9, offer: true, image: Bebida9, category: 'bebidas', description: 'Refrescante, cremosa e feita na hora.' },
    { id: 27, name: 'Saladas', price: 9.0, offer: false, image: Entrada1, category: 'entradas', description: 'Frescas e coloridas para começar bem.' },
    { id: 28, name: 'Bruschetas', price: 35.0, offer: false, image: Entrada2, category: 'entradas', description: 'Crocantes por fora e cheias de sabor.' },
    { id: 29, name: 'Carpaccio', price: 39.9, offer: false, image: Entrada3, category: 'entradas', description: 'Fatias finas com toque de azeite e queijo.' },
    { id: 30, name: 'Ceviches', price: 45.0, offer: false, image: Entrada4, category: 'entradas', description: 'Peixe marinado com frescor cítrico.' },
    { id: 31, name: 'Tábua de Queijos e Frios', price: 69.9, offer: false, image: Entrada5, category: 'entradas', description: 'Seleção artesanal de queijos e embutidos.' },
    { id: 32, name: 'Croquetes', price: 23.09, offer: false, image: Entrada6, category: 'entradas', description: 'Crocantes, cremosos e cheios de sabor.' },
    { id: 33, name: 'Pastéis', price: 35.9, offer: false, image: Entrada7, category: 'entradas', description: 'Massa dourada com recheios suculentos.' },
    { id: 34, name: 'Tartines', price: 25.09, offer: false, image: Entrada8, category: 'entradas', description: 'Fatias de pão com ingredientes selecionados.' },
    { id: 35, name: 'Bolinhos de Bacalhau', price: 45.0, offer: false, image: Entrada9, category: 'entradas', description: 'Clássico português com textura perfeita.' },
    { id: 36, name: 'Batata da Casa', price: 19.9, offer: true, image: Batata, category: 'entradas', description: 'Porção crocante com tempero especial.' },
    { id: 37, name: 'Bolos', price: 15.9, offer: false, image: Sobremesa1, category: 'sobremesas', description: 'Macio e saboroso em versões variadas.' },
    { id: 38, name: 'Sorvetes', price: 15.9, offer: false, image: Sobremesa2, category: 'sobremesas', description: 'Cremosos e gelados para qualquer hora.' },
    { id: 39, name: 'Pudins', price: 9.0, offer: false, image: Sobremesa3, category: 'sobremesas', description: 'Textura suave e sabor marcante.' },
    { id: 40, name: 'Mousses', price: 14.9, offer: false, image: Sobremesa4, category: 'sobremesas', description: 'Leves e aerados com sabores irresistíveis.' },
    { id: 41, name: 'Gelatinas', price: 5.0, offer: false, image: Sobremesa5, category: 'sobremesas', description: 'Coloridas e refrescantes no ponto certo.' },
    { id: 42, name: 'Tortas', price: 23.9, offer: false, image: Sobremesa6, category: 'sobremesas', description: 'Massas delicadas com recheios especiais.' },
    { id: 43, name: 'Doces Tradicionais', price: 4.9, offer: false, image: Sobremesa7, category: 'sobremesas', description: 'Receitas clássicas com sabor de infância.' },
    { id: 44, name: 'Pavês', price: 19.9, offer: false, image: Sobremesa8, category: 'sobremesas', description: 'Camadas cremosas e sabor equilibrado.' },
    { id: 45, name: 'Cheesecake', price: 25.9, offer: true, image: Sobremesa9, category: 'sobremesas', description: 'Cremoso com leve acidez e base crocante.' },
]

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

const parsePrice = (value) => {
    if (typeof value === 'number') {
        return value
    }
    return Number(String(value).replace(/\s/g, '').replace('R$', '').replace('.', '').replace(',', '.')) || 0
}

export function Cardapio() {
    const navigate = useNavigate()
    const location = useLocation()
    const [products, setProducts] = useState(defaultProducts)
    const [activeCategory, setActiveCategory] = useState(location.state?.category || 'todos')

    useEffect(() => {
        if (!location.state?.category) {
            navigate('/home', { replace: true })
        }
    }, [location.state, navigate])

    useEffect(() => {
        let cancelled = false
        ;(async () => {
            try {
                const { data } = await api.get('/products')
                if (cancelled) return
                const list = Array.isArray(data) ? data.map(mapApiProduct) : []
                if (list.length) {
                    setProducts(list)
                }
            } catch {
                if (!cancelled) setProducts(defaultProducts)
            }
        })()
        return () => {
            cancelled = true
        }
    }, [])

    const handleAddToCart = (item) => {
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

        const cartId = item.cartId || `produto-${item.id}`
        const existingItemIndex = parsedCart.findIndex((cartItem) => cartItem.id === cartId)

        if (existingItemIndex >= 0) {
            parsedCart[existingItemIndex] = {
                ...parsedCart[existingItemIndex],
                quantity: parsedCart[existingItemIndex].quantity + 1,
            }
        } else {
            parsedCart.unshift({
                id: cartId,
                productId: item.id,
                categoryId: item.categoryId,
                name: item.name,
                image: item.image,
                price: parsePrice(item.price),
                quantity: 1,
            })
        }

        if (persistCart(parsedCart)) {
            navigate('/checkout/pedidos')
        }
    }

    const filteredProducts = activeCategory === 'todos' 
        ? products 
        : products.filter(product => {
            const cat = String(product.category || '').toLowerCase().trim()
            if (activeCategory === 'hamburguer' && (cat === 'hamburguer' || cat === 'hamburger' || cat === 'hamburgueres')) return true
            return cat === activeCategory
        })

    return (
        <Container>
            <BannerSection>
                <BannerImage src={Banner} alt='Banner de hambúrguer' />
                <BannerText>
                    O MELHOR
                    <br />
                    HAMBURGUER
                    <br />
                    ESTA AQUI!
                </BannerText>
                <BottomBar>Esse cardápio está irresistível</BottomBar>
            </BannerSection>

            <MainContent>
                <CategoryMenu>
                    <CategoryButton 
                        $active={activeCategory === 'todos'} 
                        onClick={() => setActiveCategory('todos')}
                    >
                        Todos
                    </CategoryButton>
                    <CategoryButton 
                        $active={activeCategory === 'hamburguer'} 
                        onClick={() => setActiveCategory('hamburguer')}
                    >
                        Hambúrguer
                    </CategoryButton>
                    <CategoryButton 
                        $active={activeCategory === 'bebidas'} 
                        onClick={() => setActiveCategory('bebidas')}
                    >
                        Bebidas
                    </CategoryButton>
                    <CategoryButton 
                        $active={activeCategory === 'entradas'} 
                        onClick={() => setActiveCategory('entradas')}
                    >
                        Entradas
                    </CategoryButton>
                    <CategoryButton 
                        $active={activeCategory === 'sobremesas'} 
                        onClick={() => setActiveCategory('sobremesas')}
                    >
                        Sobremesas
                    </CategoryButton>
                </CategoryMenu>

                <SectionTitle style={{ marginTop: '40px' }}>
                    {activeCategory === 'todos' ? 'TODOS OS PRODUTOS' : 
                     activeCategory === 'hamburguer' ? 'HAMBÚRGUERES' : 
                     activeCategory.toUpperCase()}
                </SectionTitle>

                <CardsGrid>
                    {filteredProducts.map((item) => (
                        <ItemCard key={item.id}>
                            <FavoriteButton>♡</FavoriteButton>
                            <ItemImage src={item.image} alt={item.name} />
                            <CardBody>
                                <CardName>{item.name}</CardName>
                                <CardDescription>{item.description}</CardDescription>
                                <CardPrice>{typeof item.price === 'number' ? `R$ ${item.price.toFixed(2).replace('.', ',')}` : item.price}</CardPrice>
                            </CardBody>
                            <CardFooter>
                                <Stars>★★★★★</Stars>
                                <CartButton type='button' onClick={() => handleAddToCart(item)}>
                                    🛒
                                </CartButton>
                            </CardFooter>
                        </ItemCard>
                    ))}
                </CardsGrid>
                
                {filteredProducts.length === 0 && (
                    <div style={{ textAlign: 'center', marginTop: '40px', fontSize: '18px', color: '#666' }}>
                        Nenhum produto encontrado nesta categoria.
                    </div>
                )}
                
                <VoltarLink to="/home">Voltar</VoltarLink>
            </MainContent>
            
            <Footer>Desenvolvido por DevClub - 2026 - Todos os direitos reservados</Footer>
        </Container>
    )
}