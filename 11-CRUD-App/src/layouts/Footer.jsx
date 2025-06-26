import React from 'react';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>
        <p>&copy; {new Date().getFullYear()} BookShelf. All rights reserved.</p>
        <p>
          Built with ❤️ by <a href="https://yourportfolio.com" target="_blank" rel="noopener noreferrer">Md. Abu Nayem</a>
        </p>
        <div className={styles.footerLinks}>
          <a href="/privacy-policy">Privacy Policy</a>
          <span>|</span>
          <a href="/terms">Terms & Conditions</a>
          <span>|</span>
          <a href="/contact">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
