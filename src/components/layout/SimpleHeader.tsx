"use client";

import React from 'react';
import Link from 'next/link';
import styles from './SimpleHeader.module.css';

export default function SimpleHeader() {
  return (
    <header className={styles.header}>
      <Link href="/" className={styles.logoArea}>
        <div className={styles.logo}>
          <svg width="48" height="48" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="48" fill="#111" />
            <circle cx="50" cy="50" r="33" fill="#fff" />
            <path d="M50 17A33 33 0 0 1 83 50H50V17Z" fill="#0066b1"/>
            <path d="M17 50A33 33 0 0 1 50 17V50H17Z" fill="#fff"/>
            <path d="M50 83A33 33 0 0 1 17 50H50V83Z" fill="#0066b1"/>
            <path d="M83 50A33 33 0 0 1 50 83V50H83Z" fill="#fff"/>
          </svg>
        </div>
        <div className={styles.brandText}>
          <span className={styles.brandName}>BMW</span>
          <span className={styles.modelName}>M4 COMP</span>
        </div>
      </Link>
      
      <nav className={styles.nav}>
        <Link href="/precision-engineering" className={styles.navLink}>
          Precision Engineering
        </Link>
      </nav>
    </header>
  );
}
