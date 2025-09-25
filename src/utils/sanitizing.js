/**
 * Sanitize a string to a decimal-friendly numeric input.
 *
 * - Removes all characters except digits and a single decimal point.
 * - Preserves empty string if input cleans to empty.
 * - If multiple decimal points exist, retains only the first and removes the rest.
 *
 * @param {string} value - Raw input string.
 * @returns {string} Sanitized decimal string.
 */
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

/**
 * Sanitize a string to contain digits only.
 *
 * - Removes all non-digit characters.
 *
 * @param {string} value - Raw input string.
 * @returns {string} Digits-only string.
 */
export const sanitizeInteger = (value) => {
  return value.replace(/\D/g, '')
}