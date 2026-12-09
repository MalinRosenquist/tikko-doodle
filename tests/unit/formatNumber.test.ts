import { describe, expect, it } from 'vitest';
import { formatNumber, getSuffix } from '../../src/game/formatNumber';

describe('formatNumber', () => {
  it('returns non-finite values as text', () => {
    expect(formatNumber(Infinity)).toBe('∞');
  });

  it('floors values below 1000', () => {
    expect(formatNumber(999.9)).toBe('999');
  });

  it('selects decimal places based on the scaled value', () => {
    expect(formatNumber(1234)).toBe('1.23K');
    expect(formatNumber(12345)).toBe('12.3K');
    expect(formatNumber(123456)).toBe('123K');
  });

  it('rounds down rather than up', () => {
    expect(formatNumber(1999)).toBe('1.99K');
  });

  it('uses letter pairs beyond T', () => {
    expect(formatNumber(1e60)).toBe('1.00ap');
    expect(formatNumber(1e63)).toBe('1.00aq');
  });
});

describe('getSuffix', () => {
  it('returns the correct suffix', () => {
    expect(getSuffix(5)).toBe('aa');
    expect(getSuffix(6)).toBe('ab');
    expect(getSuffix(7)).toBe('ac');
    expect(getSuffix(30)).toBe('az');
    expect(getSuffix(31)).toBe('ba');
  });
});
