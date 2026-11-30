
import { useEffect, useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import {
    fetchCategories,
} from '../api/products'
import {
    productKeys,
    useProducts,
    fetchProductsForQuery,
} from '../hooks/UseProducts'
import ProductCard from '../components/ProductCard'

const LIMIT = 24

function ProductsPage() {
    const [page, setPage] = useState(1)
    const [search, setSearch] = useState('')
    const [category, setCategory] = useState('')

    const queryClient = useQueryClient()
    const skip = (page - 1) * LIMIT

    const {
        data: categories = [],
    } = useQuery({
        queryKey: ['categories'],
        queryFn: fetchCategories,
        staleTime: 5 * 60 * 1000,
    })

    const {
        data,
        isPending,
        isError,
        error,
        isFetching,
        isPlaceholderData,
    } = useProducts(LIMIT, skip, category, search)

    useEffect(() => {
        if (!data || isPlaceholderData) return

        const nextSkip = page * LIMIT

        if (nextSkip < data.total) {
            queryClient.prefetchQuery({
                queryKey: productKeys.list(
                    LIMIT,
                    nextSkip,
                    category,
                    search
                ),
                queryFn: () => fetchProductsForQuery({
                    limit: LIMIT,
                    skip: nextSkip,
                    category,
                    search,
                }),
            })
        }
    }, [
        data,
        page,
        category,
        search,
        queryClient,
        isPlaceholderData,
    ])

    if (isPending) {
        return <p className="p-8 text-center">Loading products...</p>
    }

    if (isError) {
        return (
            <p className="p-8 text-center text-red-600">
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

            <div className="mb-8 flex flex-col gap-4 sm:flex-row">
                <input
                    type="search"
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value)
                        setPage(1)
                    }}
                    placeholder="Search products..."
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-700"
                />

                <select
                    value={category}
                    onChange={(e) => {
                        setCategory(e.target.value)
                        setPage(1)
                    }}
                    className="rounded-lg border border-gray-300 px-4 py-3"
                >
                    <option value="">All Categories</option>

                    {categories.map((item) => (
                        <option key={item} value={item}>
                            {item}
                        </option>
                    ))}
                </select>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {data.products.map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                    />
                ))}
            </div>

            {data.products.length === 0 && (
                <p className="py-12 text-center text-gray-500">
                    No products found.
                </p>
            )}

            {isFetching && isPlaceholderData && (
                <p className="mt-6 text-center text-green-700">
                    Loading products...
                </p>
            )}

            {totalPages > 1 && (
                <>
                    <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
                        <button
                            onClick={() => setPage(p => p - 1)}
                            disabled={page === 1 || isPlaceholderData}
                            className="rounded-lg border px-4 py-2 disabled:opacity-40"
                        >
                            ← Previous
                        </button>

                        {getPageNumbers().map((number, index) => (
                            number === '...' ? (
                                <span key={`dots-${index}`} className="px-2">
                                    ...
                                </span>
                            ) : (
                                <button
                                    key={number}
                                    onClick={() => setPage(number)}
                                    disabled={isPlaceholderData}
                                    className={`h-10 min-w-10 rounded-lg border px-3 ${page === number
                                            ? 'border-green-700 bg-green-700 text-white'
                                            : 'border-gray-300 hover:bg-gray-100'
                                        }`}
                                >
                                    {number}
                                </button>
                            )
                        ))}

                        <button
                            onClick={() => setPage(p => p + 1)}
                            disabled={page >= totalPages || isPlaceholderData}
                            className="rounded-lg bg-green-700 px-4 py-2 text-white disabled:opacity-40"
                        >
                            Next →
                        </button>
                    </div>

                    <p className="mt-4 text-center text-sm text-gray-500">
                        Page {page} of {totalPages}
                    </p>
                </>
            )}
        </main>
    )
}

export default ProductsPage
