
const BASE_URL = 'https://dummyjson.com'

export async function fetchProducts({ limit = 24, skip = 0 } = {}) {
    const response = await fetch(
        `${BASE_URL}/products?limit=${limit}&skip=${skip}`
    )

    if (!response.ok) {
        throw new Error('Failed to fetch products')
    }

    return response.json()
}

export async function fetchProduct(id) {
    const response = await fetch(`${BASE_URL}/products/${id}`)

    if (!response.ok) {
        throw new Error('Failed to fetch product')
    }

    return response.json()
}
