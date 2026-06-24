// src/types/network.ts
export interface GamePacket {
  type: 'MOVE' | 'ATTACK' | 'TRADE' | 'CHAT';
  payload: any;
  timestamp: number;
}