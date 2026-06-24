// src/features/world/navigation/pathfinding.ts
export const getNextGridStep = (current: [number, number], target: [number, number]) => {
  // Simple A* or Dijkstra implementation logic goes here
  const dx = Math.sign(target[0] - current[0]);
  const dy = Math.sign(target[1] - current[1]);
  return [current[0] + dx, current[1] + dy];
};