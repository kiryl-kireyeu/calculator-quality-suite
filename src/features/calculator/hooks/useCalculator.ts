import { useReducer } from 'react';
import { INITIAL_CALCULATOR_STATE } from '../model/initialState';
import { calculatorReducer } from '../model/calculatorReducer';

const DIGITS = new Set(['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']);
const OPERATORS = new Set(['+', '-', '×', '÷']);

export function useCalculator() {
  const [state, dispatch] = useReducer(calculatorReducer, INITIAL_CALCULATOR_STATE);

  const onKeyPress = (value: string) => {
    if (DIGITS.has(value)) {
      dispatch({ type: 'digit', payload: value });
      return;
    }

    if (OPERATORS.has(value)) {
      dispatch({ type: 'operator', payload: value as '+' | '-' | '×' | '÷' });
      return;
    }

    if (value === '.') {
      dispatch({ type: 'decimal' });
      return;
    }

    if (value === 'equals') {
      dispatch({ type: 'equals' });
      return;
    }

    if (value === 'clear') {
      dispatch({ type: 'clear' });
      return;
    }

    if (value === 'toggle-sign') {
      dispatch({ type: 'toggle-sign' });
      return;
    }

    if (value === 'percent') {
      dispatch({ type: 'percent' });
    }
  };

  return {
    displayValue: state.displayValue,
    onKeyPress,
  };
}
