export interface Entity {
  id: string;
  position: [number, number, number];
  type: 'player' | 'npc' | 'item' | 'static';
}