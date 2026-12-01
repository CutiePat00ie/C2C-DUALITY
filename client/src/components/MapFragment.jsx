import { motion } from "framer-motion";

export default function MapFragment({ side }) {
  const isA = side === "A";

  const stars = [
    { cx: isA ? 30 : 170, cy: 45 },
    { cx: isA ? 55 : 145, cy: 70 },
    { cx: isA ? 40 : 160, cy: 100 },
    { cx: isA ? 70 : 130, cy: 125 },
    { cx: isA ? 50 : 150, cy: 150 },
  ];
  const links = [[0, 1], [1, 2], [2, 3], [3, 4]];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full aspect-[4/5] bg-paper-2 overflow-hidden border border-ink/10"
      style={{
        boxShadow:
          "0 1px 0 rgba(28,17,12,0.04), 0 24px 40px -30px rgba(28,17,12,0.4)",
      }}
    >
      <svg viewBox="0 0 200 250" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id={`stain-1-${side}`} cx="30%" cy="20%" r="35%">
            <stop offset="0%" stopColor="#a87b34" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#a87b34" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`stain-2-${side}`} cx="80%" cy="85%" r="40%">
            <stop offset="0%" stopColor="#4a1a1a" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#4a1a1a" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`water-${side}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#d9c9a8" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#c9b88f" stopOpacity="0.5" />
          </linearGradient>
          <linearGradient id={`tear-${side}`} x1={isA ? "1" : "0"} y1="0" x2={isA ? "0.85" : "0.15"} y2="0">
            <stop offset="0%" stopColor="#4a1a1a" stopOpacity="0.55" />
            <stop offset="60%" stopColor="#4a1a1a" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#4a1a1a" stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect width="200" height="250" fill="#e8dcc2" />
        <rect width="200" height="250" fill={`url(#stain-1-${side})`} />
        <rect width="200" height="250" fill={`url(#stain-2-${side})`} />

        <g opacity="0.06" stroke="#1c110c" strokeWidth="0.3">
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={`v${i}`} x1={i * 25} y1="0" x2={i * 25} y2="250" />
          ))}
          {Array.from({ length: 11 }).map((_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 25} x2="200" y2={i * 25} />
          ))}
        </g>

        {isA ? (
          <>
            <path
              d="M200,0 L200,250 L155,250 C160,225 145,210 152,185 C160,160 145,145 155,120 C165,95 150,80 155,55 C160,30 150,15 158,0 Z"
              fill={`url(#water-${side})`}
            />
            <path
              d="M155,0 C150,15 160,30 155,55 C150,80 165,95 155,120 C145,145 160,160 152,185 C145,210 160,225 155,250"
              fill="none"
              stroke="#4a1a1a"
              strokeWidth="0.9"
              strokeOpacity="0.75"
            />
          </>
        ) : (
          <>
            <path
              d="M0,0 L0,250 L45,250 C40,225 55,210 48,185 C40,160 55,145 45,120 C35,95 50,80 45,55 C40,30 50,15 42,0 Z"
              fill={`url(#water-${side})`}
            />
            <path
              d="M45,0 C50,15 40,30 45,55 C50,80 35,95 45,120 C55,145 40,160 48,185 C55,210 40,225 45,250"
              fill="none"
              stroke="#4a1a1a"
              strokeWidth="0.9"
              strokeOpacity="0.75"
            />
          </>
        )}

        <path
          d={
            isA
              ? "M20,110 C50,115 70,100 90,120 C105,140 130,135 150,140"
              : "M180,110 C150,115 130,100 110,120 C95,140 70,135 50,140"
          }
          fill="none"
          stroke="#4a1a1a"
          strokeWidth="0.6"
          strokeOpacity="0.65"
        />

        <g stroke="#1c110c" strokeWidth="0.25" strokeOpacity="0.25">
          {isA
            ? Array.from({ length: 14 }).map((_, i) => (
                <line key={i} x1={15 + i * 2} y1={60 + i * 4} x2={40 + i * 2} y2={62 + i * 4} />
              ))
            : Array.from({ length: 14 }).map((_, i) => (
                <line key={i} x1={185 - i * 2} y1={60 + i * 4} x2={160 - i * 2} y2={62 + i * 4} />
              ))}
        </g>

        <g opacity="0.55">
          {stars.map((p, i) => (
            <circle key={i} cx={p.cx} cy={p.cy} r="1.2" fill="#c22a22" fillOpacity="0.85" />
          ))}
          {links.map(([a, b], i) => (
            <line
              key={i}
              x1={stars[a].cx}
              y1={stars[a].cy}
              x2={stars[b].cx}
              y2={stars[b].cy}
              stroke="#c22a22"
              strokeWidth="0.3"
              strokeOpacity="0.5"
              strokeDasharray="1 1.5"
            />
          ))}
        </g>

        <g transform={isA ? "translate(36,55)" : "translate(164,55)"} opacity="0.9">
          <circle r="16" fill="#f0e6d2" fillOpacity="0.85" stroke="#4a1a1a" strokeWidth="0.5" />
          <circle r="16" fill="none" stroke="#4a1a1a" strokeWidth="0.4" />
          <circle r="11" fill="none" stroke="#4a1a1a" strokeWidth="0.25" strokeDasharray="1 1.5" />
          <path d="M0,-16 L2.5,0 L0,16 L-2.5,0 Z" fill="#4a1a1a" />
          <path d="M-16,0 L0,2.5 L16,0 L0,-2.5 Z" fill="#a87b34" />
          <text y="-19" textAnchor="middle" fontSize="4" fontFamily="Fraunces" fontStyle="italic" fill="#4a1a1a">
            {isA ? "N" : "S"}
          </text>
        </g>

        <g stroke="#4a1a1a" strokeWidth="0.4" fill="none" strokeOpacity="0.45">
          {isA ? (
            <>
              <path d="M165,80 q4,-3 8,0 t8,0" />
              <path d="M170,95 q4,-3 8,0 t8,0" />
              <path d="M162,205 q4,-3 8,0 t8,0" />
              <path d="M172,225 q4,-3 8,0 t8,0" />
            </>
          ) : (
            <>
              <path d="M27,80 q4,-3 8,0 t8,0" />
              <path d="M22,95 q4,-3 8,0 t8,0" />
              <path d="M25,205 q4,-3 8,0 t8,0" />
              <path d="M20,225 q4,-3 8,0 t8,0" />
            </>
          )}
        </g>

        <text
          x={isA ? 18 : 108}
          y={242}
          fontSize="6"
          fill="#1c110c"
          fontFamily="'IBM Plex Mono', monospace"
          letterSpacing="1.2"
          opacity="0.7"
        >
          {isA ? "N 41° 12′ · _ _" : "_ _ · W 12° 48′"}
        </text>

        <text
          x={isA ? 36 : 164}
          y={25}
          fontSize="4"
          fill="#6b5545"
          fontFamily="'IBM Plex Mono', monospace"
          fontStyle="italic"
          textAnchor="middle"
          opacity="0.7"
        >
          {isA ? "fig. i · the watcher" : "fig. ii · the crossing"}
        </text>

        <rect x={isA ? 190 : 0} y="0" width="10" height="250" fill={`url(#tear-${side})`} />
        <line
          x1={isA ? 192 : 8}
          y1="0"
          x2={isA ? 192 : 8}
          y2="250"
          stroke="#4a1a1a"
          strokeWidth="0.6"
          strokeDasharray="1 2"
          strokeOpacity="0.55"
        />
      </svg>

      <div className="absolute top-3 right-3 w-1.5 h-1.5 rounded-full bg-crimson shadow-[0_0_6px_rgba(194,42,34,0.7)]" />
    </motion.div>
  );
}
