import { yupResolver } from '@hookform/resolvers/yup'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useLocation } from 'react-router-dom'
import { toast } from 'react-toastify'
import * as yup from 'yup'
import { api } from '../../services/api'
import {
    adminOrderStatusToApi,
    mapApiCategories,
    mapApiOrderToUi,
    mapApiProduct,
    reaisToApiPrice,
} from '../../utils/devburguerApi'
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
import {
    AdminLayout,
    BrandLogo,
    BrandSection,
    Breadcrumb,
    Container,
    Content,
    ContentCard,
    CustomerName,
    EditButton,
    FilterTab,
    FilterTabs,
    Footer,
    FormActions,
    FormCard,
    FormCheckboxRow,
    FormError,
    FormGrid,
    FormInput,
    FormLabel,
    ListActions,
    LogoutLink,
    MainPanel,
    Menu,
    MenuGroup,
    MenuItem,
    MenuItemArrow,
    MenuSectionTitle,
    ModalCloseButton,
    ModalHeader,
    ModalOverlay,
    ModalTitle,
    OfferCheck,
    OrderCode,
    PrimaryButton,
    ProductImage,
    ProductName,
    ProductPrice,
    RowCheckbox,
    SecondaryButton,
    SearchIcon,
    SearchInput,
    SearchWrap,
    Sidebar,
    SidebarFooter,
    SidebarHeader,
    SidebarSpacer,
    SidebarTitle,
    SubMenu,
    SubMenuItem,
    StatusSelect,
    Table,
    TableBody,
    TableHeader,
    TableRow,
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

const formatCurrency = (value) => `R$ ${Number(value).toFixed(2).replace('.', ',')}`
const ordersStorageKey = 'devburguer-admin-orders'
const defaultOrders = []
const maxTrackedOrders = 5
const normalizeTrackedOrders = (orders) =>
    orders
        .filter((order) => order && typeof order === 'object')
        .slice(0, maxTrackedOrders)
const orderStatusOptions = [
    { value: 'em_preparacao', label: 'Em preparação' },
    { value: 'pronto', label: 'Pronto' },
    { value: 'a_caminho', label: 'A caminho' },
    { value: 'entregue', label: 'Entregue' },
]
const productSchema = yup.object({
    name: yup.string().trim().required('Informe o nome do produto'),
    price: yup
        .number()
        .typeError('Informe um preço válido')
        .moreThan(0, 'Preço deve ser maior que zero')
        .required('Informe o preço'),
    category: yup
        .number()
        .typeError('Selecione uma categoria')
        .required('Selecione uma categoria'),
    description: yup.string().trim().required('Informe a descrição'),
    imageFile: yup
        .mixed()
        .test('required', 'Selecione uma imagem', (value) => value?.length > 0)
        .test('file-size', 'A imagem deve ter até 5MB', (value) => {
            if (!value?.length) {
                return true
            }

            return value[0].size <= 5 * 1024 * 1024
        })
        .test('file-type', 'Selecione um arquivo de imagem', (value) => {
            if (!value?.length) {
                return true
            }

            return value[0].type.startsWith('image/')
        }),
    offer: yup.boolean().default(false),
})
const editProductSchema = yup.object({
    name: yup.string().trim().required('Informe o nome do produto'),
    price: yup
        .number()
        .typeError('Informe um preço válido')
        .moreThan(0, 'Preço deve ser maior que zero')
        .required('Informe o preço'),
    category: yup
        .number()
        .typeError('Selecione uma categoria')
        .required('Selecione uma categoria'),
    description: yup.string().trim().required('Informe a descrição'),
    imageFile: yup
        .mixed()
        .test('file-size', 'A imagem deve ter até 5MB', (value) => {
            if (!value?.length) {
                return true
            }

            return value[0].size <= 5 * 1024 * 1024
        })
        .test('file-type', 'Selecione um arquivo de imagem', (value) => {
            if (!value?.length) {
                return true
            }

            return value[0].type.startsWith('image/')
        }),
    offer: yup.boolean().default(false),
})

export function AdminListarProdutos() {
    const { pathname } = useLocation()
    const [products, setProducts] = useState(defaultProducts)
    const [categoryOptions, setCategoryOptions] = useState([])
    const [orders, setOrders] = useState(defaultOrders)
    const [hasLoadedOrders, setHasLoadedOrders] = useState(false)
    const [orderFilter, setOrderFilter] = useState('todos')
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
    const [isEditModalOpen, setIsEditModalOpen] = useState(false)
    const [editingProduct, setEditingProduct] = useState(null)

    useEffect(() => {
        let cancelled = false
        ;(async () => {
            try {
                const [catRes, prodRes] = await Promise.all([api.get('/categories'), api.get('/products')])
                if (cancelled) return
                setCategoryOptions(mapApiCategories(catRes.data))
                const list = Array.isArray(prodRes.data) ? prodRes.data.map(mapApiProduct) : []
                if (list.length) {
                    setProducts(list)
                }
            } catch {
                if (!cancelled) {
                    toast.error('Não foi possível carregar dados da API. Verifique o login e o servidor.')
                    setCategoryOptions([])
                }
            }
        })()
        return () => {
            cancelled = true
        }
    }, [])

    const loadStoredOrders = async () => {
        try {
            const { data } = await api.get('/orders')
            const list = Array.isArray(data) ? data.map(mapApiOrderToUi) : []
            setOrders(normalizeTrackedOrders(list))
            return
        } catch {
            /* fallback */
        }

        const cachedOrders = localStorage.getItem(ordersStorageKey)
        if (cachedOrders) {
            try {
                const parsedOrders = JSON.parse(cachedOrders)
                if (Array.isArray(parsedOrders)) {
                    const local = parsedOrders.map((o) => ({ ...o, source: o.source || 'local' }))
                    const limitedOrders = normalizeTrackedOrders(local)
                    setOrders(limitedOrders)
                    if (limitedOrders.length !== parsedOrders.length) {
                        localStorage.setItem(ordersStorageKey, JSON.stringify(limitedOrders))
                    }
                    return
                }
            } catch {
                setOrders([])
                return
            }
        }

        setOrders([])
    }

    useEffect(() => {
        loadStoredOrders()
        setHasLoadedOrders(true)
    }, [])

    useEffect(() => {
        if (pathname === '/admin/pedidos') {
            loadStoredOrders()
        }
    }, [pathname])

    useEffect(() => {
        if (!hasLoadedOrders) {
            return
        }
        const localOnly = orders.filter((o) => o.source !== 'api')
        localStorage.setItem(ordersStorageKey, JSON.stringify(localOnly))
    }, [hasLoadedOrders, orders])

    const isPedidosPage = pathname === '/admin/pedidos'
    const isProdutosSection = pathname.startsWith('/admin/produtos')
    const {
        register: registerCreate,
        handleSubmit: handleSubmitCreate,
        reset: resetCreate,
        formState: { errors: createErrors },
    } = useForm({
        resolver: yupResolver(productSchema),
        defaultValues: {
            name: '',
            price: '',
            category: undefined,
            description: '',
            imageFile: null,
            offer: false,
        },
    })
    const {
        register: registerEdit,
        handleSubmit: handleSubmitEdit,
        reset: resetEdit,
        formState: { errors: editErrors },
    } = useForm({
        resolver: yupResolver(editProductSchema),
        defaultValues: {
            name: '',
            price: '',
            category: undefined,
            description: '',
            imageFile: null,
            offer: false,
        },
    })

    const openModal = () => {
        resetCreate({
            name: '',
            price: '',
            category: categoryOptions[0]?.id,
            description: '',
            imageFile: null,
            offer: false,
        })
        setIsCreateModalOpen(true)
    }

    const closeModal = () => {
        setIsCreateModalOpen(false)
        resetCreate()
    }

    const openEditModal = (product) => {
        setEditingProduct(product)
        resetEdit({
            name: product.name,
            price: product.price,
            category: product.categoryId ?? categoryOptions[0]?.id,
            description: product.description || '',
            imageFile: null,
            offer: Boolean(product.offer),
        })
        setIsEditModalOpen(true)
    }

    const closeEditModal = () => {
        setIsEditModalOpen(false)
        setEditingProduct(null)
        resetEdit()
    }

    const refreshProducts = async () => {
        const { data } = await api.get('/products')
        setProducts(Array.isArray(data) ? data.map(mapApiProduct) : [])
    }

    const handleCadastrarProduto = async (data) => {
        const imageFile = data.imageFile?.[0]
        const categoryId = Number(data.category)
        const fd = new FormData()
        fd.append('name', data.name.trim())
        fd.append('price', String(reaisToApiPrice(data.price)))
        fd.append('category_id', String(categoryId))
        fd.append('offer', data.offer ? 'true' : 'false')
        fd.append('file', imageFile)

        try {
            await api.post('/products', fd)
            await refreshProducts()
            toast.success('Produto cadastrado com sucesso!')
            closeModal()
        } catch (err) {
            const msg =
                err.response?.data?.error?.join?.(', ') ||
                err.response?.data?.message ||
                'Erro ao cadastrar produto (é necessário usuário admin)'
            toast.error(msg)
        }
    }

    const handleEditarProduto = async (data) => {
        if (!editingProduct) {
            return
        }

        const imageFile = data.imageFile?.[0]
        const categoryId = Number(data.category)
        const fd = new FormData()
        fd.append('name', data.name.trim())
        fd.append('price', String(reaisToApiPrice(data.price)))
        fd.append('category_id', String(categoryId))
        fd.append('offer', data.offer ? 'true' : 'false')
        if (imageFile) {
            fd.append('file', imageFile)
        }

        try {
            await api.put(`/products/${editingProduct.id}`, fd)
            await refreshProducts()
            toast.success('Produto atualizado com sucesso!')
            closeEditModal()
        } catch (err) {
            const msg =
                err.response?.data?.error?.join?.(', ') || err.response?.data?.message || 'Erro ao atualizar produto'
            toast.error(msg)
        }
    }

    const handleToggleOffer = async (productId, offer) => {
        const product = products.find((p) => p.id === productId)
        if (!product) return

        const fd = new FormData()
        fd.append('name', product.name)
        fd.append('price', String(reaisToApiPrice(product.price)))
        fd.append('category_id', String(product.categoryId ?? categoryOptions[0]?.id ?? 1))
        fd.append('offer', offer ? 'true' : 'false')

        try {
            await api.put(`/products/${productId}`, fd)
            setProducts((previousProducts) =>
                previousProducts.map((p) => (p.id === productId ? { ...p, offer } : p))
            )
        } catch {
            toast.error('Erro ao atualizar oferta')
        }
    }

    const filteredOrders = orders.filter((order) => {
        if (orderFilter === 'todos') {
            return true
        }

        if (orderFilter === 'em_preparacao') {
            return order.status === 'em_preparacao' || order.status === 'pronto' || order.status === 'a_caminho'
        }

        return order.status === 'entregue'
    })

    const handleChangeOrderStatus = async (order, status) => {
        if (order.source === 'api' && order.apiId) {
            try {
                await api.put(`/orders/${order.apiId}`, { status: adminOrderStatusToApi[status] })
                setOrders((previousOrders) =>
                    previousOrders.map((o) => (o.id === order.id ? { ...o, status } : o))
                )
            } catch {
                toast.error('Erro ao atualizar pedido (admin)')
            }
            return
        }

        setOrders((previousOrders) =>
            previousOrders.map((o) => (o.id === order.id ? { ...o, status } : o))
        )
    }

    const getOrderPreviewImage = (order) => order?.items?.[0]?.image || Logo

    return (
        <Container>
            <AdminLayout>
                <Sidebar>
                    <SidebarHeader>
                        <SidebarTitle>GERENCIAR</SidebarTitle>
                    </SidebarHeader>

                    <BrandSection>
                        <BrandLogo src={Logo} alt='Dev Burguer' />
                    </BrandSection>

                    <Menu>
                        <MenuGroup>
                            <MenuSectionTitle>Operação</MenuSectionTitle>
                            <MenuItem to='/admin/pedidos' $active={isPedidosPage}>
                                🧾 Pedidos
                            </MenuItem>
                            <MenuItem to='/home'>🏠 Loja</MenuItem>
                        </MenuGroup>

                        <MenuGroup>
                            <MenuSectionTitle>Catálogo</MenuSectionTitle>
                            <MenuItem to='/admin/produtos' $active={isProdutosSection}>
                                🍔 Produtos
                                <MenuItemArrow>›</MenuItemArrow>
                            </MenuItem>
                            <SubMenu>
                                <SubMenuItem to='/admin/produtos' $active={pathname === '/admin/produtos'}>
                                    Listar produtos
                                </SubMenuItem>
                            </SubMenu>
                        </MenuGroup>
                    </Menu>

                    <SidebarSpacer />

                    <LogoutLink 
                        to='/login'
                        onClick={() => localStorage.removeItem('devburguer:userData')}
                    >
                        ⇢ Sair
                    </LogoutLink>
                    <SidebarFooter />
                </Sidebar>

                <MainPanel>
                    <Content>
                        <ContentCard>
                            <Breadcrumb>
                                Gerenciar <strong>›</strong> {isPedidosPage ? 'Pedidos' : 'Produtos'} <strong>›</strong>{' '}
                                <span>{isPedidosPage ? 'Acompanhar pedidos' : 'Listar produtos'}</span>
                            </Breadcrumb>

                            {isPedidosPage ? (
                                <>
                                    <SearchWrap>
                                        <SearchInput placeholder='Pesquisar pedido ou cliente' />
                                        <SearchIcon>⌕</SearchIcon>
                                    </SearchWrap>

                                    <FilterTabs>
                                        <FilterTab type='button' $active={orderFilter === 'todos'} onClick={() => setOrderFilter('todos')}>
                                            Todos
                                        </FilterTab>
                                        <FilterTab
                                            type='button'
                                            $active={orderFilter === 'em_preparacao'}
                                            onClick={() => setOrderFilter('em_preparacao')}
                                        >
                                            Em preparo
                                        </FilterTab>
                                        <FilterTab type='button' $active={orderFilter === 'entregue'} onClick={() => setOrderFilter('entregue')}>
                                            Entregues
                                        </FilterTab>
                                    </FilterTabs>

                                    <Table>
                                        <TableHeader $columns='0.4fr 1fr 1.5fr 1fr 1.3fr'>
                                            <span />
                                            <span>Pedido</span>
                                            <span>Nome do cliente</span>
                                            <span>Imagem</span>
                                            <span>Status</span>
                                        </TableHeader>
                                        <TableBody>
                                            {filteredOrders.map((order) => (
                                                <TableRow key={order.id} $columns='0.4fr 1fr 1.5fr 1fr 1.3fr'>
                                                    <RowCheckbox type='checkbox' />
                                                    <OrderCode>{order.code}</OrderCode>
                                                    <CustomerName>{order.customerName}</CustomerName>
                                                    <ProductImage src={getOrderPreviewImage(order)} alt={`Pedido ${order.code}`} />
                                                    <StatusSelect
                                                        value={order.status}
                                                        onChange={(event) => handleChangeOrderStatus(order, event.target.value)}
                                                    >
                                                        {orderStatusOptions.map((option) => (
                                                            <option key={option.value} value={option.value}>
                                                                {option.label}
                                                            </option>
                                                        ))}
                                                    </StatusSelect>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </>
                            ) : (
                                <>
                                    <SearchWrap>
                                        <SearchInput placeholder='Pesquisar produto' />
                                        <SearchIcon>⌕</SearchIcon>
                                    </SearchWrap>

                                    <ListActions>
                                        <PrimaryButton type='button' onClick={openModal}>
                                            Novo produto
                                        </PrimaryButton>
                                    </ListActions>

                                    <Table>
                                        <TableHeader>
                                            <span>Nome</span>
                                            <span>Preço</span>
                                            <span>Produto em oferta</span>
                                            <span>Imagem do produto</span>
                                            <span>Editar</span>
                                        </TableHeader>
                                        <TableBody>
                                            {products.map((product) => (
                                                <TableRow key={product.id}>
                                                    <ProductName>{product.name}</ProductName>
                                                    <ProductPrice>{formatCurrency(product.price)}</ProductPrice>
                                                    <OfferCheck
                                                        type='checkbox'
                                                        checked={Boolean(product.offer)}
                                                        onChange={(event) => handleToggleOffer(product.id, event.target.checked)}
                                                    />
                                                    <ProductImage src={product.image} alt={product.name} />
                                                    <EditButton type='button' onClick={() => openEditModal(product)}>
                                                        ✎
                                                    </EditButton>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </>
                            )}
                        </ContentCard>
                    </Content>

                    <Footer>Desenvolvido por DevClub - 2026 - Todos os direitos reservados</Footer>
                </MainPanel>
            </AdminLayout>

            {isCreateModalOpen && !isPedidosPage && (
                <ModalOverlay>
                    <FormCard>
                        <ModalHeader>
                            <ModalTitle>Cadastrar produto</ModalTitle>
                            <ModalCloseButton type='button' onClick={closeModal}>
                                ✕
                            </ModalCloseButton>
                        </ModalHeader>

                        <form onSubmit={handleSubmitCreate(handleCadastrarProduto)}>
                            <FormGrid>
                                <div>
                                    <FormLabel>Nome do produto</FormLabel>
                                    <FormInput type='text' placeholder='Ex: X-Bacon Especial' {...registerCreate('name')} />
                                    <FormError>{createErrors?.name?.message}</FormError>
                                </div>

                                <div>
                                    <FormLabel>Preço</FormLabel>
                                    <FormInput type='number' step='0.01' placeholder='Ex: 29.90' {...registerCreate('price', { valueAsNumber: true })} />
                                    <FormError>{createErrors?.price?.message}</FormError>
                                </div>

                                <div>
                                    <FormLabel>Categoria</FormLabel>
                                    <FormInput as='select' {...registerCreate('category', { valueAsNumber: true })}>
                                        {categoryOptions.map((c) => (
                                            <option key={c.id} value={c.id}>
                                                {c.name}
                                            </option>
                                        ))}
                                    </FormInput>
                                    <FormError>{createErrors?.category?.message}</FormError>
                                </div>

                                <div>
                                    <FormLabel>Imagem do produto</FormLabel>
                                    <FormInput type='file' accept='image/*' {...registerCreate('imageFile')} />
                                    <FormError>{createErrors?.imageFile?.message}</FormError>
                                </div>

                                <div>
                                    <FormLabel>Descrição</FormLabel>
                                    <FormInput as='textarea' rows='4' placeholder='Descreva o produto' {...registerCreate('description')} />
                                    <FormError>{createErrors?.description?.message}</FormError>
                                </div>
                            </FormGrid>

                            <FormCheckboxRow>
                                <input type='checkbox' {...registerCreate('offer')} />
                                <span>Produto em oferta</span>
                            </FormCheckboxRow>

                            <FormActions>
                                <SecondaryButton type='button' onClick={closeModal}>
                                    Cancelar
                                </SecondaryButton>
                                <PrimaryButton type='submit'>Salvar produto</PrimaryButton>
                            </FormActions>
                        </form>
                    </FormCard>
                </ModalOverlay>
            )}

            {isEditModalOpen && !isPedidosPage && (
                <ModalOverlay>
                    <FormCard>
                        <ModalHeader>
                            <ModalTitle>Editar produto</ModalTitle>
                            <ModalCloseButton type='button' onClick={closeEditModal}>
                                ✕
                            </ModalCloseButton>
                        </ModalHeader>

                        <form onSubmit={handleSubmitEdit(handleEditarProduto)}>
                            <FormGrid>
                                <div>
                                    <FormLabel>Nome do produto</FormLabel>
                                    <FormInput type='text' placeholder='Ex: X-Bacon Especial' {...registerEdit('name')} />
                                    <FormError>{editErrors?.name?.message}</FormError>
                                </div>

                                <div>
                                    <FormLabel>Preço</FormLabel>
                                    <FormInput type='number' step='0.01' placeholder='Ex: 29.90' {...registerEdit('price', { valueAsNumber: true })} />
                                    <FormError>{editErrors?.price?.message}</FormError>
                                </div>

                                <div>
                                    <FormLabel>Categoria</FormLabel>
                                    <FormInput as='select' {...registerEdit('category', { valueAsNumber: true })}>
                                        {categoryOptions.map((c) => (
                                            <option key={c.id} value={c.id}>
                                                {c.name}
                                            </option>
                                        ))}
                                    </FormInput>
                                    <FormError>{editErrors?.category?.message}</FormError>
                                </div>

                                <div>
                                    <FormLabel>Nova imagem do produto</FormLabel>
                                    <FormInput type='file' accept='image/*' {...registerEdit('imageFile')} />
                                    <FormError>{editErrors?.imageFile?.message}</FormError>
                                </div>

                                <div>
                                    <FormLabel>Descrição</FormLabel>
                                    <FormInput as='textarea' rows='4' placeholder='Descreva o produto' {...registerEdit('description')} />
                                    <FormError>{editErrors?.description?.message}</FormError>
                                </div>
                            </FormGrid>

                            <FormCheckboxRow>
                                <input type='checkbox' {...registerEdit('offer')} />
                                <span>Produto em oferta</span>
                            </FormCheckboxRow>

                            <FormActions>
                                <SecondaryButton type='button' onClick={closeEditModal}>
                                    Cancelar
                                </SecondaryButton>
                                <PrimaryButton type='submit'>Salvar alterações</PrimaryButton>
                            </FormActions>
                        </form>
                    </FormCard>
                </ModalOverlay>
            )}
        </Container>
    )
}
