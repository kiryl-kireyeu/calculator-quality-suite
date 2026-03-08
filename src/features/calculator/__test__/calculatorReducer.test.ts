import { describe, expect, it } from 'vitest';
import { calculatorReducer } from '../model/calculatorReducer';
import { INITIAL_CALCULATOR_STATE } from '../model/initialState';

describe('calculatorReducer', () => {
  it('enters digits into display', () => {
    const next = calculatorReducer(INITIAL_CALCULATOR_STATE, { type: 'digit', payload: '7' });
    expect(next.displayValue).toBe('7');
  });

  it('handles decimal once per operand', () => {
    const withDecimal = calculatorReducer(INITIAL_CALCULATOR_STATE, { type: 'decimal' });
    const duplicateDecimal = calculatorReducer(withDecimal, { type: 'decimal' });

    expect(withDecimal.displayValue).toBe('0.');
    expect(duplicateDecimal.displayValue).toBe('0.');
  });

  it('computes operation after equals', () => {
    const withLeft = calculatorReducer(INITIAL_CALCULATOR_STATE, { type: 'digit', payload: '8' });
    const withOperator = calculatorReducer(withLeft, { type: 'operator', payload: '÷' });
    const withRight = calculatorReducer(withOperator, { type: 'digit', payload: '2' });
    const result = calculatorReducer(withRight, { type: 'equals' });

    expect(result.displayValue).toBe('4');
    expect(result.pendingOperator).toBeNull();
  });

  it('resets on clear', () => {
    const dirtyState = {
      displayValue: '99',
      storedValue: '1',
      pendingOperator: '+',
      waitingForOperand: true,
    } as const;

    const cleared = calculatorReducer(dirtyState, { type: 'clear' });
    expect(cleared).toEqual(INITIAL_CALCULATOR_STATE);
  });
});
