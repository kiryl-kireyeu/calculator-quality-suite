export type Operator = '+' | '-' | '×' | '÷' | null;

export type CalculatorAction =
  | { type: 'digit'; payload: string }
  | { type: 'decimal' }
  | { type: 'operator'; payload: Exclude<Operator, null> }
  | { type: 'equals' }
  | { type: 'clear' }
  | { type: 'toggle-sign' }
  | { type: 'percent' };

export type CalculatorState = {
  displayValue: string;
  storedValue: string | null;
  pendingOperator: Operator;
  waitingForOperand: boolean;
};

export type CalculatorKeyKind = 'function' | 'operator' | 'digit';

export type CalculatorKeyDef = {
  label: string;
  value: string;
  kind: CalculatorKeyKind;
  wide?: boolean;
};
