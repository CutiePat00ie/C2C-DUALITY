import { Room } from "./models/Room.js";
import { PUZZLE } from "./data/puzzle.js";

export function registerSocket(io) {
  io.on("connection", (socket) => {
    socket.on("join-room", async ({ roomCode, role }) => {
      try {
        if (!roomCode || !["A", "B"].includes(role)) {
          return socket.emit("error-msg", "Invalid join request.");
        }
        const code = roomCode.toUpperCase();
        const room = await Room.findOne({ code });
        if (!room) return socket.emit("error-msg", "Room not found.");

        const existing = room.players.find((p) => p.role === role);
        if (existing) {
          existing.socketId = socket.id;
          existing.connected = true;
        } else {
          room.players.push({ role, socketId: socket.id, connected: true });
        }
        await room.save();

        socket.join(code);
        socket.data.roomCode = code;
        socket.data.role = role;

        // Send ONLY this player's clue
        socket.emit("joined", {
          role,
          clue: PUZZLE.clues[role],
          peers: room.players.map((p) => p.role),
          solved: room.solved,
        });

        const active = room.players.filter((p) => p.connected);
        if (active.length === 2) {
          io.to(code).emit("both-ready");
        } else {
          socket.to(code).emit("peer-joined", { role });
        }
      } catch (err) {
        console.error("join-room", err);
        socket.emit("error-msg", "Server error joining room.");
      }
    });

    socket.on("submit-guess", async ({ guess }) => {
      const code = socket.data.roomCode;
      if (!code) return;
      const normalized = String(guess || "")
        .replace(/[^a-z0-9]/gi, "")
        .toUpperCase();
      if (normalized === PUZZLE.normalizedAnswer) {
        const room = await Room.findOne({ code });
        if (!room) return;
        room.solved = true;
        await room.save();
        io.to(code).emit("solved", { meetingPoint: PUZZLE.meetingPoint });
      } else {
        socket.emit("wrong-guess");
      }
    });

    socket.on("restart-room", async () => {
      const code = socket.data.roomCode;
      if (!code) return;
      await Room.deleteOne({ code });
      io.to(code).emit("room-restarted");
      const members = io.sockets.adapter.rooms.get(code);
      if (members) {
        for (const sid of [...members]) {
          const s = io.sockets.sockets.get(sid);
          if (s) {
            s.leave(code);
            s.data.roomCode = null;
            s.data.role = null;
          }
        }
      }
    });

    socket.on("disconnect", async () => {
      const code = socket.data.roomCode;
      if (!code) return;
      const room = await Room.findOne({ code });
      if (!room) return;
      const player = room.players.find((p) => p.socketId === socket.id);
      if (player) {
        player.connected = false;
        await room.save();
      }
      socket.to(code).emit("peer-disconnected", { role: socket.data.role });
    });
  });
}