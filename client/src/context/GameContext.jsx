import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { getSocket } from "../lib/socket";

const GameContext = createContext(null);

export const PHASE = {
  LANDING: "landing",
  LOBBY: "lobby",
  GAME: "game",
  REVEAL: "reveal",
};

export function GameProvider({ children }) {
  const [phase, setPhase] = useState(PHASE.LANDING);
  const [roomCode, setRoomCode] = useState("");
  const [role, setRole] = useState(null);
  const [clue, setClue] = useState(null);
  const [meetingPoint, setMeetingPoint] = useState(null);
  const [solved, setSolved] = useState(false);
  const [peerConnected, setPeerConnected] = useState(false);
  const [error, setError] = useState("");
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    setSocket(getSocket());
  }, []);

  useEffect(() => {
    if (!socket) return;

    const onJoined = ({ role: r, clue: c }) => {
      setRole(r);
      setClue(c);
    };
    const onBothReady = () => {
      setPeerConnected(true);
      setPhase(PHASE.GAME);
    };
    const onPeerJoined = () => setPeerConnected(true);
    const onPeerDisconnected = () => setPeerConnected(false);
    const onSolved = ({ meetingPoint: mp }) => {
      setSolved(true);
      setMeetingPoint(mp);
      setPhase(PHASE.REVEAL);
    };
    const onWrongGuess = () =>
      setError("The thread does not tighten. That is not the meeting point.");
    const onRoomRestarted = () => {
      setPhase(PHASE.LANDING);
      setRoomCode("");
      setRole(null);
      setClue(null);
      setMeetingPoint(null);
      setSolved(false);
      setPeerConnected(false);
      setError("");
    };
    const onError = (msg) => setError(msg);

    socket.on("joined", onJoined);
    socket.on("both-ready", onBothReady);
    socket.on("peer-joined", onPeerJoined);
    socket.on("peer-disconnected", onPeerDisconnected);
    socket.on("solved", onSolved);
    socket.on("wrong-guess", onWrongGuess);
    socket.on("room-restarted", onRoomRestarted);
    socket.on("error-msg", onError);

    return () => {
      socket.off("joined", onJoined);
      socket.off("both-ready", onBothReady);
      socket.off("peer-joined", onPeerJoined);
      socket.off("peer-disconnected", onPeerDisconnected);
      socket.off("solved", onSolved);
      socket.off("wrong-guess", onWrongGuess);
      socket.off("room-restarted", onRoomRestarted);
      socket.off("error-msg", onError);
    };
  }, [socket]);

  const value = useMemo(
    () => ({
      phase, setPhase,
      roomCode, setRoomCode,
      role, setRole,
      clue, setClue,
      meetingPoint,
      solved,
      peerConnected,
      error, setError,
      socket,
    }),
    [phase, roomCode, role, clue, meetingPoint, solved, peerConnected, error, socket]
  );

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error("useGame must be used inside GameProvider");
  return ctx;
}