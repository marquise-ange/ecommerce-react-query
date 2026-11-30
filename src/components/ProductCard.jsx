
function ProductCard({ product }) {
    return (
        <article className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <img
                src={product.thumbnail}
                alt={product.title}
                className="h-52 w-full object-cover"
            />

            <div className="p-4">
                <p className="text-sm capitalize text-gray-500">
                    {product.category}
                </p>

                <h2 className="mt-2 font-semibold text-gray-900">
                    {product.title}
                </h2>

                <div className="mt-3 flex items-center justify-between">
                    <span className="text-lg font-bold text-green-700">
                        ${product.price}
                    </span>

                    <span className="text-sm text-yellow-600">
                        ★ {product.rating}
                    </span>
                </div>
            </div>
        </article>
    )
}

export default ProductCard
