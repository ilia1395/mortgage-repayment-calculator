export default function RadioButton({ name, checked, onChange, label }) {
  return (
    <label className="cursor-pointer">
      <div
        className="rounded-[var(--border-radius)] border overflow-hidden"
        style={{ borderColor: checked ? 'var(--color-primary)' : 'var(--border-color)' }}
      >
        <div
          className="p-[var(--padding-sm)] flex items-center gap-[var(--padding-md)]"
          style={{ backgroundColor: checked ? 'color-mix(in srgb, var(--color-primary) 20%, white)' : 'transparent' }}
        >
          <input type="radio" name={name} checked={checked} onChange={onChange} className="sr-only" />
          <span
            className="inline-flex items-center justify-center w-5 h-5 rounded-full border-2"
            style={{ borderColor: checked ? 'var(--color-primary)' : 'var(--border-color)' }}
          >
            <span className="block w-2.5 h-2.5 rounded-full" style={{ backgroundColor: checked ? 'var(--color-primary)' : 'transparent' }} />
          </span>
          <span className="text-(--text-primary) font-(family-name:--font-jakarta) font-[var(--font-weight-bold)]">{label}</span>
        </div>
      </div>
    </label>
  )
}


