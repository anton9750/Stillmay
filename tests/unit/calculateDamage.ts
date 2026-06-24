// tests/unit/calculateDamage.ts
export const calculateDamage = (attackerStrength: number, defenderLevel: number): number => {
  const baseDamage = attackerStrength * 0.8 + defenderLevel * 0.3;
  return Math.max(1, Math.floor(Math.random() * baseDamage));
};