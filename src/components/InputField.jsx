export default function InputField({
  id,
  label,
  value,
  onChange,
  placeholder,
  inputMode = 'decimal',
  prefix,
  suffix,
  format,
}) {
  return (
    <div className="flex flex-col gap-(--padding-xs)">
      {label ? (
        <label htmlFor={id} className="text-(--text-secondary) font-(family-name:--font-jakarta)">
          {label}
        </label>
      ) : null}
      <div className="flex items-stretch rounded-(--border-radius) border border-(--border-color) overflow-hidden">
        {prefix ? (
          <span className="inline-flex items-center px-(--padding-md) bg-(--color-slate-100) text-(--text-primary) text-lg font-(--font-weight-medium)">
            {prefix}
          </span>
        ) : null}
        <input
          id={id}
          type="text"
          inputMode={inputMode}
          value={format ? (value ? format(value) : '') : value}
          onChange={onChange}
          placeholder={placeholder}
          required
          className="flex-1 p-(--padding-sm) font-(family-name:--font-jakarta) text-(--text-primary) font-(--font-weight-bold) focus:outline-none"
        />
        {suffix ? (
          <span className="inline-flex items-center px-(--padding-sm) bg-(--color-slate-100) text-(--text-primary) text-lg font-(--font-weight-medium)">
            {suffix}
          </span>
        ) : null}
      </div>
    </div>
  )
}


