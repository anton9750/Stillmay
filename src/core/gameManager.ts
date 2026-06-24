import { useGameStore } from '@/store/useGameStore';

export class GameManager {
  static tick(delta: number) {
    const { combat, inventory, world } = useGameStore.getState();
    // TODO: Process World, Combat, Persistence, etc.
    if (delta > 0) {
      console.log(`[Game] Tick @ ${delta}s - ${combat.health} HP`);
    }
  }
}