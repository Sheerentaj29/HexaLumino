import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      // Don't redirect on auth endpoints themselves — let the page handle the error
      const url = err.config?.url || ''
      const isAuthEndpoint = url.includes('/auth/')
      if (!isAuthEndpoint) {
        localStorage.removeItem('token')
        window.location.href = '/lets-you-in'
      }
    }
    return Promise.reject(err)
  }
)

export default api
