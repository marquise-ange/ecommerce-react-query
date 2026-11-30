
import { useEffect, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { fetchProducts } from '../api/products'
import { productKeys, useProducts } from '../hooks/UseProducts'
import ProductCard from '../components/ProductCard'

const LIMIT = 24

function ProductsPage() {
    const [page, setPage] = useState(1)

    const queryClient = useQueryClient()

    const skip = (page - 1) * LIMIT

    const {
        data,
        isPending,
        isError,
        error,
        isFetching,
        isPlaceholderData,
    } = useProducts(LIMIT, skip)

    // Prefetch the next page
    useEffect(() => {
        if (!data || isPlaceholderData) return

        const nextSkip = page * LIMIT

        if (nextSkip < data.total) {
            queryClient.prefetchQuery({
                queryKey: productKeys.list(LIMIT, nextSkip),
                queryFn: () => fetchProducts({
                    limit: LIMIT,
                    skip: nextSkip,
                }),
            })
        }
    }, [data, page, queryClient, isPlaceholderData])

    // Initial loading
    if (isPending) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <p className="text-lg font-medium text-gray-600">
                    Loading products...
                </p>
            </div>
        )
    }

    // Error state
    if (isError) {
        return (
            <div className="p-8 text-center">
                <p role="alert" className="text-red-600">
                    {error.message}
                </p>

                <button
                    onClick={() => queryClient.invalidateQueries({
                        queryKey: productKeys.lists(),
                    })}
                    className="mt-4 rounded-lg bg-green-700 px-5 py-2 text-white"
                >
                    Try again
                </button>
            </div>
        )
    }

    const totalPages = Math.ceil(data.total / LIMIT)

    return (
        <main className="mx-auto max-w-7xl px-6 py-10">

            {/* Page heading */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">
                    Our Products
                </h1>

                <p className="mt-2 text-gray-500">
                    Discover products from our store.
                </p>
            </div>

            {/* Loading indicator for additional products */}
            {isFetching && isPlaceholderData && (
                <div
                    className="mb-6 flex items-center justify-center gap-3 rounded-lg bg-green-50 p-4 text-green-800"
                    role="status"
                    aria-live="polite"
                >
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-green-700 border-t-transparent" />

                    <span className="font-medium">
                        Loading more products...
                    </span>
                </div>
            )}

            {/* Product grid */}
            <div
                className={`grid grid-cols-1 gap-6 transition-opacity duration-200 sm:grid-cols-2 lg:grid-cols-4 ${isPlaceholderData ? 'opacity-50' : 'opacity-100'
                    }`}
                aria-busy={isPlaceholderData}
            >
                {data.products.map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                    />
                ))}
            </div>

            {/* Pagination */}
            <div className="mt-10 flex items-center justify-center gap-5">

                <button
                    onClick={() => setPage((current) => current - 1)}
                    disabled={page === 1 || isPlaceholderData}
                    className="rounded-lg border border-gray-300 px-5 py-2 disabled:cursor-not-allowed disabled:opacity-40"
                >
                    Previous
                </button>

                <span className="font-medium text-gray-700">
                    Page {page} of {totalPages}
                </span>

                <button
                    onClick={() => setPage((current) => current + 1)}
                    disabled={page >= totalPages || isPlaceholderData}
                    className="rounded-lg bg-green-700 px-5 py-2 text-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                    Next
                </button>

            </div>

            <p className="mt-4 text-center text-sm text-gray-500">
                Showing {data.products.length} products on this page
            </p>

        </main>
    )
}

export default ProductsPage
