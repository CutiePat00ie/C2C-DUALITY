import { Router } from "express";
import { Room } from "../models/Room.js";

const router = Router();
const LETTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ";

function makeCode() {
  let out = "";
  for (let i = 0; i < 4; i++) out += LETTERS[Math.floor(Math.random() * LETTERS.length)];
  return out;
}

router.post("/", async (req, res) => {
  try {
    let code;
    for (let attempt = 0; attempt < 20; attempt++) {
      const candidate = makeCode();
      const existing = await Room.findOne({ code: candidate });
      if (!existing) {
        code = candidate;
        break;
      }
    }
    if (!code) return res.status(500).json({ error: "Could not allocate room code" });
    const room = await Room.create({ code });
    res.json({ code: room.code });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create room" });
  }
});

router.get("/:code", async (req, res) => {
  const code = req.params.code.toUpperCase();
  const room = await Room.findOne({ code });
  if (!room) return res.status(404).json({ exists: false });
  res.json({
    exists: true,
    code: room.code,
    playerCount: room.players.filter((p) => p.connected).length,
    solved: room.solved,
  });
});

export default router;