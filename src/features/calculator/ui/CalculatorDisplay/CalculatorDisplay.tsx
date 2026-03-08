import styles from '../../styles/CalculatorDisplay.module.scss';

type CalculatorDisplayProps = {
  value: string;
};

export function CalculatorDisplay({ value }: CalculatorDisplayProps) {
  return (
    <output className={styles.root} aria-label="calculator-display">
      {value}
    </output>
  );
}
