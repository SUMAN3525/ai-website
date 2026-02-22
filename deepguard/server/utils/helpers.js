import jwt from 'jsonwebtoken'

export const generateToken = (userId, isAdmin = false) => {
  return jwt.sign(
    { userId, isAdmin },
    process.env.JWT_SECRET || 'secret_key',
    { expiresIn: '30d' }
  )
}

export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

export const getFileType = (mimeType) => {
  if (mimeType.startsWith('video/')) return 'video'
  if (mimeType.startsWith('image/')) return 'image'
  return null
}

export const generateFileName = (originalName, timestamp = Date.now()) => {
  const ext = originalName.split('.').pop()
  return `${timestamp}-${Math.random().toString(36).substring(7)}.${ext}`
}
