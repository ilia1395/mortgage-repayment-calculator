/**
 * Format a numeric value as a currency or a grouped number using en-GB locale.
 *
 * - Returns an empty string if the input cannot be converted to a valid number.
 * - When style is 'number', uses grouping and 0 fraction digits.
 *
 * @param {number|string} num - Numeric value (or numeric string) to format.
 * @param {string} [currency='GBP'] - ISO 4217 currency code used when style is 'currency'.
 * @param {'currency'|'number'} [style='currency'] - Output style: currency or number.
 * @returns {string} Formatted string for display.
 */
export const formatFinancial = (num, currency = 'GBP', style = 'currency') => {
  const value = Number(num)
  if (Number.isNaN(value)) return ''

  if (style === 'number') {
    return new Intl.NumberFormat('en-GB', {
      useGrouping: true,
      maximumFractionDigits: 0,
    }).format(value)
  }

  return new Intl.NumberFormat('en-GB', { style: 'currency', currency: currency }).format(value)
}