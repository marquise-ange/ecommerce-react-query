
import { useEffect, useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'

import { fetchCategories } from '../api/products'

import {
    productKeys,
    useProducts,
    fetchProductsForQuery,
} from '../hooks/UseProducts'

import useDelayedFlag from '../hooks/useDelayedFlag'

import ProductCard from '../components/ProductCard'
import AddProductForm from '../components/AddProductForm'
import ProductGridSkeleton from '../components/ProductGridSkeleton'
import ErrorState from '../components/ErrorState'
import EmptyState from '../components/EmptyState'
import ReviewsSection from '../components/ReviewsSection'

const LIMIT = 24

function ProductsPage() {
    const [page, setPage] = useState(1)
    const [search, setSearch] = useState('')
    const [category, setCategory] = useState('')

    const queryClient = useQueryClient()
    const skip = (page - 1) * LIMIT

    // Categories load independently from products.
    const {
        data: categories = [],
        isError: categoriesError,
        error: categoryError,
        refetch: retryCategories,
    } = useQuery({
        queryKey: ['categories'],
        queryFn: fetchCategories,
        staleTime: 5 * 60 * 1000,
    })

    // Products query.
    const {
        data,
        isPending,
        isError,
        error,
        refetch,
        isFetching,
        isPlaceholderData,
    } = useProducts(LIMIT, skip, category, search)

    // Prevent a quick refresh from flashing a loader.
    const showRefreshing = useDelayedFlag(
        isFetching && !isPending,
        300
    )

    // Prefetch the next page.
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
                queryFn: () =>
                    fetchProductsForQuery({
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

    function clearFilters() {
        setSearch('')
        setCategory('')
        setPage(1)
    }

    // First load: show skeletons.
    if (isPending) {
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

                <ProductGridSkeleton count={8} />
            </main>
        )
    }

    // Initial request failed and there is no cached data.
    if (isError && !data) {
        return (
            <main className="mx-auto max-w-7xl px-6 py-10">
                <ErrorState
                    error={error}
                    onRetry={refetch}
                    title="We couldn't load the products"
                />
            </main>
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

    const noResults = data.products.length === 0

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

            <AddProductForm />

            {/* Search and category filters */}
            <div className="mb-8 flex flex-col gap-4 sm:flex-row">
                <input
                    type="search"
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value)
                        setPage(1)
                    }}
                    placeholder="Search products..."
                    aria-label="Search products"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-700"
                />

                <select
                    value={category}
                    onChange={(e) => {
                        setCategory(e.target.value)
                        setPage(1)
                    }}
                    aria-label="Filter products by category"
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

            {/* Category request can fail independently. */}
            {categoriesError && (
                <div
                    role="alert"
                    className="mb-6 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900"
                >
                    Categories couldn't load.

                    <button
                        onClick={() => retryCategories()}
                        className="ml-2 font-semibold underline"
                    >
                        Try again
                    </button>
                </div>
            )}

            {/* Refreshing warning: old data remains visible. */}
            {isError && data && (
                <div
                    role="alert"
                    className="mb-6 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900"
                >
                    We couldn't refresh the products. Showing the
                    previously loaded results.

                    <button
                        onClick={() => refetch()}
                        className="ml-2 font-semibold underline"
                    >
                        Try again
                    </button>
                </div>
            )}

            {/* Delayed refreshing indicator. */}
            {showRefreshing && (
                <p
                    role="status"
                    aria-live="polite"
                    className="mb-4 text-sm text-green-700"
                >
                    Refreshing products...
                </p>
            )}

            {/* Product results. */}
            {noResults ? (
                <EmptyState
                    icon="🔍"
                    title={
                        search || category
                            ? 'No products found'
                            : 'No products available'
                    }
                    description={
                        search || category
                            ? `No products match your search "${search}" or selected category. Try changing your filters.`
                            : 'There are currently no products to display.'
                    }
                    action={
                        (search || category) && (
                            <button
                                onClick={clearFilters}
                                className="rounded-lg bg-green-700 px-5 py-2 text-white hover:bg-green-800"
                            >
                                Clear filters
                            </button>
                        )
                    }
                />
            ) : (
                <div
                    aria-busy={isFetching}
                    className={`grid grid-cols-1 gap-6 transition-opacity sm:grid-cols-2 lg:grid-cols-4 ${isPlaceholderData
                        ? 'opacity-60'
                        : 'opacity-100'
                        }`}
                >
                    {data.products.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                        />
                    ))}
                </div>
            )}

            {/* Accessible announcement. */}
            <p
                className="sr-only"
                aria-live="polite"
                aria-atomic="true"
            >
                {isFetching
                    ? 'Updating products'
                    : `${data.products.length} products displayed`}
            </p>

            {/* Pagination */}
            {totalPages > 1 && (
                <>
                    <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
                        <button
                            onClick={() => setPage((p) => p - 1)}
                            disabled={page === 1 || isPlaceholderData}
                            className="rounded-lg border px-4 py-2 disabled:opacity-40"
                        >
                            ← Previous
                        </button>

                        {getPageNumbers().map((number, index) =>
                            number === '...' ? (
                                <span
                                    key={`dots-${index}`}
                                    className="px-2"
                                >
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
                        )}

                        <button
                            onClick={() => setPage((p) => p + 1)}
                            disabled={
                                page >= totalPages ||
                                isPlaceholderData
                            }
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

            {/* Independent Reviews widget with its own boundary. */}
            <div className="mt-12">
                <ReviewsSection />
            </div>
        </main>
    )
}

export default ProductsPage
