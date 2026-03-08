import { KEYPAD_LAYOUT } from '../../config/keypadLayout';
import { CalculatorKey } from '../CalculatorKey/CalculatorKey';
import styles from '../../styles/CalculatorKeypad.module.scss';

type CalculatorKeypadProps = {
  onKeyPress: (value: string) => void;
};

export function CalculatorKeypad({ onKeyPress }: CalculatorKeypadProps) {
  return (
    <div className={styles.root} role="group" aria-label="calculator keypad">
      {KEYPAD_LAYOUT.flat().map((keyDef) => (
        <CalculatorKey
          key={`${keyDef.label}-${keyDef.value}`}
          keyDef={keyDef}
          onPress={onKeyPress}
        />
      ))}
    </div>
  );
}
