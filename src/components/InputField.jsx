export default function InputField({
  id,
  label,
  value,
  onChange,
  placeholder,
  inputMode = 'number',
  prefix,
  suffix,
  error,
}) {
  return (
    <div className="flex flex-col gap-(--padding-xs)">
      {label ? (
        <label htmlFor={id} className={`text-(--text-secondary) font-(family-name:--font-jakarta)`}>
          {label}
        </label>
      ) : null}
      <div className={`flex items-stretch rounded-(--border-radius) border overflow-hidden ${error ? 'border-(--color-error)' : 'border-(--border-color)'}`}>
        {prefix ? (
          <span className={`inline-flex items-center px-(--padding-md) ${error ? 'bg-(--color-error)' : 'bg-(--color-slate-100)'} ${error ? 'text-(--text-neutral)' : 'text-(--text-primary)'} text-lg font-(--font-weight-medium)`}>
            {prefix}
          </span>
        ) : null}
        <input
          id={id}
          type="text"
          inputMode={inputMode}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required
          className={`flex-1 p-(--padding-sm) h-10 font-(family-name:--font-jakarta) ${error ? 'text-(--text-neutral)' : 'text-(--text-primary)'} font-(--font-weight-bold) focus:outline-none`}
        />
        {suffix ? (
          <span className={`inline-flex items-center px-(--padding-sm) ${error ? 'bg-(--color-error)' : 'bg-(--color-slate-100)'} ${error ? 'text-(--text-neutral)' : 'text-(--text-primary)'} text-lg font-(--font-weight-medium)`}>
            {suffix}
          </span>
        ) : null}
      </div>
      {error ? (
        <p className="text-(--color-error) font-(family-name:--font-jakarta)">That field is required</p>
      ) : null}
    </div>
  )
}


