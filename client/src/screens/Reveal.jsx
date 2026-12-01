import { motion } from "framer-motion";
import { useGame } from "../context/GameContext";

const STARS = [[20, 30], [35, 20], [50, 35], [65, 22], [80, 30]];

export default function Reveal() {
  const { socket, meetingPoint } = useGame();

  return (
    <div className="min-h-screen bg-ink-night relative overflow-hidden flex items-center justify-center px-6 grain-overlay">
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-40"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        {STARS.map(([x, y], i) => (
          <motion.circle
            key={i}
            cx={x}
            cy={y}
            r="0.6"
            fill="#e03a30"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 + i * 0.2 }}
            style={{ filter: "drop-shadow(0 0 3px #e03a30)" }}
          />
        ))}
        {[[0, 1], [1, 2], [2, 3], [3, 4]].map(([a, b], i) => (
          <motion.line
            key={i}
            x1={STARS[a][0]}
            y1={STARS[a][1]}
            x2={STARS[b][0]}
            y2={STARS[b][1]}
            stroke="#e03a30"
            strokeWidth="0.25"
            strokeOpacity="0.7"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.4, delay: 1 + i * 0.2, ease: "easeInOut" }}
          />
        ))}
      </svg>

      <div className="relative z-10 max-w-3xl text-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="font-mono text-[10px] uppercase tracking-annotation text-paper/40 mb-10"
        >
          The thread tightens
        </motion.p>

        <div className="relative inline-block mb-4">
          <motion.div
            className="absolute inset-0 z-20 pointer-events-none"
            style={{
              background:
                "linear-gradient(100deg, transparent 15%, #c22a22 45%, #e03a30 50%, #c22a22 55%, transparent 85%)",
              transformOrigin: "left",
            }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: [0, 1, 0] }}
            transition={{ duration: 1.1, delay: 1.6, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.p
            initial={{ opacity: 0, filter: "blur(12px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.4, delay: 1.9, ease: [0.22, 1, 0.36, 1] }}
            className="font-display italic text-paper text-4xl md:text-6xl tracking-[-0.02em] text-ember-glow relative z-10"
            style={{ fontVariationSettings: '"opsz" 144' }}
          >
            {meetingPoint?.name}
          </motion.p>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.3 }}
          className="max-w-md mx-auto text-paper/50 text-sm leading-relaxed mb-14"
        >
          {meetingPoint?.description}
        </motion.p>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 2.9 }}
          onClick={() => socket.emit("restart-room")}
          className="font-mono text-[11px] uppercase tracking-annotation text-paper/60 hover:text-ember border-b border-paper/20 hover:border-ember/60 pb-1 transition-colors"
        >
          Begin another round
        </motion.button>
      </div>
    </div>
  );
}