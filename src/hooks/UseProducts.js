
import { useQuery, keepPreviousData } from '@tanstack/react-query'
import { fetchProducts } from '../api/products'

// Centralized query keys
export const productKeys = {
    all: ['products'],
    lists: () => [...productKeys.all, 'list'],
    list: (limit, skip) => [...productKeys.lists(), { limit, skip }],
}

// Custom hook for fetching paginated products
export function useProducts(limit = 24, skip = 0) {
    return useQuery({
        queryKey: productKeys.list(limit, skip),
        queryFn: () => fetchProducts({ limit, skip }),
        placeholderData: keepPreviousData,
    })
}
