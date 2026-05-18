import axios from 'axios'

const client = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
})

client.interceptors.response.use(
  (response) => response,
  (error) => {
    const msg =
      error.response?.data?.mensagem ||
      error.response?.data?.message ||
      error.message
    return Promise.reject(new Error(msg))
  }
)

export default client
