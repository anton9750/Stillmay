export const createPlayerSlice = (set: any) => ({
  health: 100,
  experience: 0,
  updateHealth: (amount: number) => set((state: any) => ({ health: state.health + amount })),
});