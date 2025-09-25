
import { useState } from 'react'

import InputField from './InputField'
import RadioButton from './RadioButton'
import SubmitButton from './SubmitButton'
import MortgageCalculatorDisplay from './MortgageCalculatorDisplay'

import calculatorIcon from "@/assets/images/icon-calculator.svg?url"

import { calculateMortgage } from '../utils/calculateMortgage'
import { formatFinancial } from '../utils/formatting'
import { sanitizeDecimal, sanitizeInteger } from '../utils/sanitizing'
import { validateInputs } from '../utils/validation'

/**
 * Main mortgage calculator component.
 *
 * Renders the input form for mortgage amount, term, and interest rate,
 * allows selecting a mortgage type, validates inputs, performs the
 * repayment calculation, and displays formatted monthly and total values.
 *
 * Internal state is managed with React hooks; no props are required.
 *
 * @returns {JSX.Element}
 */
export default function MortgageCalculator() {
  const [mortgageAmount, setMortgageAmount] = useState('')
  const [isAmountFocused, setIsAmountFocused] = useState(false)
  const [mortgageTermYears, setMortgageTermYears] = useState('')
  const [interestRate, setInterestRate] = useState('')
  const [mortgageType, setMortgageType] = useState('repayment')
  const [result, setResult] = useState({})
  const [fieldErrors, setFieldErrors] = useState({})
  
  // Inputs Schema
  const schema = {
    mortgageAmount: {
      id: 'mortgage-amount',
      label: 'Mortgage Amount',
      type: 'integer',
      required: true,
      min: 100000,
      max: 5000000,
      prefix: '£',
      currency: 'gbp',
      messages: {
        required: 'Enter a mortgage amount',
        type: 'Amount must be a whole number',
        min: 'Amount is too low',
        max: 'Amount is too high',
      },
    },
    mortgageTermYears: {
      id: 'mortgage-term',
      label: 'Mortgage Term',
      type: 'integer',
      required: true,
      min: 1,
      max: 30,
      suffix: 'years',
      messages: {
        required: 'Enter mortgage term',
        type: 'Term must be a whole number',
        min: 'Term is too low',
        max: 'Term is too high',
      },
    },
    interestRate: {
      id: 'interest-rate',
      label: 'Interest Rate',
      type: 'decimal',
      required: true,
      min: 1,
      max: 20,
      suffix: '%',
      messages: {
        required: 'Enter interest rate',
        type: 'Rate must be a valid number',
        min: 'Rate is too low',
        max: 'Rate is too high',
      },
    },
  }

  const currency = (schema.mortgageAmount.currency || 'GBP').toUpperCase()

  const mortgageOptions = [
    { value: 'repayment', label: 'Repayment' },
    { value: 'interest-only', label: 'Interest Only' },
  ]

  // Show raw while focused; format with thousands when blurred
  const amountDisplayValue = isAmountFocused || mortgageAmount === ''
    ? mortgageAmount
    : formatFinancial(mortgageAmount, currency, 'number')

  const inputConfigs = [
    {
      id: schema.mortgageAmount.id,
      label: schema.mortgageAmount.label,
      value: amountDisplayValue,
      onChange: (e) => setMortgageAmount(sanitizeInteger(e.target.value)),
      onFocus: () => setIsAmountFocused(true),
      onBlur: () => setIsAmountFocused(false),
      placeholder: `${formatFinancial(schema.mortgageAmount.min, currency,'number')} - ${formatFinancial(schema.mortgageAmount.max, currency,'number')}`,
      inputMode: 'numeric',
      prefix: schema.mortgageAmount.prefix,
      error: fieldErrors.mortgageAmount,
    },
    {
      id: schema.mortgageTermYears.id,
      label: schema.mortgageTermYears.label,
      value: mortgageTermYears,
      onChange: (e) => setMortgageTermYears(sanitizeInteger(e.target.value)),
      placeholder: `${schema.mortgageTermYears.min}-${schema.mortgageTermYears.max}`,
      inputMode: 'numeric',
      suffix: schema.mortgageTermYears.suffix,
      error: fieldErrors.mortgageTermYears,
    },
    {
      id: schema.interestRate.id,
      label: schema.interestRate.label,
      value: interestRate,
      onChange: (e) => setInterestRate(sanitizeDecimal(e.target.value)),
      placeholder: `${schema.interestRate.min}-${schema.interestRate.max}`,
      inputMode: 'decimal',
      suffix: schema.interestRate.suffix,
      error: fieldErrors.interestRate,
    },
  ]

  const handleClearAll = () => {
    setMortgageAmount('')
    setMortgageTermYears('')
    setInterestRate('')
    setMortgageType('repayment')
    setResult({})
    setFieldErrors({})
  }

  const handleCalculate = () => {
    const { isValid, errors, parsed } = validateInputs({
      values: {
        mortgageAmount,
        mortgageTermYears,
        interestRate,
      },
      schema,
    })

    setFieldErrors(errors)

    if (!isValid) {
      setResult({})
      return
    }

    const calculation = calculateMortgage({
      mortgageAmount: parsed.mortgageAmount,
      interestRateInput: parsed.interestRate,
      yearsInput: parsed.mortgageTermYears,
      mortgageType,
    })

    if (!calculation) {
      setResult({})
      return
    }

    setResult({
      monthly: formatFinancial(calculation.monthlyPayment, currency),
      total: formatFinancial(calculation.totalRepayment, currency),
    })
  }

  return (
    <div className="md:min-h-screen md:flex md:items-center md:justify-center">
      <div className="flex flex-col w-full md:flex-row md:max-w-[900px] md:items-stretch md:justify-center md:shadow-(--shadow-lg) md:rounded-(--border-radius-lg)">
      {/* Mortgage Calculator Form */}
      <form className="flex flex-col gap-(--padding-md) p-(--padding-xl) bg-(--background-card) md:w-[50%] md:rounded-(--border-radius-lg) md:rounded-tr-none md:rounded-br-none">
        <div className="flex flex-col gap-(--padding-xs) items-baseline flex-wrap md:flex-row md:flex-nowrap md:justify-between">
          <h2 className="text-(--text-primary) font-(family-name:--font-jakarta) text-xl font-(--font-weight-bold)">Mortgage Calculator</h2>
          {/* Clear All */}
          <button type="button" onClick={handleClearAll} className="text-(--text-muted) underline">Clear All</button>
        </div>

        {/* Form grid: inputs + mortgage types */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-(--padding-lg)">
          {inputConfigs.map((cfg, idx) => (
            <div key={cfg.id} className={idx === 0 ? 'md:col-span-2' : ''}>
              <InputField {...cfg} />
            </div>
          ))}

          {/* Mortgage types */}
          <div className="flex flex-col gap-(--padding-xs) md:col-span-2">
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
            <img src={calculatorIcon} alt="calculator-icon" />
            Calculate Repayments
          </SubmitButton>
        </div>
      </form>

      <MortgageCalculatorDisplay monthlyValue={result.monthly} totalValue={result.total} />
      </div>
    </div>
  )
}