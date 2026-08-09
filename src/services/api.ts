import axios from 'axios'

// Instancia base: todas las peticiones van a partir de esta URL,
// así en cada servicio (products.ts, sales.ts...) solo escribís la ruta relativa, ej: api.get('/products')
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    Accept: 'application/json',
  },
})

// REQUEST INTERCEPTOR
// Corre justo antes de que cualquier petición salga hacia el backend.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('nexuspos-token') // mismo patrón que usaste en TaskFlow

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config // siempre hay que retornar el config, o la petición nunca se envía
})

// RESPONSE INTERCEPTOR
// Corre después de que llega cualquier respuesta (éxito o error).
api.interceptors.response.use(
  (response) => response, // si todo salió bien, no tocamos nada, solo la dejamos pasar

  (error) => {
    // Si el backend responde 401, el token ya no es válido (expiró o nunca existió)
    if (error.response?.status === 401) {
      localStorage.removeItem('nexuspos-token')

      // Evitamos un loop infinito: solo redirigimos si NO estamos ya en /login
      if (window.location.pathname !== '/login') {
        window.location.href = '/login'
      }
    }

    // Re-lanzamos el error para que el código que hizo la petición
    // (por ejemplo, un store o un componente) también pueda reaccionar si lo necesita
    return Promise.reject(error)
  }
)

export default api