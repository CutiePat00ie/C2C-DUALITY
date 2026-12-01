import { useState } from "react";
import { motion } from "framer-motion";
import { useGame } from "../context/GameContext";
import { createRoom, getRoom } from "../lib/api";
import TopBar from "../components/TopBar";
import InkButton from "../components/InkButton";
import Seal from "../components/Seal";
import EmberReveal from "../components/EmberReveal";

export default function Lobby() {
  const { socket, setRoomCode } = useGame();
  const [mode, setMode] = useState(null);
  const [generatedCode, setGeneratedCode] = useState("");
  const [inputCode, setInputCode] = useState("");
  const [creating, setCreating] = useState(false);
  const [joining, setJoining] = useState(false);
  const [err, setErr] = useState("");

  const handleCreate = async () => {
    setCreating(true);
    setErr("");
    try {
      const { code } = await createRoom();
      setGeneratedCode(code);
      setRoomCode(code);
      setMode("create");
      socket.emit("join-room", { roomCode: code, role: "A" });
    } catch {
      setErr("Could not create room. Is the server running?");
    } finally {
      setCreating(false);
    }
  };

  const handleJoin = async () => {
    const clean = inputCode.trim().toUpperCase();
    if (clean.length !== 4) {
      setErr("Room code must be four letters.");
      return;
    }
    setJoining(true);
    setErr("");
    try {
      const info = await getRoom(clean);
      if (!info.exists) {
        setErr("Room not found.");
        return;
      }
      setRoomCode(clean);
      setMode("join");
      socket.emit("join-room", { roomCode: clean, role: "B" });
    } catch {
      setErr("Could not join room.");
    } finally {
      setJoining(false);
    }
  };

  return (
    <div className="min-h-screen bg-paper flex flex-col">
      <TopBar right="02 · The threshold" />

      <main className="flex-1 px-6 md:px-12 py-14 md:py-20 max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="annotation mb-4">The threshold</p>
          <h1
            className="font-display text-ink leading-[0.88] tracking-[-0.02em] max-w-3xl"
            style={{
              fontSize: "clamp(3rem, 7vw, 6rem)",
              fontVariationSettings: '"opsz" 144',
            }}
          >
            One of you holds the <span className="italic text-burgundy">compass.</span>
            <br />
            One of you holds the <span className="italic text-burgundy">crossing.</span>
          </h1>
          <p className="mt-6 max-w-md text-ink-2 leading-relaxed text-[15px]">
            Neither can solve the riddle alone. Choose how you enter.
          </p>
        </motion.div>

        {!mode && (
          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
            <button
              onClick={handleCreate}
              disabled={creating}
              className="group text-left p-8 md:p-10 paper-stack hover:-translate-y-1 transition-transform duration-500 disabled:opacity-50"
            >
              <p className="annotation mb-6">fig. i</p>
              <h2 className="font-display text-3xl md:text-4xl text-ink leading-tight mb-3 group-hover:text-burgundy transition-colors">
                {creating ? "Opening…" : "Create a room"}
              </h2>
              <p className="text-ink-2 text-sm leading-relaxed max-w-xs">
                Keep the first fragment. Wait for a stranger to bring the second.
              </p>
              <span className="mt-8 inline-block text-crimson font-mono text-xs uppercase tracking-annotation">
                Establish →
              </span>
            </button>

            <button
              onClick={() => setMode("join")}
              className="group text-left p-8 md:p-10 paper-stack hover:-translate-y-1 transition-transform duration-500"
            >
              <p className="annotation mb-6">fig. ii</p>
              <h2 className="font-display text-3xl md:text-4xl text-ink leading-tight mb-3 group-hover:text-burgundy transition-colors">
                Join a room
              </h2>
              <p className="text-ink-2 text-sm leading-relaxed max-w-xs">
                Bring the second fragment. Find the person holding the first.
              </p>
              <span className="mt-8 inline-block text-crimson font-mono text-xs uppercase tracking-annotation">
                Enter →
              </span>
            </button>
          </div>
        )}

        {mode === "create" && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-14 max-w-2xl"
          >
            <div className="flex flex-col md:flex-row items-center md:items-end gap-10">
              <div className="text-center md:text-left">
                <p className="annotation mb-3">Your code</p>
                <EmberReveal active={!!generatedCode}>
                  <p
                    className="font-display text-burgundy leading-none tracking-[0.06em]"
                    style={{
                      fontSize: "clamp(4rem, 10vw, 8rem)",
                      fontVariationSettings: '"opsz" 144',
                    }}
                  >
                    {generatedCode || "····"}
                  </p>
                </EmberReveal>
                <p className="mt-6 text-ink-2 text-sm max-w-xs leading-relaxed">
                  Share this code. Your partner opens this site in a{" "}
                  <span className="text-ink">second tab</span> and chooses{" "}
                  <span className="text-ink">Join a room</span>.
                </p>
              </div>

              <div className="flex flex-col items-center gap-4">
                <Seal disabled label="Waiting for partner">
                  waiting
                </Seal>
                <div className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-crimson animate-thread-pulse" />
                  <span className="annotation">Waiting for partner</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {mode === "join" && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-14 max-w-xl"
          >
            <p className="annotation mb-4">Enter room code</p>
            <input
              value={inputCode}
              onChange={(e) => setInputCode(e.target.value.toUpperCase().slice(0, 4))}
              maxLength={4}
              placeholder="ABCD"
              disabled={joining}
              className="w-full bg-transparent border-b border-ink/25 focus:border-burgundy outline-none py-4 font-display text-ink placeholder:text-ink-4/40 disabled:opacity-40"
              style={{
                fontSize: "clamp(3rem, 8vw, 5rem)",
                fontVariationSettings: '"opsz" 144',
                letterSpacing: "0.15em",
              }}
            />
            {err && <p className="mt-4 text-crimson text-sm">{err}</p>}
            <div className="mt-10 flex items-center justify-between">
              <button
                onClick={() => {
                  setMode(null);
                  setInputCode("");
                  setErr("");
                }}
                className="annotation hover:text-ink transition-colors"
              >
                ← Back
              </button>
              <InkButton onClick={handleJoin} disabled={joining}>
                {joining ? "Joining…" : "Join"}
              </InkButton>
            </div>
          </motion.div>
        )}

        {err && !mode && <p className="mt-8 text-crimson text-sm">{err}</p>}
      </main>
    </div>
  );
}