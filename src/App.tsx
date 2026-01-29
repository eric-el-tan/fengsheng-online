import { useState } from "react";
import { Player, Card } from "./game/types";
import PlayerBoard from "./components/PlayerBoard";
import CardView from "./components/CardView";

function createMockCard(id: number): Card {
  const colors = ["RED", "BLUE", "BLACK"] as const;
  const transmissions = ["SECRET", "TEXT", "DIRECT"] as const;

  return {
    id: id.toString(),
    color: colors[Math.floor(Math.random() * colors.length)],
    transmission: transmissions[Math.floor(Math.random() * transmissions.length)],
  };
}

function App() {
  const [players, setPlayers] = useState<Player[]>([
    {
      id: "1",
      name: "玩家A",
      identity: "BLUE",
      hand: [createMockCard(1), createMockCard(2)],
      intels: [],
      alive: true,
    },
    {
      id: "2",
      name: "玩家B",
      identity: "RED",
      hand: [createMockCard(3), createMockCard(4)],
      intels: [],
      alive: true,
    },
  ]);

  const currentPlayer = players[0];

  return (
    <div style={{ padding: 20 }}>
      <h1>風聲再臨 Online</h1>

      <h2>目前回合：{currentPlayer.name}</h2>

      <h3>你的手牌：</h3>
      <div style={{ display: "flex" }}>
        {currentPlayer.hand.map((card) => (
          <CardView key={card.id} card={card} />
        ))}
      </div>

      <hr />

      {players.map((p) => (
        <PlayerBoard key={p.id} player={p} />
      ))}
    </div>
  );
}

export default App;
