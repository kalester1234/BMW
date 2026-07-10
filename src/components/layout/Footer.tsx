import React from 'react';
import Link from 'next/link';
import styles from './Footer.module.css';

const Footer: React.FC = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          
          <div className={styles.brandCol}>
            <h2 className={styles.logo}>BMW</h2>
            <p className={styles.tagline}>
              The ultimate driving machine.<br />
              Designed for performance,<br />
              engineered for precision.
            </p>
            <div className={styles.socials}>
              {/* Using text representations for social icons for now */}
              <a href="#" className={styles.socialIcon}>IN</a>
              <a href="#" className={styles.socialIcon}>FB</a>
              <a href="#" className={styles.socialIcon}>TW</a>
            </div>
          </div>

          <div className={styles.linksCol}>
            <h4 className={styles.colTitle}>EXPERIENCE</h4>
            <ul className={styles.linkList}>
              <li><Link href="/models">BMW Models</Link></li>
              <li><Link href="/electric">Electric Vehicles</Link></li>
              <li><Link href="/configurator">Configurator</Link></li>
              <li><Link href="/dealers">Find a Dealer</Link></li>
            </ul>
          </div>

          <div className={styles.linksCol}>
            <h4 className={styles.colTitle}>LEGAL</h4>
            <ul className={styles.linkList}>
              <li><Link href="#">Legal Disclaimer</Link></li>
              <li><Link href="#">Privacy Policy</Link></li>
              <li><Link href="#">Cookies</Link></li>
              <li><Link href="#">Sustainability</Link></li>
            </ul>
          </div>

          <div className={styles.newsletterCol}>
            <h4 className={styles.colTitle}>NEWSLETTER</h4>
            <p className={styles.newsletterText}>Stay updated with the latest from BMW.</p>
            <form className={styles.newsletterForm}>
              <input type="email" placeholder="Your Email" className={styles.input} />
              <button type="submit" className={styles.submitBtn}>&gt;</button>
            </form>
          </div>

        </div>

        <div className={styles.bottomBar}>
          <p>© BMW AG 2024. The BMW official website in India.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
