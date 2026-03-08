import { describe, expect, it } from 'vitest';
import { applyOperator } from '../lib/applyOperator';

describe('applyOperator', () => {
  it('applies basic arithmetic operators', () => {
    expect(applyOperator(2, 3, '+')).toBe('5');
    expect(applyOperator(7, 2, '-')).toBe('5');
    expect(applyOperator(4, 6, '×')).toBe('24');
    expect(applyOperator(12, 3, '÷')).toBe('4');
  });
});
