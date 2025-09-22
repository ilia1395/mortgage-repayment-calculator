export default function SubmitButton({ onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full sm:w-auto inline-flex items-center gap-[var(--padding-xs)] bg-(--button-primary-bg) text-(--button-primary-text) font-(family-name:--font-jakarta) font-[var(--font-weight-bold)] px-[var(--padding-lg)] py-[var(--padding-sm)] rounded-[var(--border-radius-xl)] shadow-[var(--shadow-sm)] hover:opacity-90 active:[filter:saturate(50%)]"
    >
      {children}
    </button>
  )
}


