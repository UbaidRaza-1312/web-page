
import Link from 'next/link';
import Button from './Button';
import styles from './Header.module.css';

const Header = () => {
  return (
    <header className={`${styles.header} fadeIn`}>
      <div className={styles.logo}>
        <Link href="/">Canva</Link>
      </div>
      <input type="checkbox" id="nav-toggle" className={styles.navToggle} />
      <label htmlFor="nav-toggle" className={styles.navToggleLabel}>
        <span></span>
      </label>
      <nav className={styles.nav}>
        <Link href="/design">Design</Link>
        <Link href="/product">Product</Link>
        <Link href="/plans">Plans</Link>
        <Link href="/business">Business</Link>
        <Link href="/education">Education</Link>
        <Link href="/help">Help</Link>
      </nav>
      <div className={styles.actions}>
        <Button variant="tertiary">Sign up</Button>
        <Button variant="primary">Log in</Button>
      </div>
    </header>
  );
};

export default Header;
