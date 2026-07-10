"use client";

import React from 'react';
import Link from 'next/link';
import { Moon, MapPin, ShoppingCart, User } from 'lucide-react';
import styles from './Navbar.module.css';

interface NavbarProps {
  activePath?: string;
}

const Navbar: React.FC<NavbarProps> = ({ activePath = '/' }) => {
  const toggleTheme = () => {
    const html = document.documentElement;
    if (html.getAttribute('data-theme') === 'dark') {
      html.removeAttribute('data-theme');
    } else {
      html.setAttribute('data-theme', 'dark');
    }
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.navContainer}>
        <div className={styles.leftSection}>
          <Link href="/" className={styles.logo}>
            <svg width="40" height="40" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="50" cy="50" r="48" stroke="var(--text-main)" strokeWidth="4"/>
              <circle cx="50" cy="50" r="32" fill="var(--text-main)"/>
              <path d="M50 18A32 32 0 0 1 82 50H50V18Z" fill="var(--bmw-blue)"/>
              <path d="M18 50A32 32 0 0 1 50 18V50H18Z" fill="#fff"/>
              <path d="M50 82A32 32 0 0 1 18 50H50V82Z" fill="var(--bmw-blue)"/>
              <path d="M82 50A32 32 0 0 1 50 82V50H82Z" fill="#fff"/>
            </svg>
            <span className={styles.brandName}>BMW</span>
          </Link>
          
          <ul className={styles.navLinks}>
            <li>
              <Link href="/models" className={`${styles.navLink} ${activePath === '/models' ? styles.active : ''}`}>
                MODELS
              </Link>
            </li>
            <li>
              <Link href="/models?type=electric" className={`${styles.navLink} ${activePath === '/electric' ? styles.active : ''}`}>
                ELECTRIC
              </Link>
            </li>
            <li>
              <Link href="/configurator" className={`${styles.navLink} ${activePath === '/configurator' ? styles.active : ''}`}>
                CONFIGURATOR
              </Link>
            </li>
            <li>
              <Link href="#" className={styles.navLink}>
                VISIT ONLINE SHOP
              </Link>
            </li>
            <li>
              <Link href="#" className={styles.navLink}>
                MORE BMW
              </Link>
            </li>
          </ul>
        </div>

        <div className={styles.rightSection}>
          <button className={styles.iconBtn} onClick={toggleTheme} aria-label="Toggle Dark Mode">
            <Moon size={20} />
          </button>
          <Link href="/dealers" className={styles.iconBtn}>
            <MapPin size={20} />
          </Link>
          <button className={styles.iconBtn}>
            <ShoppingCart size={20} />
          </button>
          <button className={styles.iconBtn}>
            <User size={20} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
