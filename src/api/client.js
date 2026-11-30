
import axios from 'axios'

const api = axios.create({
    baseURL: 'https://dummyjson.com',
    timeout: 8000,
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
    },
})

// Request interceptor
api.interceptors.request.use(
    (config) => {
        return config
    },
    (error) => Promise.reject(error)
)

// Response interceptor
api.interceptors.response.use(
    (response) => response,
    (error) => {
        const message =
            error.response?.data?.message ||
            error.message ||
            'Something went wrong'

        return Promise.reject(new Error(message))
    }
)

export default api
