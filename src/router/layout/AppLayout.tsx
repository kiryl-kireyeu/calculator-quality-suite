import { NavLink, Outlet } from 'react-router-dom';
import styles from '../styles/AppLayout.module.scss';

export function AppLayout() {
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <h1 className={styles.title}>Calculator Suite</h1>
        <nav aria-label="calculator navigation" className={styles.nav}>
          <NavLink
            to="/"
            end
            className={({ isActive }) => `${styles.link} ${isActive ? styles.linkActive : ''}`.trim()}
          >
            Standard
          </NavLink>
          <NavLink
            to="/currency"
            className={({ isActive }) => `${styles.link} ${isActive ? styles.linkActive : ''}`.trim()}
          >
            Currency
          </NavLink>
          <NavLink
            to="/crypto"
            className={({ isActive }) => `${styles.link} ${isActive ? styles.linkActive : ''}`.trim()}
          >
            Crypto
          </NavLink>
        </nav>
      </header>
      <main className={styles.content}>
        <Outlet />
      </main>
    </div>
  );
}
