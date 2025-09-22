export default function MortgageCalculatorDisplay({ result }) {
  const isEmpty = !result

  if (isEmpty) {
    return (
      <div className="flex flex-col md:w-[50%] place-items-center bg-(--background-dark) md:rounded-[var(--border-radius-lg)] p-[var(--padding-2xl)] md:shadow-[var(--shadow-md)] md:max-w-[720px] place-self-center text-center">
        <img src="/src/assets/images/illustration-empty.svg" className="w-40" alt="Empty state"/>
        <h2 className="mt-[var(--padding-md)] text-(--text-neutral) font-(family-name:--font-jakarta) text-lg font-[var(--font-weight-bold)]">Results shown here</h2>
        <p className="mt-[var(--padding-xs)] text-(--text-neutral) font-(family-name:--font-jakarta)">Complete the form and click "calculate repayments" to see what your monthly repayments would be.</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col md:w-[50%] bg-(--background-dark) md:rounded-[var(--border-radius-lg)] p-[var(--padding-2xl)] md:shadow-[var(--shadow-md)] md:max-w-[720px] place-self-center">
      {/* Header */}
      <h3 className="text-(--text-neutral) font-(family-name:--font-jakarta) text-lg font-[var(--font-weight-bold)]">Your results</h3>
      <p className="mt-[var(--padding-xs)] text-(--text-neutral) font-(family-name:--font-jakarta)">Your results are shown below based on the information you provided. To adjust the results, edit the form and click “calculate repayments” again.</p>

      {/* Main display */}
      <div className="mt-[var(--padding-lg)] rounded-[var(--border-radius-lg)] bg-[color-mix(in_srgb,var(--color-slate-900)_92%,transparent)] shadow-[var(--shadow-md)] overflow-hidden">
        <div className="h-[3px] w-full bg-(--color-primary)" />
        <div className="p-[var(--padding-xl)] bg-(--background-darker)">
          <p className="text-(--text-muted) font-(family-name:--font-jakarta)">Your monthly repayments</p>
          <p className="mt-[var(--padding-xs)] text-(--color-primary) font-(family-name:--font-jakarta) text-3xl font-[var(--font-weight-bold)]">{result.monthlyFormatted}</p>

          <div className="mt-[var(--padding-lg)] h-[1px] w-full bg-(--border-color)" />

          <p className="mt-[var(--padding-lg)] text-(--text-muted) font-(family-name:--font-jakarta)">Total you'll repay over the term</p>
          <p className="mt-[var(--padding-xs)] text-(--text-neutral) font-(family-name:--font-jakarta) text-2xl font-[var(--font-weight-bold)]">{result.totalFormatted}</p>
        </div>
      </div>
    </div>
  )
}


