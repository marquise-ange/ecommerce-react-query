
import { useEffect, useState } from 'react'

function useDelayedFlag(flag, delay = 300) {
    const [show, setShow] = useState(false)

    useEffect(() => {
        if (!flag) {
            setShow(false)
            return
        }

        const timer = setTimeout(() => {
            setShow(true)
        }, delay)

        return () => clearTimeout(timer)
    }, [flag, delay])

    return show
}

export default useDelayedFlag
