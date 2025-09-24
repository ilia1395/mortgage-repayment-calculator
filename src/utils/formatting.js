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