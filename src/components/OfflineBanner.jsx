
import useOnlineStatus from '../hooks/useOnlineStatus'

function OfflineBanner() {
    const isOnline = useOnlineStatus()

    if (isOnline) return null

    return (
        <div
            role="status"
            className="bg-amber-100 px-4 py-3 text-center text-sm text-amber-900"
        >
            You are offline. Some information may be out of date.
            Please check your internet connection.
        </div>
    )
}

export default OfflineBanner
