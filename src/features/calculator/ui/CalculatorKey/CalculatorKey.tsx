import type { CalculatorKeyDef } from '../../types/calculator';
import styles from '../../styles/CalculatorKey.module.scss';

type CalculatorKeyProps = {
  keyDef: CalculatorKeyDef;
  onPress: (value: string) => void;
};

export function CalculatorKey({ keyDef, onPress }: CalculatorKeyProps) {
  const className = [
    styles.root,
    styles[keyDef.kind],
    keyDef.wide ? styles.wide : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button type="button" className={className} onClick={() => onPress(keyDef.value)}>
      {keyDef.label}
    </button>
  );
}
