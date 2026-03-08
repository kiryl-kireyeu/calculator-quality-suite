import styles from '../../styles/CurrencyExchangePage.module.scss';

export function CurrencyExchangePage() {
  return (
    <section className={styles.page}>
      <h2 className={styles.title}>Currency Exchange Calculator</h2>
      <p className={styles.description}>
        Page scaffold is ready. Next step: rates provider and conversion form.
      </p>
    </section>
  );
}
