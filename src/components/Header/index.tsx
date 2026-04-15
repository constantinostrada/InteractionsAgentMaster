import styles from './Header.module.css';

export function Header() {
  return (
    <header className={styles.header}>
      <div className="container">
        <nav className={styles.nav}>
          <div className={styles.logo}>
            <a href="/">
              <h1>InteractionsAgentMaster</h1>
            </a>
          </div>
          <ul className={styles.navLinks}>
            <li>
              <a href="/#features">Features</a>
            </li>
            <li>
              <a href="/#about">About</a>
            </li>
            <li>
              <a href="/contacts">Contacts</a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}