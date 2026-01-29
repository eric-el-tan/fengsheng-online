import { Player } from "../game/types";
import CardView from "./CardView";

interface Props {
  player: Player;
}

export default function PlayerBoard({ player }: Props) {
  return (
    <div style={{ border: "2px solid gray", padding: 10, marginBottom: 10 }}>
      <h3>
        {player.name} {player.alive ? "" : "💀"}
      </h3>

      <div>情報區：</div>
      <div style={{ display: "flex" }}>
        {player.intels.map((card) => (
          <CardView key={card.id} card={card} />
        ))}
      </div>
    </div>
  );
}
