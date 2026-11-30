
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

    if (isPending) {
        return (
            <p className="p-8 text-center">
                Loading products...
            </p>
        )
    }

    if (isError) {
        return (
            <p role="alert" className="p-8 text-center text-red-600">
                {error.message}
            </p>
        )
    }

    const totalPages = Math.ceil(data.total / LIMIT)

    const getPageNumbers = () => {
        const pages = []

        for (let i = 1; i <= totalPages; i++) {
            if (
                i === 1 ||
                i === totalPages ||
                (i >= page - 1 && i <= page + 1)
            ) {
                pages.push(i)
            } else if (pages[pages.length - 1] !== '...') {
                pages.push('...')
            }
        }

        return pages
    }

    return (
        <main className="mx-auto max-w-7xl px-6 py-10">

            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">
                    Our Products
                </h1>

                <p className="mt-2 text-gray-500">
                    Discover products from our store.
                </p>
            </div>

            {/* Existing products stay fully visible */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {data.products.map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                    />
                ))}
            </div>

            {/* Loading indicator BELOW the products */}
            {isFetching && isPlaceholderData && (
                <div
                    className="mt-8 flex flex-col items-center justify-center gap-3 rounded-xl bg-green-50 p-6"
                    role="status"
                    aria-live="polite"
                >
                    <div className="h-8 w-8 animate-spin rounded-full border-4 border-green-700 border-t-transparent" />

                    <p className="font-medium text-green-800">
                        Loading more products...
                    </p>

                    <p className="text-sm text-green-700">
                        Please wait while we fetch the next page.
                    </p>
                </div>
            )}

            {/* Numbered pagination */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-2">

                <button
                    onClick={() => setPage((current) => current - 1)}
                    disabled={page === 1 || isPlaceholderData}
                    className="rounded-lg border px-4 py-2 disabled:opacity-40"
                >
                    ← Previous
                </button>

                {getPageNumbers().map((pageNumber, index) => (
                    pageNumber === '...' ? (
                        <span key={`dots-${index}`} className="px-2">
                            ...
                        </span>
                    ) : (
                        <button
                            key={pageNumber}
                            onClick={() => setPage(pageNumber)}
                            disabled={isPlaceholderData}
                            className={`h-10 min-w-10 rounded-lg border px-3 ${
                                page === pageNumber
                                    ? 'border-green-700 bg-green-700 text-white'
                                    : 'border-gray-300 hover:bg-gray-100'
                            }`}
                        >
                            {pageNumber}
                        </button>
                    )
                ))}

                <button
                    onClick={() => setPage((current) => current + 1)}
                    disabled={page >= totalPages || isPlaceholderData}
                    className="rounded-lg bg-green-700 px-4 py-2 text-white disabled:opacity-40"
                >
                    Next →
                </button>

            </div>

            <p className="mt-4 text-center text-sm text-gray-500">
                Showing {skip + 1}–{Math.min(skip + data.products.length, data.total)} of {data.total} products
            </p>

        </main>
    )
}

export default ProductsPage
