
function ProductCardSkeleton() {
    return (
        <article
            className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm motion-safe:animate-pulse"
            aria-hidden="true"
        >
            <div className="h-52 w-full bg-gray-200" />

            <div className="space-y-3 p-4">
                <div className="h-3 w-1/3 rounded bg-gray-200" />
                <div className="h-5 w-3/4 rounded bg-gray-200" />

                <div className="mt-3 flex justify-between">
                    <div className="h-5 w-1/4 rounded bg-gray-200" />
                    <div className="h-4 w-1/5 rounded bg-gray-200" />
                </div>

                <div className="h-10 w-full rounded-lg bg-gray-200" />
            </div>
        </article>
    )
}

export default ProductCardSkeleton
