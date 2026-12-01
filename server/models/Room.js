import mongoose from "mongoose";

const playerSchema = new mongoose.Schema(
  {
    role: { type: String, enum: ["A", "B"], required: true },
    socketId: { type: String, required: true },
    connected: { type: Boolean, default: true },
  },
  { _id: false }
);

const roomSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true, index: true },
  players: { type: [playerSchema], default: [] },
  solved: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now, expires: 3600 },
});

export const Room = mongoose.model("Room", roomSchema);