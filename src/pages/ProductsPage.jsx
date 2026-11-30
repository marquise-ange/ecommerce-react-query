import { useProducts } from '../hooks/UseProducts'
import ProductCard from '../components/ProductCard'

function ProductsPage() {
    const { data, isPending, isError, error, isFetching } = useProducts()

    if (isPending) {
        return <p className="p-8 text-center">Loading products...</p>
    }

    if (isError) {
        return (
            <p role="alert" className="p-8 text-center text-red-600">
                {error.message}
            </p>
        )
    }

    return (
        <main className="mx-auto max-w-7xl px-6 py-10">
            <div className="mb-8 flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">
                        Our Products
                    </h1>
                    <p className="mt-2 text-gray-500">
                        Discover products from our store.
                    </p>
                </div>

                {isFetching && (
                    <span className="text-sm text-gray-500">Updating...</span>
                )}
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {data.products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </main>
    )
}

export default ProductsPage
