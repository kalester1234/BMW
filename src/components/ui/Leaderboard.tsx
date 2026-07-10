"use client";

import React from 'react';
import { motion } from 'framer-motion';
import styles from './Leaderboard.module.css';

const LEADERBOARD_DATA = [
  { rank: 1, name: "GHOST_RIDER", time: "7:28.571", car: "M4 Comp", gap: "--" },
  { rank: 2, name: "CYBER_DRIFT", time: "7:31.024", car: "M4 Base", gap: "+02.453" },
  { rank: 3, name: "APEX_PRED", time: "7:34.992", car: "M4 Comp", gap: "+06.421" },
  { rank: 4, name: "NEON_VIPER", time: "7:40.115", car: "M4 CSL", gap: "+11.544" },
  { rank: 5, name: "YOU (CURRENT)", time: "7:45.000", car: "M4 Comp", gap: "+16.429" },
];

export default function Leaderboard() {
  return (
    <section className={styles.container}>
      {/* Background Grid continuing from previous section */}
      <div className={styles.gridBg} />

      <div className={styles.content}>
        <div className={styles.header}>
          <h2 className={styles.title}>GLOBAL LEADERBOARD</h2>
          <span className={styles.subtitle}>TRACK: NÜRBURGRING NORDSCHLEIFE</span>
        </div>

        <div className={styles.tableContainer}>
          <div className={styles.tableHeader}>
            <span>RANK</span>
            <span>PILOT</span>
            <span>TIME</span>
            <span>CHASSIS</span>
            <span>GAP</span>
          </div>
          
          <div className={styles.tableBody}>
            {LEADERBOARD_DATA.map((row, i) => (
              <motion.div 
                key={row.rank}
                className={`${styles.row} ${row.name.includes("YOU") ? styles.playerRow : ''}`}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <span className={styles.rank}>{row.rank}</span>
                <span className={styles.name}>{row.name}</span>
                <span className={styles.time}>{row.time}</span>
                <span className={styles.car}>{row.car}</span>
                <span className={styles.gap}>{row.gap}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div 
          className={styles.actionArea}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <button className={styles.startBtn}>
            [ INITIALIZE TIME ATTACK ]
          </button>
        </motion.div>
      </div>
    </section>
  );
}
