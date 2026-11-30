
import { useInfiniteQuery } from '@tanstack/react-query'
import {
    fetchProducts,
    fetchProductsByCategory,
    searchProducts,
} from '../api/products'

const LIMIT = 12

export function useInfiniteProducts(category = '', search = '') {
    return useInfiniteQuery({
        queryKey: ['products', 'infinite', { category, search }],

        initialPageParam: 0,

        queryFn: async ({ pageParam, signal }) => {
            const options = {
                limit: LIMIT,
                skip: pageParam,
                signal,
            }

            if (search.trim()) {
                return searchProducts(search.trim(), options)
            }

            if (category) {
                return fetchProductsByCategory(category, options)
            }

            return fetchProducts(options)
        },

        getNextPageParam: (lastPage, allPages) => {
            const loadedProducts = allPages.reduce(
                (total, page) => total + page.products.length,
                0
            )

            return loadedProducts < lastPage.total
                ? loadedProducts
                : undefined
        },
    })
}
