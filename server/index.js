import "dotenv/config";
import express from "express";
import http from "http";
import cors from "cors";
import mongoose from "mongoose";
import { Server } from "socket.io";
import roomsRouter from "./routes/rooms.js";
import { registerSocket } from "./socket.js";

const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:5173";
const PORT = process.env.PORT || 4000;
const MONGO_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/redstring";

const app = express();
app.use(cors({ origin: CLIENT_ORIGIN }));
app.use(express.json());
app.use("/api/rooms", roomsRouter);
app.get("/", (_req, res) => res.json({ ok: true }));

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: CLIENT_ORIGIN, methods: ["GET", "POST"] },
});

registerSocket(io);

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log(`✓ MongoDB connected: ${MONGO_URI}`);
    server.listen(PORT, () => console.log(`✓ Server on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error("✗ MongoDB connection failed:", err.message);
    process.exit(1);
  });
  