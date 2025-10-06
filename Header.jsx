import styles from './Header.module.css';

const Header = () => {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>My Profile</h1>
      <h2 className={styles.subtitle}>Kenth Josh Munez</h2>
    </header>
  );
};

export default Header;
