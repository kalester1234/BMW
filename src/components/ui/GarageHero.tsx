"use client";

import React from 'react';
import { motion } from 'framer-motion';
import styles from './GarageHero.module.css';

export default function GarageHero() {
  return (
    <section className={styles.container}>
      
      {/* HUD Top Left */}
      <div className={styles.hudTopLeft}>
        <span className={styles.hudTextSmall}>SYS.VER 2.4 // GARAGE</span>
        <span className={styles.hudTextLarge}>BMW M4 COMP</span>
      </div>

      {/* HUD Top Right */}
      <div className={styles.hudTopRight}>
        <span className={styles.hudTextSmall}>CREDITS</span>
        <span className={styles.hudTextLarge}>1,450,000 CR</span>
      </div>

      {/* Car Display */}
      <motion.div 
        className={styles.carCenter}
        initial={{ opacity: 0, scale: 0.9, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }} // smooth video game slide in
      >
        <img src="/bmw-car.png" alt="BMW M4" />
      </motion.div>

      {/* Stats Radar (Hexagon) */}
      <div className={styles.radarContainer}>
        <svg viewBox="-120 -120 240 240" className={styles.radarSvg}>
          {/* Hexagon Grid Background */}
          {[20, 40, 60, 80, 100].map((r, i) => (
            <polygon 
              key={i}
              className={styles.radarGrid}
              points={`
                0,${-r} 
                ${r * 0.866},${-r * 0.5} 
                ${r * 0.866},${r * 0.5} 
                0,${r} 
                ${-r * 0.866},${r * 0.5} 
                ${-r * 0.866},${-r * 0.5}
              `}
            />
          ))}
          {/* Axes */}
          <line x1="0" y1="-100" x2="0" y2="100" className={styles.radarAxis} />
          <line x1="-86.6" y1="-50" x2="86.6" y2="50" className={styles.radarAxis} />
          <line x1="-86.6" y1="50" x2="86.6" y2="-50" className={styles.radarAxis} />
          
          {/* Stat Fill (Max 100) */}
          {/* Speed: 95, Accel: 90, Handling: 85, Braking: 80, Aero: 70, Drift: 85 */}
          <motion.polygon 
            className={styles.radarFill}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            points={`
              0,-95 
              ${90 * 0.866},${-90 * 0.5} 
              ${85 * 0.866},${85 * 0.5} 
              0,80 
              ${-70 * 0.866},${70 * 0.5} 
              ${-85 * 0.866},${-85 * 0.5}
            `}
          />

          {/* Labels */}
          <text x="0" y="-110" textAnchor="middle" className={styles.radarLabel}>SPEED</text>
          <text x="105" y="-55" textAnchor="start" className={styles.radarLabel}>ACCEL</text>
          <text x="105" y="60" textAnchor="start" className={styles.radarLabel}>HANDLING</text>
          <text x="0" y="115" textAnchor="middle" className={styles.radarLabel}>BRAKING</text>
          <text x="-105" y="60" textAnchor="end" className={styles.radarLabel}>AERO</text>
          <text x="-105" y="-55" textAnchor="end" className={styles.radarLabel}>DRIFT</text>
        </svg>
      </div>

      {/* Arcade Buttons */}
      <div className={styles.actionButtons}>
        <button className={styles.arcadeBtn}>
          <span className={styles.btnKey}>ENTER</span>
          Start Engine
        </button>
        <button className={styles.arcadeBtn}>
          <span className={styles.btnKey}>SPACE</span>
          Paint Booth
        </button>
        <button className={styles.arcadeBtn}>
          <span className={styles.btnKey}>ESC</span>
          Back to Menu
        </button>
      </div>

    </section>
  );
}
