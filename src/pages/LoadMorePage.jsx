
import { useInfiniteProducts } from '../hooks/useInfiniteProducts'
import ProductCard from '../components/ProductCard'
import ProductGridSkeleton from '../components/ProductGridSkeleton'
import ErrorState from '../components/ErrorState'

function LoadMorePage() {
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
        <section aria-label="Products with load more">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-2xl font-bold text-gray-900">
                    Explore Products
                </h2>

                <p className="text-sm text-gray-500">
                    Loaded {products.length} of {total} products
                </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {products.map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                    />
                ))}
            </div>

            <div className="mt-10 text-center">
                {hasNextPage ? (
                    <button
                        onClick={() => fetchNextPage()}
                        disabled={isFetchingNextPage}
                        className="rounded-lg bg-green-700 px-8 py-3 font-medium text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {isFetchingNextPage
                            ? 'Loading more products...'
                            : 'Load More Products'}
                    </button>
                ) : (
                    <p
                        role="status"
                        className="text-sm text-gray-500"
                    >
                        You've seen all {products.length} products!
                    </p>
                )}
            </div>
        </section>
    )
}

export default LoadMorePage
