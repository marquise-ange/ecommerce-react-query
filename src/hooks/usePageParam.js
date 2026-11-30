
import { useCallback, useEffect, useState } from 'react'

function readPageFromUrl() {
    const params = new URLSearchParams(window.location.search)
    const value = Number(params.get('page'))

    return Number.isInteger(value) && value > 0 ? value : 1
}

export default function usePageParam() {
    const [page, setPageState] = useState(readPageFromUrl)

    const setPage = useCallback((nextPage) => {
        setPageState((currentPage) => {
            const value =
                typeof nextPage === 'function'
                    ? nextPage(currentPage)
                    : nextPage

            const safePage = Math.max(
                1,
                Math.floor(Number(value) || 1)
            )

            const url = new URL(window.location.href)
            url.searchParams.set('page', String(safePage))

            if (safePage !== currentPage) {
                window.history.pushState(null, '', url)
            }

            return safePage
        })
    }, [])

    useEffect(() => {
        function handlePopState() {
            setPageState(readPageFromUrl())
        }

        window.addEventListener('popstate', handlePopState)

        return () => {
            window.removeEventListener('popstate', handlePopState)
        }
    }, [])

    return [page, setPage]
}
