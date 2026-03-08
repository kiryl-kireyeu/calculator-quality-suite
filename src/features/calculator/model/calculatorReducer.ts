import { applyOperator } from '../lib/applyOperator';
import type { CalculatorAction, CalculatorState } from '../types/calculator';

function appendDigit(currentValue: string, digit: string, waitingForOperand: boolean): string {
  if (waitingForOperand) {
    return digit;
  }

  if (currentValue === '0') {
    return digit;
  }

  return `${currentValue}${digit}`;
}

export function calculatorReducer(state: CalculatorState, action: CalculatorAction): CalculatorState {
  if (state.displayValue === 'Error' && action.type !== 'clear') {
    return state;
  }

  switch (action.type) {
    case 'clear':
      return {
        displayValue: '0',
        storedValue: null,
        pendingOperator: null,
        waitingForOperand: false,
      };
    case 'digit':
      return {
        ...state,
        displayValue: appendDigit(state.displayValue, action.payload, state.waitingForOperand),
        waitingForOperand: false,
      };
    case 'decimal':
      if (state.waitingForOperand) {
        return {
          ...state,
          displayValue: '0.',
          waitingForOperand: false,
        };
      }

      if (state.displayValue.includes('.')) {
        return state;
      }

      return {
        ...state,
        displayValue: `${state.displayValue}.`,
      };
    case 'toggle-sign': {
      if (state.displayValue === '0') {
        return state;
      }

      return {
        ...state,
        displayValue: state.displayValue.startsWith('-')
          ? state.displayValue.slice(1)
          : `-${state.displayValue}`,
      };
    }
    case 'percent': {
      const value = Number(state.displayValue);
      return {
        ...state,
        displayValue: String(value / 100),
      };
    }
    case 'operator': {
      if (state.pendingOperator && state.storedValue !== null && !state.waitingForOperand) {
        const value = applyOperator(
          Number(state.storedValue),
          Number(state.displayValue),
          state.pendingOperator,
        );

        return {
          displayValue: value,
          storedValue: value,
          pendingOperator: action.payload,
          waitingForOperand: true,
        };
      }

      return {
        ...state,
        storedValue: state.displayValue,
        pendingOperator: action.payload,
        waitingForOperand: true,
      };
    }
    case 'equals': {
      if (!state.pendingOperator || state.storedValue === null) {
        return state;
      }

      const value = applyOperator(
        Number(state.storedValue),
        Number(state.displayValue),
        state.pendingOperator,
      );

      return {
        displayValue: value,
        storedValue: null,
        pendingOperator: null,
        waitingForOperand: false,
      };
    }
    default:
      return state;
  }
}
