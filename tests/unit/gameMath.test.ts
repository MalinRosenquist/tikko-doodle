import { describe, it, expect } from 'vitest';
import {
  calculateSubStepCost,
  calculateAdvanceCost,
  calculateClickIncome,
} from '../../src/game/gameMath';

describe('calculateSubStepCost', () => {
  it('starting cost at first step should be baseCost', () => {
    const result = calculateSubStepCost(10, 1.5, 0);
    expect(result).toBe(10);
  });

  it('should calculate correct cost at step 2 and rounds up', () => {
    const result = calculateSubStepCost(10, 1.5, 2);
    expect(result).toBe(23);
  });

  it('should calculate correct cost at step 9 and rounds down', () => {
    const result = calculateSubStepCost(10, 1.5, 9);
    expect(result).toBe(384);
  });

  it('should calculate advance cost by multiplying last subStep cost with advanceMultiplier', () => {
    const lastSubStepCost = calculateSubStepCost(10, 1.5, 9);
    const advanceMultiplier = 5;
    const advanceCost = calculateAdvanceCost(lastSubStepCost, advanceMultiplier);
    expect(advanceCost).toBe(1920);
  });
});

describe('calculateClickIncome', () => {
  it('should calculate correct income at step 0', () => {
    const result = calculateClickIncome(10, 1.5, 0);
    expect(result).toBe(10);
  });

  it('should calculate correct income at step 2', () => {
    const result = calculateClickIncome(10, 1.5, 2);
    expect(result).toBe(23);
  });

  it('should calculate correct income at step 9', () => {
    const result = calculateClickIncome(10, 1.5, 9);
    expect(result).toBe(384);
  });
});
