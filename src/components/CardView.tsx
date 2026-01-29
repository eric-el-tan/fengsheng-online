import { Card } from "../game/types";

interface Props {
  card: Card;
  onClick?: () => void;
}

export default function CardView({ card, onClick }: Props) {
  return (
    <div
      onClick={onClick}
      style={{
        border: "1px solid black",
        borderRadius: 8,
        padding: 10,
        width: 80,
        margin: 5,
        background: "#fff",
        cursor: "pointer",
      }}
    >
      <div>顏色: {card.color}</div>
      <div>傳遞: {card.transmission}</div>
    </div>
  );
}
