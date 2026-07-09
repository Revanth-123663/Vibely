import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' }
})

api.setAuthToken = (token) => {
  if (token) api.defaults.headers.common['Authorization'] = `Bearer ${token}`
  else delete api.defaults.headers.common['Authorization']
}

// Lightweight helper that tries a GET and falls back to provided data
api.getWithFallback = async (path, fallback) => {
  try {
    const res = await api.get(path)
    return res
  } catch (err) {
    // Network error or server unreachable — return fallback shape
    console.warn(`GET ${path} failed, using fallback.`, err?.message || err)
    return { data: fallback }
  }
}

export default api
