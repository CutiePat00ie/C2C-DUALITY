import { motion } from "framer-motion";

export default function EmberReveal({ children, active }) {
  return (
    <div className="relative overflow-hidden">
      <motion.div
        className="absolute inset-0 z-20 pointer-events-none"
        style={{
          background:
            "linear-gradient(105deg, transparent 20%, #c22a22 48%, #e03a30 50%, #c22a22 52%, transparent 80%)",
          transformOrigin: "left",
        }}
        initial={{ scaleX: 0 }}
        animate={active ? { scaleX: [0, 1, 0] } : { scaleX: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
