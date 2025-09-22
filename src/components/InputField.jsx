export default function InputField({
  id,
  label,
  value,
  onChange,
  placeholder,
  inputMode = 'decimal',
  prefix,
  suffix,
}) {
  return (
    <div className="flex flex-col gap-[var(--padding-xs)]">
      {label ? (
        <label htmlFor={id} className="text-(--text-secondary) font-(family-name:--font-jakarta)">
          {label}
        </label>
      ) : null}
      <div className="flex items-stretch rounded-[var(--border-radius)] border border-(--border-color) overflow-hidden">
        {prefix ? (
          <span className="inline-flex items-center px-[var(--padding-sm)] bg-(--color-slate-100) text-(--text-primary) font-[var(--font-weight-bold)]">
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
          className="flex-1 p-[var(--padding-sm)] font-(family-name:--font-jakarta) text-(--text-primary) font-[var(--font-weight-bold)] focus:outline-none"
        />
        {suffix ? (
          <span className="inline-flex items-center px-[var(--padding-sm)] bg-(--color-slate-100) text-(--text-primary) font-[var(--font-weight-bold)]">
            {suffix}
          </span>
        ) : null}
      </div>
    </div>
  )
}


