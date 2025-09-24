export const sanitizeDecimal = (value) => {
  const cleaned = value.replace(/[^0-9.]/g, '')
  if (cleaned === '') return ''
  const firstDot = cleaned.indexOf('.')
  if (firstDot === -1) return cleaned
  // Keep only the first decimal point; strip subsequent ones
  const head = cleaned.slice(0, firstDot)
  const tail = cleaned.slice(firstDot + 1).replace(/\./g, '')
  return `${head}.${tail}`
}

export const sanitizeInteger = (value) => {
  return value.replace(/\D/g, '')
}