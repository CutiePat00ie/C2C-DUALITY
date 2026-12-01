import { GameProvider, useGame, PHASE } from "./context/GameContext";
import Landing from "./screens/Landing";
import Lobby from "./screens/Lobby";
import GameRoom from "./screens/GameRoom";
import Reveal from "./screens/Reveal";
import Ambience from "./components/Ambience";

function Router() {
  const { phase } = useGame();
  if (phase === PHASE.LANDING) return <Landing />;
  if (phase === PHASE.LOBBY) return <Lobby />;
  if (phase === PHASE.GAME) return <GameRoom />;
  if (phase === PHASE.REVEAL) return <Reveal />;
  return <Landing />;
}

export default function App() {
  return (
    <GameProvider>
      <Ambience>
        <Router />
      </Ambience>
    </GameProvider>
  );
}