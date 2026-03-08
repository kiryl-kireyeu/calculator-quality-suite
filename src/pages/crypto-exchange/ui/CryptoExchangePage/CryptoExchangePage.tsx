import styles from '../../styles/CryptoExchangePage.module.scss';

export function CryptoExchangePage() {
  return (
    <section className={styles.page}>
      <h2 className={styles.title}>Crypto Exchange Calculator</h2>
      <p className={styles.description}>
        Page scaffold is ready. Next step: market pair selector and quote integration.
      </p>
    </section>
  );
}
