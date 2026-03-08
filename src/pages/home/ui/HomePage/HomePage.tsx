import { Calculator } from '../../../../features/calculator';
import styles from '../../styles/HomePage.module.scss';

export function HomePage() {
  return (
    <section className={styles.page}>
      <Calculator />
    </section>
  );
}
