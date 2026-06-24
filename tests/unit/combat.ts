// tests/unit/combat.ts
import { calculateDamage } from './calculateDamage';
import { expect, test } from '@jest/globals';

test('Calculates correct damage', () => {
  expect(calculateDamage(10, 5)).toBeGreaterThan(0);
});