const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

export async function createRoom() {
  const res = await fetch(`${API_URL}/rooms`, { method: "POST" });
  if (!res.ok) throw new Error("Failed to create room");
  return res.json();
}

export async function getRoom(code) {
  const res = await fetch(`${API_URL}/rooms/${code.toUpperCase()}`);
  if (!res.ok) return { exists: false };
  return res.json();
}