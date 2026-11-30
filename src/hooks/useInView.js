
import { useEffect, useRef, useState } from 'react'

export function useInView(options = {}) {
    const ref = useRef(null)
    const [inView, setInView] = useState(false)

    useEffect(() => {
        const element = ref.current

        if (!element) return

        const observer = new IntersectionObserver(
            ([entry]) => {
                setInView(entry.isIntersecting)
            },
            options
        )

        observer.observe(element)

        return () => observer.disconnect()
    }, [options.rootMargin, options.threshold])

    return [ref, inView]
}
