
import { useQuery, keepPreviousData } from '@tanstack/react-query'
import {
    fetchProducts,
    fetchProductsByCategory,
    searchProducts,
} from '../api/products'

export const productKeys = {
    all: ['products'],
    lists: () => [...productKeys.all, 'list'],
    list: (limit, skip, category, search) => [
        ...productKeys.lists(),
        { limit, skip, category, search },
    ],
}

export function fetchProductsForQuery({ limit, skip, category, search }) {
    if (search.trim()) {
        return searchProducts(search, { limit, skip })
    }

    if (category) {
        return fetchProductsByCategory(category, { limit, skip })
    }

    return fetchProducts({ limit, skip })
}

export function useProducts(
    limit = 24,
    skip = 0,
    category = '',
    search = ''
) {
    return useQuery({
        queryKey: productKeys.list(limit, skip, category, search),
        queryFn: () => fetchProductsForQuery({
            limit,
            skip,
            category,
            search,
        }),
        placeholderData: keepPreviousData,
    })
}
