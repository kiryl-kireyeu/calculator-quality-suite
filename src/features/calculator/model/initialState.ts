import type { CalculatorState } from '../types/calculator';

export const INITIAL_CALCULATOR_STATE: CalculatorState = {
  displayValue: '0',
  storedValue: null,
  pendingOperator: null,
  waitingForOperand: false,
};
