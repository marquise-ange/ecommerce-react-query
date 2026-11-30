
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createProduct, deleteProduct } from '../api/products'
import { productKeys } from './UseProducts'

const LIMIT = 24

export function useCreateProduct() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: createProduct,

        onSuccess: (newProduct) => {
            queryClient.setQueryData(
                productKeys.list(LIMIT, 0, '', ''),
                (oldData) => {
                    if (!oldData) return oldData

                    return {
                        ...oldData,
                        products: [
                            newProduct,
                            ...oldData.products,
                        ].slice(0, LIMIT),
                        total: oldData.total + 1,
                    }
                }
            )
        },
    })
}

export function useDeleteProduct() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: deleteProduct,

        onMutate: async (productId) => {
            await queryClient.cancelQueries({
                queryKey: productKeys.all,
            })

            const previousQueries = queryClient.getQueriesData({
                queryKey: productKeys.all,
            })

            queryClient.setQueriesData(
                { queryKey: productKeys.all },
                (oldData) => {
                    if (!oldData?.products) return oldData

                    return {
                        ...oldData,
                        products: oldData.products.filter(
                            (product) => product.id !== productId
                        ),
                        total: Math.max(0, oldData.total - 1),
                    }
                }
            )

            return { previousQueries }
        },

        onError: (_error, _productId, context) => {
            context?.previousQueries?.forEach(([queryKey, data]) => {
                queryClient.setQueryData(queryKey, data)
            })
        },
    })
}
