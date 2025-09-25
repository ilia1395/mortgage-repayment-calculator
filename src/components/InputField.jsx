/**
 * Controlled text input with optional prefix/suffix and error display.
 *
 * @param {Object} props
 * @param {string} props.id - Input id and label htmlFor target.
 * @param {string} [props.label] - Label text shown above the input.
 * @param {string|number} props.value - Controlled value; empty string renders empty.
 * @param {(event: import('react').ChangeEvent<HTMLInputElement>) => void} props.onChange - Change handler.
 * @param {(event: import('react').FocusEvent<HTMLInputElement>) => void} [props.onFocus] - Focus handler.
 * @param {(event: import('react').FocusEvent<HTMLInputElement>) => void} [props.onBlur] - Blur handler.
 * @param {string} [props.placeholder] - Placeholder text.
 * @param {string} [props.inputMode='number'] - Input mode hint for virtual keyboards.
 * @param {(string|import('react').ReactNode)} [props.prefix] - Leading adornment.
 * @param {(string|import('react').ReactNode)} [props.suffix] - Trailing adornment.
 * @param {string|boolean} [props.error] - Error message string, or truthy to show a generic message.
 * @returns {JSX.Element}
 */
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


