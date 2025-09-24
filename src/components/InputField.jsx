export default function InputField({
  id,
  label,
  value,
  onChange,
  onFocus,
  onBlur,
  placeholder,
  inputMode = 'number',
  prefix,
  suffix,
  error,
}) {
  const handleChange = (e) => {
    onChange(e)
  }

  const displayValue = value === '' ? '' : String(value)
  const hasError = Boolean(error)
  const errorMessage = typeof error === 'string' ? error : 'That field is required'

  return (
    <div className="flex flex-col gap-(--padding-xs)">
      {label ? (
        <label htmlFor={id} className={`text-(--text-secondary) font-(family-name:--font-jakarta)`}>
          {label}
        </label>
      ) : null}
      <div className={`flex items-stretch w-full rounded-(--border-radius) border overflow-hidden ${hasError ? 'border-(--color-error)' : 'border-(--border-color)'}`}>
        {prefix ? (
          <span className={`inline-flex items-center px-(--padding-md) flex-shrink-0 ${hasError ? 'bg-(--color-error)' : 'bg-(--color-slate-100)'} ${hasError ? 'text-(--text-neutral)' : 'text-(--text-primary)'} text-lg font-(--font-weight-medium)`}>
            {prefix}
          </span>
        ) : null}
        <input
          id={id}
          type="text"
          inputMode={inputMode}
          value={displayValue}
          onChange={handleChange}
          onFocus={onFocus}
          onBlur={onBlur}
          placeholder={placeholder}
          aria-invalid={hasError}
          className={`flex-1 min-w-0 p-(--padding-sm) h-10 font-(family-name:--font-jakarta) font-(--font-weight-bold) focus:outline-none`}
        />
        {suffix ? (
          <span className={`inline-flex items-center px-(--padding-sm) flex-shrink-0 ${hasError ? 'bg-(--color-error)' : 'bg-(--color-slate-100)'} ${hasError ? 'text-(--text-neutral)' : 'text-(--text-primary)'} text-lg font-(--font-weight-medium)`}>
            {suffix}
          </span>
        ) : null}
      </div>
      {hasError ? (
        <p className="text-(--color-error) font-(family-name:--font-jakarta)">{errorMessage}</p>
      ) : null}
    </div>
  )
}


