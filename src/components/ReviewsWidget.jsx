
import { useState } from 'react'

function ReviewsWidget() {
    const [shouldCrash, setShouldCrash] = useState(false)

    if (shouldCrash) {
        throw new Error('boom')
    }

    return (
        <section className="rounded-xl border border-gray-200 bg-white p-6">
            <h2 className="text-xl font-bold">Product Reviews</h2>

            <p className="mt-2 text-gray-600">
                Customer reviews will appear here.
            </p>

            <label className="mt-4 flex items-center gap-2">
                <input
                    type="checkbox"
                    checked={shouldCrash}
                    onChange={(e) => setShouldCrash(e.target.checked)}
                />
                Test Error Boundary (crash this widget)
            </label>
        </section>
    )
}

export default ReviewsWidget
