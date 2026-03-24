/** Preço na API: centavos (inteiro), ex.: 2990 → R$ 29,90 */
export function apiPriceToReais(price) {
    const n = Number(price)
    if (!Number.isFinite(n)) return 0
    return n / 100
}

export function reaisToApiPrice(reais) {
    return Math.round(Number(reais) * 100)
}

const normalize = (s) =>
    String(s || '')
        .normalize('NFD')
        .replace(/\p{M}/gu, '')
        .toLowerCase()
        .trim()

/**
 * Converte nome de categoria da API para o slug usado no cardápio (filtros).
 */
export function categoryNameToSlug(name) {
    const n = normalize(name)
    if (n.includes('hamburg')) return 'hamburguer'
    if (n.includes('bebida')) return 'bebidas'
    if (n.includes('entrada') || n.includes('porcao') || n.includes('porção')) return 'entradas'
    if (n.includes('sobremesa')) return 'sobremesas'
    return n.replace(/\s+/g, '-') || 'outros'
}

/**
 * Transforma produto retornado pelo GET /products no formato usado nas telas.
 */
export function mapApiProduct(p) {
    const categoryName = p.category?.name ?? ''
    return {
        id: p.id,
        name: p.name,
        price: apiPriceToReais(p.price),
        offer: Boolean(p.offer),
        image: p.url || '',
        category: categoryNameToSlug(categoryName),
        categoryId: p.category_id ?? p.category?.id,
        description: p.description ?? `${categoryName || 'Especial da casa'}`,
        _api: p,
    }
}

export function mapApiCategories(list) {
    return (Array.isArray(list) ? list : []).map((c) => ({
        id: c.id,
        name: c.name,
        url: c.url ?? '',
        slug: categoryNameToSlug(c.name),
    }))
}

/** Status no admin (UI) → texto enviado no PUT /orders/:id */
export const adminOrderStatusToApi = {
    em_preparacao: 'Em preparação',
    pronto: 'Pronto',
    a_caminho: 'A caminho',
    entregue: 'Entregue',
}

export function apiOrderStatusToAdminSlug(status) {
    const s = String(status || '').toLowerCase()
    if (s.includes('entreg')) return 'entregue'
    if (s.includes('caminho')) return 'a_caminho'
    if (s.includes('pronto')) return 'pronto'
    if (s.includes('prepar')) return 'em_preparacao'
    if (s.includes('realizado')) return 'em_preparacao'
    return 'em_preparacao'
}

/**
 * Pedido retornado pelo GET /orders (Mongo) → formato usado em checkout/admin.
 */
export function mapApiOrderToUi(o) {
    const id = o._id ?? o.id
    const products = Array.isArray(o.products) ? o.products : []
    const items = products.map((p, idx) => ({
        id: `line-${p.id}-${idx}`,
        productId: p.id,
        name: p.name,
        image: p.url || '',
        price: apiPriceToReais(p.price),
        quantity: Number(p.quantity || 1),
    }))
    const subtotal = items.reduce((acc, i) => acc + i.price * i.quantity, 0)
    const deliveryFee = subtotal > 0 ? 5 : 0
    const created = o.createdAt ?? o.created_at
    return {
        id: String(id),
        apiId: String(id),
        code: String(id).replace(/[^a-f0-9]/gi, '').slice(-6).replace(/(\d{3})(\d{3})/, '$1 $2') || String(id).slice(-8),
        customerName: typeof o.name === 'string' ? o.name : o.user || 'Cliente',
        status: apiOrderStatusToAdminSlug(o.status),
        createdAt: created ? new Date(created).toISOString() : new Date().toISOString(),
        items,
        subtotal,
        deliveryFee,
        total: subtotal + deliveryFee,
        source: 'api',
    }
}
