import { useState } from "react";
import { motion } from "framer-motion";
import { useGame } from "../context/GameContext";
import MapFragment from "../components/MapFragment";
import InkButton from "../components/InkButton";
import TopBar from "../components/TopBar";

export default function GameRoom() {
  const { socket, roomCode, role, clue, peerConnected, error, setError } = useGame();
  const [submitted, setSubmitted] = useState("");
  const [submitTick, setSubmitTick] = useState(0);

  const handleSubmit = (e) => {
    e?.preventDefault();
    setSubmitTick((t) => t + 1);
    if (!submitted.trim()) {
      setError("Speak the answer aloud — type it below.");
      return;
    }
    socket.emit("submit-guess", { guess: submitted });
  };

  if (!clue) {
    return (
      <div className="min-h-screen bg-paper flex items-center justify-center">
        <p className="annotation">Preparing your fragment…</p>
      </div>
    );
  }

  const title = role === "A" ? "The watcher" : "The crossing";

  return (
    <div className="min-h-screen bg-paper flex flex-col">
      <TopBar right={`Room ${roomCode} · You are Player ${role}`} />

      <main className="flex-1 px-6 md:px-12 py-10 md:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 max-w-6xl mx-auto">
          <div className="lg:col-span-6">
            <p className="annotation mb-4">Your fragment</p>
            <MapFragment side={role} />
            <p className="mt-5 text-ink-3 text-[12px] italic font-serif max-w-sm">
              Your partner cannot see this. Describe what you see.
            </p>
            {!peerConnected && (
              <p className="mt-3 text-crimson text-[11px] font-mono uppercase tracking-widest">
                · Partner disconnected
              </p>
            )}
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <p className="annotation mb-4">
              {clue.label} · {title}
            </p>

            <div className="paper-stack p-7 md:p-9 mb-6">
              <div className="space-y-2">
                {clue.lines.map((l, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.15 + i * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="font-display italic text-burgundy text-xl md:text-2xl leading-[1.45]"
                    style={{ fontVariationSettings: '"opsz" 48' }}
                  >
                    {l}
                  </motion.p>
                ))}
              </div>
              <div className="mt-7 pt-5 hairline-t">
                <p className="annotation mb-2">Note in the margin</p>
                <p className="text-ink-2 text-sm leading-relaxed">{clue.hint}</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="paper-stack p-7 md:p-9 flex-1 flex flex-col">
              <p className="annotation mb-4">The shared answer</p>
              <p className="text-ink-2 text-sm leading-relaxed mb-6">
                Combine both fragments. When you and your partner agree on the
                destination, <span className="text-ink italic">one of you</span>{" "}
                speaks its name here.
              </p>
              <input
                value={submitted}
                onChange={(e) => {
                  setSubmitted(e.target.value);
                  setError("");
                }}
                placeholder="Speak the meeting point…"
                className="w-full bg-transparent border-b border-ink/25 focus:border-burgundy outline-none py-3 font-display italic text-burgundy text-xl placeholder:text-ink-4/50 mb-2"
              />
              {error && (
                <p
                  key={submitTick}
                  className="ember-flicker text-crimson text-xs mt-2 mb-4"
                >
                  {error}
                </p>
              )}
              <div className="mt-auto pt-6">
                <InkButton type="submit">Submit</InkButton>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}