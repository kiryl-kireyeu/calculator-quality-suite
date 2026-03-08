import { useCalculator } from '../../hooks/useCalculator';
import { CalculatorDisplay } from '../CalculatorDisplay/CalculatorDisplay';
import { CalculatorKeypad } from '../CalculatorKeypad/CalculatorKeypad';
import styles from '../../styles/Calculator.module.scss';

export function Calculator() {
  const { displayValue, onKeyPress } = useCalculator();

  return (
    <section className={styles.root} aria-label="iphone calculator">
      <CalculatorDisplay value={displayValue} />
      <CalculatorKeypad onKeyPress={onKeyPress} />
    </section>
  );
}
