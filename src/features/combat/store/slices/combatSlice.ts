export const createCombatSlice = (set: any) => ({
  health: 100,
  maxHealth: 100,
  attack: (targetId: string) => {
    console.log(`⚔️ Attacking ${targetId}`);
    // TODO: Calculate damage, apply to defender, trigger animation
  },
});