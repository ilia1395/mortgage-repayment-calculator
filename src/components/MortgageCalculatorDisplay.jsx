/**
 * Display panel for monthly and total repayment results with an empty state.
 *
 * @param {Object} props
 * @param {string} [props.monthlyValue] - Formatted monthly repayment (e.g., "£1,234").
 * @param {string} [props.totalValue] - Formatted total repayment over the term.
 * @returns {JSX.Element}
 */
import illustrationEmpty from "@/assets/images/illustration-empty.svg?url"
export default function MortgageCalculatorDisplay({ monthlyValue, totalValue }) {
  const isEmpty = !monthlyValue || !totalValue 

  if (isEmpty) {
    return (
      <div className="flex flex-col md:w-[50%] place-items-center md:justify-center bg-(--background-dark) md:rounded-(--border-radius-lg) md:rounded-tl-none md:rounded-bl-(--border-radius-2xl) p-(--padding-2xl) md:shadow-(--shadow-lg) text-center">
        <img src={illustrationEmpty} className="w-40" alt="Empty state"/>
        <h2 className="mt-(--padding-md) text-(--text-neutral) font-(family-name:--font-jakarta) text-lg font-(--font-weight-bold)">Results shown here</h2>
        <p className="mt-(--padding-xs) text-(--text-neutral) font-(family-name:--font-jakarta)">Complete the form and click "calculate repayments" to see what your monthly repayments would be.</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col md:w-[50%] bg-(--background-dark) md:rounded-(--border-radius-lg) md:rounded-tl-none md:rounded-bl-(--border-radius-2xl) p-(--padding-xl) md:shadow-(--shadow-lg)">
      {/* Header */}
      <h3 className="text-(--text-neutral) font-(family-name:--font-jakarta) text-xl font-(--font-weight-bold)">Your results</h3>
      <p className="mt-(--padding-xs) text-(--text-muted) font-(family-name:--font-jakarta)">Your results are shown below based on the information you provided. To adjust the results, edit the form and click “calculate repayments” again.</p>

      {/* Main display */}
      <div className="mt-(--padding-lg) rounded-(--border-radius-lg) shadow-(--shadow-md) overflow-hidden">
        <div className="h-[3px] w-full bg-(--color-primary)" />
        <div className="p-(--padding-xl) bg-(--background-darker)">
          <p className="text-(--text-muted) font-(family-name:--font-jakarta)">Your monthly repayments</p>
          <p className="mt-(--padding-xs) text-(--color-primary) font-(family-name:--font-jakarta) text-3xl font-(--font-weight-bold)">{monthlyValue}</p>

          <div className="mt-(--padding-lg) h-[1px] w-full bg-(--border-color)" />

          <p className="mt-(--padding-lg) text-(--text-muted) font-(family-name:--font-jakarta)">Total you'll repay over the term</p>
          <p className="mt-(--padding-xs) text-(--text-neutral) font-(family-name:--font-jakarta) text-2xl font-(--font-weight-bold)">{totalValue}</p>
        </div>
      </div>
    </div>
  )
}


