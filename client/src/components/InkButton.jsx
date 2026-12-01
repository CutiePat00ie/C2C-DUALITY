export default function InkButton({ children, onClick, className = "", disabled, type = "button" }) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`group ink-link ${disabled ? "opacity-30 pointer-events-none" : ""} ${className}`}
    >
      <span className="relative">
        {children}
        <span className="strike" />
        <span className="strike-crimson" />
      </span>
      <span className="text-crimson transition-transform duration-300 group-hover:translate-x-1">→</span>
    </button>
  );
}