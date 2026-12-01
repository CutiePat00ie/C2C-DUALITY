import { useEffect, useRef } from "react";

export default function Ambience({ children }) {
  const spotRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) return;

    const el = spotRef.current;
    if (!el) return;

    let raf;
    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const current = { ...target };

    const onMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
    };

    const loop = () => {
      current.x += (target.x - current.x) * 0.08;
      current.y += (target.y - current.y) * 0.08;
      el.style.background = `radial-gradient(
        600px circle at ${current.x}px ${current.y}px,
        rgba(201, 160, 90, 0.14) 0%,
        rgba(224, 58, 48, 0.04) 35%,
        transparent 65%
      )`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    loop();
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="relative min-h-screen">
      {children}
      <div
        ref={spotRef}
        aria-hidden
        className="pointer-events-none fixed inset-0 z-40"
        style={{ mixBlendMode: "screen", opacity: 0.7 }}
      />
    </div>
  );
}
