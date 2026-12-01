import { motion } from "framer-motion";

export default function Seal({ children, onClick, disabled, label = "Sealed" }) {
  return (
    <motion.button
      whileHover={disabled ? {} : { y: -3, scale: 1.02 }}
      whileTap={disabled ? {} : { scale: 0.97 }}
      onClick={onClick}
      disabled={disabled}
      className={`relative w-32 h-32 rounded-full flex items-center justify-center transition-opacity ${
        disabled ? "opacity-40 cursor-not-allowed" : ""
      }`}
      style={{
        background: "radial-gradient(circle at 30% 30%, #8a2620 0%, #6b2424 55%, #4a1a1a 100%)",
        boxShadow:
          "inset 0 2px 6px rgba(255,255,255,0.15), inset 0 -3px 10px rgba(0,0,0,0.4), 0 12px 24px -8px rgba(74,26,26,0.5)",
      }}
      aria-label={label}
    >
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="42" fill="none" stroke="#f0e6d2" strokeOpacity="0.25" strokeDasharray="1 2" />
        <circle cx="50" cy="50" r="36" fill="none" stroke="#f0e6d2" strokeOpacity="0.15" />
      </svg>
      <span className="relative font-display italic text-paper text-lg tracking-wide text-center leading-tight px-3">
        {children}
      </span>
    </motion.button>
  );
}
