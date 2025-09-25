// monthlyPayment, totalRepayment
/**
 * Calculate mortgage payments for repayment or interest-only loans.
 *
 * @param {Object} [params] - Calculation options.
 * @param {number|string} params.mortgageAmount - Principal loan amount.
 * @param {number|string} params.interestRateInput - Annual interest rate as a percentage (e.g. 5 for 5%).
 * @param {number|string} params.yearsInput - Loan term in years.
 * @param {"repayment"|"interest-only"} params.mortgageType - Calculation type to use.
 * @returns {{monthlyPayment: number, totalRepayment: number}|null} Payment details, or null if inputs are incomplete.
 * @example
 * // Basic usage
 * // calculateMortgage({ mortgageAmount: 200000, interestRateInput: 5, yearsInput: 25, mortgageType: 'repayment' })
 * Contract:
 * - All values > 0
 * - Don't support null arguments
 */ 
export function calculateMortgage({ mortgageAmount, interestRateInput, yearsInput, mortgageType } = {}) {
  if (!mortgageAmount || !interestRateInput || !yearsInput || !mortgageType) {
    return null
  }
  
  const principal = parseFloat(mortgageAmount)
  const annualRate = parseFloat(interestRateInput)
  const years = parseInt(yearsInput, 10)

  const monthlyRate = annualRate / 100 / 12
  const numberOfPayments = years * 12

  let monthlyPayment = 0
  if (mortgageType === 'interest-only') {
    monthlyPayment = principal * monthlyRate
  } else {
    const factor = Math.pow(1 + monthlyRate, numberOfPayments)
    monthlyPayment = (principal * monthlyRate * factor) / (factor - 1)
  }

  const totalRepayment = mortgageType === 'interest-only'
    ? monthlyPayment * numberOfPayments + principal
    : monthlyPayment * numberOfPayments

  return { monthlyPayment, totalRepayment }
}


