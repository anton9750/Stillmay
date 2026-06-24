// src/features/combat/hooks/useCombat.ts
export const useCombat = () => {
  const attack = (targetId: string) => {
    // Logic for combat calculations
    console.log(`Attacking ${targetId}`);
  };
  return { attack };
};