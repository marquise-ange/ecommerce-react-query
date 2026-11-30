
import api from './client'

export async function fetchProducts({ limit = 24, skip = 0 } = {}) {
    const { data } = await api.get('/products', {
        params: { limit, skip },
    })

    return data
}

export async function fetchProduct(id) {
    const { data } = await api.get(`/products/${id}`)
    return data
}

export async function fetchCategories() {
    const { data } = await api.get('/products/category-list')
    return data
}

export async function fetchProductsByCategory(
    category,
    { limit = 24, skip = 0 } = {}
) {
    const { data } = await api.get(
        `/products/category/${encodeURIComponent(category)}`,
        { params: { limit, skip } }
    )

    return data
}

export async function searchProducts(
    query,
    { limit = 24, skip = 0 } = {}
) {
    const { data } = await api.get('/products/search', {
        params: { q: query, limit, skip },
    })

    return data
}

export async function createProduct(product) {
    const { data } = await api.post('/products/add', product)
    return data
}

export async function deleteProduct(id) {
    const { data } = await api.delete(`/products/${id}`)
    return data
}
