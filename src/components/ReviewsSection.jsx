
import { lazy, Suspense } from 'react'
import { ErrorBoundary } from 'react-error-boundary'
import WidgetFallback from './WidgetFallback'

const ReviewsWidget = lazy(() => import('./ReviewsWidget'))

function ReviewsSection() {
    return (
        <ErrorBoundary FallbackComponent={WidgetFallback}>
            <Suspense
                fallback={
                    <p className="animate-pulse rounded-lg bg-gray-100 p-6">
                        Loading reviews...
                    </p>
                }
            >
                <ReviewsWidget />
            </Suspense>
        </ErrorBoundary>
    )
}

export default ReviewsSection
