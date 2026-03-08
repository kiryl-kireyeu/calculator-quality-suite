import type { Operator } from '../types/calculator';

const SAFE_LIMIT = 1e12;

export function applyOperator(left: number, right: number, operator: Exclude<Operator, null>): string {
  if (!Number.isFinite(left) || !Number.isFinite(right)) {
    return 'Error';
  }

  let result = 0;

  switch (operator) {
    case '+':
      result = left + right;
      break;
    case '-':
      result = left - right;
      break;
    case '×':
      result = left * right;
      break;
    case '÷':
      if (right === 0) {
        return 'Error';
      }
      result = left / right;
      break;
  }

  if (!Number.isFinite(result) || Math.abs(result) > SAFE_LIMIT) {
    return 'Error';
  }

  const normalized = Number(result.toPrecision(12));
  return String(normalized);
}
