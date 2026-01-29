export type Identity = "RED" | "BLUE" | "AGENT";
export type CardColor = "RED" | "BLUE" | "BLACK";
export type TransmissionType = "SECRET" | "TEXT" | "DIRECT";

export interface Card {
  id: string;
  color: CardColor;
  transmission: TransmissionType;
}

export interface Player {
  id: string;
  name: string;
  identity: Identity;
  hand: Card[];
  intels: Card[];
  alive: boolean;
}
