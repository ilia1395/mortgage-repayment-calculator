// monthlyPayment, totalRepayment
export function calculateMortgage({ mortGageAmount, interestRateInput, yearsInput, mortgageType }) {
  const principal = parseFloat(mortGageAmount)
  const annualRate = parseFloat(interestRateInput)
  const years = parseInt(yearsInput, 10)

  if (!principal || !annualRate || !years) {
    return null
  }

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


