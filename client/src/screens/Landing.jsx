import { motion } from "framer-motion";
import { useGame, PHASE } from "../context/GameContext";
import TopBar from "../components/TopBar";
import InkButton from "../components/InkButton";

const STARS = [
  { x: 18, y: 28, r: 2.4 },
  { x: 32, y: 62, r: 1.8 },
  { x: 55, y: 18, r: 2.0 },
  { x: 68, y: 48, r: 2.6 },
  { x: 82, y: 72, r: 1.6 },
  { x: 44, y: 82, r: 2.0 },
];

const LINES = [
  [0, 2], [2, 3], [1, 3], [3, 4], [1, 5], [5, 4],
];

export default function Landing() {
  const { setPhase } = useGame();

  return (
    <div className="min-h-screen bg-paper flex flex-col relative overflow-hidden">
      <TopBar right="An interactive mystery for two · est. 2026" />

      <div className="absolute inset-0 pointer-events-none">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {LINES.map(([a, b], i) => (
            <motion.line
              key={i}
              x1={STARS[a].x}
              y1={STARS[a].y}
              x2={STARS[b].x}
              y2={STARS[b].y}
              stroke={i === 0 ? "#c22a22" : "#4a1a1a"}
              strokeWidth={i === 0 ? 0.5 : 0.2}
              strokeOpacity={i === 0 ? 0.9 : 0.35}
              strokeDasharray={i === 0 ? "0" : "1 2"}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{
                duration: i === 0 ? 2.8 : 1.8,
                delay: 0.6 + i * 0.2,
                ease: "easeInOut",
              }}
            />
          ))}
          {STARS.map((s, i) => (
            <motion.circle
              key={i}
              cx={s.x}
              cy={s.y}
              r={s.r / 10}
              fill={i === 0 || i === 3 ? "#c22a22" : "#4a1a1a"}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.15 }}
              style={{
                filter:
                  i === 3 ? "drop-shadow(0 0 4px rgba(194,42,34,0.6))" : "none",
              }}
            />
          ))}
        </svg>
      </div>

      <main className="flex-1 flex items-center px-6 md:px-12 relative z-10">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="annotation mb-6"
          >
            A mystery in two parts
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30, filter: "blur(14px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.6, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-ink leading-[0.82] tracking-[-0.03em]"
            style={{
              fontSize: "clamp(4rem, 11vw, 10rem)",
              fontVariationSettings: '"opsz" 144',
            }}
          >
            <span className="block font-black">Two halves</span>
            <span
              className="block italic text-burgundy mt-2 md:mt-4 text-ember-glow"
              style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
            >
              of a map
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.4 }}
            className="mt-8 max-w-md text-ink-2 leading-relaxed text-[15px]"
          >
            Two strangers. One map, torn in half. The red thread is already
            tying itself between you — but the riddle only unravels if you
            speak, share, and solve it together.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.8 }}
            className="mt-10"
          >
            <InkButton onClick={() => setPhase(PHASE.LOBBY)}>Begin the hunt</InkButton>
          </motion.div>
        </div>
      </main>

      <footer className="hairline-t px-6 md:px-12 py-5 flex items-center justify-between relative z-10">
        <span className="annotation">A collaborative puzzle</span>
        <span className="annotation">Open in two tabs</span>
      </footer>
    </div>
  );
}