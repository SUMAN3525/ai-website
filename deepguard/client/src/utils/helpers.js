export const useState = (initialValue) => {
  const [value, setValue] = React.useState(initialValue)
  return [value, setValue]
}

export const formatBytes = (bytes) => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
}

export const getRiskLevel = (confidence) => {
  if (confidence > 80) return { level: 'HIGH', color: 'text-red-500' }
  if (confidence > 50) return { level: 'MEDIUM', color: 'text-yellow-500' }
  return { level: 'LOW', color: 'text-green-500' }
}

export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}
