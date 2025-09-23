
import { useState } from 'react'
import InputFIeld from './InputField'
import RadioButton from './RadioButton'
import SubmitButton from './SubmitButton'
import MortgageCalculatorDisplay from './MortgageCalculatorDisplay'
import { calculateMortgage } from '../utils/calculateMortgage'

export default function MortgageCalculator() {
  const [mortgageAmount, setMortgageAmount] = useState('')
  const [mortgageTermYears, setMortgageTermYears] = useState('')
  const [interestRate, setInterestRate] = useState('')
  const [mortgageType, setMortgageType] = useState('repayment')
  const [result, setResult] = useState(null)
  const [validationError, setValidationError] = useState(false)

  const mortgageOptions = [
    { value: 'repayment', label: 'Repayment' },
    { value: 'interest-only', label: 'Interest Only' },
  ]

  const sanitizeNumber = (value) => {
    return value.replace(/[^0-9.]/g, '')
  }

  const handleClearAll = () => {
    setMortgageAmount('')
    setMortgageTermYears('')
    setInterestRate('')
    setMortgageType('repayment')
    setResult(null)
    setValidationError(false)
  }

  const formatCurrency = (num) => {
    if (Number.isNaN(num)) return ''
    return new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }).format(num)
  }

  const handleCalculate = () => {
    const isAnyEmpty =
      mortgageAmount.trim() === '' ||
      mortgageTermYears.trim() === '' ||
      interestRate.trim() === ''

    setValidationError(isAnyEmpty)

    if (isAnyEmpty) {
      setResult(null)
      return
    }

    const calculation = calculateMortgage({
      principalInput: mortgageAmount,
      annualRateInput: interestRate,
      yearsInput: mortgageTermYears,
      mortgageType,
    })

    if (!calculation) {
      setResult(null)
      return
    }

    setResult({
      monthly: calculation.monthlyPayment,
      total: calculation.totalRepayment,
      monthlyFormatted: formatCurrency(calculation.monthlyPayment),
      totalFormatted: formatCurrency(calculation.totalRepayment),
    })
  }

  const inputConfigs = [
    {
      id: 'mortgage-amount',
      label: 'Mortgage Amount',
      value: mortgageAmount,
      onChange: (e) => setMortgageAmount(sanitizeNumber(e.target.value)),
      placeholder: 'e.g. 250000',
      inputMode: 'decimal',
      prefix: '£',
      error: validationError,
    },
    {
      id: 'mortgage-term',
      label: 'Mortgage Term',
      value: mortgageTermYears,
      onChange: (e) => setMortgageTermYears(e.target.value.replace(/[^0-9]/g, '')),
      placeholder: 'e.g. 25',
      inputMode: 'numeric',
      suffix: 'years',
      error: validationError,
    },
    {
      id: 'interest-rate',
      label: 'Interest Rate',
      value: interestRate,
      onChange: (e) => setInterestRate(sanitizeNumber(e.target.value)),
      placeholder: 'e.g. 3.5',
      inputMode: 'decimal',
      suffix: '%',
      error: validationError,
    },
  ]

  return (
    <div className="flex flex-col place-self-center w-full md:flex-row">
      {/* Mortgage Calculator Form */}
      <form className="flex flex-col gap-(--padding-md) p-(--padding-xl) bg-(--background-card) md:w-[50%] md:rounded-(--border-radius-lg) md:shadow-(--shadow-md)">
        <div className="flex flex-col gap-(--padding-xs) items-baseline flex-wrap md:justify-between">
          <h2 className="text-(--text-primary) font-(family-name:--font-jakarta) text-xl font-(--font-weight-bold)">Mortgage Calculator</h2>
          {/* Clear All */}
          <button type="button" onClick={handleClearAll} className="text-(--text-muted) underline">Clear All</button>
        </div>

        {/* Input Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-(--padding-lg)">
          {inputConfigs.map((cfg) => (
            <InputFIeld key={cfg.id} {...cfg} />
          ))}

          {/* Mortgage types */}
          <div className="flex flex-col gap-(--padding-xs)">
            <span className="text-(--text-secondary) font-(family-name:--font-jakarta)">Mortgage Type</span>
            <div className="grid grid-cols-1 gap-(--padding-xs)">
              {mortgageOptions.map((opt) => (
                <RadioButton
                  key={opt.value}
                  name="mortgage-type"
                  checked={mortgageType === opt.value}
                  onChange={() => setMortgageType(opt.value)}
                  label={opt.label}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Submit, Calculate */}
        <div>
          <SubmitButton onClick={handleCalculate}>
            <img src="/src/assets/images/icon-calculator.svg" alt="" />
            Calculate Repayments
          </SubmitButton>
        </div>
      </form>

      <MortgageCalculatorDisplay result={result} />
    </div>
  )
}