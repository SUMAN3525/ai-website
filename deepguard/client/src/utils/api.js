import axios from 'axios'
import { useAuthStore } from '../store/authStore'

const API = axios.create({
  baseURL: '/api',
})

API.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout()
    }
    return Promise.reject(error)
  }
)

export const authAPI = {
  register: (data) => API.post('/auth/register', data),
  login: (data) => API.post('/auth/login', data),
  getProfile: () => API.get('/auth/profile'),
}

export const uploadAPI = {
  uploadImage: (formData, onProgress) => 
    API.post('/upload/image', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      onUploadProgress: (progressEvent) => {
        const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total)
        onProgress?.(percentCompleted)
      },
    }),
  uploadVideo: (formData, onProgress) =>
    API.post('/upload/video', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      onUploadProgress: (progressEvent) => {
        const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total)
        onProgress?.(percentCompleted)
      },
    }),
}

export const detectionAPI = {
  getDetection: (id) => API.get(`/detection/${id}`),
  getUserDetections: () => API.get('/detection/user/all'),
  getAllDetections: () => API.get('/detection/all'),
}

export default API
