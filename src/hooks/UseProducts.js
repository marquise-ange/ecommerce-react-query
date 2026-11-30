
import { useQuery, keepPreviousData } from '@tanstack/react-query'

import {
    fetchProducts,
    fetchProductsByCategory,
    searchProducts,
} from '../api/products'

export const productKeys = {
    all: ['products'],

    lists: () => [...productKeys.all, 'list'],

    list: (limit, skip, category = '', search = '') => [
        ...productKeys.lists(),
        {
            limit,
            skip,
            category,
            search,
        },
    ],

    details: () => [...productKeys.all, 'detail'],

    detail: (id) => [...productKeys.details(), id],
}

export async function fetchProductsForQuery({
    limit,
    skip,
    category = '',
    search = '',
    signal,
}) {
    if (search.trim()) {
        return searchProducts(search, {
            limit,
            skip,
            signal,
        })
    }

    if (category) {
        return fetchProductsByCategory(category, {
            limit,
            skip,
            signal,
        })
    }

    return fetchProducts({
        limit,
        skip,
        signal,
    })
}

export function useProducts(
    limit = 24,
    skip = 0,
    category = '',
    search = ''
) {
    return useQuery({
        queryKey: productKeys.list(
            limit,
            skip,
            category,
            search
        ),

        queryFn: ({ signal }) =>
            fetchProductsForQuery({
                limit,
                skip,
                category,
                search,
                signal,
            }),

        placeholderData: keepPreviousData,
    })
}
