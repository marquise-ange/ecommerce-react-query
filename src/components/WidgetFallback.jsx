
function WidgetFallback({ error, resetErrorBoundary }) {
    return (
        <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 p-4"
        >
            <p className="font-semibold text-red-900">
                This section couldn't be displayed.
            </p>

            <p className="mt-1 text-sm text-red-800">
                {error.message}
            </p>

            <button
                onClick={resetErrorBoundary}
                className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-white"
            >
                Try again
            </button>
        </div>
    )
}

export default WidgetFallback
