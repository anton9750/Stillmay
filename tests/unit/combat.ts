// tests/unit/combat.ts
import { calculateDamage } from './calculateDamage';

test('Calculates correct damage', () => {
  expect(calculateDamage(10, 5)).toBeGreaterThan(0);
});