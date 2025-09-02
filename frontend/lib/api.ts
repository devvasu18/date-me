import axios from 'axios'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'

console.log('API Base URL:', API_BASE_URL)

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add request interceptor for debugging
api.interceptors.request.use(
  (config) => {
    console.log('API Request:', config.method?.toUpperCase(), config.url, config.data)
    return config
  },
  (error) => {
    console.error('API Request Error:', error)
    return Promise.reject(error)
  }
)

// Add response interceptor for debugging
api.interceptors.response.use(
  (response) => {
    console.log('API Response:', response.status, response.data)
    return response
  },
  (error) => {
    console.error('API Response Error:', error.response?.status, error.response?.data)
    return Promise.reject(error)
  }
)

// Auth API
export const authApi = {
  login: (loginData: { email: string; password: string }) => 
    api.post('/auth/login', loginData),
  register: (userData: any) => api.post('/auth/register', userData),
  registerSimple: (userData: any) => api.post('/auth/register-simple', userData),
  convertGuest: (guestId: string, userData: any) => 
    api.post('/auth/convert-guest', { guestId, userData }),
}

// Users API
export const usersApi = {
  create: (userData: any) => api.post('/users', userData),
  getAll: () => api.get('/users'),
  getById: (id: string) => api.get(`/users/${id}`),
}

// Chats API
export const chatsApi = {
  create: (participant1: string, participant2: string) => 
    api.post('/chats/create', { participant1, participant2 }),
  getUserChats: (userId: string) => api.get(`/chats/user/${userId}`),
  getMessages: (chatId: string) => api.get(`/chats/${chatId}/messages`),
  sendMessage: (messageData: any) => api.post('/chats/message', messageData),
  markAsRead: (chatId: string, userId: string) => 
    api.post(`/chats/${chatId}/read`, { userId }),
}

// Guest API
export const guestApi = {
  create: () => api.post('/guest/create'),
  getById: (guestId: string) => api.get(`/guest/${guestId}`),
  addChat: (guestId: string, chatId: string) => 
    api.post(`/guest/${guestId}/chat`, { chatId }),
  convert: (guestId: string, userId: string) => 
    api.post(`/guest/${guestId}/convert`, { userId }),
  getChats: (guestId: string) => api.get(`/guest/${guestId}/chats`),
}

// Reviews API
export const reviewsApi = {
  getReviews: () => api.get('/reviews'),
  addReview: (reviewData: any) => api.post('/reviews', reviewData),
}

export default api
