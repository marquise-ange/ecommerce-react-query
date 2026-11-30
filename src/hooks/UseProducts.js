
import { useQuery } from '@tanstack/react-query'
import { fetchProducts } from '../api/products'

export const productKeys = {
    all: ['products'],
    lists: () => [...productKeys.all, 'list'],
    list: (limit, skip) => [...productKeys.lists(), { limit, skip }],
}

export function useProducts(limit = 10, skip = 0) {
    return useQuery({
        queryKey: productKeys.list(limit, skip),
        queryFn: () => fetchProducts({ limit, skip }),
    })
}
