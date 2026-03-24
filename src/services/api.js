import axios from 'axios'

const USER_STORAGE_KEY = 'devburguer:userData'

export const getStoredUser = () => {
    try {
        const raw = localStorage.getItem(USER_STORAGE_KEY)
        if (!raw) return null
        return JSON.parse(raw)
    } catch {
        return null
    }
}

export const setStoredUser = (payload) => {
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(payload))
}

export const clearStoredUser = () => {
    localStorage.removeItem(USER_STORAGE_KEY)
}

const baseURL =
    import.meta.env.VITE_API_URL ||
    (import.meta.env.DEV ? '/api' : 'http://localhost:3001')

export const api = axios.create({
    baseURL,
})

api.interceptors.request.use((config) => {
    const user = getStoredUser()
    const token = user?.token
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})
