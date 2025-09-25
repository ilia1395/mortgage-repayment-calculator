/**
 * Primary action button used to trigger calculations.
 *
 * @param {Object} props
 * @param {(event: import('react').MouseEvent<HTMLButtonElement>) => void} props.onClick - Click handler.
 * @param {import('react').ReactNode} props.children - Button contents.
 * @returns {JSX.Element}
 */
export default function SubmitButton({ onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="
        w-full md:w-auto flex place-content-center
        gap-(--padding-xs) px-(--padding-lg) py-(--padding-sm)  
        text-(--button-primary-text)
        font-(family-name:--font-jakarta) font-(--font-weight-bold) 
        bg-(--button-primary-bg)
        rounded-(--border-radius-xl) 
        shadow-(--shadow-sm) 
        hover:opacity-90 active:[filter:saturate(50%)]"
    >
      {children}
    </button>
  )
}


