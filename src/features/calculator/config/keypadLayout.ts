import type { CalculatorKeyDef } from '../types/calculator';

export const KEYPAD_LAYOUT: CalculatorKeyDef[][] = [
  [
    { label: 'AC', value: 'clear', kind: 'function' },
    { label: '+/-', value: 'toggle-sign', kind: 'function' },
    { label: '%', value: 'percent', kind: 'function' },
    { label: '÷', value: '÷', kind: 'operator' },
  ],
  [
    { label: '7', value: '7', kind: 'digit' },
    { label: '8', value: '8', kind: 'digit' },
    { label: '9', value: '9', kind: 'digit' },
    { label: '×', value: '×', kind: 'operator' },
  ],
  [
    { label: '4', value: '4', kind: 'digit' },
    { label: '5', value: '5', kind: 'digit' },
    { label: '6', value: '6', kind: 'digit' },
    { label: '-', value: '-', kind: 'operator' },
  ],
  [
    { label: '1', value: '1', kind: 'digit' },
    { label: '2', value: '2', kind: 'digit' },
    { label: '3', value: '3', kind: 'digit' },
    { label: '+', value: '+', kind: 'operator' },
  ],
  [
    { label: '0', value: '0', kind: 'digit', wide: true },
    { label: '.', value: '.', kind: 'digit' },
    { label: '=', value: 'equals', kind: 'operator' },
  ],
];
