// src/features/world/navigation/input-handler.ts
export const handlePointerDown = (event: any, player: any) => {
  const { point } = event; // 3D coordinates from the R3F Canvas
  // Convert 3D world click to grid navigation
  console.log(`Player moving to: ${point.x}, ${point.z}`);
};