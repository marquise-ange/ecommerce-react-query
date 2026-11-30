
import { useEffect } from 'react'
import { useInfiniteProducts } from '../hooks/useInfiniteProducts'
import { useInView } from '../hooks/useInView'

import ProductCard from '../components/ProductCard'
import ProductGridSkeleton from '../components/ProductGridSkeleton'
import ErrorState from '../components/ErrorState'

function InfiniteScrollPage() {
    const {
        data,
        isPending,
        isError,
        error,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        refetch,
    } = useInfiniteProducts()

    const [sentinelRef, inView] = useInView({
        rootMargin: '400px',
    })

    useEffect(() => {
        if (
            inView &&
            hasNextPage &&
            !isFetchingNextPage
        ) {
            fetchNextPage()
        }
    }, [
        inView,
        hasNextPage,
        isFetchingNextPage,
        fetchNextPage,
    ])

    if (isPending) {
        return <ProductGridSkeleton count={12} />
    }

    if (isError) {
        return <ErrorState error={error} onRetry={refetch} />
    }

    const products = data.pages.flatMap(
        (page) => page.products
    )

    const total = data.pages[0].total

    return (
        <section aria-label="Infinite scrolling products">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-2xl font-bold text-gray-900">
                    Discover More Products
                </h2>

                <p className="text-sm text-gray-500">
                    Loaded {products.length} of {total} products
                </p>
            </div>

            <div
                className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
                aria-busy={isFetchingNextPage}
            >
                {products.map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                    />
                ))}
            </div>

            {/* Automatic loading trigger */}
            <div
                ref={sentinelRef}
                aria-hidden="true"
                className="h-8"
            />

            {/* Screen reader announcement */}
            <p
                role="status"
                aria-live="polite"
                aria-atomic="true"
                className="sr-only"
            >
                {isFetchingNextPage
                    ? 'Loading more products'
                    : `${products.length} of ${total} products loaded`}
            </p>

            <div className="mt-8 text-center">
                {hasNextPage ? (
                    <button
                        onClick={() => fetchNextPage()}
                        disabled={isFetchingNextPage}
                        className="rounded-lg border border-green-700 px-8 py-3 font-medium text-green-800 transition hover:bg-green-50 disabled:opacity-50"
                    >
                        {isFetchingNextPage
                            ? 'Loading...'
                            : 'Load More Products'}
                    </button>
                ) : (
                    <p
                        role="status"
                        className="text-sm text-gray-500"
                    >
                        That's everything! You've seen all {products.length} products.
                    </p>
                )}
            </div>
        </section>
    )
}

export default InfiniteScrollPage
