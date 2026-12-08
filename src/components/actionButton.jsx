// Safe spread: "variant" and "children" are taken out first,
// so only real button props (like onClick or aria-label) reach the <button>.
// type and className are placed AFTER the spread, so they cannot be overwritten.
export default function ActionButton({ variant = "primary", children, className = "", ...buttonProps }) {
  const color = variant === "primary" ? "bg-indigo-700 hover:bg-indigo-800" : "bg-slate-600 hover:bg-slate-700"

  return (
    <button {...buttonProps} type="button" className={`rounded-lg px-3 py-2 text-sm text-white ${color} ${className}`}>
      {children}
    </button>
  )
}