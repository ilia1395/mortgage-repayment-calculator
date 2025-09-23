export default function RadioButton({ name, checked, onChange, label }) {
  return (
    <label className="cursor-pointer">
      <div
        className={`rounded-(--border-radius) border overflow-hidden ${checked ? 'border-(--color-primary)' : 'border-(--border-color)'}`}
      >
        <div
          className={`p-(--padding-sm) flex items-center gap-(--padding-md) ${checked ? 'bg-[color-mix(in_srgb,var(--color-primary)_20%,white)]' : ''}`}
        >
          <input type="radio" name={name} checked={checked} onChange={onChange} className="sr-only" />
          <span
            className={`inline-flex items-center justify-center w-5 h-5 rounded-full border-2 ${checked ? 'border-(--color-primary)' : 'border-(--border-color)'}`}
          >
            <span className={`block w-2.5 h-2.5 rounded-full ${checked ? 'bg-(--color-primary)' : 'bg-transparent'}`} />
          </span>
          <span className="text-(--text-primary) font-(family-name:--font-jakarta) font-(--font-weight-bold)">{label}</span>
        </div>
      </div>
    </label>
  )
}


